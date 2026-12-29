// 纯 Web Audio API 合成儿童趣味音效与童谣音乐盒旋律（零外部音频依赖）
window.WonderSFX = (function () {
  let ctx = null;
  let melodyTimers = [];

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
    osc.stop(now + duration + 0.03);
  }

  function stopMusic() {
    melodyTimers.forEach((id) => clearTimeout(id));
    melodyTimers = [];
  }

  function playNoteSequence(notes, baseVolume) {
    stopMusic();
    let offset = 0;
    notes.forEach((n) => {
      const tid = setTimeout(() => {
        if (n.f > 0) {
          tone(n.f, 0, n.d * 0.92, n.t || 'triangle', baseVolume || 0.075);
        }
      }, offset);
      melodyTimers.push(tid);
      offset += Math.round(n.d * 1000);
    });
  }

  return {
    stopMusic,
    tap() {
      tone(620, 0, 0.045, 'sine', 0.08);
      tone(840, 0.015, 0.035, 'triangle', 0.05);
    },
    pop() {
      tone(520, 0, 0.09, 'sine', 0.12);
      tone(680, 0.04, 0.08, 'sine', 0.1);
    },
    micStart() {
      tone(440, 0, 0.07, 'triangle', 0.11);
      tone(660, 0.06, 0.09, 'triangle', 0.11);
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
    },
    // 自由聊天语境音乐与拟声效（让童谣与对话不再平淡！）
    playTwinkleMelody() {
      // 小星星完整两句音乐盒伴奏（C4 C4 G4 G4 A4 A4 G4 | F4 F4 E4 E4 D4 D4 C4）
      const C = 523.25, D = 587.33, E = 659.25, F = 698.46, G = 783.99, A = 880.0;
      playNoteSequence([
        { f: C, d: 0.36 }, { f: C, d: 0.36 }, { f: G, d: 0.36 }, { f: G, d: 0.36 },
        { f: A, d: 0.36 }, { f: A, d: 0.36 }, { f: G, d: 0.68 },
        { f: F, d: 0.36 }, { f: F, d: 0.36 }, { f: E, d: 0.36 }, { f: E, d: 0.36 },
        { f: D, d: 0.36 }, { f: D, d: 0.36 }, { f: C, d: 0.72 },
        { f: G, d: 0.36 }, { f: G, d: 0.36 }, { f: F, d: 0.36 }, { f: F, d: 0.36 },
        { f: E, d: 0.36 }, { f: E, d: 0.36 }, { f: D, d: 0.68 },
        { f: G, d: 0.36 }, { f: G, d: 0.36 }, { f: F, d: 0.36 }, { f: F, d: 0.36 },
        { f: E, d: 0.36 }, { f: E, d: 0.36 }, { f: D, d: 0.68 }
      ], 0.065);
    },
    playCountMelody() {
      playNoteSequence([
        { f: 523.25, d: 0.34 }, { f: 587.33, d: 0.34 }, { f: 659.25, d: 0.34 },
        { f: 698.46, d: 0.34 }, { f: 783.99, d: 0.55 }
      ], 0.08);
    },
    playCarHorn() {
      tone(440, 0, 0.14, 'square', 0.06);
      tone(554, 0, 0.14, 'square', 0.05);
      tone(440, 0.2, 0.18, 'square', 0.06);
      tone(554, 0.2, 0.18, 'square', 0.05);
    },
    playHopSound() {
      tone(340, 0, 0.11, 'sine', 0.1);
      tone(580, 0.08, 0.13, 'sine', 0.11);
      tone(340, 0.26, 0.11, 'sine', 0.1);
      tone(620, 0.34, 0.13, 'sine', 0.11);
    },
    playClapBeat() {
      playNoteSequence([
        { f: 660, d: 0.2 }, { f: 880, d: 0.2 }, { f: 660, d: 0.2 }, { f: 990, d: 0.35 }
      ], 0.09);
    }
  };
})();
