// 奇趣森林英语启蒙 · 主应用控制器（6大主题76词 · 学龄前中英同步 · 手机端深度适配）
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

  // --- 气泡与中英文严格同步朗读 ---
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

    if (opts.sandwich && enText && zhText) {
      // 三明治同步法（最适合学龄前听音寻宝）：英文关键词 -> 中文同步解释 -> 再读一遍英文词
      segs.push({ lang: 'en', text: enText });
      if (ratio !== 'immersion') segs.push({ lang: 'zh', text: zhText });
      segs.push({ lang: 'en', text: enText });
    } else if (opts.forceOrder === 'en-first') {
      if (enText) segs.push({ lang: 'en', text: enText });
      if (zhText && ratio !== 'immersion') segs.push({ lang: 'zh', text: zhText });
    } else {
      // 默认：先中文说清意思，再紧跟清晰英文
      if (zhText && ratio !== 'immersion') segs.push({ lang: 'zh', text: zhText });
      if (enText) segs.push({ lang: 'en', text: enText });
      if (!enText && zhText && ratio === 'immersion') segs.push({ lang: 'zh', text: zhText });
    }

    Speech.speakSegments(segs, opts);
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
      if (!Speech.isListening()) Avatar.setState('idle');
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
    sayBilingual(info.greetingZh, info.greetingEn);
  }

  function switchMode(mode) {
    Speech.stopListening();
    Speech.stopSpeaking();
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

    const item = items[seeSayIndex];
    els.seeSayMedia.innerHTML = Art.renderMedia(item);
    els.seeSayEn.textContent = item.en;
    els.seeSayZh.textContent = item.zh;
    els.seeSayWordWrap.classList.toggle('hidden', !settings.showWord);
    els.seeSayFeedback.textContent = `跟着读：${item.zh} -> ${item.en}`;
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
      zh: `看，这是${item.zh}！英文叫：`,
      en: `${item.en}! ${item.en}!`
    };
    sayBilingual(guide.zh, guide.en, {
      slow: !!slow,
      onEnd: () => {
        if (settings.autoListen && currentMode === 'see-say' && Speech.hasSTT) {
          startSeeSayListen();
        }
      }
    });
  }

  function celebrateSeeSayItem() {
    const item = currentLesson.items[seeSayIndex];
    els.seeSayCard.classList.remove('celebrate-pulse');
    void els.seeSayCard.offsetWidth;
    els.seeSayCard.classList.add('celebrate-pulse');
    els.seeSayFeedback.textContent = `太棒啦！学会了 ${item.zh}（${item.en}）！★ +1`;
    rewardChild(1, item.id);
    updateSeeSayProgress();

    const praise = item.praise || { zh: `太棒啦！${item.zh}读得真好！`, en: `Good job! ${item.en}!` };
    sayBilingual(praise.zh, praise.en, { forceOrder: 'en-first' });
  }

  function startSeeSayListen() {
    if (Speech.isListening()) {
      Speech.stopListening();
      els.btnSeeSayMic.classList.remove('listening');
      els.seeSayMicLabel.textContent = '点我开口说';
      return;
    }

    const item = currentLesson.items[seeSayIndex];
    if (!item) return;

    const started = Speech.startListening({
      lang: 'en-US',
      onStart: () => {
        els.btnSeeSayMic.classList.add('listening');
        els.seeSayMicLabel.textContent = '正在听你说...';
        els.seeSayFeedback.textContent = `大声说出 ${item.zh} 的英文：${item.en} 🎤`;
      },
      onInterim: (text) => {
        if (text) els.seeSayFeedback.textContent = `听到啦：“${text}”`;
      },
      onResult: (transcript, alts) => {
        els.btnSeeSayMic.classList.remove('listening');
        els.seeSayMicLabel.textContent = '点我开口说';
        const candidates = [transcript].concat(alts || []);
        const accepted = (item.accepted || []).concat([item.en.toLowerCase()]);
        const matched = candidates.some((t) => Speech.isFuzzyMatch(t, accepted));

        if (matched) {
          celebrateSeeSayItem();
        } else if (transcript && transcript.trim().length > 0) {
          seeSayAttempts++;
          if (seeSayAttempts >= 2) {
            els.seeSayFeedback.textContent = `勇敢开口超棒！${item.zh}：${item.en}`;
            celebrateSeeSayItem();
          } else {
            Avatar.setState('encouraging');
            SFX.gentleNudge();
            els.seeSayFeedback.textContent = `声音真响亮！再跟我慢慢读一次：${item.en}`;
            sayBilingual(`声音真勇敢！跟我慢慢读一遍${item.zh}：`, `${item.en}! ${item.en}!`, { slow: true });
          }
        } else {
          Avatar.setState('encouraging');
          els.seeSayFeedback.textContent = '再大声一点试试，或者跟读完直接点“✨ 我读出来啦”！';
          sayBilingual(`没关系呀，再跟我念一遍${item.zh}：`, `${item.en}!`, { slow: true });
        }
      },
      onUnsupported: () => {
        els.seeSayFeedback.textContent = '手机当前浏览器不支持自动听音识别，跟着大声念完点“✨ 我读出来啦”领星星！';
        sayBilingual(`跟着我大声念一遍${item.zh}，念完点绿色按钮领星星吧！`, `${item.en}!`);
      },
      onError: () => {
        els.btnSeeSayMic.classList.remove('listening');
        els.seeSayMicLabel.textContent = '点我开口说';
        els.seeSayFeedback.textContent = '跟着大声读一遍，再点一次话筒或直接点“✨ 我读出来啦”！';
      }
    });

    if (!started) {
      els.btnSeeSayMic.classList.remove('listening');
      els.seeSayMicLabel.textContent = '点我开口说';
    }
  }

  // ================= 模式 2：听音寻宝（3选1 + 三明治中英同步，专为学龄前降难） =================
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
      sayBilingual('哇塞！你把这一组的宝贝全找出来啦！太厉害了！', 'Good job! Super star!');
      listenIndex = 0;
      listenQueue = shuffle(currentLesson.items || []);
    }

    listenTarget = listenQueue[listenIndex];
    listenMisses = 0;
    listenAnswered = false;
    els.btnListenNext.classList.add('hidden');
    els.listenRoundInfo.textContent = `第 ${listenIndex + 1} / ${listenQueue.length} 关`;

    // 每次展示 3 张大图，5-6岁孩子一眼看清无压力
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

    const promptZh = `找一找「${listenTarget.zh}」在哪里呀？点一点 ${listenTarget.en}！`;
    els.listenPromptPill.textContent = `找一找：${listenTarget.en}（${listenTarget.zh}）`;
    sayBilingual(promptZh, `${listenTarget.en}!`, { sandwich: true });
  }

  function handleListenChoice(chosen, btnEl) {
    if (listenAnswered) return;
    if (chosen.id === listenTarget.id) {
      listenAnswered = true;
      btnEl.classList.add('is-correct');
      els.btnListenNext.classList.remove('hidden');
      rewardChild(1, listenTarget.id);
      els.listenPromptPill.textContent = `找对啦！${listenTarget.zh}就是 ${listenTarget.en}！★ +1`;
      sayBilingual(`找对啦！这就是${listenTarget.zh}！`, `Yes! ${listenTarget.en}!`, { forceOrder: 'en-first' });
    } else {
      listenMisses++;
      SFX.gentleNudge();
      Avatar.setState('encouraging');
      btnEl.classList.remove('is-gentle-nudge');
      void btnEl.offsetWidth;
      btnEl.classList.add('is-gentle-nudge');

      sayBilingual(
        `哈哈，这是${chosen.zh}（${chosen.en}）呀！我们找的是${listenTarget.zh}：`,
        `${listenTarget.en}!`
      );

      if (listenMisses >= 2) {
        const correctBtn = els.treasureGrid.querySelector(`[data-item-id="${listenTarget.id}"]`);
        if (correctBtn) correctBtn.classList.add('is-hint-glow');
      }
    }
  }

  // ================= 模式 3：生活小剧场（短中英同步 5幕剧场） =================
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
    stepData.choices.forEach((choice) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'roleplay-choice-card';
      card.innerHTML = `
        <div class="opt-media">${Art.renderMedia(choice, 'anim-bounce')}</div>
        <div class="choice-en">${choice.labelEn}</div>
        <div class="choice-zh">${choice.labelZh}</div>
      `;
      card.addEventListener('click', () => handleRoleplaySelection(choice));
      els.roleplayChoices.appendChild(card);
    });

    sayBilingual(stepData.promptZh, stepData.promptEn);
  }

  function handleRoleplaySelection(choice) {
    if (roleplayDone) return;
    SFX.pop();
    const rp = currentLesson.roleplay;
    const isLast = roleplayStep >= rp.steps.length - 1;

    els.roleplaySceneBox.innerHTML = `
      <div class="scene-line-en">${choice.replyEn}</div>
      <div class="scene-line-zh">${choice.replyZh}</div>
    `;

    if (isLast) {
      roleplayDone = true;
      rewardChild(2);
      SFX.celebrate();
      els.btnRoleplayRestart.classList.remove('hidden');
      sayBilingual(choice.replyZh, choice.replyEn, { forceOrder: 'en-first' });
    } else {
      Avatar.setState('celebrating');
      sayBilingual(choice.replyZh, choice.replyEn, {
        forceOrder: 'en-first',
        onEnd: () => {
          setTimeout(() => {
            if (currentMode === 'roleplay' && !roleplayDone) {
              roleplayStep++;
              renderRoleplayStep();
            }
          }, 550);
        }
      });
    }
  }

  function startRoleplayListen() {
    const rp = currentLesson.roleplay;
    if (!rp || !rp.steps || roleplayDone) return;
    const stepData = rp.steps[roleplayStep];
    if (!stepData) return;

    if (Speech.isListening()) {
      Speech.stopListening();
      els.btnRoleplayMic.classList.remove('listening');
      els.roleplayMicLabel.textContent = '也可以直接说出来哦';
      return;
    }

    Speech.startListening({
      lang: 'en-US',
      onStart: () => {
        els.btnRoleplayMic.classList.add('listening');
        els.roleplayMicLabel.textContent = '正在听你演出...';
      },
      onResult: (transcript, alts) => {
        els.btnRoleplayMic.classList.remove('listening');
        els.roleplayMicLabel.textContent = '也可以直接说出来哦';
        const candidates = [transcript].concat(alts || []);
        const hit = stepData.choices.find((c) =>
          candidates.some((t) => Speech.isFuzzyMatch(t, (c.accepted || []).concat([c.labelEn, c.labelZh])))
        );
        if (hit) {
          handleRoleplaySelection(hit);
        } else if (transcript && transcript.trim()) {
          handleRoleplaySelection(stepData.choices[0]);
        } else {
          Avatar.setState('encouraging');
          sayBilingual('点上面两张大图就可以继续演小剧场哦！', stepData.promptEn);
        }
      },
      onUnsupported: () => {
        sayBilingual('直接点击上面的图片卡片就能继续演小剧场啦！', '');
      },
      onError: () => {
        els.btnRoleplayMic.classList.remove('listening');
        els.roleplayMicLabel.textContent = '也可以直接说出来哦';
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
      sayBilingual(buddy.greetingZh, buddy.greetingEn);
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
        sayBilingual(c.zh, c.en);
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
      els.chatFeedback.textContent = '当前浏览器暂不支持开启摄像头，换用手机 Safari / Chrome 打开 HTTPS 链接即可使用！';
      return;
    }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false })
      .then((stream) => {
        cameraStream = stream;
        els.cameraVideo.srcObject = stream;
        els.cameraPanel.classList.remove('hidden');
        const msgZh = '哇！把玩具或水果举到镜头前吧！点一下它是什么颜色，我们一起念英文！';
        const msgEn = 'Show me! What color?';
        appendChatMsg('buddy', msgEn, msgZh);
        sayBilingual(msgZh, msgEn);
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
    if (Speech.isListening()) {
      Speech.stopListening();
      els.btnChatMic.classList.remove('listening');
      els.chatMicLabel.textContent = '按一下开始说话';
      return;
    }

    Speech.startListening({
      lang: 'en-US',
      onStart: () => {
        els.btnChatMic.classList.add('listening');
        els.chatMicLabel.textContent = '正在听你说话...';
        els.chatFeedback.textContent = '试着说：Apple / Panda / Car / Red / Jump / Milk';
      },
      onInterim: (t) => {
        if (t) els.chatFeedback.textContent = `听到啦：“${t}”`;
      },
      onResult: (transcript) => {
        els.btnChatMic.classList.remove('listening');
        els.chatMicLabel.textContent = '按一下开始说话';
        const clean = (transcript || '').trim();
        if (!clean) {
          els.chatFeedback.textContent = '没听清声音哦，点上面的话题小按钮，或者靠近话筒再说一次！';
          return;
        }
        appendChatMsg('kid', `🗣️ ${clean}`, '');
        const reply = FreeChat.generateReply(clean);
        appendChatMsg('buddy', reply.en, reply.zh);
        sayBilingual(reply.zh, reply.en);
        if (reply.matched) rewardChild(1);
      },
      onUnsupported: () => {
        els.chatFeedback.textContent = '当前浏览器不支持语音识别，可以点上面的话题小按钮跟小伙伴互动哦！';
      },
      onError: () => {
        els.btnChatMic.classList.remove('listening');
        els.chatMicLabel.textContent = '按一下开始说话';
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
            { lang: 'zh', text: item.zh },
            { lang: 'en', text: item.en }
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
      selectEl.innerHTML = '<option value="">自动优选童趣自然音色</option>';
      list.forEach((v) => {
        const opt = document.createElement('option');
        opt.value = v.voiceURI;
        opt.textContent = `${v.name} (${v.lang})`;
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
      ? '当前浏览器支持麦克风跟读识别'
      : '当前浏览器暂不支持麦克风自动识别，已启用“我读出来啦”鼓励过关模式';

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
      Speech.stopListening();
      const buddy = Avatar.getBuddyInfo(settings.buddy);
      els.restMessage.textContent = `${buddy.name}提醒你：已经玩了 ${mins} 分钟啦！眼睛需要看看远处休息一下，明天再来奇趣森林玩吧！`;
      els.modalRest.classList.remove('hidden');
      sayBilingual(els.restMessage.textContent, 'Rest your eyes! Bye-bye!');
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
          onEnd: () => {
            if (currentMode === 'see-say') {
              setTimeout(() => speakCurrentSeeSayCard(false), 350);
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
    els.btnSeeSayDone.addEventListener('click', celebrateSeeSayItem);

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
      const reply = FreeChat.getTopicReply(btn.getAttribute('data-topic'));
      appendChatMsg('buddy', reply.en, reply.zh);
      sayBilingual(reply.zh, reply.en);
    });
    els.btnChatMic.addEventListener('click', startFreeChatListen);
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
        { lang: 'zh', text: '嗨小朋友，这是中文引导声音！红红的苹果叫做：' },
        { lang: 'en', text: 'Apple! Red apple!' }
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
