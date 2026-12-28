// 绘本风离线 SVG 插画库：确保在无网络或 GitHub Pages 环境下零外链、秒加载、高清不失真
window.WonderArt = (function () {
  const SVGS = {
    apple: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="44" ry="10" fill="#EADAC2"/>
      <path d="M90 48 C90 30 98 22 108 18" stroke="#7A4F2B" stroke-width="7" stroke-linecap="round" fill="none"/>
      <path d="M94 38 C112 20 132 24 132 38 C120 48 104 48 94 38Z" fill="#6BCB77" stroke="#3D8C48" stroke-width="3"/>
      <path d="M90 54 C62 42 36 62 38 98 C40 134 64 152 82 149 C88 148 92 148 98 149 C116 152 140 134 142 98 C144 62 118 42 90 54Z" fill="#FF5A4E" stroke="#C9382E" stroke-width="4"/>
      <ellipse cx="64" cy="82" rx="11" ry="20" transform="rotate(-18 64 82)" fill="#FF928A" opacity="0.65"/>
      <circle cx="74" cy="102" r="5" fill="#3A241E"/>
      <circle cx="106" cy="102" r="5" fill="#3A241E"/>
      <circle cx="72" cy="100" r="1.8" fill="#FFF"/>
      <circle cx="104" cy="100" r="1.8" fill="#FFF"/>
      <ellipse cx="64" cy="112" rx="6" ry="3.5" fill="#FF9E9E" opacity="0.8"/>
      <ellipse cx="116" cy="112" rx="6" ry="3.5" fill="#FF9E9E" opacity="0.8"/>
      <path d="M82 113 Q90 122 98 113" stroke="#3A241E" stroke-width="4" stroke-linecap="round" fill="none"/>
    </svg>`,

    banana: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="92" cy="156" rx="48" ry="10" fill="#EADAC2"/>
      <path d="M44 120 C56 148 118 152 142 100 C152 78 146 52 132 36 C126 42 128 60 118 82 C102 114 68 122 48 110 C42 108 40 114 44 120Z" fill="#FFD94A" stroke="#D19D18" stroke-width="4" stroke-linejoin="round"/>
      <path d="M132 36 L140 26" stroke="#7A5226" stroke-width="8" stroke-linecap="round"/>
      <path d="M44 114 L38 118" stroke="#7A5226" stroke-width="6" stroke-linecap="round"/>
      <path d="M74 126 C98 124 120 106 130 78" stroke="#FFF2A8" stroke-width="6" stroke-linecap="round" fill="none"/>
      <circle cx="96" cy="104" r="4.5" fill="#3A241E"/>
      <circle cx="114" cy="94" r="4.5" fill="#3A241E"/>
      <path d="M104 110 Q112 114 116 105" stroke="#3A241E" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    </svg>`,

    strawberry: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="40" ry="9" fill="#EADAC2"/>
      <path d="M90 150 C60 144 40 104 44 74 C48 52 70 46 90 50 C110 46 132 52 136 74 C140 104 120 144 90 150Z" fill="#FF4B64" stroke="#C42740" stroke-width="4"/>
      <path d="M90 48 C76 32 58 38 56 54 C68 56 80 56 90 52 C100 56 112 56 124 54 C122 38 104 32 90 48Z" fill="#5AC268" stroke="#348440" stroke-width="3.5"/>
      <path d="M90 46 L90 26" stroke="#348440" stroke-width="6" stroke-linecap="round"/>
      <circle cx="64" cy="76" r="3" fill="#FFE680"/>
      <circle cx="116" cy="76" r="3" fill="#FFE680"/>
      <circle cx="60" cy="106" r="3" fill="#FFE680"/>
      <circle cx="120" cy="106" r="3" fill="#FFE680"/>
      <circle cx="90" cy="132" r="3" fill="#FFE680"/>
      <circle cx="76" cy="96" r="4.5" fill="#3A241E"/>
      <circle cx="104" cy="96" r="4.5" fill="#3A241E"/>
      <path d="M84 106 Q90 113 96 106" stroke="#3A241E" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    </svg>`,

    watermelon: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="154" rx="54" ry="10" fill="#EADAC2"/>
      <path d="M24 92 A66 66 0 0 0 156 92 Z" fill="#4BB862" stroke="#2D7E3F" stroke-width="4"/>
      <path d="M34 92 A56 56 0 0 0 146 92 Z" fill="#EAF9E6"/>
      <path d="M40 92 A50 50 0 0 0 140 92 Z" fill="#FF5D6C"/>
      <ellipse cx="64" cy="108" rx="3.5" ry="6" transform="rotate(-20 64 108)" fill="#3A241E"/>
      <ellipse cx="116" cy="108" rx="3.5" ry="6" transform="rotate(20 116 108)" fill="#3A241E"/>
      <ellipse cx="90" cy="126" rx="3.5" ry="6" fill="#3A241E"/>
      <circle cx="78" cy="106" r="4.5" fill="#3A241E"/>
      <circle cx="102" cy="106" r="4.5" fill="#3A241E"/>
      <path d="M84 114 Q90 120 96 114" stroke="#3A241E" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    </svg>`,

    grape: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="42" ry="9" fill="#EADAC2"/>
      <path d="M90 48 L90 26" stroke="#7A4F2B" stroke-width="6" stroke-linecap="round"/>
      <path d="M92 34 C112 20 128 28 124 44 C110 48 98 46 92 34Z" fill="#6BCB77" stroke="#3D8C48" stroke-width="3"/>
      <g fill="#9B6BFF" stroke="#6B3FD1" stroke-width="3.5">
        <circle cx="68" cy="68" r="18"/>
        <circle cx="90" cy="64" r="18"/>
        <circle cx="112" cy="68" r="18"/>
        <circle cx="76" cy="94" r="18"/>
        <circle cx="104" cy="94" r="18"/>
        <circle cx="90" cy="122" r="18"/>
      </g>
      <circle cx="62" cy="62" r="4" fill="#D8C2FF"/>
      <circle cx="84" cy="58" r="4" fill="#D8C2FF"/>
      <circle cx="106" cy="62" r="4" fill="#D8C2FF"/>
      <circle cx="82" cy="92" r="4" fill="#3A241E"/>
      <circle cx="98" cy="92" r="4" fill="#3A241E"/>
      <path d="M85 101 Q90 106 95 101" stroke="#3A241E" stroke-width="3.2" stroke-linecap="round" fill="none"/>
    </svg>`,

    orange: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="44" ry="10" fill="#EADAC2"/>
      <circle cx="90" cy="100" r="52" fill="#FFA436" stroke="#D47412" stroke-width="4"/>
      <path d="M90 48 L94 30" stroke="#7A4F2B" stroke-width="6" stroke-linecap="round"/>
      <path d="M94 40 C112 24 130 30 128 46 C114 52 102 50 94 40Z" fill="#6BCB77" stroke="#3D8C48" stroke-width="3"/>
      <circle cx="66" cy="76" r="12" fill="#FFD180" opacity="0.6"/>
      <circle cx="74" cy="100" r="5" fill="#3A241E"/>
      <circle cx="106" cy="100" r="5" fill="#3A241E"/>
      <path d="M82 112 Q90 120 98 112" stroke="#3A241E" stroke-width="4" stroke-linecap="round" fill="none"/>
    </svg>`,

    rabbit: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="46" ry="10" fill="#EADAC2"/>
      <ellipse cx="66" cy="52" rx="15" ry="38" transform="rotate(-10 66 52)" fill="#FFFDF9" stroke="#C9B39B" stroke-width="4"/>
      <ellipse cx="66" cy="54" rx="7" ry="24" transform="rotate(-10 66 54)" fill="#FFB8C2"/>
      <ellipse cx="114" cy="52" rx="15" ry="38" transform="rotate(10 114 52)" fill="#FFFDF9" stroke="#C9B39B" stroke-width="4"/>
      <ellipse cx="114" cy="54" rx="7" ry="24" transform="rotate(10 114 54)" fill="#FFB8C2"/>
      <circle cx="90" cy="108" r="46" fill="#FFFDF9" stroke="#C9B39B" stroke-width="4"/>
      <circle cx="72" cy="102" r="6" fill="#3A241E"/>
      <circle cx="108" cy="102" r="6" fill="#3A241E"/>
      <circle cx="70" cy="100" r="2" fill="#FFF"/>
      <circle cx="106" cy="100" r="2" fill="#FFF"/>
      <ellipse cx="60" cy="114" rx="8" ry="5" fill="#FFBAC4" opacity="0.8"/>
      <ellipse cx="120" cy="114" rx="8" ry="5" fill="#FFBAC4" opacity="0.8"/>
      <ellipse cx="90" cy="113" rx="6" ry="4.5" fill="#FF8599"/>
      <path d="M82 122 Q90 129 98 122" stroke="#3A241E" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    </svg>`,

    fox: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="48" ry="10" fill="#EADAC2"/>
      <polygon points="44,86 52,32 82,66" fill="#F27A35" stroke="#B84B14" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="54,74 58,46 74,66" fill="#FFE0C2"/>
      <polygon points="136,86 128,32 98,66" fill="#F27A35" stroke="#B84B14" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="126,74 122,46 106,66" fill="#FFE0C2"/>
      <ellipse cx="90" cy="106" rx="52" ry="44" fill="#F27A35" stroke="#B84B14" stroke-width="4"/>
      <path d="M40 108 Q64 96 90 124 Q116 96 140 108 C134 136 112 150 90 150 C68 150 46 136 40 108Z" fill="#FFF8EE"/>
      <circle cx="70" cy="100" r="5.5" fill="#3A241E"/>
      <circle cx="110" cy="100" r="5.5" fill="#3A241E"/>
      <ellipse cx="90" cy="116" rx="7" ry="5" fill="#3A241E"/>
      <path d="M82 126 Q90 133 98 126" stroke="#3A241E" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    </svg>`,

    cat: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="46" ry="10" fill="#EADAC2"/>
      <polygon points="48,88 52,40 82,68" fill="#FFB65C" stroke="#C97E24" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="132,88 128,40 98,68" fill="#FFB65C" stroke="#C97E24" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="90" cy="108" r="46" fill="#FFB65C" stroke="#C97E24" stroke-width="4"/>
      <path d="M84 64 L84 78 M90 62 L90 79 M96 64 L96 78" stroke="#D47E1E" stroke-width="4" stroke-linecap="round"/>
      <circle cx="72" cy="104" r="5.5" fill="#3A241E"/>
      <circle cx="108" cy="104" r="5.5" fill="#3A241E"/>
      <polygon points="85,112 95,112 90,118" fill="#FF7B89"/>
      <path d="M82 122 Q90 128 98 122" stroke="#3A241E" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <path d="M36 108 L58 110 M36 118 L58 116 M144 108 L122 110 M144 118 L122 116" stroke="#9C6018" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`,

    dog: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="46" ry="10" fill="#EADAC2"/>
      <ellipse cx="44" cy="102" rx="16" ry="34" transform="rotate(14 44 102)" fill="#9E673E" stroke="#6B4223" stroke-width="4"/>
      <ellipse cx="136" cy="102" rx="16" ry="34" transform="rotate(-14 136 102)" fill="#9E673E" stroke="#6B4223" stroke-width="4"/>
      <circle cx="90" cy="104" r="46" fill="#D99B66" stroke="#8C592D" stroke-width="4"/>
      <ellipse cx="90" cy="120" rx="22" ry="16" fill="#FFF4E4"/>
      <circle cx="72" cy="96" r="5.5" fill="#3A241E"/>
      <circle cx="108" cy="96" r="5.5" fill="#3A241E"/>
      <ellipse cx="90" cy="112" rx="8" ry="6" fill="#3A241E"/>
      <path d="M84 124 Q90 134 96 124" fill="#FF7C8B" stroke="#3A241E" stroke-width="3"/>
    </svg>`,

    elephant: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="50" ry="10" fill="#EADAC2"/>
      <ellipse cx="42" cy="96" rx="26" ry="36" fill="#8FBCE6" stroke="#5384B5" stroke-width="4"/>
      <ellipse cx="44" cy="98" rx="15" ry="22" fill="#F8C8D4"/>
      <ellipse cx="138" cy="96" rx="26" ry="36" fill="#8FBCE6" stroke="#5384B5" stroke-width="4"/>
      <ellipse cx="136" cy="98" rx="15" ry="22" fill="#F8C8D4"/>
      <circle cx="90" cy="98" r="42" fill="#A6CEF0" stroke="#5384B5" stroke-width="4"/>
      <path d="M82 110 C82 142 104 150 116 136" stroke="#8FBCE6" stroke-width="18" stroke-linecap="round" fill="none"/>
      <path d="M82 110 C82 142 104 150 116 136" stroke="#5384B5" stroke-width="4" stroke-linecap="round" fill="none"/>
      <circle cx="74" cy="92" r="5.5" fill="#3A241E"/>
      <circle cx="106" cy="92" r="5.5" fill="#3A241E"/>
      <ellipse cx="64" cy="104" rx="6" ry="4" fill="#FFBAC4"/>
      <ellipse cx="116" cy="104" rx="6" ry="4" fill="#FFBAC4"/>
    </svg>`,

    duck: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="156" rx="48" ry="10" fill="#D5EEFF"/>
      <ellipse cx="94" cy="122" rx="46" ry="30" fill="#FFE047" stroke="#D19D10" stroke-width="4"/>
      <circle cx="76" cy="78" r="32" fill="#FFE047" stroke="#D19D10" stroke-width="4"/>
      <ellipse cx="46" cy="84" rx="16" ry="9" fill="#FF8F33" stroke="#C95F0E" stroke-width="3.5"/>
      <circle cx="68" cy="72" r="5" fill="#3A241E"/>
      <circle cx="66" cy="70" r="1.8" fill="#FFF"/>
      <path d="M84 118 Q106 110 116 126 Q98 136 84 126Z" fill="#FFD028" stroke="#D19D10" stroke-width="3"/>
    </svg>`,

    red: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="34" ry="8" fill="#EADAC2"/>
      <path d="M90 128 L90 156" stroke="#9C846E" stroke-width="3.5"/>
      <path d="M90 124 C50 118 36 82 44 54 C52 28 80 24 90 36 C100 24 128 28 136 54 C144 82 130 118 90 124Z" fill="#FF5454" stroke="#C42B2B" stroke-width="4"/>
      <ellipse cx="68" cy="58" rx="10" ry="18" transform="rotate(-20 68 58)" fill="#FFA0A0" opacity="0.7"/>
      <circle cx="76" cy="82" r="5" fill="#3A241E"/>
      <circle cx="104" cy="82" r="5" fill="#3A241E"/>
      <path d="M83 94 Q90 101 97 94" stroke="#3A241E" stroke-width="3.8" stroke-linecap="round" fill="none"/>
    </svg>`,

    yellow: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="38" ry="8" fill="#EADAC2"/>
      <path d="M90 26 C118 60 134 86 134 108 A44 44 0 1 1 46 108 C46 86 62 60 90 26Z" fill="#FFD93D" stroke="#D49E11" stroke-width="4"/>
      <ellipse cx="70" cy="96" rx="8" ry="15" transform="rotate(-14 70 96)" fill="#FFF4B0" opacity="0.8"/>
      <circle cx="76" cy="108" r="5" fill="#3A241E"/>
      <circle cx="104" cy="108" r="5" fill="#3A241E"/>
      <path d="M83 120 Q90 127 97 120" stroke="#3A241E" stroke-width="3.8" stroke-linecap="round" fill="none"/>
    </svg>`,

    blue: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="46" ry="9" fill="#EADAC2"/>
      <path d="M46 124 C28 124 22 106 32 94 C26 76 42 58 62 64 C70 42 106 40 116 62 C136 58 154 76 148 96 C158 108 150 124 132 124 Z" fill="#5BB5FF" stroke="#2D7CC2" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="74" cy="94" r="5" fill="#23364A"/>
      <circle cx="106" cy="94" r="5" fill="#23364A"/>
      <path d="M84 104 Q90 111 96 104" stroke="#23364A" stroke-width="3.6" stroke-linecap="round" fill="none"/>
    </svg>`,

    green: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="42" ry="9" fill="#EADAC2"/>
      <path d="M42 134 C38 78 78 34 138 38 C142 98 100 142 42 134Z" fill="#5FD175" stroke="#2E9442" stroke-width="4" stroke-linejoin="round"/>
      <path d="M36 142 Q82 94 126 52" stroke="#2E9442" stroke-width="4" stroke-linecap="round" fill="none"/>
      <circle cx="84" cy="86" r="4.8" fill="#26422C"/>
      <circle cx="106" cy="86" r="4.8" fill="#26422C"/>
      <path d="M90 96 Q95 102 100 96" stroke="#26422C" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    </svg>`,

    star: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="40" ry="9" fill="#EADAC2"/>
      <polygon points="90,26 108,66 152,72 120,102 128,146 90,124 52,146 60,102 28,72 72,66" fill="#FFD34E" stroke="#D99816" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="76" cy="92" r="5" fill="#3A241E"/>
      <circle cx="104" cy="92" r="5" fill="#3A241E"/>
      <path d="M84 103 Q90 110 96 103" stroke="#3A241E" stroke-width="3.6" stroke-linecap="round" fill="none"/>
    </svg>`,

    sun: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <g stroke="#FFB02E" stroke-width="8" stroke-linecap="round">
        <line x1="90" y1="18" x2="90" y2="34"/>
        <line x1="90" y1="146" x2="90" y2="162"/>
        <line x1="18" y1="90" x2="34" y2="90"/>
        <line x1="146" y1="90" x2="162" y2="90"/>
        <line x1="39" y1="39" x2="50" y2="50"/>
        <line x1="130" y1="130" x2="141" y2="141"/>
        <line x1="141" y1="39" x2="130" y2="50"/>
        <line x1="50" y1="130" x2="39" y2="141"/>
      </g>
      <circle cx="90" cy="90" r="44" fill="#FFD24C" stroke="#E29216" stroke-width="4"/>
      <circle cx="74" cy="86" r="5" fill="#3A241E"/>
      <circle cx="106" cy="86" r="5" fill="#3A241E"/>
      <ellipse cx="64" cy="96" rx="6" ry="3.5" fill="#FF9378"/>
      <ellipse cx="116" cy="96" rx="6" ry="3.5" fill="#FF9378"/>
      <path d="M82 98 Q90 107 98 98" stroke="#3A241E" stroke-width="3.8" stroke-linecap="round" fill="none"/>
    </svg>`
  };

  function renderMedia(item, animClass) {
    const cls = animClass || item.anim || 'anim-float';
    // 支持自定义课程包配置真实视频或外链图片
    if (item.videoUrl) {
      return `<video src="${item.videoUrl}" autoplay loop muted playsinline class="${cls}"></video>`;
    }
    if (item.imageUrl) {
      return `<img src="${item.imageUrl}" alt="${item.en}" class="${cls}" />`;
    }
    if (item.artId && SVGS[item.artId]) {
      return `<div class="${cls}" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">${SVGS[item.artId]}</div>`;
    }
    const emoji = item.emoji || '🌟';
    return `<div class="${cls}" style="font-size:96px;line-height:1;">${emoji}</div>`;
  }

  function register(extraMap) {
    Object.assign(SVGS, extraMap || {});
  }

  return { SVGS, register, renderMedia };
})();
