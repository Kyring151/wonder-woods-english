// 绘本感动物小镇陪学伙伴渲染引擎：支持小兔 Pip 与小狐狸 Milo，实时口型/眨眼/情绪状态机
window.WonderAvatar = (function () {
  const BUDDIES = {
    pip: {
      id: 'pip',
      name: '小兔 Pip',
      badgeEmoji: '🐰',
      defaultPitch: 1.18,
      greetingEn: 'Hi! I am Pip the Bunny!',
      greetingZh: '嗨！我是动物小镇的小兔老师 Pip，今天我们一起快乐说英语吧！'
    },
    milo: {
      id: 'milo',
      name: '小狐 Milo',
      badgeEmoji: '🦊',
      defaultPitch: 0.96,
      greetingEn: 'Hey buddy! I am Milo the Fox!',
      greetingZh: '嗨小伙伴！我是机灵又温柔的小狐狸 Milo，准备好了就点点卡片吧！'
    }
  };

  let currentBuddy = 'pip';
  let currentState = 'idle';
  let blinkTimer = null;
  let stageEl = null;
  let containerEl = null;
  let fxEl = null;
  let listeningRingEl = null;

  function getMouthMarkup(buddyId) {
    // 6 种精细口型图层，语音播放时快速切换实现实时口型同步
    const cx = 120;
    const cy = buddyId === 'pip' ? 148 : 150;
    return `
      <g id="avatar-mouths">
        <g data-mouth="closed">
          <path d="M${cx - 12} ${cy} Q${cx} ${cy + 10} ${cx + 12} ${cy}" stroke="#4A2E25" stroke-width="3.6" stroke-linecap="round" fill="none"/>
        </g>
        <g data-mouth="smile" style="display:none">
          <path d="M${cx - 15} ${cy - 1} Q${cx} ${cy + 14} ${cx + 15} ${cy - 1}" stroke="#4A2E25" stroke-width="3.8" stroke-linecap="round" fill="none"/>
        </g>
        <g data-mouth="small" style="display:none">
          <ellipse cx="${cx}" cy="${cy + 3}" rx="8" ry="6" fill="#D95363" stroke="#4A2E25" stroke-width="3"/>
          <ellipse cx="${cx}" cy="${cy + 6}" rx="4.5" ry="2.5" fill="#FF9AA6"/>
        </g>
        <g data-mouth="open" style="display:none">
          <path d="M${cx - 13} ${cy - 2} Q${cx} ${cy + 20} ${cx + 13} ${cy - 2} Z" fill="#D95363" stroke="#4A2E25" stroke-width="3" stroke-linejoin="round"/>
          <ellipse cx="${cx}" cy="${cy + 9}" rx="7" ry="3.5" fill="#FF9AA6"/>
          <rect x="${cx - 5}" y="${cy - 2}" width="10" height="4" rx="1.5" fill="#FFF"/>
        </g>
        <g data-mouth="round" style="display:none">
          <circle cx="${cx}" cy="${cy + 4}" r="8.5" fill="#D95363" stroke="#4A2E25" stroke-width="3"/>
          <circle cx="${cx}" cy="${cy + 7}" r="3.5" fill="#FF9AA6"/>
        </g>
        <g data-mouth="happy" style="display:none">
          <path d="M${cx - 16} ${cy - 3} Q${cx} ${cy + 23} ${cx + 16} ${cy - 3} Z" fill="#D95363" stroke="#4A2E25" stroke-width="3.2" stroke-linejoin="round"/>
          <ellipse cx="${cx}" cy="${cy + 10}" rx="8.5" ry="4" fill="#FF9AA6"/>
        </g>
      </g>
    `;
  }

  function renderPipSVG() {
    return `<svg viewBox="0 0 240 250" xmlns="http://www.w3.org/2000/svg" aria-label="小兔 Pip">
      <defs>
        <linearGradient id="pipFur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="100%" stop-color="#F2ECE4"/>
        </linearGradient>
        <linearGradient id="pipVest" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#5AA9FF"/>
          <stop offset="100%" stop-color="#3A7FD9"/>
        </linearGradient>
      </defs>
      <g class="avatar-body-group">
        <!-- 绘本风小制服与领巾 -->
        <path d="M62 246 C64 196 86 178 120 178 C154 178 176 196 178 246 Z" fill="url(#pipVest)" stroke="#2A60A8" stroke-width="4"/>
        <path d="M96 184 L120 212 L144 184" fill="#FFF8EC" stroke="#D9C5A8" stroke-width="3"/>
        <path d="M104 184 Q120 198 136 184 L126 206 L114 206 Z" fill="#FF7868" stroke="#C94B3D" stroke-width="2.5"/>
        <!-- 森林小警徽星星 -->
        <polygon points="150,206 153,213 160,214 155,219 156,226 150,222 144,226 145,219 140,214 147,213" fill="#FFD64D" stroke="#C98D14" stroke-width="2"/>
        <!-- 小手 -->
        <ellipse cx="70" cy="222" rx="14" ry="18" transform="rotate(20 70 222)" fill="url(#pipFur)" stroke="#C8B6A4" stroke-width="3.5"/>
        <ellipse cx="170" cy="222" rx="14" ry="18" transform="rotate(-20 170 222)" fill="url(#pipFur)" stroke="#C8B6A4" stroke-width="3.5"/>

        <g class="avatar-head-group">
          <!-- 长兔耳 -->
          <g class="avatar-ear-left">
            <ellipse cx="86" cy="54" rx="18" ry="48" transform="rotate(-12 86 54)" fill="url(#pipFur)" stroke="#C8B6A4" stroke-width="4"/>
            <ellipse cx="87" cy="58" rx="9" ry="32" transform="rotate(-12 87 58)" fill="#FFB8C4"/>
          </g>
          <g class="avatar-ear-right">
            <ellipse cx="154" cy="54" rx="18" ry="48" transform="rotate(12 154 54)" fill="url(#pipFur)" stroke="#C8B6A4" stroke-width="4"/>
            <ellipse cx="153" cy="58" rx="9" ry="32" transform="rotate(12 153 58)" fill="#FFB8C4"/>
          </g>
          <!-- 头部 -->
          <ellipse cx="120" cy="126" rx="64" ry="56" fill="url(#pipFur)" stroke="#C8B6A4" stroke-width="4"/>
          <!-- 额头绒毛 -->
          <path d="M110 73 Q120 62 126 74 Q134 65 136 77" fill="none" stroke="#C8B6A4" stroke-width="3.5" stroke-linecap="round"/>

          <!-- 大眼睛（睁眼与眨眼图层） -->
          <g id="eyes-open">
            <ellipse cx="95" cy="122" rx="13" ry="15" fill="#FFFFFF" stroke="#4A2E25" stroke-width="3"/>
            <circle cx="97" cy="123" r="9.5" fill="#6F4AD9"/>
            <circle cx="97" cy="123" r="5.5" fill="#2A1C3A"/>
            <circle cx="93" cy="118" r="3.5" fill="#FFFFFF"/>
            <circle cx="101" cy="127" r="1.8" fill="#FFFFFF"/>

            <ellipse cx="145" cy="122" rx="13" ry="15" fill="#FFFFFF" stroke="#4A2E25" stroke-width="3"/>
            <circle cx="143" cy="123" r="9.5" fill="#6F4AD9"/>
            <circle cx="143" cy="123" r="5.5" fill="#2A1C3A"/>
            <circle cx="139" cy="118" r="3.5" fill="#FFFFFF"/>
            <circle cx="147" cy="127" r="1.8" fill="#FFFFFF"/>
          </g>
          <g id="eyes-blink" style="display:none">
            <path d="M84 123 Q95 113 106 123" stroke="#4A2E25" stroke-width="4" stroke-linecap="round" fill="none"/>
            <path d="M134 123 Q145 113 156 123" stroke="#4A2E25" stroke-width="4" stroke-linecap="round" fill="none"/>
          </g>
          <g id="eyes-happy" style="display:none">
            <path d="M84 125 Q95 110 106 125" stroke="#4A2E25" stroke-width="4.2" stroke-linecap="round" fill="none"/>
            <path d="M134 125 Q145 110 156 125" stroke="#4A2E25" stroke-width="4.2" stroke-linecap="round" fill="none"/>
          </g>

          <!-- 腮红与粉嫩小鼻 -->
          <ellipse cx="75" cy="139" rx="11" ry="6" fill="#FFB2BE" opacity="0.72"/>
          <ellipse cx="165" cy="139" rx="11" ry="6" fill="#FFB2BE" opacity="0.72"/>
          <ellipse cx="120" cy="136" rx="7" ry="5" fill="#FF7C93"/>
          ${getMouthMarkup('pip')}
        </g>
      </g>
    </svg>`;
  }

  function renderMiloSVG() {
    return `<svg viewBox="0 0 240 250" xmlns="http://www.w3.org/2000/svg" aria-label="小狐 Milo">
      <defs>
        <linearGradient id="foxFur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FF9647"/>
          <stop offset="100%" stop-color="#E66924"/>
        </linearGradient>
        <linearGradient id="foxShirt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#69CFA0"/>
          <stop offset="100%" stop-color="#3FA374"/>
        </linearGradient>
      </defs>
      <g class="avatar-body-group">
        <!-- 休闲绘本绿衬衫与条纹领带 -->
        <path d="M60 246 C64 196 86 178 120 178 C154 178 176 196 180 246 Z" fill="url(#foxShirt)" stroke="#2A7553" stroke-width="4"/>
        <path d="M100 182 L120 206 L140 182" fill="#FFF8E8" stroke="#C8B696" stroke-width="3"/>
        <polygon points="113,190 127,190 130,224 120,234 110,224" fill="#5D4B8A" stroke="#3B2E5E" stroke-width="2.5"/>
        <line x1="112" y1="204" x2="128" y2="200" stroke="#FFB84D" stroke-width="3"/>
        <line x1="111" y1="216" x2="129" y2="212" stroke="#FFB84D" stroke-width="3"/>
        <!-- 小爪 -->
        <ellipse cx="68" cy="224" rx="14" ry="17" transform="rotate(18 68 224)" fill="#F07B32" stroke="#9E4312" stroke-width="3.5"/>
        <ellipse cx="172" cy="224" rx="14" ry="17" transform="rotate(-18 172 224)" fill="#F07B32" stroke="#9E4312" stroke-width="3.5"/>

        <g class="avatar-head-group">
          <!-- 狐狸大三角耳 -->
          <g class="avatar-ear-left">
            <polygon points="62,110 66,34 108,82" fill="url(#foxFur)" stroke="#A64612" stroke-width="4" stroke-linejoin="round"/>
            <polygon points="72,94 74,52 98,82" fill="#FFF0D9"/>
          </g>
          <g class="avatar-ear-right">
            <polygon points="178,110 174,34 132,82" fill="url(#foxFur)" stroke="#A64612" stroke-width="4" stroke-linejoin="round"/>
            <polygon points="168,94 166,52 142,82" fill="#FFF0D9"/>
          </g>

          <!-- 狐狸脸颊与奶油白毛 -->
          <ellipse cx="120" cy="128" rx="68" ry="54" fill="url(#foxFur)" stroke="#A64612" stroke-width="4"/>
          <path d="M55 130 Q84 114 120 142 Q156 114 185 130 C176 168 150 182 120 182 C90 182 64 168 55 130Z" fill="#FFF8EA"/>

          <!-- 温柔明亮绿眼睛 -->
          <g id="eyes-open">
            <ellipse cx="94" cy="122" rx="13" ry="13.5" fill="#FFFFFF" stroke="#4A2E25" stroke-width="3"/>
            <circle cx="96" cy="123" r="8.8" fill="#4BA868"/>
            <circle cx="96" cy="123" r="5" fill="#232B24"/>
            <circle cx="92" cy="118" r="3.2" fill="#FFFFFF"/>

            <ellipse cx="146" cy="122" rx="13" ry="13.5" fill="#FFFFFF" stroke="#4A2E25" stroke-width="3"/>
            <circle cx="144" cy="123" r="8.8" fill="#4BA868"/>
            <circle cx="144" cy="123" r="5" fill="#232B24"/>
            <circle cx="140" cy="118" r="3.2" fill="#FFFFFF"/>
            <!-- 俏皮眉毛 -->
            <path d="M82 104 Q94 99 105 104" stroke="#8C3A0E" stroke-width="3.5" stroke-linecap="round" fill="none"/>
            <path d="M135 104 Q146 99 158 104" stroke="#8C3A0E" stroke-width="3.5" stroke-linecap="round" fill="none"/>
          </g>
          <g id="eyes-blink" style="display:none">
            <path d="M83 123 Q94 114 105 123" stroke="#4A2E25" stroke-width="4" stroke-linecap="round" fill="none"/>
            <path d="M135 123 Q146 114 157 123" stroke="#4A2E25" stroke-width="4" stroke-linecap="round" fill="none"/>
          </g>
          <g id="eyes-happy" style="display:none">
            <path d="M83 126 Q94 112 105 126" stroke="#4A2E25" stroke-width="4.2" stroke-linecap="round" fill="none"/>
            <path d="M135 126 Q146 112 157 126" stroke="#4A2E25" stroke-width="4.2" stroke-linecap="round" fill="none"/>
          </g>

          <ellipse cx="74" cy="142" rx="11" ry="5.5" fill="#FFA696" opacity="0.68"/>
          <ellipse cx="166" cy="142" rx="11" ry="5.5" fill="#FFA696" opacity="0.68"/>
          <ellipse cx="120" cy="138" rx="8.5" ry="6" fill="#3B2922"/>
          ${getMouthMarkup('milo')}
        </g>
      </g>
    </svg>`;
  }

  function init(buddyId) {
    stageEl = document.getElementById('avatar-stage');
    containerEl = document.getElementById('avatar-container');
    fxEl = document.getElementById('avatar-fx-layer');
    listeningRingEl = document.getElementById('listening-ring');
    setBuddy(buddyId || 'pip');
    startAutoBlink();
  }

  function setBuddy(buddyId) {
    currentBuddy = BUDDIES[buddyId] ? buddyId : 'pip';
    if (!containerEl) return;
    containerEl.innerHTML = currentBuddy === 'pip' ? renderPipSVG() : renderMiloSVG();
    setState(currentState);
    setMouth('closed');
  }

  function getBuddyInfo(buddyId) {
    return BUDDIES[buddyId || currentBuddy] || BUDDIES.pip;
  }

  function setMouth(shape) {
    if (!containerEl) return;
    const mouths = containerEl.querySelectorAll('#avatar-mouths > g');
    mouths.forEach((el) => {
      el.style.display = el.getAttribute('data-mouth') === shape ? '' : 'none';
    });
  }

  function setEyes(mode) {
    if (!containerEl) return;
    const openEl = containerEl.querySelector('#eyes-open');
    const blinkEl = containerEl.querySelector('#eyes-blink');
    const happyEl = containerEl.querySelector('#eyes-happy');
    if (!openEl || !blinkEl || !happyEl) return;
    openEl.style.display = mode === 'open' ? '' : 'none';
    blinkEl.style.display = mode === 'blink' ? '' : 'none';
    happyEl.style.display = mode === 'happy' ? '' : 'none';
  }

  function setState(state) {
    currentState = state || 'idle';
    if (stageEl) {
      stageEl.setAttribute('data-state', currentState);
    }
    if (listeningRingEl) {
      listeningRingEl.classList.toggle('hidden', currentState !== 'listening');
    }
    if (currentState === 'celebrating') {
      setEyes('happy');
      setMouth('happy');
      spawnFx(['⭐', '✨', '🎉']);
    } else if (currentState === 'encouraging') {
      setEyes('happy');
      setMouth('smile');
      spawnFx(['💛', '🌟']);
    } else {
      setEyes('open');
      if (currentState !== 'speaking') {
        setMouth('closed');
      }
    }
  }

  function spawnFx(symbols) {
    if (!fxEl) return;
    const list = symbols || ['⭐', '✨'];
    list.forEach((sym, i) => {
      const span = document.createElement('span');
      span.className = 'float-spark';
      span.textContent = sym;
      span.style.left = `${22 + i * 26 + Math.random() * 14}%`;
      span.style.bottom = `${35 + Math.random() * 25}%`;
      fxEl.appendChild(span);
      setTimeout(() => span.remove(), 1200);
    });
  }

  function startAutoBlink() {
    if (blinkTimer) clearTimeout(blinkTimer);
    function scheduleNext() {
      const delay = 2600 + Math.random() * 2800;
      blinkTimer = setTimeout(() => {
        if (currentState === 'idle' || currentState === 'speaking' || currentState === 'listening') {
          setEyes('blink');
          setTimeout(() => {
            if (currentState !== 'celebrating' && currentState !== 'encouraging') {
              setEyes('open');
            }
          }, 150);
        }
        scheduleNext();
      }, delay);
    }
    scheduleNext();
  }

  return {
    BUDDIES,
    init,
    setBuddy,
    getBuddyInfo,
    setMouth,
    setState,
    spawnFx
  };
})();
