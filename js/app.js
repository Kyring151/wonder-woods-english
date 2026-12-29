// 奇趣森林英语启蒙 · 主应用控制器（统一温暖女声 + 按住说话自动回放判定 + 无图听音寻宝 + 剧场跟读通关 + 音乐童谣自由聊）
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
  let roleplaySelected = null; // { choice, ci } 必须先选再读出来识别才算过关

  let cameraStream = null;
  let restTimerHandle = null;
  let pendingTimers = [];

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
    roleplayFeedback: document.getElementById('roleplay-feedback'),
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
    rangeEnRate: document.getElementById('range-en-rate'),
    valEnRate: document.getElementById('val-en-rate'),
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

  function later(fn, ms) {
    const id = setTimeout(() => {
      pendingTimers = pendingTimers.filter((t) => t !== id);
      fn();
    }, ms);
    pendingTimers.push(id);
    return id;
  }

  function clearPendingTimers() {
    pendingTimers.forEach((id) => clearTimeout(id));
    pendingTimers = [];
  }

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

  function sayBilingual(zhText, enText, options) {
    const opts = options || {};
    setBubble(enText, zhText);
    const ratio = settings.ratio || 'enlightenment';
    const segs = [];

    const zhSeg = (zhText || opts.zhAudio) ? { lang: 'zh', text: zhText || '', audio: opts.zhAudio || '' } : null;
    const enSeg = (enText || opts.enAudio) ? { lang: 'en', text: enText || '', audio: opts.enAudio || '' } : null;

    if (opts.forceOrder === 'en-first') {
      if (enSeg) segs.push(enSeg);
      if (zhSeg && ratio !== 'immersion') segs.push(zhSeg);
    } else {
      if (zhSeg && (ratio !== 'immersion' || opts.alwaysIncludeZh)) segs.push(zhSeg);
      if (enSeg) segs.push(enSeg);
    }

    Speech.speakSegments(segs, opts);
  }

  // 原地五圆点随真实麦克风音量轻微脉动
  function updateMicWaveVisual(btnEl, level) {
    const dots = btnEl.querySelectorAll('.mic-wave-bars i');
    const boost = 1 + Math.min(0.65, level * 0.85);
    dots.forEach((dot, i) => {
      const weight = i === 2 ? 1.15 : (i === 1 || i === 3 ? 1.05 : 0.95);
      const px = Math.round(10 * boost * weight);
      dot.style.width = `${px}px`;
      dot.style.height = `${px}px`;
    });
  }

  function resetMicButtonVisual(btnEl, labelEl, idleText) {
    btnEl.classList.remove('listening');
    if (idleText) labelEl.textContent = idleText;
    btnEl.querySelectorAll('.mic-wave-bars i').forEach((d) => {
      d.style.width = '11px';
      d.style.height = '11px';
    });
  }

  // 通用按住说话绑定器（完美兼容手机触控 + 桌面鼠标，屏蔽长按系统菜单）
  function bindHoldToTalk(btnEl, startFn) {
    let held = false;

    btnEl.addEventListener('contextmenu', (e) => e.preventDefault());

    btnEl.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (held) return;
      held = true;
      try { btnEl.setPointerCapture(e.pointerId); } catch (err) {}
      startFn(() => held);
    });

    function endHold() {
      if (!held) return;
      held = false;
      if (Speech.isRecording()) {
        Speech.stopRecordingSession();
      }
    }

    btnEl.addEventListener('pointerup', endHold);
    btnEl.addEventListener('pointercancel', endHold);
    btnEl.addEventListener('lostpointercapture', endHold);
  }

  // 全站按钮实体触感引擎
  function initGlobalTactileFeedback() {
    const selector = 'button, .picture-card, .treasure-option, .roleplay-choice-card, .sticker-tile, .topic-chip';

    document.addEventListener('pointerdown', (e) => {
      const target = e.target.closest(selector);
      if (!target || target.disabled) return;

      target.classList.add('is-pressed');
      target._pressTime = Date.now();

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

      if (navigator.vibrate) {
        try { navigator.vibrate(14); } catch (err) {}
      }
      if (SFX && SFX.tap && !target.classList.contains('hold-mic-btn')) {
        SFX.tap();
      }
    }, { passive: true });

    function releasePressed() {
      document.querySelectorAll('.is-pressed').forEach((el) => {
        const elapsed = Date.now() - (el._pressTime || 0);
        const wait = Math.max(0, 125 - elapsed);
        setTimeout(() => el.classList.remove('is-pressed'), wait);
      });
    }

    document.addEventListener('pointerup', releasePressed, { passive: true });
    document.addEventListener('pointercancel', releasePressed, { passive: true });
  }

  function playMyRecordingWithFeedback(btnEl, url, onEndCb) {
    if (!url) {
      if (onEndCb) onEndCb();
      return;
    }
    Speech.playRecordedBlobUrl(url, {
      onStart: () => {
        if (btnEl) {
          btnEl.classList.add('is-playing');
          btnEl.textContent = '🔊 正在回放...';
        }
      },
      onEnd: () => {
        if (btnEl) {
          btnEl.classList.remove('is-playing');
          btnEl.textContent = '▶ 再听我的录音';
        }
        if (onEndCb) onEndCb();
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
    later(() => {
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
    clearPendingTimers();
    const nextBuddy = settings.buddy === 'pip' ? 'milo' : 'pip';
    const info = Avatar.getBuddyInfo(nextBuddy);
    settings = Storage.saveSettings({ buddy: nextBuddy });
    Avatar.setBuddy(nextBuddy);
    renderBuddyBadge();
    sayBilingual(info.greetingZh, info.greetingEn, {
      zhAudio: `audio/common/${nextBuddy}_hello_zh.mp3`,
      enAudio: `audio/common/${nextBuddy}_hello_en.mp3`
    });
  }

  function switchMode(mode) {
    clearPendingTimers();
    Speech.cancelRecordingSession();
    Speech.stopSpeaking();
    resetMicButtonVisual(els.btnSeeSayMic, els.seeSayMicLabel, '按住说话');
    resetMicButtonVisual(els.btnRoleplayMic, els.roleplayMicLabel, '先选卡片再按住说话');
    resetMicButtonVisual(els.btnChatMic, els.chatMicLabel, '按住说话');
    els.btnRoleplayMic.classList.remove('invite-pulse');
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

  // ================= 模式 1：看图开口（按住说话 -> 0.5s自动回放 -> 0.5sAI判定 -> 正确自动跳下一卡） =================
  function updateSeeSayProgress() {
    const items = currentLesson.items || [];
    const total = items.length || 1;
    const prog = Storage.getProgress();
    const learnedInPack = items.filter((it) => prog.learnedIds.includes(it.id)).length;
    els.seeSayCounter.textContent = `第 ${seeSayIndex + 1} / ${total} 个（已会 ${learnedInPack}）`;
    els.seeSayBar.style.width = `${Math.round(((seeSayIndex + 1) / total) * 100)}%`;
  }

  function renderSeeSayCard(autoSpeak) {
    clearPendingTimers();
    const items = currentLesson.items || [];
    if (!items.length) return;
    if (seeSayIndex >= items.length) seeSayIndex = 0;
    if (seeSayIndex < 0) seeSayIndex = items.length - 1;
    els.btnPlayMyVoice.classList.add('hidden');
    resetMicButtonVisual(els.btnSeeSayMic, els.seeSayMicLabel, '按住说话');

    const item = items[seeSayIndex];
    els.seeSayMedia.innerHTML = Art.renderMedia(item);
    els.seeSayEn.textContent = item.en;
    els.seeSayZh.textContent = item.zh;
    els.seeSayWordWrap.classList.toggle('hidden', !settings.showWord);
    els.seeSayFeedback.textContent = `按住下面话筒，大声说出：${item.en}（松开自动回放判定）`;
    updateSeeSayProgress();

    if (autoSpeak) {
      speakCurrentSeeSayCard(false);
    }
  }

  function speakCurrentSeeSayCard(slow) {
    const item = currentLesson.items[seeSayIndex];
    if (!item) return;
    const ratio = settings.ratio || 'enlightenment';
    const guide = (item.guide && item.guide[ratio]) || (item.guide && item.guide.enlightenment) || {
      zh: `这是${item.zh}，跟我一起读`,
      en: `${item.en}! ${item.en}!`
    };
    sayBilingual(guide.zh, guide.en, {
      slow: !!slow,
      zhAudio: `audio/zh/${item.id}.mp3`,
      enAudio: `audio/en/${item.id}.mp3`
    });
  }

  function startSeeSayHold(isStillHeld) {
    clearPendingTimers();
    const item = currentLesson.items[seeSayIndex];
    if (!item) return;

    Speech.startRecordingSession({
      lang: 'en-US',
      isStillHeld: isStillHeld,
      onStart: () => {
        els.btnSeeSayMic.classList.add('listening');
        els.seeSayFeedback.textContent = `正在录入语音……请说出 ${item.en}，说完松手`;
      },
      onVolume: (level) => updateMicWaveVisual(els.btnSeeSayMic, level),
      onInterim: (text) => {
        if (text) els.seeSayFeedback.textContent = `正在听：“${text}”`;
      },
      onPermissionGrantedRetry: () => {
        resetMicButtonVisual(els.btnSeeSayMic, els.seeSayMicLabel, '按住说话');
        els.seeSayFeedback.textContent = '已拿到麦克风权限！现在请按住大话筒说话吧';
      },
      onPermissionDenied: (msg) => {
        resetMicButtonVisual(els.btnSeeSayMic, els.seeSayMicLabel, '按住说话');
        els.seeSayFeedback.textContent = msg;
      },
      onComplete: (res) => {
        resetMicButtonVisual(els.btnSeeSayMic, els.seeSayMicLabel, '按住说话');
        if (currentMode !== 'see-say') return;

        if (res.audioUrl) {
          lastSeeSayRecordingUrl = res.audioUrl;
          els.btnPlayMyVoice.classList.remove('hidden');
        }

        const candidates = [res.transcript].concat(res.alternatives || []);
        const accepted = (item.accepted || []).concat([item.en.toLowerCase()]);
        const sttMatched = candidates.some((t) => Speech.isFuzzyMatch(t, accepted));
        // 若浏览器支持 STT，则必须识别匹配才算正确；仅当浏览器完全不支持 STT（如微信内置）且确实录到清晰人声时按音量判定通过
        const isCorrect = res.sttSupported ? sttMatched : res.hasRealVoice;

        const runVerdict = () => {
          if (currentMode !== 'see-say') return;
          if (isCorrect) {
            els.seeSayCard.classList.remove('celebrate-pulse');
            void els.seeSayCard.offsetWidth;
            els.seeSayCard.classList.add('celebrate-pulse');
            els.seeSayFeedback.textContent = res.transcript
              ? `回答正确！「${res.transcript}」★ +1，即将进入下一张卡片…`
              : `回答正确！声音真响亮 ★ +1，即将进入下一张卡片…`;
            rewardChild(1, item.id);
            updateSeeSayProgress();

            sayBilingual('回答正确，真棒！我们来看下一个吧。', `${item.en}!`, {
              forceOrder: 'en-first',
              enAudio: `audio/en_short/${item.id}.mp3`,
              zhAudio: 'audio/common/correct_next.mp3',
              onEnd: () => {
                later(() => {
                  if (currentMode === 'see-say') {
                    seeSayIndex = (seeSayIndex + 1) % currentLesson.items.length;
                    renderSeeSayCard(true);
                  }
                }, 500);
              }
            });
          } else if (!res.hasRealVoice && !res.transcript) {
            Avatar.setState('encouraging');
            SFX.gentleNudge();
            els.seeSayFeedback.textContent = '刚才没录到声音哦，按住话筒靠近一点大声再试一次！';
            sayBilingual('刚才没录到声音哦，按住话筒大声再说一次吧。', `${item.en}!`, {
              zhAudio: 'audio/common/recorded_silent_zh.mp3',
              enAudio: `audio/en_short/${item.id}.mp3`
            });
          } else {
            Avatar.setState('encouraging');
            SFX.gentleNudge();
            els.seeSayFeedback.textContent = res.transcript
              ? `听到了「${res.transcript}」，再听一遍按住话筒跟我念：${item.en}`
              : `再听一遍标准读音，按住话筒大声跟我念：${item.en}`;
            sayBilingual('没关系呀，再听一遍，按住话筒大声跟我念。', `${item.en}!`, {
              slow: true,
              zhAudio: 'audio/common/try_again.mp3',
              enAudio: `audio/en/${item.id}.mp3`
            });
          }
        };

        // 严格按需求节拍：松开后等 0.5s -> 自动回放录入音频 -> 回放完等 0.5s -> AI 提示判定并自动切下一卡
        if (res.audioUrl && (res.hasRealVoice || res.transcript)) {
          els.seeSayFeedback.textContent = '正在准备回放你的录音…';
          later(() => {
            if (currentMode !== 'see-say') return;
            els.seeSayFeedback.textContent = '🔊 正在自动回放你的声音…';
            playMyRecordingWithFeedback(els.btnPlayMyVoice, res.audioUrl, () => {
              later(runVerdict, 500);
            });
          }, 500);
        } else {
          later(runVerdict, 500);
        }
      }
    });
  }

  // ================= 模式 2：听音寻宝（删掉图片，绝不剧透中文，纯听英文找对应词卡，答对翻开隐藏插画） =================
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startListenGame() {
    clearPendingTimers();
    listenQueue = shuffle(currentLesson.items || []);
    listenIndex = 0;
    loadListenRound();
  }

  function loadListenRound() {
    clearPendingTimers();
    if (!listenQueue.length) return;
    if (listenIndex >= listenQueue.length) {
      SFX.celebrate();
      Avatar.setState('celebrating');
      launchConfetti();
      els.listenPromptPill.textContent = '太棒啦！这一组英文全部听懂通关！';
      sayBilingual('太棒啦，这一组英文你全部听懂找对啦！', 'Good job! You are a super star!', {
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

    // 无图片、无中文剧透，纯英文大词卡，真正训练“听到英文 -> 认出对应英文”
    els.treasureGrid.innerHTML = '';
    listenOptions.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'treasure-option word-only';
      btn.setAttribute('data-item-id', opt.id);
      btn.innerHTML = `
        <span class="mystery-badge" aria-hidden="true">🎁</span>
        <div class="word-big-en">${opt.en}</div>
      `;
      btn.addEventListener('click', () => handleListenChoice(opt, btn));
      els.treasureGrid.appendChild(btn);
    });

    // 语音与文字均绝不剧透中文含义
    els.listenPromptPill.textContent = '仔细听英文，点出我念的那个词！';
    sayBilingual('仔细听，下面哪一个是我念的英文词呢？', 'Listen carefully! 🔊', {
      alwaysIncludeZh: true,
      zhAudio: 'audio/common/listen_ask.mp3',
      enAudio: `audio/en/${listenTarget.id}.mp3`
    });
  }

  function handleListenChoice(chosen, btnEl) {
    if (listenAnswered) return;
    if (chosen.id === listenTarget.id) {
      listenAnswered = true;
      btnEl.classList.add('is-correct');
      btnEl.classList.remove('word-only');
      // 答对后才翻开隐藏的绘本插画与中文意思作为寻宝惊喜
      btnEl.innerHTML = `
        <div class="opt-media">${Art.renderMedia(chosen, 'anim-bounce')}</div>
        <div class="word-big-en">${chosen.en}</div>
        <div class="reveal-zh">🎉 就是「${chosen.zh}」！</div>
      `;
      els.btnListenNext.classList.remove('hidden');
      rewardChild(1, listenTarget.id);
      els.listenPromptPill.textContent = `答对啦！${listenTarget.en} 就是「${listenTarget.zh}」★ +1`;
      sayBilingual(`回答正确，${listenTarget.zh}！`, `${listenTarget.en}!`, {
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

      sayBilingual('没关系，再仔细听一遍选选看。', 'Listen again! 🔊', {
        alwaysIncludeZh: true,
        zhAudio: 'audio/common/encourage_3.mp3',
        enAudio: `audio/en/${listenTarget.id}.mp3`
      });

      if (listenMisses >= 2) {
        const correctBtn = els.treasureGrid.querySelector(`[data-item-id="${listenTarget.id}"]`);
        if (correctBtn) correctBtn.classList.add('is-hint-glow');
      }
    }
  }

  // ================= 模式 3：生活小剧场（先选卡片 -> 按住大声读出来识别通过才算过关） =================
  function startRoleplay() {
    clearPendingTimers();
    roleplayStep = 0;
    roleplayDone = false;
    roleplaySelected = null;
    els.btnRoleplayRestart.classList.add('hidden');
    renderRoleplayStep();
  }

  function renderRoleplayStep() {
    clearPendingTimers();
    roleplaySelected = null;
    els.btnRoleplayMic.classList.remove('invite-pulse');
    resetMicButtonVisual(els.btnRoleplayMic, els.roleplayMicLabel, '先选卡片再按住说话');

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
    els.roleplayFeedback.textContent = '第 1 步：点选你想要的卡片 → 第 2 步：按住话筒读出英文过关！';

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
      card.addEventListener('click', () => selectRoleplayCard(choice, ci, card));
      els.roleplayChoices.appendChild(card);
    });

    sayBilingual(stepData.promptZh, stepData.promptEn, {
      zhAudio: `audio/rp/${currentLesson.id}_${roleplayStep}_zh.mp3`,
      enAudio: `audio/rp/${currentLesson.id}_${roleplayStep}_en.mp3`
    });
  }

  // 选择卡片后不直接过关，邀请孩子按住话筒大声读出来
  function selectRoleplayCard(choice, ci, cardEl) {
    if (roleplayDone) return;
    roleplaySelected = { choice, ci };
    els.roleplayChoices.querySelectorAll('.roleplay-choice-card').forEach((el) => {
      el.classList.toggle('is-selected', el === cardEl);
    });
    const cleanWord = choice.labelEn.replace(/[!?.]/g, '');
    els.roleplayMicLabel.textContent = `按住说出：${cleanWord}`;
    els.btnRoleplayMic.classList.add('invite-pulse');
    els.roleplayFeedback.textContent = `已选「${choice.labelZh}」，现在按住话筒大声读出「${cleanWord}」就能过关！`;

    const targetAudio = choice.artId ? `audio/en_short/${choice.artId}.mp3` : '';
    sayBilingual('选好啦，按住下面的话筒，大声念出这个英文就过关啦。', choice.labelEn, {
      alwaysIncludeZh: true,
      zhAudio: 'audio/common/roleplay_speak_prompt.mp3',
      enAudio: targetAudio
    });
  }

  function completeRoleplayStep(choice, ci) {
    const rp = currentLesson.roleplay;
    const isLast = roleplayStep >= rp.steps.length - 1;
    els.btnRoleplayMic.classList.remove('invite-pulse');

    els.roleplaySceneBox.innerHTML = `
      <div class="scene-line-en">${choice.replyEn}</div>
      <div class="scene-line-zh">${choice.replyZh}</div>
    `;

    if (isLast) {
      roleplayDone = true;
      rewardChild(2);
      SFX.celebrate();
      els.btnRoleplayRestart.classList.remove('hidden');
      els.roleplayFeedback.textContent = '🎉 回答正确，整场小剧场全部通关啦！★ +2';
      sayBilingual('太厉害了，整场小剧场全部通关啦，送你两颗大星星！', choice.replyEn, {
        forceOrder: 'en-first',
        enAudio: `audio/rp/${currentLesson.id}_${roleplayStep}_c${ci}_en.mp3`,
        zhAudio: 'audio/common/roleplay_win.mp3'
      });
    } else {
      rewardChild(1);
      els.roleplayFeedback.textContent = '回答正确，发音很标准！即将进入下一幕…';
      sayBilingual('回答正确，发音真标准！我们进入下一幕吧。', choice.replyEn, {
        forceOrder: 'en-first',
        enAudio: `audio/rp/${currentLesson.id}_${roleplayStep}_c${ci}_en.mp3`,
        zhAudio: 'audio/common/roleplay_correct.mp3',
        onEnd: () => {
          later(() => {
            if (currentMode === 'roleplay' && !roleplayDone) {
              roleplayStep++;
              renderRoleplayStep();
            }
          }, 500);
        }
      });
    }
  }

  function startRoleplayHold(isStillHeld) {
    if (roleplayDone) return;
    if (!roleplaySelected) {
      SFX.gentleNudge();
      els.roleplayFeedback.textContent = '请先点选上面一张卡片，再按住话筒读出来哦！';
      return;
    }

    const { choice, ci } = roleplaySelected;
    const cleanWord = choice.labelEn.replace(/[!?.]/g, '');

    Speech.startRecordingSession({
      lang: 'en-US',
      isStillHeld: isStillHeld,
      onStart: () => {
        els.btnRoleplayMic.classList.remove('invite-pulse');
        els.btnRoleplayMic.classList.add('listening');
        els.roleplayFeedback.textContent = `正在录入语音……请说出「${cleanWord}」，说完松手`;
      },
      onVolume: (level) => updateMicWaveVisual(els.btnRoleplayMic, level),
      onInterim: (txt) => {
        if (txt) els.roleplayFeedback.textContent = `正在听：“${txt}”`;
      },
      onPermissionGrantedRetry: () => {
        resetMicButtonVisual(els.btnRoleplayMic, els.roleplayMicLabel, `按住说出：${cleanWord}`);
        els.roleplayFeedback.textContent = `已拿到麦克风权限，现在按住说出「${cleanWord}」吧！`;
      },
      onPermissionDenied: (msg) => {
        resetMicButtonVisual(els.btnRoleplayMic, els.roleplayMicLabel, `按住说出：${cleanWord}`);
        els.roleplayFeedback.textContent = msg;
      },
      onComplete: (res) => {
        resetMicButtonVisual(els.btnRoleplayMic, els.roleplayMicLabel, `按住说出：${cleanWord}`);
        if (currentMode !== 'roleplay' || roleplayDone) return;

        const candidates = [res.transcript].concat(res.alternatives || []);
        const accepted = (choice.accepted || []).concat([cleanWord.toLowerCase()]);
        const sttMatched = candidates.some((t) => Speech.isFuzzyMatch(t, accepted));
        const isCorrect = res.sttSupported ? sttMatched : res.hasRealVoice;

        const runCheck = () => {
          if (currentMode !== 'roleplay' || roleplayDone) return;
          if (isCorrect) {
            completeRoleplayStep(choice, ci);
          } else {
            Avatar.setState('encouraging');
            SFX.gentleNudge();
            els.btnRoleplayMic.classList.add('invite-pulse');
            els.roleplayFeedback.textContent = res.transcript
              ? `听到了「${res.transcript}」，再按住话筒大声说出「${cleanWord}」就能过关哦！`
              : `还没听清「${cleanWord}」，再听一遍按住话筒试试吧！`;
            sayBilingual('没关系呀，再听一遍，按住话筒大声跟我念。', choice.labelEn, {
              slow: true,
              zhAudio: 'audio/common/try_again.mp3',
              enAudio: choice.artId ? `audio/en/${choice.artId}.mp3` : ''
            });
          }
        };

        if (res.audioUrl && (res.hasRealVoice || res.transcript)) {
          els.roleplayFeedback.textContent = '🔊 正在自动回放你的声音…';
          later(() => {
            if (currentMode !== 'roleplay') return;
            Speech.playRecordedBlobUrl(res.audioUrl, {
              onEnd: () => later(runCheck, 500)
            });
          }, 500);
        } else {
          later(runCheck, 500);
        }
      }
    });
  }

  // ================= 模式 4：自由聊（带音乐盒童谣/拟声效 + 按住说话自动回放） =================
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

  function triggerTopicMusicAndVoice(topicKey) {
    const reply = FreeChat.getTopicReply(topicKey);
    appendChatMsg('buddy', reply.en, reply.zh);

    // 播放富有语境的动画特效与伴奏音乐
    if (topicKey === 'chant') {
      Avatar.spawnFx(['🎵', '⭐', '🎶']);
      // 先播放欢快引导，进入英文小童谣时同步拉起柔和音乐盒旋律！
      setBubble(reply.en, reply.zh);
      Speech.speakSegments([{ lang: 'zh', text: reply.zh, audio: `audio/chat/${topicKey}_zh.mp3` }], {
        onEnd: () => {
          if (currentMode !== 'free-chat') return;
          Avatar.spawnFx(['🎶', '✨', '🎵']);
          SFX.playTwinkleMelody();
          Speech.speakSegments([{ lang: 'en', text: reply.en, audio: `audio/chat/${topicKey}_en.mp3` }], {
            skipSaveReplay: true
          });
        }
      });
      return;
    }

    if (reply.sfx && typeof SFX[reply.sfx] === 'function') {
      SFX[reply.sfx]();
    }
    Avatar.spawnFx(['✨', '🎵']);
    sayBilingual(reply.zh, reply.en, {
      alwaysIncludeZh: true,
      zhAudio: `audio/chat/${topicKey}_zh.mp3`,
      enAudio: `audio/chat/${topicKey}_en.mp3`
    });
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
        const msgZh = '把玩具或者水果放到镜头前面，点一下它的颜色，我们一起念英文吧。';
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

  function startFreeChatHold(isStillHeld) {
    Speech.startRecordingSession({
      lang: 'zh-CN',
      isStillHeld: isStillHeld,
      onStart: () => {
        els.btnChatMic.classList.add('listening');
        els.chatFeedback.textContent = '正在录入语音……说中文或英文单词，说完松手';
      },
      onVolume: (level) => updateMicWaveVisual(els.btnChatMic, level),
      onInterim: (t) => {
        if (t) els.chatFeedback.textContent = `正在听：“${t}”`;
      },
      onPermissionGrantedRetry: () => {
        resetMicButtonVisual(els.btnChatMic, els.chatMicLabel, '按住说话');
        els.chatFeedback.textContent = '已拿到麦克风权限！现在按住话筒跟小伙伴聊天吧';
      },
      onPermissionDenied: (msg) => {
        resetMicButtonVisual(els.btnChatMic, els.chatMicLabel, '按住说话');
        els.chatFeedback.textContent = msg;
      },
      onComplete: (res) => {
        resetMicButtonVisual(els.btnChatMic, els.chatMicLabel, '按住说话');
        if (currentMode !== 'free-chat') return;

        if (res.audioUrl) {
          lastChatRecordingUrl = res.audioUrl;
          els.btnChatPlayMyVoice.classList.remove('hidden');
        }

        const handleReply = () => {
          if (currentMode !== 'free-chat') return;
          const clean = (res.transcript || '').trim();
          if (clean) {
            els.chatFeedback.textContent = `我听到啦：「${clean}」`;
            appendChatMsg('kid', `🗣️ ${clean}`, '');
            const reply = FreeChat.generateReply(clean);
            appendChatMsg('buddy', reply.en, reply.zh);
            if (reply.sfx && typeof SFX[reply.sfx] === 'function') SFX[reply.sfx]();

            const itemId = reply.itemId || '';
            sayBilingual(reply.zh, reply.en, {
              alwaysIncludeZh: true,
              zhAudio: itemId ? `audio/zh/${itemId}.mp3` : randomPraiseAudio(),
              enAudio: itemId ? `audio/en/${itemId}.mp3` : ''
            });
            if (reply.matched) rewardChild(1, itemId || undefined);
          } else if (res.hasRealVoice) {
            const sec = (res.voicedMs / 1000).toFixed(1);
            appendChatMsg('kid', `🎤 语音消息（${sec}秒）`, '');
            const items = currentLesson.items || [];
            const pick = items[Math.floor(Math.random() * items.length)];
            const zhMsg = pick ? `听见你的声音啦！跟我念一遍${pick.zh}：` : '听见你的声音啦，真勇敢！';
            const enMsg = pick ? `${pick.en}! ${pick.en}!` : 'Good job!';
            appendChatMsg('buddy', enMsg, zhMsg);
            sayBilingual(zhMsg, enMsg, {
              alwaysIncludeZh: true,
              zhAudio: 'audio/common/recorded_ok_zh.mp3',
              enAudio: pick ? `audio/en/${pick.id}.mp3` : ''
            });
            rewardChild(1);
          } else {
            els.chatFeedback.textContent = '刚才没录到声音哦，按住话筒靠近手机大声再试一次！';
            sayBilingual('刚才没录到声音哦，按住话筒大声再说一次吧。', '', {
              alwaysIncludeZh: true,
              zhAudio: 'audio/common/recorded_silent_zh.mp3'
            });
          }
        };

        if (res.audioUrl && (res.hasRealVoice || res.transcript)) {
          els.chatFeedback.textContent = '🔊 正在自动回放你的声音…';
          later(() => {
            if (currentMode !== 'free-chat') return;
            playMyRecordingWithFeedback(els.btnChatPlayMyVoice, res.audioUrl, () => {
              later(handleReply, 500);
            });
          }, 500);
        } else {
          later(handleReply, 500);
        }
      }
    });
  }

  // ================= 贴纸墙、家长锁与设置抽屉 =================
  function openStickerModal() {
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

  function openParentModal() {
    settings = Storage.getSettings();
    progress = Storage.getProgress();

    const radio = document.querySelector(`input[name="ratio"][value="${settings.ratio}"]`);
    if (radio) radio.checked = true;

    const rate = settings.enRate || 0.95;
    els.rangeEnRate.value = rate;
    els.valEnRate.textContent = `${Number(rate).toFixed(2)}x`;

    els.chkShowWord.checked = !!settings.showWord;
    els.chkAutoListen.checked = !!settings.autoListen;
    els.chkSfx.checked = !!settings.sfxEnabled;
    els.selectTimerLimit.value = String(settings.timerLimitMinutes);

    els.sttSupportHint.textContent = Speech.hasSTT
      ? '当前浏览器支持按住录音 + 语音转文字精准判定'
      : '当前浏览器支持按住录音回放与音量活跃检测（暂不支持自动转文字）';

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
      Speech.cancelRecordingSession();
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
              later(() => speakCurrentSeeSayCard(false), 300);
            }
          }
        });
      });
    }

    els.btnSwitchBuddy.addEventListener('click', switchBuddy);
    els.lessonSelect.addEventListener('change', (e) => {
      const picked = lessons.find((l) => l.id === e.target.value);
      if (picked) {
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

    els.btnReplayVoice.addEventListener('click', () => Speech.replayLast(false));
    els.btnSlowVoice.addEventListener('click', () => Speech.replayLast(true));

    // 看图开口（按住说话）
    els.seeSayCard.addEventListener('click', () => speakCurrentSeeSayCard(false));
    els.btnPrevCard.addEventListener('click', () => { seeSayIndex--; renderSeeSayCard(true); });
    els.btnNextCard.addEventListener('click', () => { seeSayIndex++; renderSeeSayCard(true); });
    els.btnRandomCard.addEventListener('click', () => {
      const len = currentLesson.items.length;
      if (len > 1) {
        let next = Math.floor(Math.random() * len);
        if (next === seeSayIndex) next = (next + 1) % len;
        seeSayIndex = next;
      }
      renderSeeSayCard(true);
    });
    bindHoldToTalk(els.btnSeeSayMic, startSeeSayHold);
    els.btnPlayMyVoice.addEventListener('click', () => {
      playMyRecordingWithFeedback(els.btnPlayMyVoice, lastSeeSayRecordingUrl);
    });

    // 听音寻宝
    els.btnListenRepeat.addEventListener('click', () => Speech.replayLast(false));
    els.btnListenNext.addEventListener('click', () => { listenIndex++; loadListenRound(); });

    // 生活小剧场（按住说出过关）
    bindHoldToTalk(els.btnRoleplayMic, startRoleplayHold);
    els.btnRoleplayRestart.addEventListener('click', startRoleplay);

    // 自由聊与看物（按住说话 + 音乐童谣）
    els.chatQuickTopics.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-topic]');
      if (!btn) return;
      triggerTopicMusicAndVoice(btn.getAttribute('data-topic'));
    });
    bindHoldToTalk(els.btnChatMic, startFreeChatHold);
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
    els.rangeEnRate.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      els.valEnRate.textContent = `${v.toFixed(2)}x`;
      settings = Storage.saveSettings({ enRate: v });
    });
    els.btnTestVoice.addEventListener('click', () => {
      Speech.speakSegments([
        { lang: 'zh', text: '这是红红脆脆的苹果，跟我一起读', audio: 'audio/zh/apple.mp3' },
        { lang: 'en', text: 'Apple! Apple!', audio: 'audio/en/apple.mp3' }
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
