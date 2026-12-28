// 奇趣森林英语启蒙 · 主应用控制器（真人感AI神经配音 + 真实录音实时声波识别）
(function () {
  const Storage = window.WonderStorage;
  const SFX = window.WonderSFX;
  const Avatar = window.WonderAvatar;
  const Speech = window.WonderSpeech;
  const Art = window.WonderArt;
  const FreeChat = window.WonderFreeChat;

  let settings = Storage.getSettings();
  let progress = Storage.getProgress();
  let lessons = Storage.getAllLessons();
  let currentLesson = lessons[0];
  let currentMode = 'see-say';

  let seeSayIndex = 0;
  let seeSayAttempts = 0;
  let lastSeeSayRecordingUrl = '';
  let lastChatRecordingUrl = '';

  let listenQueue = [];
  let listenIndex = 0;
  let listenTarget = null;
  let listenOptions = [];
  let listenMisses = 0;
  let listenAnswered = false;

  let roleplayStep = 0;
  let roleplayDone = false;

  let cameraStream = null;
  let restTimerHandle = null;

  const els = {
    welcomeOverlay: document.getElementById('welcome-overlay'),
    btnStartAdventure: document.getElementById('btn-start-adventure'),

    btnSwitchBuddy: document.getElementById('btn-switch-buddy'),
    buddyBadgeIcon: document.getElementById('buddy-badge-icon'),
    buddyBadgeName: document.getElementById('buddy-badge-name'),
    lessonSelect: document.getElementById('lesson-select'),
    starCount: document.getElementById('star-count'),
    btnStickers: document.getElementById('btn-stickers'),
    btnParentLock: document.getElementById('btn-parent-lock'),

    modeTabs: document.querySelectorAll('.mode-tab'),
    views: {
      'see-say': document.getElementById('view-see-say'),
      'listen-tap': document.getElementById('view-listen-tap'),
      'roleplay': document.getElementById('view-roleplay'),
      'free-chat': document.getElementById('view-free-chat')
    },

    bubbleEn: document.getElementById('bubble-en'),
    bubbleZh: document.getElementById('bubble-zh'),
    btnReplayVoice: document.getElementById('btn-replay-voice'),
    btnSlowVoice: document.getElementById('btn-slow-voice'),

    // 看图开口
    seeSayCounter: document.getElementById('see-say-counter'),
    seeSayBar: document.getElementById('see-say-bar'),
    btnRandomCard: document.getElementById('btn-random-card'),
    seeSayCard: document.getElementById('see-say-card'),
    seeSayMedia: document.getElementById('see-say-media'),
    seeSayWordWrap: document.getElementById('see-say-word-wrap'),
    seeSayEn: document.getElementById('see-say-en'),
    seeSayZh: document.getElementById('see-say-zh'),
    seeSayFeedback: document.getElementById('see-say-feedback'),
    btnPrevCard: document.getElementById('btn-prev-card'),
    btnNextCard: document.getElementById('btn-next-card'),
    btnSeeSayMic: document.getElementById('btn-see-say-mic'),
    seeSayMicLabel: document.getElementById('see-say-mic-label'),
    btnPlayMyVoice: document.getElementById('btn-play-my-voice'),
    btnSeeSayDone: document.getElementById('btn-see-say-done'),

    // 听音寻宝
    listenPromptPill: document.getElementById('listen-prompt-pill'),
    btnListenRepeat: document.getElementById('btn-listen-repeat'),
    treasureGrid: document.getElementById('treasure-grid'),
    listenRoundInfo: document.getElementById('listen-round-info'),
    btnListenNext: document.getElementById('btn-listen-next'),

    // 生活小剧场
    roleplaySceneTitle: document.getElementById('roleplay-scene-title'),
    roleplayStepInfo: document.getElementById('roleplay-step-info'),
    roleplaySceneBox: document.getElementById('roleplay-scene-box'),
    roleplayChoices: document.getElementById('roleplay-choices'),
    btnRoleplayMic: document.getElementById('btn-roleplay-mic'),
    roleplayMicLabel: document.getElementById('roleplay-mic-label'),
    btnRoleplayRestart: document.getElementById('btn-roleplay-restart'),

    // 自由聊与看物
    chatQuickTopics: document.getElementById('chat-quick-topics'),
    chatLog: document.getElementById('chat-log'),
    chatFeedback: document.getElementById('chat-feedback'),
    btnChatMic: document.getElementById('btn-chat-mic'),
    chatMicLabel: document.getElementById('chat-mic-label'),
    btnChatPlayMyVoice: document.getElementById('btn-chat-play-my-voice'),
    btnToggleCamera: document.getElementById('btn-toggle-camera'),
    cameraPanel: document.getElementById('camera-panel'),
    cameraVideo: document.getElementById('camera-video'),
    cameraColorPicks: document.getElementById('camera-color-picks'),
    btnCloseCamera: document.getElementById('btn-close-camera'),

    // 弹窗与家长中心
    modalStickers: document.getElementById('modal-stickers'),
    stickersSummary: document.getElementById('stickers-summary'),
    stickerGrid: document.getElementById('sticker-grid'),
    modalParentGate: document.getElementById('modal-parent-gate'),
    gateQuestion: document.getElementById('gate-question'),
    gateOptions: document.getElementById('gate-options'),
    modalParent: document.getElementById('modal-parent'),
    selectZhVoice: document.getElementById('select-zh-voice'),
    selectEnVoice: document.getElementById('select-en-voice'),
    rangeEnRate: document.getElementById('range-en-rate'),
    valEnRate: document.getElementById('val-en-rate'),
    rangePitch: document.getElementById('range-pitch'),
    valPitch: document.getElementById('val-pitch'),
    btnTestVoice: document.getElementById('btn-test-voice'),
    sttSupportHint: document.getElementById('stt-support-hint'),
    chkShowWord: document.getElementById('chk-show-word'),
    chkAutoListen: document.getElementById('chk-auto-listen'),
    chkSfx: document.getElementById('chk-sfx'),
    selectTimerLimit: document.getElementById('select-timer-limit'),
    inputImportLesson: document.getElementById('input-import-lesson'),
    btnDownloadTemplate: document.getElementById('btn-download-template'),
    btnClearCustomLessons: document.getElementById('btn-clear-custom-lessons'),
    parentStats: document.getElementById('parent-stats'),
    btnResetProgress: document.getElementById('btn-reset-progress'),

    // 护眼休息
    modalRest: document.getElementById('modal-rest'),
    restMessage: document.getElementById('rest-message'),
    btnRestContinue: document.getElementById('btn-rest-continue'),
    confettiCanvas: document.getElementById('confetti-canvas')
  };

  function randomPraiseAudio() {
    const idx = 1 + Math.floor(Math.random() * 5);
    return `audio/common/praise_${idx}.mp3`;
  }

  function setBubble(enText, zhText) {
    els.bubbleEn.textContent = enText || '';
    els.bubbleZh.textContent = zhText || '';
    els.bubbleEn.style.display = enText ? '' : 'none';
    els.bubbleZh.style.display = zhText ? '' : 'none';
  }

  // 支持传入神经语音 MP3 路径（zhAudio / enAudio），无缝兼容自定义课程回退
  function sayBilingual(zhText, enText, options) {
    const opts = options || {};
    setBubble(enText, zhText);
    const ratio = settings.ratio || 'enlightenment';
    const segs = [];

    const zhSeg = (zhText || opts.zhAudio) ? { lang: 'zh', text: zhText || '', audio: opts.zhAudio || '' } : null;
    const enSeg = (enText || opts.enAudio) ? { lang: 'en', text: enText || '', audio: opts.enAudio || '' } : null;

    if (opts.sandwich && enSeg && zhSeg) {
      segs.push(enSeg);
      if (ratio !== 'immersion') segs.push(zhSeg);
      segs.push(enSeg);
    } else if (opts.forceOrder === 'en-first') {
      if (enSeg) segs.push(enSeg);
      if (zhSeg && ratio !== 'immersion') segs.push(zhSeg);
    } else {
      if (zhSeg && ratio !== 'immersion') segs.push(zhSeg);
      if (enSeg) segs.push(enSeg);
      if (!enSeg && zhSeg && ratio === 'immersion') segs.push(zhSeg);
    }

    Speech.speakSegments(segs, opts);
  }

  // 驱动录音按钮内五个圆点随真实麦克风音量轻微脉动（原地波点，不改变按钮尺寸、不切卡片）
  function updateMicWaveVisual(btnEl, labelEl, level) {
    const dots = btnEl.querySelectorAll('.mic-wave-bars i');
    const boost = 1 + Math.min(0.7, level * 0.9);
    dots.forEach((dot, i) => {
      const weight = i === 2 ? 1.15 : (i === 1 || i === 3 ? 1.05 : 0.95);
      dot.style.width = `${Math.round(10 * boost * weight)}px`;
      dot.style.height = `${Math.round(10 * boost * weight)}px`;
    });
  }

  function resetMicButtonVisual(btnEl, labelEl, idleText) {
    btnEl.classList.remove('listening');
    labelEl.textContent = idleText;
    btnEl.querySelectorAll('.mic-wave-bars i').forEach((d) => {
      d.style.width = '11px';
      d.style.height = '11px';
    });
  }

  // 全站按钮与卡片统一触感引擎：即时按压弹跳 + 手指水波纹 + 轻震动 + 清脆触感音
  function initGlobalTactileFeedback() {
    const selector = 'button, .picture-card, .treasure-option, .roleplay-choice-card, .sticker-tile, .topic-chip';

    document.addEventListener('pointerdown', (e) => {
      const target = e.target.closest(selector);
      if (!target || target.disabled) return;

      // 1. 实体按压形变（最短保持 130ms，快速轻点也清晰可见回弹）
      target.classList.add('is-pressed');
      target._pressTime = Date.now();

      // 2. 触控点水波纹扩散
      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 0.65;
      const ripple = document.createElement('span');
      ripple.className = 'tap-ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${(e.clientX - rect.left) - size / 2}px`;
      ripple.style.top = `${(e.clientY - rect.top) - size / 2}px`;
      target.appendChild(ripple);
      setTimeout(() => ripple.remove(), 450);

      // 3. 手机轻震动 + 轻快按键音
      if (navigator.vibrate) {
        try { navigator.vibrate(14); } catch (err) {}
      }
      if (SFX && SFX.tap) SFX.tap();
    }, { passive: true });

    function releasePressed() {
      const pressed = document.querySelectorAll('.is-pressed');
      pressed.forEach((el) => {
        const elapsed = Date.now() - (el._pressTime || 0);
        const wait = Math.max(0, 125 - elapsed);
        setTimeout(() => el.classList.remove('is-pressed'), wait);
      });
    }

    document.addEventListener('pointerup', releasePressed, { passive: true });
    document.addEventListener('pointercancel', releasePressed, { passive: true });
  }

  function playMyRecordingWithFeedback(btnEl, url) {
    if (!url || !btnEl) return;
    Speech.playRecordedBlobUrl(url, {
      onStart: () => {
        btnEl.classList.add('is-playing');
        btnEl.textContent = '🔊 正在回放...';
      },
      onEnd: () => {
        btnEl.classList.remove('is-playing');
        btnEl.textContent = '▶ 回放我的声音';
      }
    });
  }

  function updateStarsUI() {
    progress = Storage.getProgress();
    els.starCount.textContent = progress.stars;
  }

  function rewardChild(stars, learnedId) {
    Storage.addStars(stars || 1, learnedId);
    updateStarsUI();
    SFX.star();
    Avatar.setState('celebrating');
    launchConfetti();
    setTimeout(() => {
      if (!Speech.isRecording()) Avatar.setState('idle');
    }, 1800);
  }

  function launchConfetti() {
    const canvas = els.confettiCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#FFB84D', '#FF7868', '#5AA9FF', '#6BCB77', '#A67BFF', '#FFD94A'];
    const pieces = Array.from({ length: 42 }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.35,
      vx: (Math.random() - 0.5) * 11,
      vy: -5 - Math.random() * 7,
      size: 7 + Math.random() * 7,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.25,
      life: 1
    }));

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      pieces.forEach((p) => {
        if (p.life <= 0) return;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.rot += p.vr;
        p.life -= 0.018;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      });
      if (alive) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(frame);
  }

  function renderBuddyBadge() {
    const info = Avatar.getBuddyInfo(settings.buddy);
    els.buddyBadgeIcon.textContent = info.badgeEmoji;
    els.buddyBadgeName.textContent = info.name;
  }

  function populateLessonSelect() {
    lessons = Storage.getAllLessons();
    els.lessonSelect.innerHTML = '';
    lessons.forEach((pack) => {
      const opt = document.createElement('option');
      opt.value = pack.id;
      opt.textContent = `${pack.badge || '📚'} ${pack.title}`;
      els.lessonSelect.appendChild(opt);
    });
    if (!lessons.find((l) => l.id === currentLesson.id)) {
      currentLesson = lessons[0];
    }
    els.lessonSelect.value = currentLesson.id;
  }

  function switchBuddy() {
    SFX.pop();
    const nextBuddy = settings.buddy === 'pip' ? 'milo' : 'pip';
    const info = Avatar.getBuddyInfo(nextBuddy);
    settings = Storage.saveSettings({ buddy: nextBuddy, pitch: info.defaultPitch });
    Avatar.setBuddy(nextBuddy);
    renderBuddyBadge();
    sayBilingual(info.greetingZh, info.greetingEn, {
      zhAudio: `audio/common/${nextBuddy}_hello_zh.mp3`,
      enAudio: `audio/common/${nextBuddy}_hello_en.mp3`
    });
  }

  function switchMode(mode) {
    Speech.stopRecordingSession();
    Speech.stopSpeaking();
    resetMicButtonVisual(els.btnSeeSayMic, els.seeSayMicLabel, '按一下开始说话');
    resetMicButtonVisual(els.btnRoleplayMic, els.roleplayMicLabel, '按一下语音演出');
    resetMicButtonVisual(els.btnChatMic, els.chatMicLabel, '按一下开始说话');
    SFX.pop();
    currentMode = mode;

    els.modeTabs.forEach((tab) => {
      tab.classList.toggle('active', tab.getAttribute('data-mode') === mode);
    });
    Object.keys(els.views).forEach((k) => {
      els.views[k].classList.toggle('active', k === mode);
    });

    if (mode !== 'free-chat') closeCamera();

    if (mode === 'see-say') {
      renderSeeSayCard(true);
    } else if (mode === 'listen-tap') {
      startListenGame();
    } else if (mode === 'roleplay') {
      startRoleplay();
    } else if (mode === 'free-chat') {
      initFreeChatView();
    }
  }

  // ================= 模式 1：看图开口 (See & Say) =================
  function updateSeeSayProgress() {
    const items = currentLesson.items || [];
    const total = items.length || 1;
    const prog = Storage.getProgress();
    const learnedInPack = items.filter((it) => prog.learnedIds.includes(it.id)).length;
    els.seeSayCounter.textContent = `第 ${seeSayIndex + 1} / ${total} 个（已会 ${learnedInPack}）`;
    els.seeSayBar.style.width = `${Math.round(((seeSayIndex + 1) / total) * 100)}%`;
  }

  function renderSeeSayCard(autoSpeak) {
    const items = currentLesson.items || [];
    if (!items.length) return;
    if (seeSayIndex >= items.length) seeSayIndex = 0;
    if (seeSayIndex < 0) seeSayIndex = items.length - 1;
    seeSayAttempts = 0;
    els.btnPlayMyVoice.classList.add('hidden');

    const item = items[seeSayIndex];
    els.seeSayMedia.innerHTML = Art.renderMedia(item);
    els.seeSayEn.textContent = item.en;
    els.seeSayZh.textContent = item.zh;
    els.seeSayWordWrap.classList.toggle('hidden', !settings.showWord);
    els.seeSayFeedback.textContent = `按一下红色大话筒，跟着念：${item.en}（${item.zh}）`;
    updateSeeSayProgress();

    if (autoSpeak) {
      speakCurrentSeeSayCard();
    }
  }

  function speakCurrentSeeSayCard(slow) {
    const item = currentLesson.items[seeSayIndex];
    if (!item) return;
    const ratio = settings.ratio || 'enlightenment';
    const guide = (item.guide && item.guide[ratio]) || (item.guide && item.guide.enlightenment) || {
      zh: `哇，你看，这是${item.zh}呀，来跟我一起念吧`,
      en: `${item.en}! ${item.en}!`
    };
    sayBilingual(guide.zh, guide.en, {
      slow: !!slow,
      zhAudio: `audio/zh/${item.id}.mp3`,
      enAudio: `audio/en/${item.id}.mp3`,
      onEnd: () => {
        if (settings.autoListen && currentMode === 'see-say') {
          startSeeSayListen();
        }
      }
    });
  }

  function celebrateSeeSayItem(customFeedback, customZhAudio) {
    const item = currentLesson.items[seeSayIndex];
    els.seeSayCard.classList.remove('celebrate-pulse');
    void els.seeSayCard.offsetWidth;
    els.seeSayCard.classList.add('celebrate-pulse');
    els.seeSayFeedback.textContent = customFeedback || `太棒啦！学会了 ${item.zh}（${item.en}）！★ +1`;
    rewardChild(1, item.id);
    updateSeeSayProgress();

    sayBilingual(`太棒啦，${item.zh}读得真好听！`, `${item.en}!`, {
      forceOrder: 'en-first',
      enAudio: `audio/en_short/${item.id}.mp3`,
      zhAudio: customZhAudio || randomPraiseAudio()
    });
  }

  function startSeeSayListen() {
    if (Speech.isRecording()) {
      Speech.stopRecordingSession();
      return;
    }

    const item = currentLesson.items[seeSayIndex];
    if (!item) return;

    Speech.startRecordingSession({
      lang: 'en-US',
      onStart: () => {
        els.btnSeeSayMic.classList.add('listening');
        els.seeSayFeedback.textContent = `正在录入语音……请说出 ${item.en}（再点一下结束）`;
      },
      onVolume: (level, elapsedSec) => {
        updateMicWaveVisual(els.btnSeeSayMic, els.seeSayMicLabel, level, elapsedSec);
      },
      onInterim: (text) => {
        if (text) els.seeSayFeedback.textContent = `实时识别中：“${text}”`;
      },
      onPermissionDenied: (msg) => {
        resetMicButtonVisual(els.btnSeeSayMic, els.seeSayMicLabel, '按一下开始说话');
        els.seeSayFeedback.textContent = msg;
      },
      onComplete: (res) => {
        resetMicButtonVisual(els.btnSeeSayMic, els.seeSayMicLabel, '按一下开始说话');

        if (res.audioUrl) {
          lastSeeSayRecordingUrl = res.audioUrl;
          els.btnPlayMyVoice.classList.remove('hidden');
        }

        const candidates = [res.transcript].concat(res.alternatives || []);
        const accepted = (item.accepted || []).concat([item.en.toLowerCase()]);
        const matched = candidates.some((t) => Speech.isFuzzyMatch(t, accepted));

        if (matched) {
          celebrateSeeSayItem(`识别成功：「${res.transcript}」！太棒啦 ★ +1`);
        } else if (res.transcript && res.transcript.length > 0) {
          seeSayAttempts++;
          if (seeSayAttempts >= 2) {
            celebrateSeeSayItem(`勇敢开口超棒（听到「${res.transcript}」）！再听一遍标准音 ★ +1`);
          } else {
            Avatar.setState('encouraging');
            SFX.gentleNudge();
            els.seeSayFeedback.textContent = `听到「${res.transcript}」，声音真勇敢！再慢慢跟读一次 ${item.en}`;
            sayBilingual('没关系呀，声音很勇敢，我们再慢慢跟着念一遍吧', `${item.en}!`, {
              slow: true,
              zhAudio: 'audio/common/encourage_1.mp3',
              enAudio: `audio/en/${item.id}.mp3`
            });
          }
        } else if (res.hasRealVoice) {
          // 真实录到了孩子清晰的人声（如在手机微信/Safari等不支持 STT 的浏览器里）
          const sec = (res.voicedMs / 1000).toFixed(1);
          celebrateSeeSayItem(
            `已录到你清晰的声音（${sec}秒）！点「▶ 回放我的声音」对比听听看 ★ +1`,
            'audio/common/recorded_ok_zh.mp3'
          );
        } else {
          Avatar.setState('encouraging');
          SFX.gentleNudge();
          els.seeSayFeedback.textContent = '刚刚录音里没听到声音哦，靠近手机大声再试一次吧！';
          sayBilingual('刚刚好像没录到声音哦，靠近手机大声再说一遍吧', `${item.en}!`, {
            zhAudio: 'audio/common/recorded_silent_zh.mp3',
            enAudio: `audio/en_short/${item.id}.mp3`
          });
        }
      }
    });
  }

  // ================= 模式 2：听音寻宝（3选1 + 三明治中英同步） =================
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startListenGame() {
    listenQueue = shuffle(currentLesson.items || []);
    listenIndex = 0;
    loadListenRound();
  }

  function loadListenRound() {
    if (!listenQueue.length) return;
    if (listenIndex >= listenQueue.length) {
      SFX.celebrate();
      Avatar.setState('celebrating');
      launchConfetti();
      els.listenPromptPill.textContent = '太棒啦！全部寻宝通关！再来一轮！';
      sayBilingual('哇塞，你把这一组的宝贝全找出来啦，太厉害了！', 'Good job! Super star!', {
        zhAudio: 'audio/common/listen_win_zh.mp3',
        enAudio: 'audio/common/listen_win_en.mp3'
      });
      listenIndex = 0;
      listenQueue = shuffle(currentLesson.items || []);
    }

    listenTarget = listenQueue[listenIndex];
    listenMisses = 0;
    listenAnswered = false;
    els.btnListenNext.classList.add('hidden');
    els.listenRoundInfo.textContent = `第 ${listenIndex + 1} / ${listenQueue.length} 关`;

    const distractors = shuffle(currentLesson.items.filter((x) => x.id !== listenTarget.id)).slice(0, 2);
    listenOptions = shuffle([listenTarget].concat(distractors));

    els.treasureGrid.innerHTML = '';
    listenOptions.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'treasure-option';
      btn.setAttribute('data-item-id', opt.id);
      btn.innerHTML = `
        <div class="opt-media">${Art.renderMedia(opt, 'anim-float')}</div>
        <div class="opt-label">${settings.showWord ? `${opt.en} · ${opt.zh}` : ''}</div>
      `;
      btn.addEventListener('click', () => handleListenChoice(opt, btn));
      els.treasureGrid.appendChild(btn);
    });

    const promptZh = `小朋友，快找找${listenTarget.zh}藏在哪里呀`;
    els.listenPromptPill.textContent = `找一找：${listenTarget.en}（${listenTarget.zh}）`;
    sayBilingual(promptZh, `${listenTarget.en}!`, {
      sandwich: true,
      zhAudio: `audio/zh_find/${listenTarget.id}.mp3`,
      enAudio: `audio/en_short/${listenTarget.id}.mp3`
    });
  }

  function handleListenChoice(chosen, btnEl) {
    if (listenAnswered) return;
    if (chosen.id === listenTarget.id) {
      listenAnswered = true;
      btnEl.classList.add('is-correct');
      els.btnListenNext.classList.remove('hidden');
      rewardChild(1, listenTarget.id);
      els.listenPromptPill.textContent = `找对啦！${listenTarget.zh}就是 ${listenTarget.en}！★ +1`;
      sayBilingual(`哇，太棒啦，找对${listenTarget.zh}啦！`, `${listenTarget.en}!`, {
        forceOrder: 'en-first',
        enAudio: `audio/en_short/${listenTarget.id}.mp3`,
        zhAudio: randomPraiseAudio()
      });
    } else {
      listenMisses++;
      SFX.gentleNudge();
      Avatar.setState('encouraging');
      btnEl.classList.remove('is-gentle-nudge');
      void btnEl.offsetWidth;
      btnEl.classList.add('is-gentle-nudge');

      sayBilingual(
        `哈哈点错没关系呀，这是${chosen.zh}，我们找找${listenTarget.zh}吧`,
        `${listenTarget.en}!`,
        {
          zhAudio: 'audio/common/encourage_3.mp3',
          enAudio: `audio/en_short/${listenTarget.id}.mp3`
        }
      );

      if (listenMisses >= 2) {
        const correctBtn = els.treasureGrid.querySelector(`[data-item-id="${listenTarget.id}"]`);
        if (correctBtn) correctBtn.classList.add('is-hint-glow');
      }
    }
  }

  // ================= 模式 3：生活小剧场（5幕中英同步真人感配音） =================
  function startRoleplay() {
    roleplayStep = 0;
    roleplayDone = false;
    els.btnRoleplayRestart.classList.add('hidden');
    renderRoleplayStep();
  }

  function renderRoleplayStep() {
    const rp = currentLesson.roleplay;
    if (!rp || !rp.steps || !rp.steps.length) {
      els.roleplaySceneTitle.textContent = '森林小剧场';
      els.roleplaySceneBox.innerHTML = '<div class="scene-line-zh">这个自定义主题还没有编写小剧场剧本哦！</div>';
      els.roleplayChoices.innerHTML = '';
      return;
    }

    els.roleplaySceneTitle.textContent = rp.title || '生活小剧场';
    const stepData = rp.steps[roleplayStep];
    els.roleplayStepInfo.textContent = `第 ${roleplayStep + 1} / ${rp.steps.length} 幕`;

    els.roleplaySceneBox.innerHTML = `
      <div class="scene-line-zh">${stepData.promptZh}</div>
      <div class="scene-line-en">${stepData.promptEn}</div>
    `;

    els.roleplayChoices.innerHTML = '';
    stepData.choices.forEach((choice, ci) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'roleplay-choice-card';
      card.innerHTML = `
        <div class="opt-media">${Art.renderMedia(choice, 'anim-bounce')}</div>
        <div class="choice-en">${choice.labelEn}</div>
        <div class="choice-zh">${choice.labelZh}</div>
      `;
      card.addEventListener('click', () => handleRoleplaySelection(choice, ci));
      els.roleplayChoices.appendChild(card);
    });

    sayBilingual(stepData.promptZh, stepData.promptEn, {
      zhAudio: `audio/rp/${currentLesson.id}_${roleplayStep}_zh.mp3`,
      enAudio: `audio/rp/${currentLesson.id}_${roleplayStep}_en.mp3`
    });
  }

  function handleRoleplaySelection(choice, choiceIdx) {
    if (roleplayDone) return;
    SFX.pop();
    const rp = currentLesson.roleplay;
    const isLast = roleplayStep >= rp.steps.length - 1;
    const ci = typeof choiceIdx === 'number' ? choiceIdx : 0;

    els.roleplaySceneBox.innerHTML = `
      <div class="scene-line-en">${choice.replyEn}</div>
      <div class="scene-line-zh">${choice.replyZh}</div>
    `;

    const audioOpts = {
      forceOrder: 'en-first',
      enAudio: `audio/rp/${currentLesson.id}_${roleplayStep}_c${ci}_en.mp3`,
      zhAudio: `audio/rp/${currentLesson.id}_${roleplayStep}_c${ci}_zh.mp3`
    };

    if (isLast) {
      roleplayDone = true;
      rewardChild(2);
      SFX.celebrate();
      els.btnRoleplayRestart.classList.remove('hidden');
      sayBilingual(choice.replyZh, choice.replyEn, audioOpts);
    } else {
      Avatar.setState('celebrating');
      audioOpts.onEnd = () => {
        setTimeout(() => {
          if (currentMode === 'roleplay' && !roleplayDone) {
            roleplayStep++;
            renderRoleplayStep();
          }
        }, 500);
      };
      sayBilingual(choice.replyZh, choice.replyEn, audioOpts);
    }
  }

  function startRoleplayListen() {
    const rp = currentLesson.roleplay;
    if (!rp || !rp.steps || roleplayDone) return;
    const stepData = rp.steps[roleplayStep];
    if (!stepData) return;

    if (Speech.isRecording()) {
      Speech.stopRecordingSession();
      return;
    }

    Speech.startRecordingSession({
      lang: 'zh-CN',
      onStart: () => {
        els.btnRoleplayMic.classList.add('listening');
      },
      onVolume: (level, elapsedSec) => {
        updateMicWaveVisual(els.btnRoleplayMic, els.roleplayMicLabel, level, elapsedSec);
      },
      onPermissionDenied: (msg) => {
        resetMicButtonVisual(els.btnRoleplayMic, els.roleplayMicLabel, '按一下语音演出');
        setBubble(stepData.promptEn, msg);
      },
      onComplete: (res) => {
        resetMicButtonVisual(els.btnRoleplayMic, els.roleplayMicLabel, '按一下语音演出');
        const candidates = [res.transcript].concat(res.alternatives || []);
        const hitIdx = stepData.choices.findIndex((c) =>
          candidates.some((t) => Speech.isFuzzyMatch(t, (c.accepted || []).concat([c.labelEn, c.labelZh])))
        );
        if (hitIdx >= 0) {
          handleRoleplaySelection(stepData.choices[hitIdx], hitIdx);
        } else if (res.transcript || res.hasRealVoice) {
          handleRoleplaySelection(stepData.choices[0], 0);
        } else {
          Avatar.setState('encouraging');
          sayBilingual('刚刚好像没录到声音哦，大声再说一次，或者直接点上面的图片吧！', stepData.promptEn, {
            zhAudio: 'audio/common/recorded_silent_zh.mp3',
            enAudio: `audio/rp/${currentLesson.id}_${roleplayStep}_en.mp3`
          });
        }
      }
    });
  }

  // ================= 模式 4：自由聊 & 摄像头看物 =================
  function appendChatMsg(role, enText, zhText) {
    const div = document.createElement('div');
    div.className = `chat-msg ${role}`;
    if (role === 'kid') {
      div.textContent = enText;
    } else {
      div.innerHTML = `<div class="msg-zh">${zhText}</div><div class="msg-en">${enText}</div>`;
    }
    els.chatLog.appendChild(div);
    els.chatLog.scrollTop = els.chatLog.scrollHeight;
  }

  function initFreeChatView() {
    if (!els.chatLog.children.length) {
      const buddy = Avatar.getBuddyInfo(settings.buddy);
      appendChatMsg('buddy', buddy.greetingEn, buddy.greetingZh);
      sayBilingual(buddy.greetingZh, buddy.greetingEn, {
        zhAudio: `audio/common/${settings.buddy}_hello_zh.mp3`,
        enAudio: `audio/common/${settings.buddy}_hello_en.mp3`
      });
    }
    renderCameraColorSwatches();
  }

  function renderCameraColorSwatches() {
    if (els.cameraColorPicks.children.length) return;
    FreeChat.CAMERA_COLORS.forEach((c) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'color-swatch-btn';
      btn.style.background = c.hex;
      btn.title = c.en;
      btn.addEventListener('click', () => {
        SFX.pop();
        appendChatMsg('buddy', c.en, c.zh);
        sayBilingual(c.zh, c.en, {
          zhAudio: `audio/zh/${c.id}.mp3`,
          enAudio: `audio/en/${c.id}.mp3`
        });
        rewardChild(1);
      });
      els.cameraColorPicks.appendChild(btn);
    });
  }

  function toggleCamera() {
    if (!els.cameraPanel.classList.contains('hidden')) {
      closeCamera();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      els.chatFeedback.textContent = '当前浏览器暂不支持开启摄像头，请用手机自带 Safari / Chrome 打开！';
      return;
    }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false })
      .then((stream) => {
        cameraStream = stream;
        els.cameraVideo.srcObject = stream;
        els.cameraPanel.classList.remove('hidden');
        const msgZh = '哇，把你的玩具或者水果举到镜头前给我看看吧，点一下它的颜色哦！';
        const msgEn = 'Show me! What color?';
        appendChatMsg('buddy', msgEn, msgZh);
        sayBilingual(msgZh, msgEn, { zhAudio: 'audio/common/camera_zh.mp3' });
      })
      .catch(() => {
        els.chatFeedback.textContent = '未开启摄像头权限，没关系，点上面话题小按钮继续聊吧！';
      });
  }

  function closeCamera() {
    if (cameraStream) {
      cameraStream.getTracks().forEach((t) => t.stop());
      cameraStream = null;
    }
    els.cameraVideo.srcObject = null;
    els.cameraPanel.classList.add('hidden');
  }

  function startFreeChatListen() {
    if (Speech.isRecording()) {
      Speech.stopRecordingSession();
      return;
    }

    Speech.startRecordingSession({
      lang: 'zh-CN', // 中文识别模式同时支持中文词和常见英文单词（apple/cat/car/hello）
      onStart: () => {
        els.btnChatMic.classList.add('listening');
        els.chatFeedback.textContent = '正在录入语音……说完停顿一下或再点一次结束';
      },
      onVolume: (level, elapsedSec) => {
        updateMicWaveVisual(els.btnChatMic, els.chatMicLabel, level, elapsedSec);
      },
      onInterim: (t) => {
        if (t) els.chatFeedback.textContent = `实时识别中：“${t}”`;
      },
      onPermissionDenied: (msg) => {
        resetMicButtonVisual(els.btnChatMic, els.chatMicLabel, '按一下开始说话');
        els.chatFeedback.textContent = msg;
      },
      onComplete: (res) => {
        resetMicButtonVisual(els.btnChatMic, els.chatMicLabel, '按一下开始说话');

        if (res.audioUrl) {
          lastChatRecordingUrl = res.audioUrl;
          els.btnChatPlayMyVoice.classList.remove('hidden');
        }

        const clean = (res.transcript || '').trim();
        if (clean) {
          els.chatFeedback.textContent = `我听到啦：「${clean}」`;
          appendChatMsg('kid', `🗣️ ${clean}`, '');
          const reply = FreeChat.generateReply(clean);
          appendChatMsg('buddy', reply.en, reply.zh);

          // 如果命中了 76 词库之一，直接播放该词真人神经配音
          const matchedItemId = reply.itemId || '';
          sayBilingual(reply.zh, reply.en, {
            zhAudio: matchedItemId ? `audio/zh/${matchedItemId}.mp3` : randomPraiseAudio(),
            enAudio: matchedItemId ? `audio/en/${matchedItemId}.mp3` : ''
          });
          if (reply.matched) rewardChild(1, matchedItemId || undefined);
        } else if (res.hasRealVoice) {
          const sec = (res.voicedMs / 1000).toFixed(1);
          els.chatFeedback.textContent = `已录到清晰语音（${sec}秒），可点「▶ 回放我的声音」听听看！`;
          appendChatMsg('kid', `🎤 语音消息（${sec}秒）`, '');
          // 随机挑一个当前课程里的词带孩子互动
          const items = currentLesson.items || [];
          const pick = items[Math.floor(Math.random() * items.length)];
          const zhMsg = pick ? `录到你响亮的声音啦！顺便跟我读一遍${pick.zh}吧：` : '录到你响亮的声音啦，真勇敢！';
          const enMsg = pick ? `${pick.en}! ${pick.en}!` : 'Good job!';
          appendChatMsg('buddy', enMsg, zhMsg);
          sayBilingual(zhMsg, enMsg, {
            zhAudio: 'audio/common/recorded_ok_zh.mp3',
            enAudio: pick ? `audio/en/${pick.id}.mp3` : ''
          });
          rewardChild(1);
        } else {
          els.chatFeedback.textContent = '刚刚录音里没有声音哦，靠近手机大声再说一次吧！';
          sayBilingual('刚刚好像没录到声音哦，靠近手机大声再说一遍吧', '', {
            zhAudio: 'audio/common/recorded_silent_zh.mp3'
          });
        }
      }
    });
  }

  // ================= 贴纸墙、家长锁与设置抽屉 =================
  function openStickerModal() {
    SFX.pop();
    const prog = Storage.getProgress();
    const allItems = [];
    lessons.forEach((pack) => {
      (pack.items || []).forEach((it) => allItems.push(it));
    });
    const unlockedCount = allItems.filter((it) => prog.learnedIds.includes(it.id)).length;
    if (els.stickersSummary) {
      els.stickersSummary.textContent = `已点亮 ${unlockedCount} / ${allItems.length} 枚森林贴纸！点已点亮的贴纸可以再听读音哦！`;
    }
    els.stickerGrid.innerHTML = '';
    allItems.forEach((item) => {
      const unlocked = prog.learnedIds.includes(item.id);
      const tile = document.createElement('div');
      tile.className = 'sticker-tile' + (unlocked ? '' : ' locked');
      tile.innerHTML = `
        <div class="st-art">${Art.renderMedia(item, '')}</div>
        <div class="st-name">${unlocked ? `${item.en} ${item.zh}` : '未解锁'}</div>
      `;
      if (unlocked) {
        tile.addEventListener('click', () => {
          SFX.pop();
          Speech.speakSegments([
            { lang: 'zh', text: item.zh, audio: `audio/zh/${item.id}.mp3` },
            { lang: 'en', text: item.en, audio: `audio/en/${item.id}.mp3` }
          ]);
        });
      }
      els.stickerGrid.appendChild(tile);
    });
    els.modalStickers.classList.remove('hidden');
  }

  function openParentGate() {
    const a = 4 + Math.floor(Math.random() * 5);
    const b = 3 + Math.floor(Math.random() * 6);
    const ans = a * b;
    const wrong1 = ans + (Math.random() > 0.5 ? 2 : -2);
    const wrong2 = ans + (Math.random() > 0.5 ? 5 : -3);
    const opts = shuffle([ans, wrong1, wrong2]);

    els.gateQuestion.textContent = `${a} × ${b} = ?`;
    els.gateOptions.innerHTML = '';
    opts.forEach((val) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gate-opt-btn';
      btn.textContent = String(val);
      btn.addEventListener('click', () => {
        if (val === ans) {
          els.modalParentGate.classList.add('hidden');
          openParentModal();
        } else {
          SFX.gentleNudge();
          openParentGate();
        }
      });
      els.gateOptions.appendChild(btn);
    });
    els.modalParentGate.classList.remove('hidden');
  }

  function populateVoiceSelectors() {
    const allVoices = Speech.getVoices();
    const zhVoices = allVoices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('zh'));
    const enVoices = allVoices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'));

    function fill(selectEl, list, selectedURI) {
      selectEl.innerHTML = '<option value="">内置真人感 AI 童趣配音（推荐）</option>';
      list.forEach((v) => {
        const opt = document.createElement('option');
        opt.value = v.voiceURI;
        opt.textContent = `系统音色：${v.name} (${v.lang})`;
        if (v.voiceURI === selectedURI) opt.selected = true;
        selectEl.appendChild(opt);
      });
    }

    fill(els.selectZhVoice, zhVoices, settings.zhVoiceURI);
    fill(els.selectEnVoice, enVoices, settings.enVoiceURI);
  }

  function openParentModal() {
    settings = Storage.getSettings();
    progress = Storage.getProgress();
    populateVoiceSelectors();

    const radio = document.querySelector(`input[name="ratio"][value="${settings.ratio}"]`);
    if (radio) radio.checked = true;

    els.rangeEnRate.value = settings.enRate;
    els.valEnRate.textContent = `${Number(settings.enRate).toFixed(2)}x`;
    els.rangePitch.value = settings.pitch;
    els.valPitch.textContent = Number(settings.pitch).toFixed(2);

    els.chkShowWord.checked = !!settings.showWord;
    els.chkAutoListen.checked = !!settings.autoListen;
    els.chkSfx.checked = !!settings.sfxEnabled;
    els.selectTimerLimit.value = String(settings.timerLimitMinutes);

    els.sttSupportHint.textContent = Speech.hasSTT
      ? '当前浏览器支持实时录音 + 语音转文字识别'
      : '当前浏览器支持实时麦克风录音与音量波形回放（暂不支持自动转文字）';

    const totalWords = lessons.reduce((acc, p) => acc + (p.items ? p.items.length : 0), 0);
    els.parentStats.innerHTML = `
      <span>⭐ 累计星星：${progress.stars} 颗</span>
      <span>📚 已点亮词汇：${progress.learnedIds.length} / ${totalWords} 个</span>
      <span>📦 自定义课程包：${Storage.getCustomLessons().length} 个</span>
    `;

    els.modalParent.classList.remove('hidden');
  }

  function startEyeRestTimer(minutesOverride) {
    if (restTimerHandle) clearTimeout(restTimerHandle);
    const mins = typeof minutesOverride === 'number' ? minutesOverride : Number(settings.timerLimitMinutes || 0);
    if (!mins || mins <= 0) return;

    restTimerHandle = setTimeout(() => {
      Speech.stopRecordingSession();
      const buddy = Avatar.getBuddyInfo(settings.buddy);
      els.restMessage.textContent = `${buddy.name}提醒你：已经玩了 ${mins} 分钟啦！眼睛需要看看远处休息一下，明天再来奇趣森林玩吧！`;
      els.modalRest.classList.remove('hidden');
      sayBilingual(els.restMessage.textContent, 'Bye-bye!', { zhAudio: 'audio/common/rest_zh.mp3' });
    }, mins * 60 * 1000);
  }

  function handleLessonImport(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!parsed.id || !parsed.title || !Array.isArray(parsed.items) || !parsed.items.length) {
          alert('JSON 格式不完整，至少需要包含 id、title 和 items 数组。');
          return;
        }
        Storage.addCustomLesson(parsed);
        populateLessonSelect();
        currentLesson = parsed;
        els.lessonSelect.value = parsed.id;
        seeSayIndex = 0;
        openParentModal();
        alert(`成功导入课程包「${parsed.title}」，共 ${parsed.items.length} 个词卡！`);
      } catch (err) {
        alert('JSON 解析失败，请检查文件内容是否为合法 JSON。');
      }
    };
    reader.readAsText(file, 'utf-8');
  }

  function downloadLessonTemplate() {
    const sample = {
      id: 'family-demo',
      title: '幸福一家人 · Family',
      badge: '👨‍👩‍👧',
      description: '示例自定义课程包，可按此格式修改后导入',
      items: [
        window.makeLessonCard({ id: 'mom', en: 'Mom', zh: '妈妈', cue: '温柔爱我的妈妈', shortEn: 'Love Mom!', accepted: ['mom', 'mommy'] }),
        window.makeLessonCard({ id: 'dad', en: 'Dad', zh: '爸爸', cue: '高大帅气的爸爸', shortEn: 'Love Dad!', accepted: ['dad', 'daddy'] })
      ]
    };
    sample.items[0].emoji = '👩';
    sample.items[1].emoji = '👨';
    const blob = new Blob([JSON.stringify(sample, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wonder-woods-lesson-template.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function bindEvents() {
    if (els.btnStartAdventure) {
      els.btnStartAdventure.addEventListener('click', () => {
        Speech.unlockMobileAudio();
        if (els.welcomeOverlay) els.welcomeOverlay.classList.add('hidden');
        const buddy = Avatar.getBuddyInfo(settings.buddy);
        sayBilingual(buddy.greetingZh, buddy.greetingEn, {
          zhAudio: `audio/common/${settings.buddy}_hello_zh.mp3`,
          enAudio: `audio/common/${settings.buddy}_hello_en.mp3`,
          onEnd: () => {
            if (currentMode === 'see-say') {
              setTimeout(() => speakCurrentSeeSayCard(false), 300);
            }
          }
        });
      });
    }

    els.btnSwitchBuddy.addEventListener('click', switchBuddy);
    els.lessonSelect.addEventListener('change', (e) => {
      const picked = lessons.find((l) => l.id === e.target.value);
      if (picked) {
        SFX.pop();
        currentLesson = picked;
        seeSayIndex = 0;
        switchMode(currentMode);
      }
    });

    els.btnStickers.addEventListener('click', openStickerModal);
    els.btnParentLock.addEventListener('click', openParentGate);

    els.modeTabs.forEach((tab) => {
      tab.addEventListener('click', () => switchMode(tab.getAttribute('data-mode')));
    });

    els.btnReplayVoice.addEventListener('click', () => { SFX.pop(); Speech.replayLast(false); });
    els.btnSlowVoice.addEventListener('click', () => { SFX.pop(); Speech.replayLast(true); });

    // 看图开口
    els.seeSayCard.addEventListener('click', () => { SFX.pop(); speakCurrentSeeSayCard(false); });
    els.btnPrevCard.addEventListener('click', () => { SFX.pop(); seeSayIndex--; renderSeeSayCard(true); });
    els.btnNextCard.addEventListener('click', () => { SFX.pop(); seeSayIndex++; renderSeeSayCard(true); });
    els.btnRandomCard.addEventListener('click', () => {
      SFX.pop();
      const len = currentLesson.items.length;
      if (len > 1) {
        let next = Math.floor(Math.random() * len);
        if (next === seeSayIndex) next = (next + 1) % len;
        seeSayIndex = next;
      }
      renderSeeSayCard(true);
    });
    els.btnSeeSayMic.addEventListener('click', startSeeSayListen);
    els.btnPlayMyVoice.addEventListener('click', () => {
      playMyRecordingWithFeedback(els.btnPlayMyVoice, lastSeeSayRecordingUrl);
    });
    els.btnSeeSayDone.addEventListener('click', () => celebrateSeeSayItem());

    // 听音寻宝
    els.btnListenRepeat.addEventListener('click', () => { SFX.pop(); Speech.replayLast(false); });
    els.btnListenNext.addEventListener('click', () => { SFX.pop(); listenIndex++; loadListenRound(); });

    // 小剧场
    els.btnRoleplayMic.addEventListener('click', startRoleplayListen);
    els.btnRoleplayRestart.addEventListener('click', () => { SFX.pop(); startRoleplay(); });

    // 自由聊与看物
    els.chatQuickTopics.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-topic]');
      if (!btn) return;
      SFX.pop();
      const topicKey = btn.getAttribute('data-topic');
      const reply = FreeChat.getTopicReply(topicKey);
      appendChatMsg('buddy', reply.en, reply.zh);
      sayBilingual(reply.zh, reply.en, {
        zhAudio: `audio/chat/${topicKey}_zh.mp3`,
        enAudio: `audio/chat/${topicKey}_en.mp3`
      });
    });
    els.btnChatMic.addEventListener('click', startFreeChatListen);
    els.btnChatPlayMyVoice.addEventListener('click', () => {
      playMyRecordingWithFeedback(els.btnChatPlayMyVoice, lastChatRecordingUrl);
    });
    els.btnToggleCamera.addEventListener('click', toggleCamera);
    els.btnCloseCamera.addEventListener('click', closeCamera);

    // 关闭弹窗
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-close-modal');
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
      });
    });

    // 家长设置变更
    document.querySelectorAll('input[name="ratio"]').forEach((r) => {
      r.addEventListener('change', (e) => {
        settings = Storage.saveSettings({ ratio: e.target.value });
      });
    });
    els.selectZhVoice.addEventListener('change', (e) => {
      settings = Storage.saveSettings({ zhVoiceURI: e.target.value });
    });
    els.selectEnVoice.addEventListener('change', (e) => {
      settings = Storage.saveSettings({ enVoiceURI: e.target.value });
    });
    els.rangeEnRate.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      els.valEnRate.textContent = `${v.toFixed(2)}x`;
      settings = Storage.saveSettings({ enRate: v });
    });
    els.rangePitch.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      els.valPitch.textContent = v.toFixed(2);
      settings = Storage.saveSettings({ pitch: v });
    });
    els.btnTestVoice.addEventListener('click', () => {
      Speech.speakSegments([
        { lang: 'zh', text: '这是红红脆脆的苹果，跟我一起读', audio: 'audio/zh/apple.mp3' },
        { lang: 'en', text: 'Apple. Apple.', audio: 'audio/en/apple.mp3' }
      ]);
    });
    els.chkShowWord.addEventListener('change', (e) => {
      settings = Storage.saveSettings({ showWord: e.target.checked });
      els.seeSayWordWrap.classList.toggle('hidden', !settings.showWord);
    });
    els.chkAutoListen.addEventListener('change', (e) => {
      settings = Storage.saveSettings({ autoListen: e.target.checked });
    });
    els.chkSfx.addEventListener('change', (e) => {
      settings = Storage.saveSettings({ sfxEnabled: e.target.checked });
    });
    els.selectTimerLimit.addEventListener('change', (e) => {
      const mins = Number(e.target.value);
      settings = Storage.saveSettings({ timerLimitMinutes: mins });
      startEyeRestTimer(mins);
    });
    els.inputImportLesson.addEventListener('change', (e) => {
      handleLessonImport(e.target.files && e.target.files[0]);
      e.target.value = '';
    });
    els.btnDownloadTemplate.addEventListener('click', downloadLessonTemplate);
    els.btnClearCustomLessons.addEventListener('click', () => {
      if (confirm('确定清空所有导入的自定义课程包吗？内置六套课程不受影响。')) {
        Storage.clearCustomLessons();
        populateLessonSelect();
        openParentModal();
      }
    });
    els.btnResetProgress.addEventListener('click', () => {
      if (confirm('确定重置星星数量和贴纸点亮记录吗？')) {
        Storage.resetProgress();
        updateStarsUI();
        updateSeeSayProgress();
        openParentModal();
      }
    });
    els.btnRestContinue.addEventListener('click', () => {
      els.modalRest.classList.add('hidden');
      startEyeRestTimer(5);
    });

    Speech.onVoicesReady(populateVoiceSelectors);
  }

  function init() {
    initGlobalTactileFeedback();
    Avatar.init(settings.buddy);
    renderBuddyBadge();
    populateLessonSelect();
    updateStarsUI();
    bindEvents();
    renderSeeSayCard(false);
    startEyeRestTimer();

    const buddy = Avatar.getBuddyInfo(settings.buddy);
    setBubble(buddy.greetingEn, buddy.greetingZh);

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  init();
})();
