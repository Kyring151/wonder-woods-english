// 双轨语音引擎：
// 1. 输出侧：优先播放预合成的微软神经 AI 真人感配音 MP3（零机器人腔、全手机兼容），自定义课程自动降级到自然音调 Web Speech API
// 2. 输入侧：真实麦克风录音（MediaRecorder + AudioContext 实时声波音量）+ 浏览器语音识别（SpeechRecognition）双轨协同
window.WonderSpeech = (function () {
  const synth = window.speechSynthesis || null;
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;

  // 复用单一 HTML5 Audio 实例，确保 iOS Safari / 手机微信 / Android Chrome 首次点击解锁后永不静音
  const sharedAudio = new Audio();
  sharedAudio.preload = 'auto';
  sharedAudio.playsInline = true;

  let voices = [];
  let lipSyncInterval = null;
  let segmentWatchdog = null;
  let speakingQueueToken = 0;
  let lastSpokenSegments = [];
  let onVoicesReadyCallbacks = [];

  // 真实录音会话状态
  let recSession = null;
  let playbackAudio = null;

  const MOUTH_CYCLE = ['small', 'open', 'round', 'open', 'small', 'smile'];

  function loadVoices() {
    if (!synth) return;
    voices = synth.getVoices() || [];
    if (voices.length > 0) {
      onVoicesReadyCallbacks.forEach((cb) => cb(voices));
    }
  }

  if (synth) {
    loadVoices();
    if (typeof synth.onvoiceschanged !== 'undefined') {
      synth.onvoiceschanged = loadVoices;
    }
  }

  function onVoicesReady(cb) {
    onVoicesReadyCallbacks.push(cb);
    if (voices.length > 0) cb(voices);
  }

  // 手机端首次点击同时解锁 HTML5 Audio、Web Audio 与 Web Speech
  function unlockMobileAudio() {
    if (window.WonderSFX) window.WonderSFX.pop();
    try {
      // 极短静音 WAV 数据 URI 解锁共享 Audio 标签
      sharedAudio.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
      sharedAudio.play().catch(() => {});
    } catch (e) {}
    if (synth) {
      try {
        loadVoices();
        const silent = new SpeechSynthesisUtterance(' ');
        silent.volume = 0;
        synth.speak(silent);
      } catch (e) {}
    }
  }

  function pickBestVoice(langPrefix, preferredURI) {
    if (!voices.length) loadVoices();
    if (preferredURI) {
      const exact = voices.find((v) => v.voiceURI === preferredURI);
      if (exact) return exact;
    }
    const candidates = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith(langPrefix.toLowerCase()));
    if (!candidates.length) return null;

    const preferKeywords = langPrefix === 'zh'
      ? ['xiaoyi', 'xiaoxiao', 'natural', 'tingting', 'ting-ting', 'meijia', 'google']
      : ['ana', 'aria', 'jenny', 'natural', 'samantha', 'google us english'];

    for (const kw of preferKeywords) {
      const hit = candidates.find((v) => v.name.toLowerCase().includes(kw));
      if (hit) return hit;
    }
    if (langPrefix === 'en') {
      const us = candidates.find((v) => v.lang.toLowerCase().includes('us'));
      if (us) return us;
    }
    return candidates[0];
  }

  function startLipSync() {
    stopLipSync();
    let idx = 0;
    if (window.WonderAvatar) window.WonderAvatar.setState('speaking');
    lipSyncInterval = setInterval(() => {
      idx = (idx + 1) % MOUTH_CYCLE.length;
      if (window.WonderAvatar) window.WonderAvatar.setMouth(MOUTH_CYCLE[idx]);
    }, 125);
  }

  function stopLipSync() {
    if (lipSyncInterval) {
      clearInterval(lipSyncInterval);
      lipSyncInterval = null;
    }
    if (segmentWatchdog) {
      clearTimeout(segmentWatchdog);
      segmentWatchdog = null;
    }
    if (window.WonderAvatar) {
      window.WonderAvatar.setMouth('closed');
      if (!isRecording()) window.WonderAvatar.setState('idle');
    }
  }

  function stopSpeaking() {
    speakingQueueToken++;
    if (segmentWatchdog) {
      clearTimeout(segmentWatchdog);
      segmentWatchdog = null;
    }
    try {
      sharedAudio.onended = null;
      sharedAudio.onerror = null;
      sharedAudio.pause();
      sharedAudio.currentTime = 0;
    } catch (e) {}
    if (synth) {
      try { synth.cancel(); } catch (e) {}
    }
    stopLipSync();
  }

  const AUDIO_VER = 'v4';

  // 播放单个神经语音 MP3，失败时回调 false 触发自然 TTS 兜底
  function playAudioClip(url, playbackRate, token, onDone, onFail) {
    let settled = false;
    function finish(ok) {
      if (settled || token !== speakingQueueToken) return;
      settled = true;
      if (segmentWatchdog) {
        clearTimeout(segmentWatchdog);
        segmentWatchdog = null;
      }
      sharedAudio.onended = null;
      sharedAudio.onerror = null;
      if (ok) onDone(); else onFail();
    }

    sharedAudio.onended = () => finish(true);
    sharedAudio.onerror = () => finish(false);
    const sep = url.includes('?') ? '&' : '?';
    sharedAudio.src = `${url}${sep}${AUDIO_VER}`;
    try {
      sharedAudio.playbackRate = playbackRate || 1.0;
      if ('preservesPitch' in sharedAudio) sharedAudio.preservesPitch = true;
    } catch (e) {}

    segmentWatchdog = setTimeout(() => finish(true), 12000);

    const p = sharedAudio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => finish(false));
    }
  }

  // 兜底 Web Speech 朗读（自然音调 1.0，绝不电子变声）
  function speakWithBrowserTTS(seg, slowMode, token, onDone) {
    if (!synth || !seg.text) {
      onDone();
      return;
    }
    const settings = window.WonderStorage ? window.WonderStorage.getSettings() : {};
    const utter = new SpeechSynthesisUtterance(seg.text);
    const isEn = seg.lang === 'en';
    utter.lang = isEn ? 'en-US' : 'zh-CN';
    utter.rate = isEn ? (slowMode ? 0.72 : (settings.enRate || 0.90)) : (slowMode ? 0.85 : 0.96);
    utter.pitch = 1.0; // 锁定自然音调避免手机变机器人腔

    const voice = pickBestVoice(isEn ? 'en' : 'zh', isEn ? settings.enVoiceURI : settings.zhVoiceURI);
    if (voice) utter.voice = voice;

    let done = false;
    function finish() {
      if (done || token !== speakingQueueToken) return;
      done = true;
      if (segmentWatchdog) {
        clearTimeout(segmentWatchdog);
        segmentWatchdog = null;
      }
      onDone();
    }

    utter.onend = finish;
    utter.onerror = finish;
    segmentWatchdog = setTimeout(finish, Math.max(3500, seg.text.length * 320 + 1800));

    try {
      if (synth.paused) synth.resume();
      synth.speak(utter);
    } catch (e) {
      finish();
    }
  }

  // 分段播放队列：每项支持 { audio: 'audio/zh/apple.mp3', lang: 'zh'|'en', text: '...' }
  function speakSegments(segments, options) {
    const opts = options || {};
    lastSpokenSegments = segments;
    stopSpeaking();

    const myToken = speakingQueueToken;
    const cleanSegments = (segments || []).filter((s) => s && (s.audio || (s.text && s.text.trim())));
    if (!cleanSegments.length) {
      if (opts.onEnd) opts.onEnd();
      return;
    }

    const slowMode = !!opts.slow;
    const settings = window.WonderStorage ? window.WonderStorage.getSettings() : {};
    // 如果家长手动指定了某个系统音色，则尊重家长选择；否则优先用内置高拟真神经 MP3
    const forceCustomZh = !!settings.zhVoiceURI;
    const forceCustomEn = !!settings.enVoiceURI;

    let step = 0;
    startLipSync();

    function playNext() {
      if (myToken !== speakingQueueToken) return;
      if (step >= cleanSegments.length) {
        stopLipSync();
        if (opts.onEnd) opts.onEnd();
        return;
      }

      const seg = cleanSegments[step++];
      const nextStep = () => {
        if (myToken !== speakingQueueToken) return;
        setTimeout(playNext, 130);
      };

      const skipAudioForCustomVoice =
        (seg.lang === 'zh' && forceCustomZh) || (seg.lang === 'en' && forceCustomEn);

      if (seg.audio && !skipAudioForCustomVoice) {
        const rate = slowMode ? 0.78 : (seg.lang === 'en' ? Math.max(0.8, Math.min(1.15, (settings.enRate || 0.90) / 0.90)) : 1.0);
        playAudioClip(
          seg.audio,
          rate,
          myToken,
          nextStep,
          () => speakWithBrowserTTS(seg, slowMode, myToken, nextStep)
        );
      } else {
        speakWithBrowserTTS(seg, slowMode, myToken, nextStep);
      }
    }

    playNext();
  }

  function replayLast(slow) {
    if (lastSpokenSegments.length) {
      speakSegments(lastSpokenSegments, { slow: !!slow });
    }
  }

  function playRecordedBlobUrl(url, callbacks) {
    const cb = callbacks || {};
    if (!url) return;
    stopSpeaking();
    try {
      if (playbackAudio) {
        playbackAudio.onended = null;
        playbackAudio.onerror = null;
        playbackAudio.pause();
      }
      playbackAudio = new Audio(url);
      playbackAudio.playsInline = true;
      if (cb.onStart) cb.onStart();
      playbackAudio.onended = () => {
        if (cb.onEnd) cb.onEnd();
      };
      playbackAudio.onerror = () => {
        if (cb.onEnd) cb.onEnd();
      };
      const p = playbackAudio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          if (cb.onEnd) cb.onEnd();
        });
      }
    } catch (e) {
      if (cb.onEnd) cb.onEnd();
    }
  }

  // ================= 真实麦克风录音 + 实时声波 + 语音识别双轨引擎 =================
  function pickRecorderMimeType() {
    if (typeof MediaRecorder === 'undefined' || !MediaRecorder.isTypeSupported) return '';
    const list = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
    return list.find((m) => MediaRecorder.isTypeSupported(m)) || '';
  }

  function isRecording() {
    return !!(recSession && recSession.active);
  }

  function stopRecordingSession() {
    if (recSession && recSession.active) {
      recSession.finish();
    }
  }

  async function startRecordingSession(options) {
    const opts = options || {};
    if (isRecording()) {
      stopRecordingSession();
      return false;
    }

    stopSpeaking();

    const session = {
      active: true,
      stream: null,
      audioCtx: null,
      analyser: null,
      mediaRecorder: null,
      recognition: null,
      chunks: [],
      rafId: null,
      maxTimer: null,
      startedAt: Date.now(),
      peakVolume: 0,
      voicedMs: 0,
      lastVoiceAt: 0,
      lastTickAt: Date.now(),
      transcript: '',
      alternatives: [],
      finished: false,
      finish: null
    };
    recSession = session;

    function cleanup() {
      session.active = false;
      if (session.rafId) cancelAnimationFrame(session.rafId);
      if (session.maxTimer) clearTimeout(session.maxTimer);
      if (session.recognition) {
        try { session.recognition.stop(); } catch (e) {}
      }
      if (session.stream) {
        session.stream.getTracks().forEach((t) => t.stop());
      }
      if (session.audioCtx) {
        session.audioCtx.close().catch(() => {});
      }
      if (window.WonderAvatar) window.WonderAvatar.setState('idle');
      if (recSession === session) recSession = null;
    }

    session.finish = function () {
      if (session.finished) return;
      session.finished = true;
      session.active = false;

      if (session.rafId) cancelAnimationFrame(session.rafId);
      if (session.maxTimer) clearTimeout(session.maxTimer);
      if (session.recognition) {
        try { session.recognition.stop(); } catch (e) {}
      }

      const emitResult = (audioUrl) => {
        const durationSec = Math.max(0.2, (Date.now() - session.startedAt) / 1000);
        const hasRealVoice = session.peakVolume > 0.045 && session.voicedMs >= 220;
        cleanup();
        if (opts.onComplete) {
          opts.onComplete({
            transcript: session.transcript.trim(),
            alternatives: session.alternatives,
            audioUrl: audioUrl || '',
            durationSec: durationSec,
            voicedMs: session.voicedMs,
            peakVolume: session.peakVolume,
            hasRealVoice: hasRealVoice,
            sttSupported: !!SpeechRec
          });
        }
      };

      if (session.mediaRecorder && session.mediaRecorder.state !== 'inactive') {
        session.mediaRecorder.onstop = () => {
          let url = '';
          if (session.chunks.length > 0) {
            const blob = new Blob(session.chunks, { type: session.mediaRecorder.mimeType || 'audio/webm' });
            url = URL.createObjectURL(blob);
          }
          // 留 220ms 给 SpeechRecognition 吐出最后一句结果
          setTimeout(() => emitResult(url), 220);
        };
        try {
          session.mediaRecorder.stop();
        } catch (e) {
          emitResult('');
        }
      } else {
        setTimeout(() => emitResult(''), 180);
      }
    };

    // 1. 请求真实麦克风权限（录音 + 实时音量波形）
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      cleanup();
      if (opts.onPermissionDenied) {
        opts.onPermissionDenied('当前浏览器不支持麦克风录音，请用手机自带 Safari / Chrome 打开 HTTPS 链接。');
      }
      return false;
    }

    try {
      session.stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        video: false
      });
    } catch (err) {
      cleanup();
      const msg = (err && (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError'))
        ? '麦克风权限被拒绝啦，请在手机浏览器设置里允许使用麦克风后再点一次！'
        : '未检测到可用麦克风，请检查手机录音权限后重试。';
      if (opts.onPermissionDenied) opts.onPermissionDenied(msg);
      return false;
    }

    if (!session.active) {
      cleanup();
      return false;
    }

    // 2. 启动真实录音（MediaRecorder）
    try {
      if (typeof MediaRecorder !== 'undefined') {
        const mime = pickRecorderMimeType();
        session.mediaRecorder = mime
          ? new MediaRecorder(session.stream, { mimeType: mime })
          : new MediaRecorder(session.stream);
        session.mediaRecorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) session.chunks.push(ev.data);
        };
        session.mediaRecorder.start(250);
      }
    } catch (e) {}

    // 3. 启动实时声波音量分析（AudioContext + AnalyserNode）
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        session.audioCtx = new AudioCtx();
        const src = session.audioCtx.createMediaStreamSource(session.stream);
        session.analyser = session.audioCtx.createAnalyser();
        session.analyser.fftSize = 256;
        src.connect(session.analyser);
      }
    } catch (e) {}

    // 4. 并行启动浏览器语音转文字（如当前手机浏览器支持）
    if (SpeechRec) {
      try {
        const rec = new SpeechRec();
        rec.lang = opts.lang || 'en-US';
        rec.interimResults = true;
        rec.maxAlternatives = 5;
        rec.continuous = true;

        rec.onresult = (event) => {
          let finalPart = '';
          let interimPart = '';
          for (let i = 0; i < event.results.length; i++) {
            const res = event.results[i];
            const txt = res[0] ? res[0].transcript : '';
            if (res.isFinal) {
              finalPart += ' ' + txt;
              for (let j = 0; j < res.length; j++) {
                session.alternatives.push(res[j].transcript);
              }
            } else {
              interimPart += txt;
            }
          }
          const combined = (finalPart + ' ' + interimPart).trim();
          if (combined) {
            session.transcript = combined;
            session.lastVoiceAt = Date.now();
            if (opts.onInterim) opts.onInterim(combined);
          }
        };

        rec.onerror = () => {
          // 非致命：即使 SpeechRecognition 报错，真实录音与声波仍继续工作
        };

        rec.start();
        session.recognition = rec;
      } catch (e) {}
    }

    if (window.WonderSFX) window.WonderSFX.micStart();
    if (window.WonderAvatar) window.WonderAvatar.setState('listening');
    if (opts.onStart) opts.onStart();

    // 5. 实时声波刷新循环 + 说完后自动停止检测
    const dataArray = session.analyser ? new Uint8Array(session.analyser.fftSize) : null;
    session.lastTickAt = Date.now();

    function tick() {
      if (!session.active) return;
      const now = Date.now();
      const dt = now - session.lastTickAt;
      session.lastTickAt = now;

      let level = 0;
      if (session.analyser && dataArray) {
        session.analyser.getByteTimeDomainData(dataArray);
        let sumSq = 0;
        for (let i = 0; i < dataArray.length; i++) {
          const norm = (dataArray[i] - 128) / 128;
          sumSq += norm * norm;
        }
        const rms = Math.sqrt(sumSq / dataArray.length);
        level = Math.min(1, rms * 4.2);
      }

      if (level > session.peakVolume) session.peakVolume = level;
      if (level > 0.055) {
        session.voicedMs += dt;
        session.lastVoiceAt = now;
      }

      const elapsedSec = (now - session.startedAt) / 1000;
      if (opts.onVolume) opts.onVolume(level, elapsedSec);

      // 如果已经录到有效人声，且安静持续超过 2.0 秒，自动结束录音并识别
      if (session.voicedMs >= 320 && session.lastVoiceAt > 0 && now - session.lastVoiceAt > 2000) {
        session.finish();
        return;
      }

      session.rafId = requestAnimationFrame(tick);
    }

    session.rafId = requestAnimationFrame(tick);

    // 最长录音 9 秒自动收尾
    session.maxTimer = setTimeout(() => {
      if (session.active) session.finish();
    }, opts.maxDurationMs || 9000);

    return true;
  }

  // 儿童宽容文本相似度
  function editDistance(a, b) {
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[m][n];
  }

  function isFuzzyMatch(transcript, acceptedList) {
    const clean = (transcript || '').toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5\s]/g, ' ').trim();
    if (!clean) return false;
    const words = clean.split(/\s+/);

    for (const rawTarget of acceptedList || []) {
      const target = String(rawTarget || '').toLowerCase().trim();
      if (!target) continue;
      if (clean.includes(target)) return true;
      for (const w of words) {
        if (w === target) return true;
        if (target.length >= 4 && editDistance(w, target) <= 2) return true;
        if (target.length === 3 && editDistance(w, target) <= 1) return true;
      }
    }
    return false;
  }

  return {
    hasTTS: !!synth,
    hasSTT: !!SpeechRec,
    getVoices: () => voices,
    onVoicesReady,
    unlockMobileAudio,
    speakSegments,
    stopSpeaking,
    replayLast,
    playRecordedBlobUrl,
    startRecordingSession,
    stopRecordingSession,
    isRecording,
    isListening: isRecording,
    stopListening: stopRecordingSession,
    isFuzzyMatch
  };
})();
