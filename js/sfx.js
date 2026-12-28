// 纯 Web Audio API 合成儿童友好小音效（零外部音频文件，离线秒响）
window.WonderSFX = (function () {
  let ctx = null;

  function ensureCtx() {
    const settings = window.WonderStorage ? window.WonderStorage.getSettings() : { sfxEnabled: true };
    if (!settings.sfxEnabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, startDelay, duration, type, volume) {
    const audio = ensureCtx();
    if (!audio) return;
    const now = audio.currentTime + (startDelay || 0);
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume || 0.14, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    tap() {
      // 清脆柔和的物理按键触感音
      tone(620, 0, 0.045, 'sine', 0.08);
      tone(840, 0.015, 0.035, 'triangle', 0.05);
    },
    pop() {
      tone(520, 0, 0.09, 'sine', 0.12);
      tone(680, 0.04, 0.08, 'sine', 0.1);
    },
    micStart() {
      tone(440, 0, 0.08, 'triangle', 0.12);
      tone(660, 0.07, 0.1, 'triangle', 0.12);
    },
    gentleNudge() {
      tone(392, 0, 0.12, 'sine', 0.1);
      tone(440, 0.11, 0.14, 'sine', 0.09);
    },
    star() {
      tone(523.25, 0, 0.12, 'triangle', 0.14);
      tone(659.25, 0.09, 0.12, 'triangle', 0.14);
      tone(783.99, 0.18, 0.16, 'triangle', 0.14);
      tone(1046.5, 0.28, 0.28, 'sine', 0.15);
    },
    celebrate() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5];
      notes.forEach((f, idx) => {
        tone(f, idx * 0.09, 0.22, 'triangle', 0.14);
      });
    }
  };
})();
