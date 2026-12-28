// 扩展绘本风离线 SVG 插画库 Part 1（水果补充 + 动物补充 + 自然色彩补充）
(function () {
  if (!window.WonderArt || !window.WonderArt.register) return;

  window.WonderArt.register({
    peach: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="44" ry="9" fill="#EADAC2"/>
      <path d="M90 48 C104 28 126 28 130 44 C116 54 102 54 90 48Z" fill="#6BCB77" stroke="#3D8C48" stroke-width="3.5"/>
      <path d="M90 150 C52 140 36 104 42 74 C48 48 74 44 90 58 C106 44 132 48 138 74 C144 104 128 140 90 150Z" fill="#FF9E92" stroke="#D96256" stroke-width="4"/>
      <path d="M90 60 Q98 92 90 144" stroke="#F0786C" stroke-width="3" fill="none" opacity="0.5"/>
      <circle cx="74" cy="100" r="5" fill="#3A241E"/><circle cx="106" cy="100" r="5" fill="#3A241E"/>
      <ellipse cx="64" cy="110" rx="6" ry="3.5" fill="#FF6E7F" opacity="0.6"/>
      <ellipse cx="116" cy="110" rx="6" ry="3.5" fill="#FF6E7F" opacity="0.6"/>
      <path d="M82 112 Q90 120 98 112" stroke="#3A241E" stroke-width="3.8" stroke-linecap="round" fill="none"/>
    </svg>`,

    pear: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="42" ry="9" fill="#EADAC2"/>
      <path d="M90 42 L94 24" stroke="#7A4F2B" stroke-width="6" stroke-linecap="round"/>
      <path d="M94 34 C112 22 126 28 122 42 C110 46 100 44 94 34Z" fill="#6BCB77" stroke="#3D8C48" stroke-width="3"/>
      <path d="M90 44 C72 44 66 64 62 82 C54 102 44 114 48 132 C52 148 70 154 90 154 C110 154 128 148 132 132 C136 114 126 102 118 82 C114 64 108 44 90 44Z" fill="#DCE85C" stroke="#9EB025" stroke-width="4"/>
      <circle cx="76" cy="114" r="5" fill="#3A241E"/><circle cx="104" cy="114" r="5" fill="#3A241E"/>
      <path d="M84 125 Q90 132 96 125" stroke="#3A241E" stroke-width="3.8" stroke-linecap="round" fill="none"/>
    </svg>`,

    cherry: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="48" ry="9" fill="#EADAC2"/>
      <path d="M62 112 Q72 56 96 34 Q108 62 118 112" stroke="#538A3E" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M96 34 C114 22 134 28 130 44 C116 48 104 44 96 34Z" fill="#6BCB77" stroke="#3D8C48" stroke-width="3"/>
      <circle cx="62" cy="122" r="28" fill="#E8384F" stroke="#A81D31" stroke-width="4"/>
      <circle cx="118" cy="122" r="28" fill="#FF4B63" stroke="#A81D31" stroke-width="4"/>
      <circle cx="52" cy="112" r="6" fill="#FF9CA8" opacity="0.7"/>
      <circle cx="108" cy="112" r="6" fill="#FF9CA8" opacity="0.7"/>
      <circle cx="56" cy="122" r="3.5" fill="#3A241E"/><circle cx="68" cy="122" r="3.5" fill="#3A241E"/>
      <path d="M58 130 Q62 134 66 130" stroke="#3A241E" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      <circle cx="112" cy="122" r="3.5" fill="#3A241E"/><circle cx="124" cy="122" r="3.5" fill="#3A241E"/>
      <path d="M114 130 Q118 134 122 130" stroke="#3A241E" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    </svg>`,

    mango: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="46" ry="9" fill="#EADAC2"/>
      <path d="M114 40 C130 24 148 30 144 46 C130 52 120 48 114 40Z" fill="#6BCB77" stroke="#3D8C48" stroke-width="3"/>
      <path d="M112 42 C138 56 142 104 114 136 C90 160 52 154 44 128 C36 102 64 36 112 42Z" fill="#FFB830" stroke="#D17B10" stroke-width="4"/>
      <ellipse cx="78" cy="78" rx="12" ry="22" transform="rotate(24 78 78)" fill="#FFE28A" opacity="0.65"/>
      <circle cx="78" cy="106" r="4.8" fill="#3A241E"/><circle cx="102" cy="104" r="4.8" fill="#3A241E"/>
      <path d="M84 116 Q91 123 98 115" stroke="#3A241E" stroke-width="3.6" stroke-linecap="round" fill="none"/>
    </svg>`,

    pineapple: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="160" rx="40" ry="8" fill="#EADAC2"/>
      <path d="M90 64 L64 28 L82 54 L90 18 L98 54 L116 28 L90 64Z" fill="#52BD64" stroke="#2F803E" stroke-width="3.5" stroke-linejoin="round"/>
      <ellipse cx="90" cy="112" rx="40" ry="46" fill="#FFC83D" stroke="#CC8810" stroke-width="4"/>
      <path d="M62 88 L118 136 M62 136 L118 88" stroke="#E09A19" stroke-width="2.5" opacity="0.55"/>
      <circle cx="76" cy="108" r="5" fill="#3A241E"/><circle cx="104" cy="108" r="5" fill="#3A241E"/>
      <path d="M82 120 Q90 128 98 120" stroke="#3A241E" stroke-width="3.8" stroke-linecap="round" fill="none"/>
    </svg>`,

    lemon: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="154" rx="48" ry="9" fill="#EADAC2"/>
      <path d="M32 96 C40 60 72 48 90 48 C108 48 140 60 148 96 C140 132 108 144 90 144 C72 144 40 132 32 96Z" fill="#FFF04D" stroke="#D1B212" stroke-width="4"/>
      <circle cx="30" cy="96" r="8" fill="#FFF04D" stroke="#D1B212" stroke-width="3.5"/>
      <circle cx="150" cy="96" r="8" fill="#FFF04D" stroke="#D1B212" stroke-width="3.5"/>
      <circle cx="74" cy="94" r="5" fill="#3A241E"/><circle cx="106" cy="94" r="5" fill="#3A241E"/>
      <path d="M82 106 Q90 114 98 106" stroke="#3A241E" stroke-width="3.8" stroke-linecap="round" fill="none"/>
    </svg>`,

    blueberry: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="48" ry="9" fill="#EADAC2"/>
      <circle cx="66" cy="116" r="32" fill="#4E6EDB" stroke="#2D4599" stroke-width="4"/>
      <circle cx="114" cy="116" r="32" fill="#5D7EEB" stroke="#2D4599" stroke-width="4"/>
      <circle cx="90" cy="84" r="34" fill="#6889F5" stroke="#2D4599" stroke-width="4"/>
      <polygon points="82,52 90,44 98,52 94,58 86,58" fill="#2D4599"/>
      <circle cx="78" cy="84" r="4.5" fill="#232B45"/><circle cx="102" cy="84" r="4.5" fill="#232B45"/>
      <path d="M84 94 Q90 100 96 94" stroke="#232B45" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    </svg>`,

    kiwi: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="46" ry="9" fill="#EADAC2"/>
      <circle cx="90" cy="98" r="52" fill="#9E6E40" stroke="#6E4925" stroke-width="4"/>
      <circle cx="90" cy="98" r="43" fill="#8CD94B"/>
      <ellipse cx="90" cy="98" rx="18" ry="22" fill="#E9F9C4"/>
      <circle cx="70" cy="78" r="2.8" fill="#2E2218"/><circle cx="110" cy="78" r="2.8" fill="#2E2218"/>
      <circle cx="64" cy="100" r="2.8" fill="#2E2218"/><circle cx="116" cy="100" r="2.8" fill="#2E2218"/>
      <circle cx="72" cy="122" r="2.8" fill="#2E2218"/><circle cx="108" cy="122" r="2.8" fill="#2E2218"/>
      <circle cx="82" cy="95" r="4" fill="#2E2218"/><circle cx="98" cy="95" r="4" fill="#2E2218"/>
      <path d="M85 104 Q90 109 95 104" stroke="#2E2218" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>`,

    lion: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="160" rx="48" ry="9" fill="#EADAC2"/>
      <g fill="#E67A28" stroke="#A64E12" stroke-width="3.5">
        <circle cx="90" cy="44" r="20"/><circle cx="128" cy="58" r="20"/><circle cx="142" cy="96" r="20"/>
        <circle cx="126" cy="134" r="20"/><circle cx="90" cy="146" r="20"/><circle cx="54" cy="134" r="20"/>
        <circle cx="38" cy="96" r="20"/><circle cx="52" cy="58" r="20"/>
      </g>
      <circle cx="90" cy="96" r="44" fill="#FFD166" stroke="#C98A1A" stroke-width="4"/>
      <circle cx="74" cy="92" r="5.5" fill="#3A241E"/><circle cx="106" cy="92" r="5.5" fill="#3A241E"/>
      <polygon points="83,103 97,103 90,111" fill="#8C4A1C"/>
      <path d="M80 116 Q90 124 100 116" stroke="#3A241E" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </svg>`,

    panda: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="46" ry="9" fill="#EADAC2"/>
      <circle cx="52" cy="58" r="18" fill="#2E2A2B"/><circle cx="128" cy="58" r="18" fill="#2E2A2B"/>
      <circle cx="90" cy="102" r="50" fill="#FFFFFF" stroke="#3A3537" stroke-width="4"/>
      <ellipse cx="70" cy="98" rx="14" ry="17" transform="rotate(-14 70 98)" fill="#2E2A2B"/>
      <ellipse cx="110" cy="98" rx="14" ry="17" transform="rotate(14 110 98)" fill="#2E2A2B"/>
      <circle cx="72" cy="96" r="4.5" fill="#FFF"/><circle cx="108" cy="96" r="4.5" fill="#FFF"/>
      <ellipse cx="90" cy="112" rx="7" ry="5" fill="#2E2A2B"/>
      <path d="M82 122 Q90 129 98 122" stroke="#2E2A2B" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="56" cy="116" rx="7" ry="4.5" fill="#FFBAC4"/>
      <ellipse cx="124" cy="116" rx="7" ry="4.5" fill="#FFBAC4"/>
    </svg>`,

    tiger: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="46" ry="9" fill="#EADAC2"/>
      <circle cx="54" cy="60" r="16" fill="#FF9838" stroke="#B85C0B" stroke-width="4"/>
      <circle cx="126" cy="60" r="16" fill="#FF9838" stroke="#B85C0B" stroke-width="4"/>
      <circle cx="90" cy="102" r="48" fill="#FF9838" stroke="#B85C0B" stroke-width="4"/>
      <path d="M82 56 L84 72 M90 54 L90 74 M98 56 L96 72 M44 96 L58 98 M44 108 L58 106 M136 96 L122 98 M136 108 L122 106" stroke="#3A241E" stroke-width="4.5" stroke-linecap="round"/>
      <ellipse cx="90" cy="120" rx="22" ry="15" fill="#FFF5E2"/>
      <circle cx="74" cy="96" r="5.5" fill="#3A241E"/><circle cx="106" cy="96" r="5.5" fill="#3A241E"/>
      <polygon points="84,108 96,108 90,115" fill="#FF6E7F"/>
      <path d="M82 122 Q90 129 98 122" stroke="#3A241E" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </svg>`,

    monkey: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="46" ry="9" fill="#EADAC2"/>
      <circle cx="42" cy="96" r="18" fill="#A66B3B" stroke="#6E4220" stroke-width="4"/>
      <circle cx="42" cy="96" r="10" fill="#FFE0BC"/>
      <circle cx="138" cy="96" r="18" fill="#A66B3B" stroke="#6E4220" stroke-width="4"/>
      <circle cx="138" cy="96" r="10" fill="#FFE0BC"/>
      <circle cx="90" cy="98" r="46" fill="#A66B3B" stroke="#6E4220" stroke-width="4"/>
      <path d="M56 102 C56 76 76 74 90 84 C104 74 124 76 124 102 C124 128 110 140 90 140 C70 140 56 128 56 102Z" fill="#FFE0BC"/>
      <circle cx="74" cy="98" r="5.5" fill="#3A241E"/><circle cx="106" cy="98" r="5.5" fill="#3A241E"/>
      <path d="M78 118 Q90 130 102 118" stroke="#3A241E" stroke-width="3.8" fill="none" stroke-linecap="round"/>
    </svg>`,

    bear: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="46" ry="9" fill="#EADAC2"/>
      <circle cx="52" cy="58" r="18" fill="#B57B4C" stroke="#784B28" stroke-width="4"/>
      <circle cx="52" cy="58" r="9" fill="#E8BA8E"/>
      <circle cx="128" cy="58" r="18" fill="#B57B4C" stroke="#784B28" stroke-width="4"/>
      <circle cx="128" cy="58" r="9" fill="#E8BA8E"/>
      <circle cx="90" cy="102" r="48" fill="#B57B4C" stroke="#784B28" stroke-width="4"/>
      <ellipse cx="90" cy="118" rx="22" ry="17" fill="#F2D2B0"/>
      <circle cx="72" cy="94" r="5.5" fill="#3A241E"/><circle cx="108" cy="94" r="5.5" fill="#3A241E"/>
      <ellipse cx="90" cy="110" rx="8" ry="6" fill="#3A241E"/>
      <path d="M82 122 Q90 129 98 122" stroke="#3A241E" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </svg>`,

    frog: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="156" rx="50" ry="9" fill="#D5F2DA"/>
      <circle cx="62" cy="64" r="20" fill="#6AD45F" stroke="#348A2C" stroke-width="4"/>
      <circle cx="118" cy="64" r="20" fill="#6AD45F" stroke="#348A2C" stroke-width="4"/>
      <circle cx="62" cy="64" r="11" fill="#FFF"/><circle cx="118" cy="64" r="11" fill="#FFF"/>
      <circle cx="62" cy="64" r="5.5" fill="#233322"/><circle cx="118" cy="64" r="5.5" fill="#233322"/>
      <ellipse cx="90" cy="108" rx="54" ry="40" fill="#6AD45F" stroke="#348A2C" stroke-width="4"/>
      <ellipse cx="56" cy="110" rx="8" ry="5" fill="#FFA6B2"/>
      <ellipse cx="124" cy="110" rx="8" ry="5" fill="#FFA6B2"/>
      <path d="M68 112 Q90 130 112 112" stroke="#233322" stroke-width="4" fill="none" stroke-linecap="round"/>
    </svg>`,

    bird: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="44" ry="9" fill="#EADAC2"/>
      <path d="M128 96 L154 84 L144 106 Z" fill="#4DA8F5" stroke="#246EB0" stroke-width="3.5"/>
      <circle cx="88" cy="98" r="44" fill="#66C2FF" stroke="#246EB0" stroke-width="4"/>
      <ellipse cx="96" cy="108" rx="22" ry="15" transform="rotate(-12 96 108)" fill="#4DA8F5" stroke="#246EB0" stroke-width="3.5"/>
      <polygon points="32,96 50,88 50,104" fill="#FFA436" stroke="#C96F0A" stroke-width="3"/>
      <circle cx="68" cy="88" r="5.5" fill="#23364A"/>
      <circle cx="66" cy="86" r="1.8" fill="#FFF"/>
      <path d="M78 140 L78 154 M100 140 L100 154" stroke="#D97B18" stroke-width="5" stroke-linecap="round"/>
    </svg>`,

    fish: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="156" rx="48" ry="9" fill="#D4EEFF"/>
      <polygon points="124,96 158,64 154,128" fill="#FF8747" stroke="#C94E14" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="86" cy="96" rx="50" ry="36" fill="#FF9F4A" stroke="#C94E14" stroke-width="4"/>
      <path d="M84 62 Q94 96 84 130 M104 68 Q112 96 104 124" stroke="#FFF4D6" stroke-width="7" fill="none" opacity="0.85"/>
      <circle cx="58" cy="88" r="7" fill="#FFF"/><circle cx="57" cy="88" r="4" fill="#2B2118"/>
      <path d="M44 106 Q52 112 60 106" stroke="#2B2118" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <circle cx="28" cy="64" r="5" fill="#8CD4FF"/><circle cx="38" cy="48" r="7" fill="#8CD4FF"/>
    </svg>`,

    pig: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="46" ry="9" fill="#EADAC2"/>
      <polygon points="48,80 42,42 78,60" fill="#FFA8BA" stroke="#D16880" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="132,80 138,42 102,60" fill="#FFA8BA" stroke="#D16880" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="90" cy="102" r="48" fill="#FFB8C8" stroke="#D16880" stroke-width="4"/>
      <circle cx="72" cy="92" r="5.5" fill="#3A241E"/><circle cx="108" cy="92" r="5.5" fill="#3A241E"/>
      <ellipse cx="90" cy="112" rx="18" ry="13" fill="#FF8FA8" stroke="#D16880" stroke-width="3.5"/>
      <circle cx="83" cy="112" r="3.5" fill="#8C3649"/><circle cx="97" cy="112" r="3.5" fill="#8C3649"/>
      <path d="M82 130 Q90 136 98 130" stroke="#3A241E" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    </svg>`,

    cow: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="46" ry="9" fill="#EADAC2"/>
      <path d="M62 58 Q56 36 68 38" stroke="#F0CA78" stroke-width="9" stroke-linecap="round" fill="none"/>
      <path d="M118 58 Q124 36 112 38" stroke="#F0CA78" stroke-width="9" stroke-linecap="round" fill="none"/>
      <ellipse cx="42" cy="78" rx="16" ry="10" transform="rotate(-18 42 78)" fill="#FFF" stroke="#3A3537" stroke-width="3.5"/>
      <ellipse cx="138" cy="78" rx="16" ry="10" transform="rotate(18 138 78)" fill="#FFF" stroke="#3A3537" stroke-width="3.5"/>
      <ellipse cx="90" cy="100" rx="46" ry="44" fill="#FFFFFF" stroke="#3A3537" stroke-width="4"/>
      <circle cx="64" cy="80" r="14" fill="#3A3537"/>
      <circle cx="72" cy="92" r="5.5" fill="#232020"/><circle cx="108" cy="92" r="5.5" fill="#232020"/>
      <ellipse cx="90" cy="122" rx="30" ry="18" fill="#FFC4CE" stroke="#D18896" stroke-width="3.5"/>
      <circle cx="78" cy="120" r="3.5" fill="#7D434F"/><circle cx="102" cy="120" r="3.5" fill="#7D434F"/>
    </svg>`,

    pink: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="40" ry="8" fill="#EADAC2"/>
      <path d="M90 144 C46 112 32 76 48 54 C62 36 82 44 90 60 C98 44 118 36 132 54 C148 76 134 112 90 144Z" fill="#FF85B3" stroke="#D14B7F" stroke-width="4"/>
      <circle cx="74" cy="88" r="5" fill="#3A241E"/><circle cx="106" cy="88" r="5" fill="#3A241E"/>
      <path d="M83 100 Q90 107 97 100" stroke="#3A241E" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </svg>`,

    purple: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="40" ry="8" fill="#EADAC2"/>
      <polygon points="90,28 138,76 90,148 42,76" fill="#A67BFF" stroke="#6E44C9" stroke-width="4" stroke-linejoin="round"/>
      <polyline points="42,76 90,94 138,76" fill="none" stroke="#D2BDFF" stroke-width="3"/>
      <circle cx="76" cy="84" r="4.8" fill="#2A1E3A"/><circle cx="104" cy="84" r="4.8" fill="#2A1E3A"/>
      <path d="M84 95 Q90 101 96 95" stroke="#2A1E3A" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </svg>`,

    white: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="44" ry="8" fill="#DCE9F5"/>
      <circle cx="90" cy="120" r="34" fill="#FFFFFF" stroke="#B6C8D9" stroke-width="4"/>
      <circle cx="90" cy="70" r="26" fill="#FFFFFF" stroke="#B6C8D9" stroke-width="4"/>
      <circle cx="81" cy="66" r="4" fill="#2E3A47"/><circle cx="99" cy="66" r="4" fill="#2E3A47"/>
      <polygon points="90,71 106,75 90,79" fill="#FF8C38"/>
      <rect x="66" y="102" width="48" height="10" rx="5" fill="#FF6B6B"/>
    </svg>`,

    moon: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <circle cx="90" cy="90" r="64" fill="#324376"/>
      <path d="M108 42 A48 48 0 1 0 132 126 A38 38 0 1 1 108 42Z" fill="#FFE066" stroke="#D9A718" stroke-width="3.5"/>
      <circle cx="122" cy="62" r="4" fill="#FFF"/><circle cx="136" cy="86" r="3" fill="#FFF"/>
      <circle cx="76" cy="96" r="4" fill="#3A2E25"/>
      <path d="M74 108 Q80 113 86 108" stroke="#3A2E25" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>`,

    rainbow: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <path d="M26 124 A64 64 0 0 1 154 124" stroke="#FF5E5E" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path d="M38 124 A52 52 0 0 1 142 124" stroke="#FFB83D" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path d="M50 124 A40 40 0 0 1 130 124" stroke="#5FD175" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path d="M62 124 A28 28 0 0 1 118 124" stroke="#5BB5FF" stroke-width="12" fill="none" stroke-linecap="round"/>
      <circle cx="34" cy="128" r="18" fill="#FFF" stroke="#CBDCEB" stroke-width="3"/>
      <circle cx="52" cy="132" r="14" fill="#FFF" stroke="#CBDCEB" stroke-width="3"/>
      <circle cx="146" cy="128" r="18" fill="#FFF" stroke="#CBDCEB" stroke-width="3"/>
      <circle cx="128" cy="132" r="14" fill="#FFF" stroke="#CBDCEB" stroke-width="3"/>
    </svg>`,

    flower: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <path d="M90 108 L90 158" stroke="#4BB862" stroke-width="8" stroke-linecap="round"/>
      <path d="M90 136 C112 122 124 128 118 142 C106 146 96 144 90 136Z" fill="#6BCB77" stroke="#348A42" stroke-width="3"/>
      <g fill="#FF8FB1" stroke="#D1567C" stroke-width="3.5">
        <circle cx="90" cy="48" r="20"/><circle cx="122" cy="70" r="20"/><circle cx="110" cy="106" r="20"/>
        <circle cx="70" cy="106" r="20"/><circle cx="58" cy="70" r="20"/>
      </g>
      <circle cx="90" cy="80" r="22" fill="#FFD94A" stroke="#D49E11" stroke-width="3.5"/>
      <circle cx="82" cy="78" r="3.8" fill="#3A241E"/><circle cx="98" cy="78" r="3.8" fill="#3A241E"/>
      <path d="M85 87 Q90 92 95 87" stroke="#3A241E" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>`
  });

  // 统一课程词卡构造器：自然温柔、简短口语化的中文引导 + 清晰英文短词
  let cardSeed = 0;
  window.makeLessonCard = function (cfg) {
    const en = cfg.en;
    const zh = cfg.zh;
    const cue = cfg.cue || zh;
    const shortEn = cfg.shortEn || `${en}!`;
    const templates = [
      `这是${cue}，跟我一起读`,
      `你看，${cue}，来念一遍`,
      `${cue}，我们一起说`,
      `这是${zh}，跟我读一遍`
    ];
    const introZh = templates[cardSeed++ % templates.length];
    return {
      id: cfg.id,
      en: en,
      zh: zh,
      cue: cue,
      artId: cfg.artId || cfg.id,
      anim: cfg.anim || 'anim-float',
      accepted: (cfg.accepted || []).concat([en.toLowerCase(), zh]),
      guide: {
        enlightenment: {
          zh: introZh,
          en: `${en}. ${en}.`
        },
        balanced: {
          zh: `${zh}，跟我读`,
          en: `${en}. ${shortEn}`
        },
        immersion: {
          zh: `${zh}`,
          en: `${en}. ${shortEn}`
        }
      },
      listenPrompt: {
        zh: `找一找，${zh}在哪里`,
        en: `${en}`
      },
      praise: {
        zh: `真棒，${zh}读得很好听`,
        en: `Good job! ${en}!`
      }
    };
  };
})();
