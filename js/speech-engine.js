// 统一真人感 AI 童趣配音引擎（中英同音色不切换）+ 按住说话真实录音与识别引擎
window.WonderSpeech = (function () {
  const synth = window.speechSynthesis || null;
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const AUDIO_VER = 'v5';

  // 复用单一 HTML5 Audio 实例，确保 iOS Safari / 手机微信 / Android Chrome 首次点击解锁后永不静音
  const sharedAudio = new Audio();
  sharedAudio.preload = 'auto';
  sharedAudio.playsInline = true;

  let lipSyncInterval = null;
  let segmentWatchdog = null;
  let speakingQueueToken = 0;
  let lastSpokenSegments = [];

  let recSession = null;
  let playbackAudio = null;

  const MOUTH_CYCLE = ['small', 'open', 'round', 'open', 'small', 'smile'];

  function unlockMobileAudio() {
    if (window.WonderSFX) window.WonderSFX.pop();
    try {
      sharedAudio.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
      sharedAudio.play().catch(() => {});
    } catch (e) {}
    if (synth) {
      try {
        const silent = new SpeechSynthesisUtterance(' ');
        silent.volume = 0;
        synth.speak(silent);
      } catch (e) {}
    }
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
    if (window.WonderSFX && window.WonderSFX.stopMusic) {
      window.WonderSFX.stopMusic();
    }
    try {
      sharedAudio.onended = null;
      sharedAudio.onerror = null;
      sharedAudio.pause();
      sharedAudio.currentTime = 0;
    } catch (e) {}
    if (playbackAudio) {
      try {
        playbackAudio.onended = null;
        playbackAudio.onerror = null;
        playbackAudio.pause();
      } catch (e) {}
    }
    if (synth) {
      try { synth.cancel(); } catch (e) {}
    }
    stopLipSync();
  }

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

    segmentWatchdog = setTimeout(() => finish(true), 14000);

    const p = sharedAudio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => finish(false));
    }
  }

  // 仅当导入自定义 JSON 课程包且无本地 MP3 时回退系统自然语音
  function speakWithBrowserTTS(seg, slowMode, token, onDone) {
    if (!synth || !seg.text) {
      onDone();
      return;
    }
    const utter = new SpeechSynthesisUtterance(seg.text);
    utter.lang = seg.lang === 'en' ? 'en-US' : 'zh-CN';
    utter.rate = slowMode ? 0.78 : 0.94;
    utter.pitch = 1.0;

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

  // 分段播放队列：全站统一使用内置真人感 AI 女声 MP3（中英同音色）
  function speakSegments(segments, options) {
    const opts = options || {};
    if (!opts.skipSaveReplay) {
      lastSpokenSegments = segments;
    }
    stopSpeaking();

    const myToken = speakingQueueToken;
    const cleanSegments = (segments || []).filter((s) => s && (s.audio || (s.text && s.text.trim())));
    if (!cleanSegments.length) {
      if (opts.onEnd) opts.onEnd();
      return;
    }

    const slowMode = !!opts.slow;
    const settings = window.WonderStorage ? window.WonderStorage.getSettings() : {};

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
        setTimeout(playNext, 110);
      };

      if (seg.audio) {
        const rate = slowMode
          ? 0.78
          : (seg.lang === 'en' ? Math.max(0.82, Math.min(1.12, (settings.enRate || 0.95) / 0.95)) : 1.0);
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
    if (!url) {
      if (cb.onEnd) cb.onEnd();
      return;
    }
    try {
      if (playbackAudio) {
        playbackAudio.onended = null;
        playbackAudio.onerror = null;
        playbackAudio.pause();
      }
      playbackAudio = new Audio(url);
      playbackAudio.playsInline = true;
      let ended = false;
      const done = () => {
        if (ended) return;
        ended = true;
        clearTimeout(guard);
        if (cb.onEnd) cb.onEnd();
      };
      const guard = setTimeout(done, 12000);
      if (cb.onStart) cb.onStart();
      playbackAudio.onended = done;
      playbackAudio.onerror = done;
      const p = playbackAudio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(done);
      }
    } catch (e) {
      if (cb.onEnd) cb.onEnd();
    }
  }

  // ================= 按住说话（Hold-to-Talk）真实录音 + 实时音量 + 语音识别 =================
  function pickRecorderMimeType() {
    if (typeof MediaRecorder === 'undefined' || !MediaRecorder.isTypeSupported) return '';
    const list = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
    return list.find((m) => MediaRecorder.isTypeSupported(m)) || '';
  }

  function isRecording() {
    return !!(recSession && recSession.active);
  }

  function cancelRecordingSession() {
    if (recSession) {
      recSession.cancelled = true;
      if (recSession.cleanup) recSession.cleanup();
    }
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
      cancelled: false,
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
      lastTickAt: Date.now(),
      transcript: '',
      alternatives: [],
      finished: false,
      finish: null,
      cleanup: null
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
    session.cleanup = cleanup;

    session.finish = function () {
      if (session.finished || session.cancelled) return;
      session.finished = true;
      session.active = false;

      if (session.rafId) cancelAnimationFrame(session.rafId);
      if (session.maxTimer) clearTimeout(session.maxTimer);
      if (session.recognition) {
        try { session.recognition.stop(); } catch (e) {}
      }

      const emitResult = (audioUrl) => {
        if (session.cancelled) {
          cleanup();
          return;
        }
        const durationSec = Math.max(0.15, (Date.now() - session.startedAt) / 1000);
        const hasRealVoice = session.peakVolume > 0.04 && session.voicedMs >= 160;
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
          setTimeout(() => emitResult(url), 260);
        };
        try {
          session.mediaRecorder.stop();
        } catch (e) {
          emitResult('');
        }
      } else {
        setTimeout(() => emitResult(''), 220);
      }
    };

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      cleanup();
      if (opts.onPermissionDenied) {
        opts.onPermissionDenied('当前浏览器不支持麦克风录音，请用手机自带 Safari / Chrome 打开。');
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
        ? '未获取到麦克风权限，请在手机浏览器里允许使用麦克风后再试。'
        : '未检测到可用麦克风，请检查手机权限后重试。';
      if (opts.onPermissionDenied) opts.onPermissionDenied(msg);
      return false;
    }

    // 如果首次弹权限框期间用户已经松开手指，提醒重新按住说话，不误录空音频
    if (!session.active || session.cancelled || (opts.isStillHeld && !opts.isStillHeld())) {
      cleanup();
      if (opts.onPermissionGrantedRetry) opts.onPermissionGrantedRetry();
      return false;
    }

    // 启动 MediaRecorder 真实录音
    try {
      if (typeof MediaRecorder !== 'undefined') {
        const mime = pickRecorderMimeType();
        session.mediaRecorder = mime
          ? new MediaRecorder(session.stream, { mimeType: mime })
          : new MediaRecorder(session.stream);
        session.mediaRecorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) session.chunks.push(ev.data);
        };
        session.mediaRecorder.start(200);
      }
    } catch (e) {}

    // 启动实时声波能量检测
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

    // 并行启动语音识别（SpeechRecognition）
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
          for (let i = event.resultIndex; i < event.results.length; i++) {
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
            if (opts.onInterim) opts.onInterim(combined);
          }
        };
        rec.onerror = () => {};
        rec.start();
        session.recognition = rec;
      } catch (e) {}
    }

    if (window.WonderSFX) window.WonderSFX.micStart();
    if (window.WonderAvatar) window.WonderAvatar.setState('listening');
    if (opts.onStart) opts.onStart();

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
        level = Math.min(1, Math.sqrt(sumSq / dataArray.length) * 4.2);
      }

      if (level > session.peakVolume) session.peakVolume = level;
      if (level > 0.045) session.voicedMs += dt;

      if (opts.onVolume) opts.onVolume(level, (now - session.startedAt) / 1000);
      session.rafId = requestAnimationFrame(tick);
    }

    session.rafId = requestAnimationFrame(tick);

    // 按住说话最长 12 秒安全上限
    session.maxTimer = setTimeout(() => {
      if (session.active) session.finish();
    }, opts.maxDurationMs || 12000);

    return true;
  }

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
    unlockMobileAudio,
    speakSegments,
    stopSpeaking,
    replayLast,
    playRecordedBlobUrl,
    startRecordingSession,
    stopRecordingSession,
    cancelRecordingSession,
    isRecording,
    isListening: isRecording,
    stopListening: stopRecordingSession,
    isFuzzyMatch
  };
})();
