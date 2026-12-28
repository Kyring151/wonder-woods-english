// 浏览器原生 Web Speech 双语分段朗读（含手机端防静音解锁与防卡死保护）+ 实时口型驱动 + 儿童高容错语音识别
window.WonderSpeech = (function () {
  const synth = window.speechSynthesis || null;
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;

  let voices = [];
  let lipSyncInterval = null;
  let segmentWatchdog = null;
  let speakingQueueToken = 0;
  let activeRecognition = null;
  let isListening = false;
  let lastSpokenSegments = [];
  let onVoicesReadyCallbacks = [];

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

  // 手机端（iOS Safari / Android Chrome）首次触摸解锁语音通道
  function unlockMobileAudio() {
    if (window.WonderSFX) window.WonderSFX.pop();
    if (!synth) return;
    try {
      loadVoices();
      const silent = new SpeechSynthesisUtterance(' ');
      silent.volume = 0;
      silent.rate = 2;
      synth.speak(silent);
    } catch (e) {}
  }

  function pickBestVoice(langPrefix, preferredURI) {
    if (!voices.length) loadVoices();
    if (preferredURI) {
      const exact = voices.find((v) => v.voiceURI === preferredURI);
      if (exact) return exact;
    }
    const candidates = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith(langPrefix.toLowerCase()));
    if (!candidates.length) return null;

    // 优先挑选自然童趣友好音色（Edge Natural / iOS Tingting & Samantha / Google）
    const preferKeywords = langPrefix === 'zh'
      ? ['xiaoxiao', 'xiaoyi', 'natural', 'tingting', 'ting-ting', 'meijia', 'google', 'huihui', 'yaoyao']
      : ['ana', 'aria', 'jenny', 'natural', 'samantha', 'google us english', 'karen', 'zira'];

    for (const kw of preferKeywords) {
      const hit = candidates.find((v) => v.name.toLowerCase().includes(kw));
      if (hit) return hit;
    }
    // 英文优先 en-US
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
      if (window.WonderAvatar) {
        window.WonderAvatar.setMouth(MOUTH_CYCLE[idx]);
      }
    }, 135);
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
      window.WonderAvatar.setState('idle');
    }
  }

  function stopSpeaking() {
    speakingQueueToken++;
    if (segmentWatchdog) {
      clearTimeout(segmentWatchdog);
      segmentWatchdog = null;
    }
    if (synth) {
      try { synth.cancel(); } catch (e) {}
    }
    stopLipSync();
  }

  // 分段双语朗读：segments = [{ lang: 'zh'|'en', text: '...' }]
  function speakSegments(segments, options) {
    const opts = options || {};
    lastSpokenSegments = segments;
    stopSpeaking();

    const myToken = speakingQueueToken;
    const cleanSegments = (segments || []).filter((s) => s && s.text && s.text.trim());
    if (!cleanSegments.length || !synth) {
      if (opts.onEnd) opts.onEnd();
      return;
    }

    const settings = window.WonderStorage ? window.WonderStorage.getSettings() : {};
    const slowMode = !!opts.slow;
    const baseEnRate = slowMode ? 0.65 : (settings.enRate || 0.85);
    const baseZhRate = slowMode ? 0.84 : 0.96;
    const pitch = settings.pitch || 1.12;

    let step = 0;
    startLipSync();

    function playNext() {
      if (myToken !== speakingQueueToken) return;
      if (segmentWatchdog) {
        clearTimeout(segmentWatchdog);
        segmentWatchdog = null;
      }
      if (step >= cleanSegments.length) {
        stopLipSync();
        if (opts.onEnd) opts.onEnd();
        return;
      }

      const seg = cleanSegments[step++];
      const utter = new SpeechSynthesisUtterance(seg.text);
      const isEn = seg.lang === 'en';
      utter.lang = isEn ? 'en-US' : 'zh-CN';
      utter.rate = isEn ? baseEnRate : baseZhRate;
      utter.pitch = pitch;

      const voice = pickBestVoice(isEn ? 'en' : 'zh', isEn ? settings.enVoiceURI : settings.zhVoiceURI);
      if (voice) utter.voice = voice;

      let advanced = false;
      function advance() {
        if (advanced || myToken !== speakingQueueToken) return;
        advanced = true;
        if (segmentWatchdog) {
          clearTimeout(segmentWatchdog);
          segmentWatchdog = null;
        }
        setTimeout(playNext, 160);
      }

      utter.onboundary = () => {
        if (myToken !== speakingQueueToken) return;
        const shapes = ['open', 'round', 'small', 'happy'];
        const picked = shapes[Math.floor(Math.random() * shapes.length)];
        if (window.WonderAvatar) window.WonderAvatar.setMouth(picked);
      };

      utter.onend = advance;
      utter.onerror = advance;

      // 手机浏览器保活防卡死：按字数估算最大超时，避免 onend 丢失卡住口型
      const estimatedMs = Math.max(3500, seg.text.length * 320 + 2000);
      segmentWatchdog = setTimeout(advance, estimatedMs);

      try {
        if (synth.paused) synth.resume();
        synth.speak(utter);
      } catch (e) {
        advance();
      }
    }

    playNext();
  }

  function replayLast(slow) {
    if (lastSpokenSegments.length) {
      speakSegments(lastSpokenSegments, { slow: !!slow });
    }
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

  function stopListening() {
    isListening = false;
    if (activeRecognition) {
      try { activeRecognition.abort(); } catch (e) {}
      activeRecognition = null;
    }
    if (window.WonderAvatar) window.WonderAvatar.setState('idle');
  }

  function startListening(options) {
    const opts = options || {};
    if (!SpeechRec) {
      if (opts.onUnsupported) opts.onUnsupported();
      return false;
    }

    stopSpeaking();
    stopListening();

    const rec = new SpeechRec();
    rec.lang = opts.lang || 'en-US';
    rec.interimResults = true;
    rec.maxAlternatives = 5;
    rec.continuous = false;

    let finished = false;
    let bestTranscript = '';
    let allAlternatives = [];
    let silenceTimer = null;

    function finalize() {
      if (finished) return;
      finished = true;
      isListening = false;
      if (silenceTimer) clearTimeout(silenceTimer);
      activeRecognition = null;
      if (window.WonderAvatar) window.WonderAvatar.setState('idle');
      if (opts.onResult) opts.onResult(bestTranscript, allAlternatives);
    }

    rec.onstart = () => {
      isListening = true;
      if (window.WonderSFX) window.WonderSFX.micStart();
      if (window.WonderAvatar) window.WonderAvatar.setState('listening');
      if (opts.onStart) opts.onStart();
      silenceTimer = setTimeout(() => {
        try { rec.stop(); } catch (e) {}
      }, opts.timeoutMs || 6500);
    };

    rec.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        const text = res[0] ? res[0].transcript : '';
        if (res.isFinal) {
          bestTranscript += ' ' + text;
          for (let j = 0; j < res.length; j++) {
            allAlternatives.push(res[j].transcript);
          }
        } else {
          interim += text;
        }
      }
      const preview = (bestTranscript + ' ' + interim).trim();
      if (opts.onInterim) opts.onInterim(preview);

      if (silenceTimer) clearTimeout(silenceTimer);
      silenceTimer = setTimeout(() => {
        try { rec.stop(); } catch (e) {}
      }, 2000);
    };

    rec.onerror = (ev) => {
      if (finished) return;
      finished = true;
      isListening = false;
      if (silenceTimer) clearTimeout(silenceTimer);
      activeRecognition = null;
      if (window.WonderAvatar) window.WonderAvatar.setState('idle');
      if (opts.onError) opts.onError(ev.error || 'unknown');
    };

    rec.onend = finalize;

    activeRecognition = rec;
    try {
      rec.start();
      return true;
    } catch (e) {
      isListening = false;
      if (opts.onError) opts.onError('start-failed');
      return false;
    }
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
    startListening,
    stopListening,
    isListening: () => isListening,
    isFuzzyMatch
  };
})();
