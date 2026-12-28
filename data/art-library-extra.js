// 扩展绘本风离线 SVG 插画库 Part 2（交通工具 + 身体动作 + 美味食物与日常）
(function () {
  if (!window.WonderArt || !window.WonderArt.register) return;

  window.WonderArt.register({
    // --- 交通工具 ---
    car: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="148" rx="64" ry="9" fill="#EADAC2"/>
      <path d="M48 92 L64 62 L116 62 L132 92 Z" fill="#FF6B5E" stroke="#C43B30" stroke-width="4" stroke-linejoin="round"/>
      <path d="M68 68 L112 68 L122 90 L58 90 Z" fill="#D8F3FF"/>
      <rect x="24" y="90" width="132" height="40" rx="18" fill="#FF6B5E" stroke="#C43B30" stroke-width="4"/>
      <circle cx="38" cy="108" r="7" fill="#FFE675"/>
      <circle cx="54" cy="132" r="18" fill="#3A3537"/><circle cx="54" cy="132" r="8" fill="#E6E1DC"/>
      <circle cx="126" cy="132" r="18" fill="#3A3537"/><circle cx="126" cy="132" r="8" fill="#E6E1DC"/>
    </svg>`,

    bus: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="150" rx="66" ry="9" fill="#EADAC2"/>
      <rect x="22" y="54" width="136" height="78" rx="16" fill="#FFD040" stroke="#CC8F10" stroke-width="4"/>
      <rect x="34" y="68" width="26" height="28" rx="6" fill="#D8F3FF" stroke="#CC8F10" stroke-width="3"/>
      <rect x="68" y="68" width="26" height="28" rx="6" fill="#D8F3FF" stroke="#CC8F10" stroke-width="3"/>
      <rect x="102" y="68" width="26" height="28" rx="6" fill="#D8F3FF" stroke="#CC8F10" stroke-width="3"/>
      <rect x="136" y="68" width="14" height="28" rx="4" fill="#D8F3FF" stroke="#CC8F10" stroke-width="3"/>
      <line x1="24" y1="108" x2="156" y2="108" stroke="#E8861A" stroke-width="6"/>
      <circle cx="54" cy="134" r="17" fill="#3A3537"/><circle cx="54" cy="134" r="7" fill="#E6E1DC"/>
      <circle cx="126" cy="134" r="17" fill="#3A3537"/><circle cx="126" cy="134" r="7" fill="#E6E1DC"/>
    </svg>`,

    train: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="150" rx="64" ry="9" fill="#EADAC2"/>
      <circle cx="52" cy="40" r="10" fill="#DDE8F0"/><circle cx="66" cy="30" r="13" fill="#EEF5FA"/>
      <rect x="44" y="52" width="18" height="28" rx="4" fill="#FF6B5E" stroke="#B83B30" stroke-width="3.5"/>
      <rect x="32" y="78" width="66" height="52" rx="10" fill="#5AA9FF" stroke="#2D6FB8" stroke-width="4"/>
      <rect x="96" y="56" width="52" height="74" rx="10" fill="#FF7868" stroke="#B83B30" stroke-width="4"/>
      <rect x="108" y="68" width="28" height="24" rx="6" fill="#D8F3FF"/>
      <circle cx="54" cy="134" r="15" fill="#3A3537"/><circle cx="90" cy="134" r="15" fill="#3A3537"/><circle cx="128" cy="134" r="18" fill="#3A3537"/>
    </svg>`,

    plane: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <circle cx="42" cy="134" r="18" fill="#EBF6FF"/><circle cx="140" cy="52" r="16" fill="#EBF6FF"/>
      <path d="M24 98 C34 80 68 74 128 76 L154 60 L146 84 C156 90 156 104 142 108 L46 112 C32 112 20 106 24 98Z" fill="#66B8FF" stroke="#2D75B8" stroke-width="4" stroke-linejoin="round"/>
      <path d="M74 96 L104 134 L120 130 L98 96 Z" fill="#FF8766" stroke="#C44D2D" stroke-width="3.5"/>
      <circle cx="64" cy="92" r="6" fill="#FFF"/><circle cx="84" cy="92" r="6" fill="#FFF"/><circle cx="104" cy="92" r="6" fill="#FFF"/>
    </svg>`,

    boat: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 138 Q45 128 70 138 T120 138 T160 138" stroke="#5BB5FF" stroke-width="8" stroke-linecap="round" fill="none"/>
      <line x1="90" y1="36" x2="90" y2="106" stroke="#7A4F2B" stroke-width="6" stroke-linecap="round"/>
      <polygon points="90,38 140,96 90,96" fill="#FF7868" stroke="#C44536" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="86,48 52,96 86,96" fill="#FFD64D" stroke="#CC9214" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M32 104 L148 104 L132 134 L48 134 Z" fill="#5AA9FF" stroke="#2D6FB8" stroke-width="4" stroke-linejoin="round"/>
    </svg>`,

    bike: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="150" rx="60" ry="8" fill="#EADAC2"/>
      <circle cx="48" cy="122" r="24" fill="none" stroke="#3A3537" stroke-width="6"/>
      <circle cx="132" cy="122" r="24" fill="none" stroke="#3A3537" stroke-width="6"/>
      <path d="M48 122 L82 84 L120 84 L132 122 M82 84 L92 122 L48 122 M120 84 L112 64 L128 64" stroke="#FF6B5E" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <line x1="72" y1="74" x2="92" y2="74" stroke="#3A3537" stroke-width="7" stroke-linecap="round"/>
    </svg>`,

    truck: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="150" rx="66" ry="9" fill="#EADAC2"/>
      <rect x="24" y="58" width="84" height="72" rx="10" fill="#6BCB77" stroke="#348A42" stroke-width="4"/>
      <path d="M108 76 L142 76 L156 98 L156 130 L108 130 Z" fill="#FFB84D" stroke="#CC7E14" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="116,84 138,84 146,100 116,100" fill="#D8F3FF"/>
      <circle cx="54" cy="134" r="17" fill="#3A3537"/><circle cx="54" cy="134" r="7" fill="#E6E1DC"/>
      <circle cx="130" cy="134" r="17" fill="#3A3537"/><circle cx="130" cy="134" r="7" fill="#E6E1DC"/>
    </svg>`,

    taxi: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="148" rx="64" ry="9" fill="#EADAC2"/>
      <rect x="76" y="48" width="28" height="14" rx="4" fill="#3A3537"/>
      <path d="M48 92 L64 62 L116 62 L132 92 Z" fill="#FFD93D" stroke="#C99610" stroke-width="4"/>
      <path d="M68 68 L112 68 L122 90 L58 90 Z" fill="#D8F3FF"/>
      <rect x="24" y="90" width="132" height="40" rx="18" fill="#FFD93D" stroke="#C99610" stroke-width="4"/>
      <rect x="58" y="104" width="14" height="10" fill="#3A3537"/><rect x="82" y="104" width="14" height="10" fill="#3A3537"/><rect x="106" y="104" width="14" height="10" fill="#3A3537"/>
      <circle cx="54" cy="132" r="17" fill="#3A3537"/><circle cx="126" cy="132" r="17" fill="#3A3537"/>
    </svg>`,

    firetruck: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="150" rx="66" ry="9" fill="#EADAC2"/>
      <rect x="34" y="48" width="84" height="12" rx="4" fill="#E6E1DC" stroke="#8C837A" stroke-width="3"/>
      <circle cx="132" cy="54" r="9" fill="#5AA9FF"/>
      <rect x="24" y="64" width="132" height="66" rx="12" fill="#FF4B4B" stroke="#B82424" stroke-width="4"/>
      <rect x="116" y="76" width="30" height="24" rx="5" fill="#D8F3FF"/>
      <line x1="28" y1="108" x2="152" y2="108" stroke="#FFFFFF" stroke-width="6"/>
      <circle cx="54" cy="134" r="17" fill="#3A3537"/><circle cx="128" cy="134" r="17" fill="#3A3537"/>
    </svg>`,

    rocket: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <path d="M76 134 Q90 168 104 134 Z" fill="#FF9838"/>
      <path d="M82 134 Q90 156 98 134 Z" fill="#FFE666"/>
      <polygon points="62,116 42,138 66,132" fill="#FF5A4E" stroke="#B82E24" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="118,116 138,138 114,132" fill="#FF5A4E" stroke="#B82E24" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M90 22 C116 48 122 92 114 134 L66 134 C58 92 64 48 90 22Z" fill="#FFFDF8" stroke="#687B94" stroke-width="4"/>
      <path d="M90 22 C104 36 110 50 112 60 L68 60 C70 50 76 36 90 22Z" fill="#FF5A4E"/>
      <circle cx="90" cy="88" r="16" fill="#66C2FF" stroke="#3679B8" stroke-width="4"/>
    </svg>`,

    // --- 身体与动作 ---
    eye: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 90 Q90 36 156 90 Q90 144 24 90Z" fill="#FFFFFF" stroke="#4A3B34" stroke-width="5"/>
      <circle cx="90" cy="90" r="30" fill="#5AA9FF" stroke="#2D6FB8" stroke-width="3.5"/>
      <circle cx="90" cy="90" r="15" fill="#232B38"/>
      <circle cx="80" cy="79" r="7" fill="#FFFFFF"/>
    </svg>`,

    ear: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <path d="M68 42 C112 34 136 68 126 106 C118 136 98 150 78 144 C64 140 60 124 70 116" fill="#FFD5B8" stroke="#CC8E68" stroke-width="5" stroke-linecap="round"/>
      <path d="M80 66 C102 64 112 84 102 104 C94 118 82 118 80 108" fill="none" stroke="#CC8E68" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M40 72 Q28 90 40 108 M52 80 Q44 90 52 100" stroke="#5AA9FF" stroke-width="4.5" stroke-linecap="round" fill="none"/>
    </svg>`,

    nose: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <circle cx="90" cy="90" r="56" fill="#FFE6D0" stroke="#D9A882" stroke-width="4"/>
      <path d="M90 54 L90 104 Q90 118 106 112" fill="none" stroke="#C97E52" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="64" cy="108" rx="10" ry="6" fill="#FFB2BA" opacity="0.7"/>
      <ellipse cx="116" cy="108" rx="10" ry="6" fill="#FFB2BA" opacity="0.7"/>
      <circle cx="68" cy="74" r="5" fill="#3A241E"/><circle cx="112" cy="74" r="5" fill="#3A241E"/>
    </svg>`,

    mouth: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 78 Q90 56 148 78 Q138 136 90 136 Q42 136 32 78Z" fill="#FF6B7B" stroke="#C4384B" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M48 80 Q90 72 132 80 L126 94 Q90 88 54 94 Z" fill="#FFFFFF"/>
      <ellipse cx="90" cy="120" rx="26" ry="12" fill="#FF9EAC"/>
    </svg>`,

    hand: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <path d="M62 146 L62 84 C62 72 74 72 74 84 L74 52 C74 40 88 40 88 52 L88 44 C88 32 102 32 102 44 L102 56 C102 44 116 44 116 56 L116 98 L128 86 C136 78 146 88 138 98 L116 132 C108 146 96 152 82 152 C70 152 62 146 62 146Z" fill="#FFD8B8" stroke="#C98E63" stroke-width="4.5" stroke-linejoin="round"/>
    </svg>`,

    foot: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="112" rx="28" ry="38" fill="#FFD8B8" stroke="#C98E63" stroke-width="4.5"/>
      <circle cx="64" cy="64" r="10" fill="#FFD8B8" stroke="#C98E63" stroke-width="3.5"/>
      <circle cx="82" cy="54" r="9" fill="#FFD8B8" stroke="#C98E63" stroke-width="3.5"/>
      <circle cx="98" cy="54" r="8" fill="#FFD8B8" stroke="#C98E63" stroke-width="3.5"/>
      <circle cx="112" cy="62" r="7" fill="#FFD8B8" stroke="#C98E63" stroke-width="3.5"/>
      <circle cx="122" cy="74" r="6" fill="#FFD8B8" stroke="#C98E63" stroke-width="3.5"/>
    </svg>`,

    jump: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="156" rx="36" ry="7" fill="#EADAC2"/>
      <path d="M90 142 L90 124 M82 132 L90 122 L98 132" stroke="#4BC6A4" stroke-width="5" stroke-linecap="round" fill="none"/>
      <circle cx="90" cy="48" r="20" fill="#FFD8B8" stroke="#C98E63" stroke-width="3.5"/>
      <rect x="74" y="68" width="32" height="36" rx="12" fill="#FF7868" stroke="#C44536" stroke-width="3.5"/>
      <path d="M74 78 L46 56 M106 78 L134 56 M82 104 L68 124 M98 104 L112 124" stroke="#3A2E28" stroke-width="7" stroke-linecap="round"/>
      <circle cx="84" cy="46" r="3" fill="#3A241E"/><circle cx="96" cy="46" r="3" fill="#3A241E"/>
      <path d="M85 55 Q90 60 95 55" stroke="#3A241E" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    </svg>`,

    run: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <path d="M26 78 L48 78 M20 96 L42 96" stroke="#5AA9FF" stroke-width="5" stroke-linecap="round"/>
      <circle cx="102" cy="48" r="20" fill="#FFD8B8" stroke="#C98E63" stroke-width="3.5"/>
      <rect x="82" y="68" width="32" height="36" rx="12" transform="rotate(14 98 86)" fill="#5AA9FF" stroke="#2D6FB8" stroke-width="3.5"/>
      <path d="M88 78 L58 88 M108 78 L136 68 M88 104 L62 136 M102 104 L126 132" stroke="#3A2E28" stroke-width="7" stroke-linecap="round"/>
    </svg>`,

    clap: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <path d="M90 26 L90 44 M56 40 L68 52 M124 40 L112 52" stroke="#FFB84D" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="72" cy="108" rx="22" ry="34" transform="rotate(-18 72 108)" fill="#FFD8B8" stroke="#C98E63" stroke-width="4"/>
      <ellipse cx="108" cy="108" rx="22" ry="34" transform="rotate(18 108 108)" fill="#FFD8B8" stroke="#C98E63" stroke-width="4"/>
    </svg>`,

    sleep: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <circle cx="90" cy="96" r="46" fill="#FFE2C6" stroke="#D19A6B" stroke-width="4"/>
      <path d="M66 94 Q74 102 82 94 M98 94 Q106 102 114 94" stroke="#3A241E" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="90" cy="114" r="6" fill="#FF8FA8"/>
      <text x="122" y="56" font-size="26" font-weight="900" fill="#6F86FF">Z</text>
      <text x="140" y="38" font-size="20" font-weight="900" fill="#94A6FF">z</text>
    </svg>`,

    eat: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <circle cx="90" cy="104" r="48" fill="#FFFFFF" stroke="#D4C7B8" stroke-width="5"/>
      <circle cx="90" cy="104" r="34" fill="#FFF3D6"/>
      <circle cx="78" cy="98" r="12" fill="#FF7868"/><circle cx="104" cy="106" r="12" fill="#6BCB77"/><circle cx="88" cy="116" r="11" fill="#FFD34E"/>
      <path d="M30 48 L30 132 M22 48 L22 72 M38 48 L38 72" stroke="#8C97A6" stroke-width="5" stroke-linecap="round"/>
      <path d="M150 56 L150 132" stroke="#8C97A6" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="150" cy="54" rx="10" ry="15" fill="#B6C0CC" stroke="#8C97A6" stroke-width="3"/>
    </svg>`,

    drink: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <path d="M108 32 L92 84" stroke="#FF7868" stroke-width="7" stroke-linecap="round"/>
      <path d="M56 66 L124 66 L114 148 L66 148 Z" fill="#D8F3FF" stroke="#4D9BE6" stroke-width="4" stroke-linejoin="round"/>
      <path d="M62 96 L118 96 L114 144 L66 144 Z" fill="#66C2FF"/>
      <circle cx="80" cy="116" r="4.5" fill="#23364A"/><circle cx="100" cy="116" r="4.5" fill="#23364A"/>
      <path d="M84 126 Q90 132 96 126" stroke="#23364A" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    </svg>`,

    // --- 美味与生活 ---
    milk: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="40" ry="8" fill="#EADAC2"/>
      <path d="M66 36 L114 36 L124 66 L124 150 L56 150 L56 66 Z" fill="#FFFFFF" stroke="#5AA9FF" stroke-width="4.5" stroke-linejoin="round"/>
      <rect x="58" y="88" width="64" height="36" fill="#66B8FF"/>
      <circle cx="80" cy="106" r="4.5" fill="#FFF"/><circle cx="100" cy="106" r="4.5" fill="#FFF"/>
      <path d="M84 114 Q90 120 96 114" stroke="#FFF" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>`,

    egg: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="42" ry="8" fill="#EADAC2"/>
      <path d="M90 34 C122 34 138 82 134 116 C130 144 112 152 90 152 C68 152 50 144 46 116 C42 82 58 34 90 34Z" fill="#FFF6E5" stroke="#D9BA8C" stroke-width="4.5"/>
      <circle cx="76" cy="98" r="5" fill="#3A241E"/><circle cx="104" cy="98" r="5" fill="#3A241E"/>
      <path d="M84 110 Q90 116 96 110" stroke="#3A241E" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </svg>`,

    bread: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="156" rx="48" ry="8" fill="#EADAC2"/>
      <path d="M44 74 C36 52 58 40 90 40 C122 40 144 52 136 74 L132 142 C132 148 126 152 118 152 L62 152 C54 152 48 148 48 142 Z" fill="#F2B866" stroke="#B87628" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M56 76 L124 76 L122 140 L58 140 Z" fill="#FFF2D4"/>
      <circle cx="78" cy="104" r="4.8" fill="#3A241E"/><circle cx="102" cy="104" r="4.8" fill="#3A241E"/>
      <path d="M84 114 Q90 120 96 114" stroke="#3A241E" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </svg>`,

    cake: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="156" rx="52" ry="9" fill="#EADAC2"/>
      <rect x="85" y="42" width="10" height="28" rx="3" fill="#5AA9FF"/>
      <path d="M90 22 Q98 34 90 42 Q82 34 90 22Z" fill="#FFB830"/>
      <rect x="44" y="70" width="92" height="76" rx="14" fill="#FFE6A8" stroke="#D19C4B" stroke-width="4"/>
      <path d="M44 82 Q60 98 76 82 Q90 98 104 82 Q120 98 136 82 L136 72 C136 66 130 66 124 66 L56 66 C50 66 44 66 44 72 Z" fill="#FF85A2" stroke="#D14E6E" stroke-width="3.5"/>
      <circle cx="76" cy="114" r="4.5" fill="#3A241E"/><circle cx="104" cy="114" r="4.5" fill="#3A241E"/>
      <path d="M84 124 Q90 130 96 124" stroke="#3A241E" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </svg>`,

    icecream: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <polygon points="62,96 118,96 90,162" fill="#F0B666" stroke="#BA7D2C" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="72" cy="82" r="24" fill="#FF9EB8" stroke="#D15D7D" stroke-width="3.5"/>
      <circle cx="108" cy="82" r="24" fill="#9EE8B5" stroke="#4AA868" stroke-width="3.5"/>
      <circle cx="90" cy="58" r="26" fill="#FFF3B8" stroke="#D4B244" stroke-width="3.5"/>
      <circle cx="82" cy="58" r="3.8" fill="#3A241E"/><circle cx="98" cy="58" r="3.8" fill="#3A241E"/>
      <path d="M86 66 Q90 70 94 66" stroke="#3A241E" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>`,

    water: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="40" ry="8" fill="#D5EEFF"/>
      <path d="M90 26 C122 66 138 92 138 112 A48 48 0 1 1 42 112 C42 92 58 66 90 26Z" fill="#5CC4FF" stroke="#2884C4" stroke-width="4"/>
      <ellipse cx="68" cy="100" rx="8" ry="15" transform="rotate(-14 68 100)" fill="#B8E8FF" opacity="0.8"/>
      <circle cx="76" cy="112" r="4.8" fill="#23364A"/><circle cx="104" cy="112" r="4.8" fill="#23364A"/>
      <path d="M84 122 Q90 128 96 122" stroke="#23364A" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </svg>`,

    book: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="154" rx="54" ry="8" fill="#EADAC2"/>
      <path d="M26 54 Q58 46 90 60 Q122 46 154 54 L154 138 Q122 130 90 144 Q58 130 26 138 Z" fill="#FFFDF5" stroke="#5AA9FF" stroke-width="5" stroke-linejoin="round"/>
      <line x1="90" y1="60" x2="90" y2="144" stroke="#5AA9FF" stroke-width="4"/>
      <line x1="42" y1="80" x2="76" y2="80" stroke="#FFB84D" stroke-width="5" stroke-linecap="round"/>
      <line x1="42" y1="98" x2="72" y2="98" stroke="#D8CCB8" stroke-width="4" stroke-linecap="round"/>
      <circle cx="122" cy="96" r="14" fill="#FF8599"/>
    </svg>`,

    ball: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="158" rx="44" ry="8" fill="#EADAC2"/>
      <circle cx="90" cy="96" r="52" fill="#FF7868" stroke="#C43F30" stroke-width="4"/>
      <path d="M52 60 Q90 96 52 132" stroke="#FFE066" stroke-width="12" fill="none"/>
      <path d="M128 60 Q90 96 128 132" stroke="#5AA9FF" stroke-width="12" fill="none"/>
      <circle cx="90" cy="96" r="52" fill="none" stroke="#C43F30" stroke-width="4"/>
      <circle cx="90" cy="96" r="12" fill="#FFFFFF"/>
    </svg>`,

    bed: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <rect x="24" y="64" width="14" height="82" rx="5" fill="#B57B4C" stroke="#784B28" stroke-width="3.5"/>
      <rect x="142" y="88" width="14" height="58" rx="5" fill="#B57B4C" stroke="#784B28" stroke-width="3.5"/>
      <rect x="38" y="86" width="34" height="18" rx="8" fill="#FFFFFF" stroke="#CBDCEB" stroke-width="3"/>
      <rect x="38" y="100" width="104" height="28" rx="8" fill="#7AC4FF" stroke="#3679B8" stroke-width="3.5"/>
      <rect x="24" y="122" width="132" height="14" rx="4" fill="#B57B4C" stroke="#784B28" stroke-width="3.5"/>
    </svg>`,

    cup: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="86" cy="156" rx="42" ry="8" fill="#EADAC2"/>
      <path d="M124 84 C148 84 148 124 124 124" fill="none" stroke="#FF8766" stroke-width="10" stroke-linecap="round"/>
      <rect x="48" y="66" width="76" height="82" rx="18" fill="#FF9B7D" stroke="#CC5A3B" stroke-width="4"/>
      <circle cx="74" cy="102" r="4.8" fill="#3A241E"/><circle cx="98" cy="102" r="4.8" fill="#3A241E"/>
      <path d="M80 114 Q86 120 92 114" stroke="#3A241E" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </svg>`,

    hat: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="126" rx="64" ry="16" fill="#FFD15C" stroke="#C98E14" stroke-width="4"/>
      <path d="M48 122 C48 64 132 64 132 122 Z" fill="#FFD15C" stroke="#C98E14" stroke-width="4"/>
      <rect x="49" y="104" width="82" height="14" rx="4" fill="#FF6B6B"/>
    </svg>`,

    toothbrush: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <line x1="36" y1="142" x2="132" y2="54" stroke="#4BC6A4" stroke-width="14" stroke-linecap="round"/>
      <rect x="114" y="34" width="28" height="22" rx="6" transform="rotate(-42 128 45)" fill="#FFFFFF" stroke="#8CC4E8" stroke-width="3.5"/>
      <path d="M114 38 Q126 22 140 34" stroke="#66C2FF" stroke-width="8" stroke-linecap="round" fill="none"/>
      <circle cx="146" cy="48" r="5" fill="#B8E8FF"/><circle cx="136" cy="22" r="4" fill="#B8E8FF"/>
    </svg>`
  });
})();
