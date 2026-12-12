// 场景、套装与所有矢量服饰数据（全部纯 SVG，无外部依赖）
window.GAME_DATA = (() => {
  const SCENES = [
    {
      id: "rainbow",
      name: "彩虹舞台",
      icon: "🌈",
      svg: `
        <rect width="320" height="460" fill="url(#sky-rainbow)" />
        <!-- 彩虹 -->
        <path d="M -20 220 A 180 180 0 0 1 340 220" fill="none" stroke="#ff9ec4" stroke-width="16" opacity="0.55" />
        <path d="M -4 220 A 164 164 0 0 1 324 220" fill="none" stroke="#ffd27d" stroke-width="16" opacity="0.55" />
        <path d="M 12 220 A 148 148 0 0 1 308 220" fill="none" stroke="#a8e6cf" stroke-width="16" opacity="0.55" />
        <path d="M 28 220 A 132 132 0 0 1 292 220" fill="none" stroke="#9ad0ff" stroke-width="16" opacity="0.55" />
        <!-- 云朵 -->
        <g fill="#ffffff" opacity="0.9">
          <circle cx="54" cy="70" r="22" /><circle cx="78" cy="64" r="26" /><circle cx="102" cy="72" r="20" />
          <circle cx="240" cy="90" r="18" /><circle cx="262" cy="84" r="22" /><circle cx="282" cy="92" r="16" />
        </g>
        <!-- 小星星装饰 -->
        <text x="26" y="138" font-size="18" opacity="0.7">✨</text>
        <text x="274" y="150" font-size="18" opacity="0.7">⭐</text>
        <!-- 舞台地面（致敬原图手绘横线与三条小斜线！） -->
        <rect x="0" y="392" width="320" height="68" fill="#ffe6f2" />
        <line x1="18" y1="392" x2="302" y2="392" stroke="#4a3340" stroke-width="3.5" stroke-linecap="round" />
        <line x1="126" y1="408" x2="132" y2="418" stroke="#4a3340" stroke-width="3" stroke-linecap="round" />
        <line x1="156" y1="408" x2="162" y2="418" stroke="#4a3340" stroke-width="3" stroke-linecap="round" />
        <line x1="186" y1="408" x2="192" y2="418" stroke="#4a3340" stroke-width="3" stroke-linecap="round" />
      `
    },
    {
      id: "bedroom",
      name: "温馨卧室",
      icon: "🌙",
      svg: `
        <rect width="320" height="460" fill="url(#sky-bedroom)" />
        <!-- 星空窗户 -->
        <rect x="28" y="34" width="96" height="110" rx="16" fill="#1e1b4b" stroke="#ffd6eb" stroke-width="5" />
        <circle cx="66" cy="74" r="16" fill="#ffe885" />
        <circle cx="74" cy="70" r="14" fill="#1e1b4b" />
        <circle cx="96" cy="58" r="2.5" fill="#fff" />
        <circle cx="104" cy="98" r="2" fill="#fff" />
        <circle cx="48" cy="112" r="2.5" fill="#fff" />
        <line x1="76" y1="34" x2="76" y2="144" stroke="#ffd6eb" stroke-width="3" />
        <line x1="28" y1="89" x2="124" y2="89" stroke="#ffd6eb" stroke-width="3" />
        <!-- 挂饰小星星 -->
        <line x1="250" y1="0" x2="250" y2="62" stroke="#ffe885" stroke-width="2" />
        <text x="239" y="76" font-size="22">⭐</text>
        <line x1="284" y1="0" x2="284" y2="92" stroke="#ffd6eb" stroke-width="2" />
        <text x="273" y="106" font-size="18">✨</text>
        <!-- 柔和地毯与地板 -->
        <rect x="0" y="366" width="320" height="94" fill="#f7c8dc" />
        <ellipse cx="160" cy="414" rx="120" ry="26" fill="#fff1f7" stroke="#ff9ec4" stroke-width="3" stroke-dasharray="8 6" />
      `
    },
    {
      id: "beach",
      name: "阳光沙滩",
      icon: "🏖️",
      svg: `
        <rect width="320" height="460" fill="url(#sky-beach)" />
        <!-- 大太阳 -->
        <circle cx="264" cy="64" r="30" fill="#ffd94a" />
        <circle cx="264" cy="64" r="38" fill="#ffd94a" opacity="0.28" />
        <!-- 白云 -->
        <g fill="#ffffff" opacity="0.9">
          <circle cx="54" cy="64" r="18" /><circle cx="74" cy="58" r="22" /><circle cx="94" cy="66" r="16" />
        </g>
        <!-- 蔚蓝大海 -->
        <rect x="0" y="294" width="320" height="74" fill="#38bdf8" />
        <path d="M 0 306 Q 40 296 80 306 T 160 306 T 240 306 T 320 306" fill="none" stroke="#e0f7ff" stroke-width="4" opacity="0.7" />
        <path d="M 0 330 Q 40 320 80 330 T 160 330 T 240 330 T 320 330" fill="none" stroke="#e0f7ff" stroke-width="3.5" opacity="0.55" />
        <!-- 金色沙滩 -->
        <path d="M 0 356 Q 160 336 320 358 L 320 460 L 0 460 Z" fill="#ffe194" />
        <!-- 小海星与贝壳 -->
        <text x="26" y="420" font-size="22">⭐</text>
        <text x="268" y="426" font-size="22">🐚</text>
      `
    },
    {
      id: "ballroom",
      name: "梦幻舞会",
      icon: "🏰",
      svg: `
        <rect width="320" height="460" fill="url(#sky-ballroom)" />
        <!-- 幕布 -->
        <path d="M 0 0 L 72 0 Q 52 120 0 180 Z" fill="#b83b79" opacity="0.75" />
        <path d="M 320 0 L 248 0 Q 268 120 320 180 Z" fill="#b83b79" opacity="0.75" />
        <!-- 水晶吊灯 -->
        <line x1="160" y1="0" x2="160" y2="30" stroke="#ffe58f" stroke-width="3" />
        <path d="M 118 34 Q 160 54 202 34" fill="none" stroke="#ffe58f" stroke-width="4" />
        <circle cx="132" cy="36" r="5" fill="#fffbe6" />
        <circle cx="160" cy="44" r="6" fill="#fffbe6" />
        <circle cx="188" cy="36" r="5" fill="#fffbe6" />
        <!-- 闪亮星光 -->
        <text x="34" y="210" font-size="18">✨</text>
        <text x="272" y="190" font-size="20">✨</text>
        <text x="262" y="270" font-size="16">💎</text>
        <!-- 舞会红毯与地板 -->
        <rect x="0" y="376" width="320" height="84" fill="#f5d0fe" />
        <polygon points="104,376 216,376 254,460 66,460" fill="#ff5c93" opacity="0.82" />
        <line x1="104" y1="376" x2="66" y2="460" stroke="#ffe58f" stroke-width="3" />
        <line x1="216" y1="376" x2="254" y2="460" stroke="#ffe58f" stroke-width="3" />
      `
    }
  ];

  // 发型（前发 + 后发）
  const HAIRS = [
    {
      id: "twintails",
      name: "原图双马尾",
      back: `
        <!-- 致敬原图可爱的黑色双马尾 -->
        <path d="M 102 82 Q 66 94 64 148 Q 74 164 88 152 Q 96 122 104 106 Z" fill="#2f242c" stroke="#1e161c" stroke-width="2.5" />
        <path d="M 198 82 Q 234 94 236 148 Q 226 164 212 152 Q 204 122 196 106 Z" fill="#2f242c" stroke="#1e161c" stroke-width="2.5" />
        <circle cx="101" cy="86" r="6" fill="#ffc845" stroke="#4a3340" stroke-width="2" />
        <circle cx="199" cy="86" r="6" fill="#ffc845" stroke="#4a3340" stroke-width="2" />
      `,
      front: `
        <path d="M 96 92 Q 100 46 150 46 Q 200 46 204 92 Q 186 72 164 76 Q 150 62 136 76 Q 114 72 96 92 Z" fill="#2f242c" stroke="#1e161c" stroke-width="2.5" />
      `,
      thumb: `
        <circle cx="32" cy="30" r="14" fill="#ffe0cc" stroke="#4a3340" stroke-width="2" />
        <path d="M 18 24 Q 8 28 8 44 Q 14 48 18 42 Z" fill="#2f242c" />
        <path d="M 46 24 Q 56 28 56 44 Q 50 48 46 42 Z" fill="#2f242c" />
        <path d="M 18 28 Q 20 12 32 12 Q 44 12 46 28 Q 38 20 32 22 Q 26 20 18 28 Z" fill="#2f242c" />
      `
    },
    {
      id: "buns",
      name: "软萌丸子头",
      back: `
        <circle cx="102" cy="56" r="22" fill="#5c3a2e" stroke="#3a231b" stroke-width="2.5" />
        <circle cx="198" cy="56" r="22" fill="#5c3a2e" stroke="#3a231b" stroke-width="2.5" />
        <path d="M 92 70 Q 104 76 112 66" fill="none" stroke="#ff9ec4" stroke-width="5" stroke-linecap="round" />
        <path d="M 208 70 Q 196 76 188 66" fill="none" stroke="#ff9ec4" stroke-width="5" stroke-linecap="round" />
      `,
      front: `
        <path d="M 96 96 Q 98 46 150 46 Q 202 46 204 96 Q 184 74 150 76 Q 116 74 96 96 Z" fill="#5c3a2e" stroke="#3a231b" stroke-width="2.5" />
      `,
      thumb: `
        <circle cx="18" cy="18" r="8" fill="#5c3a2e" />
        <circle cx="46" cy="18" r="8" fill="#5c3a2e" />
        <circle cx="32" cy="32" r="14" fill="#ffe0cc" stroke="#4a3340" stroke-width="2" />
        <path d="M 18 30 Q 20 16 32 16 Q 44 16 46 30 Q 32 22 18 30 Z" fill="#5c3a2e" />
      `
    },
    {
      id: "wavy",
      name: "金色波浪发",
      back: `
        <path d="M 96 80 Q 74 140 82 220 Q 102 238 118 214 L 182 214 Q 198 238 218 220 Q 226 140 204 80 Z" fill="#f7b731" stroke="#b37b10" stroke-width="2.5" />
      `,
      front: `
        <path d="M 94 100 Q 98 44 150 44 Q 202 44 206 100 Q 184 70 156 78 Q 144 66 130 78 Q 112 72 94 100 Z" fill="#f7b731" stroke="#b37b10" stroke-width="2.5" />
      `,
      thumb: `
        <path d="M 14 24 Q 8 42 14 54 L 50 54 Q 56 42 50 24 Z" fill="#f7b731" />
        <circle cx="32" cy="28" r="13" fill="#ffe0cc" stroke="#4a3340" stroke-width="2" />
        <path d="M 18 26 Q 20 12 32 12 Q 44 12 46 26 Q 32 18 18 26 Z" fill="#f7b731" />
      `
    },
    {
      id: "princess",
      name: "粉紫公主卷",
      back: `
        <path d="M 94 84 Q 68 156 78 242 Q 106 258 122 230 L 178 230 Q 194 258 222 242 Q 232 156 206 84 Z" fill="#c77dff" stroke="#7b2cbf" stroke-width="2.5" />
        <circle cx="88" cy="236" r="14" fill="#c77dff" stroke="#7b2cbf" stroke-width="2" />
        <circle cx="212" cy="236" r="14" fill="#c77dff" stroke="#7b2cbf" stroke-width="2" />
      `,
      front: `
        <path d="M 94 98 Q 98 44 150 44 Q 202 44 206 98 Q 182 70 150 80 Q 118 70 94 98 Z" fill="#c77dff" stroke="#7b2cbf" stroke-width="2.5" />
      `,
      thumb: `
        <path d="M 14 24 Q 8 44 14 56 L 50 56 Q 56 44 50 24 Z" fill="#c77dff" />
        <circle cx="32" cy="28" r="13" fill="#ffe0cc" stroke="#4a3340" stroke-width="2" />
        <path d="M 18 26 Q 20 12 32 12 Q 44 12 46 26 Q 32 18 18 26 Z" fill="#c77dff" />
      `
    },
    {
      id: "braids",
      name: "甜美双麻花",
      back: `
        <g fill="#7a4430" stroke="#4a271a" stroke-width="2.2">
          <circle cx="94" cy="136" r="11" /><circle cx="90" cy="156" r="10" /><circle cx="88" cy="176" r="9" />
          <circle cx="206" cy="136" r="11" /><circle cx="210" cy="156" r="10" /><circle cx="212" cy="176" r="9" />
        </g>
        <circle cx="88" cy="186" r="5" fill="#ff5c8a" />
        <circle cx="212" cy="186" r="5" fill="#ff5c8a" />
      `,
      front: `
        <path d="M 96 96 Q 98 46 150 46 Q 202 46 204 96 Q 180 72 150 76 Q 120 72 96 96 Z" fill="#7a4430" stroke="#4a271a" stroke-width="2.5" />
      `,
      thumb: `
        <circle cx="16" cy="42" r="5" fill="#7a4430" /><circle cx="16" cy="50" r="4" fill="#7a4430" />
        <circle cx="48" cy="42" r="5" fill="#7a4430" /><circle cx="48" cy="50" r="4" fill="#7a4430" />
        <circle cx="32" cy="28" r="13" fill="#ffe0cc" stroke="#4a3340" stroke-width="2" />
        <path d="M 18 26 Q 20 12 32 12 Q 44 12 46 26 Q 32 18 18 26 Z" fill="#7a4430" />
      `
    },
    {
      id: "bob",
      name: "活力短发",
      back: `
        <path d="M 94 86 Q 82 132 98 158 L 202 158 Q 218 132 206 86 Z" fill="#3d2c3e" stroke="#231824" stroke-width="2.5" />
      `,
      front: `
        <path d="M 94 96 Q 98 45 150 45 Q 202 45 206 96 Q 186 72 162 78 Q 150 68 138 78 Q 114 72 94 96 Z" fill="#3d2c3e" stroke="#231824" stroke-width="2.5" />
      `,
      thumb: `
        <path d="M 14 26 Q 10 42 18 48 L 46 48 Q 54 42 50 26 Z" fill="#3d2c3e" />
        <circle cx="32" cy="28" r="13" fill="#ffe0cc" stroke="#4a3340" stroke-width="2" />
        <path d="M 18 26 Q 20 12 32 12 Q 44 12 46 26 Q 32 18 18 26 Z" fill="#3d2c3e" />
      `
    }
  ];

  // 头饰
  const HEADWEAR = [
    {
      id: "none",
      name: "不戴头饰",
      svg: "",
      thumb: `<circle cx="32" cy="30" r="16" fill="none" stroke="#ccc" stroke-width="3" stroke-dasharray="4 4" /><line x1="22" y1="20" x2="42" y2="40" stroke="#ccc" stroke-width="3" />`
    },
    {
      id: "sketch-crown",
      name: "原图小皇冠",
      svg: `
        <!-- 致敬原图头顶的三峰黄色小皇冠 -->
        <path d="M 122 52 Q 124 30 134 40 Q 150 22 166 40 Q 176 30 178 52 Z" fill="#ffd23f" stroke="#4a3340" stroke-width="2.6" stroke-linejoin="round" />
        <circle cx="150" cy="43" r="3.5" fill="#ff5c8a" />
      `,
      thumb: `<path d="M 14 42 Q 16 18 24 28 Q 32 12 40 28 Q 48 18 50 42 Z" fill="#ffd23f" stroke="#4a3340" stroke-width="2.5" />`
    },
    {
      id: "sleep-cap",
      name: "星星睡帽",
      svg: `
        <path d="M 102 62 Q 134 14 196 36 Q 212 48 206 66 Q 150 48 102 62 Z" fill="#a8d8ff" stroke="#4a3340" stroke-width="2.5" />
        <circle cx="208" cy="54" r="10" fill="#ffffff" stroke="#4a3340" stroke-width="2.2" />
        <text x="142" y="48" font-size="14">⭐</text>
      `,
      thumb: `<path d="M 12 42 Q 26 10 50 26 Q 54 36 50 42 Q 32 34 12 42 Z" fill="#a8d8ff" stroke="#4a3340" stroke-width="2.2" /><circle cx="52" cy="36" r="5" fill="#fff" stroke="#4a3340" stroke-width="2" />`
    },
    {
      id: "straw-hat",
      name: "蝴蝶结草帽",
      svg: `
        <ellipse cx="150" cy="56" rx="74" ry="14" fill="#f7d794" stroke="#8c6239" stroke-width="2.5" />
        <path d="M 110 54 Q 114 22 150 22 Q 186 22 190 54 Z" fill="#f5cd79" stroke="#8c6239" stroke-width="2.5" />
        <path d="M 110 50 Q 150 56 190 50" fill="none" stroke="#ff6b9d" stroke-width="6" />
        <circle cx="176" cy="50" r="6" fill="#ff6b9d" />
      `,
      thumb: `<ellipse cx="32" cy="38" rx="26" ry="7" fill="#f7d794" stroke="#8c6239" stroke-width="2" /><path d="M 18 36 Q 20 18 32 18 Q 44 18 46 36 Z" fill="#f5cd79" stroke="#8c6239" stroke-width="2" /><line x1="18" y1="34" x2="46" y2="34" stroke="#ff6b9d" stroke-width="4" />`
    },
    {
      id: "tiara",
      name: "闪亮水晶冠",
      svg: `
        <path d="M 114 54 L 122 30 L 136 42 L 150 18 L 164 42 L 178 30 L 186 54 Z" fill="#ffe66d" stroke="#b8860b" stroke-width="2.4" stroke-linejoin="round" />
        <polygon points="150,24 155,34 150,42 145,34" fill="#ff6b9d" />
        <circle cx="122" cy="28" r="3.5" fill="#70d6ff" />
        <circle cx="178" cy="28" r="3.5" fill="#70d6ff" />
      `,
      thumb: `<path d="M 12 44 L 18 22 L 25 32 L 32 14 L 39 32 L 46 22 L 52 44 Z" fill="#ffe66d" stroke="#b8860b" stroke-width="2" /><circle cx="32" cy="28" r="3.5" fill="#ff6b9d" />`
    },
    {
      id: "strawberry-band",
      name: "草莓发箍",
      svg: `
        <path d="M 102 72 Q 150 22 198 72" fill="none" stroke="#ff5c8a" stroke-width="7" stroke-linecap="round" />
        <ellipse cx="128" cy="44" rx="14" ry="9" transform="rotate(-24 128 44)" fill="#ff5c8a" stroke="#4a3340" stroke-width="2" />
        <ellipse cx="150" cy="38" rx="14" ry="9" transform="rotate(14 150 38)" fill="#ff5c8a" stroke="#4a3340" stroke-width="2" />
        <circle cx="139" cy="41" r="6" fill="#ffd23f" stroke="#4a3340" stroke-width="2" />
      `,
      thumb: `<path d="M 12 44 Q 32 14 52 44" fill="none" stroke="#ff5c8a" stroke-width="5" stroke-linecap="round" /><circle cx="32" cy="24" r="6" fill="#ff5c8a" />`
    },
    {
      id: "blue-beret",
      name: "原图小蓝帽",
      svg: `
        <!-- 致敬原图衣橱里的蓝色小帽子 -->
        <ellipse cx="150" cy="46" rx="44" ry="18" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.6" />
        <line x1="150" y1="22" x2="150" y2="30" stroke="#1e3a8a" stroke-width="4" stroke-linecap="round" />
        <circle cx="150" cy="44" r="6" fill="#ffd23f" />
      `,
      thumb: `<ellipse cx="32" cy="34" rx="22" ry="11" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.2" /><circle cx="32" cy="33" r="4" fill="#ffd23f" />`
    }
  ];

  // 上衣
  const TOPS = [
    {
      id: "sketch-blue-top",
      name: "原图蓝花衣",
      svg: `
        <!-- 致敬原图蓝色大花朵上衣 -->
        <path d="M 124 166 Q 150 174 176 166 L 190 248 Q 150 256 110 248 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.8" stroke-linejoin="round" />
        <!-- 胸前大花朵 -->
        <g transform="translate(150, 210)">
          <circle cx="0" cy="-12" r="8" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2" />
          <circle cx="11" cy="-4" r="8" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2" />
          <circle cx="7" cy="10" r="8" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2" />
          <circle cx="-7" cy="10" r="8" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2" />
          <circle cx="-11" cy="-4" r="8" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2" />
          <circle cx="0" cy="0" r="8" fill="#ffd23f" stroke="#1e3a8a" stroke-width="2" />
        </g>
      `,
      thumb: `<path d="M 20 12 Q 32 18 44 12 L 50 50 Q 32 54 14 50 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.2" /><circle cx="32" cy="32" r="8" fill="#60a5fa" /><circle cx="32" cy="32" r="4" fill="#ffd23f" />`
    },
    {
      id: "rainbow-tee",
      name: "彩虹条纹衫",
      svg: `
        <path d="M 122 166 Q 150 174 178 166 L 188 248 Q 150 254 112 248 Z" fill="#ffffff" stroke="#4a3340" stroke-width="2.6" />
        <rect x="120" y="184" width="60" height="10" rx="3" fill="#ff6b9d" />
        <rect x="118" y="200" width="64" height="10" rx="3" fill="#ffd23f" />
        <rect x="116" y="216" width="68" height="10" rx="3" fill="#52b2ff" />
        <rect x="114" y="232" width="72" height="10" rx="3" fill="#a8e6cf" />
      `,
      thumb: `<path d="M 20 12 L 44 12 L 50 50 L 14 50 Z" fill="#fff" stroke="#4a3340" stroke-width="2.2" /><rect x="18" y="20" width="28" height="6" fill="#ff6b9d" /><rect x="17" y="29" width="30" height="6" fill="#ffd23f" /><rect x="16" y="38" width="32" height="6" fill="#52b2ff" />`
    },
    {
      id: "cloud-pj-top",
      name: "云朵睡衣上衣",
      svg: `
        <path d="M 120 166 Q 150 176 180 166 L 192 252 Q 150 260 108 252 Z" fill="#c7e8ff" stroke="#4a7ab5" stroke-width="2.6" />
        <path d="M 134 168 L 150 184 L 166 168" fill="#ffffff" stroke="#4a7ab5" stroke-width="2" />
        <circle cx="150" cy="202" r="3" fill="#ff9ec4" />
        <circle cx="150" cy="222" r="3" fill="#ff9ec4" />
        <text x="122" y="220" font-size="14">☁️</text>
        <text x="162" y="236" font-size="13">⭐</text>
      `,
      thumb: `<path d="M 18 12 L 46 12 L 52 50 L 12 50 Z" fill="#c7e8ff" stroke="#4a7ab5" stroke-width="2.2" /><text x="22" y="38" font-size="16">☁️</text>`
    },
    {
      id: "pink-heart-top",
      name: "爱心甜心衣",
      svg: `
        <path d="M 122 166 Q 150 174 178 166 L 188 248 Q 150 256 112 248 Z" fill="#ff85a9" stroke="#b83b65" stroke-width="2.6" />
        <path d="M 150 226 C 132 212 132 194 144 194 C 148 194 150 198 150 200 C 150 198 152 194 156 194 C 168 194 168 212 150 226 Z" fill="#ffffff" />
      `,
      thumb: `<path d="M 20 12 L 44 12 L 50 50 L 14 50 Z" fill="#ff85a9" stroke="#b83b65" stroke-width="2.2" /><text x="23" y="38" font-size="16">🤍</text>`
    }
  ];

  // 下装
  const BOTTOMS = [
    {
      id: "sketch-yellow-skirt",
      name: "原图黄百褶裙",
      svg: `
        <!-- 致敬原图黄色百褶裙 -->
        <path d="M 114 244 L 186 244 L 210 314 Q 196 322 184 314 Q 170 322 158 314 Q 144 322 132 314 Q 118 322 106 314 Q 96 322 90 314 Z" fill="#f5c518" stroke="#8c6b00" stroke-width="2.6" stroke-linejoin="round" />
        <line x1="128" y1="246" x2="116" y2="312" stroke="#b88d00" stroke-width="2" />
        <line x1="144" y1="246" x2="138" y2="312" stroke="#b88d00" stroke-width="2" />
        <line x1="160" y1="246" x2="164" y2="312" stroke="#b88d00" stroke-width="2" />
        <line x1="176" y1="246" x2="188" y2="312" stroke="#b88d00" stroke-width="2" />
      `,
      thumb: `<path d="M 20 14 L 44 14 L 54 48 Q 32 54 10 48 Z" fill="#f5c518" stroke="#8c6b00" stroke-width="2.2" /><line x1="26" y1="16" x2="22" y2="48" stroke="#b88d00" stroke-width="1.8" /><line x1="38" y1="16" x2="42" y2="48" stroke="#b88d00" stroke-width="1.8" />`
    },
    {
      id: "sketch-yellow-shorts",
      name: "原图黄短裤",
      svg: `
        <!-- 致敬原图衣橱里的黄色小短裤 -->
        <path d="M 116 244 L 184 244 L 192 302 L 158 302 L 150 280 L 142 302 L 108 302 Z" fill="#ffd23f" stroke="#8c6b00" stroke-width="2.6" stroke-linejoin="round" />
        <circle cx="132" cy="256" r="3" fill="#ff6b9d" />
        <circle cx="168" cy="256" r="3" fill="#ff6b9d" />
      `,
      thumb: `<path d="M 16 14 L 48 14 L 52 48 L 36 48 L 32 34 L 28 48 L 12 48 Z" fill="#ffd23f" stroke="#8c6b00" stroke-width="2.2" />`
    },
    {
      id: "cloud-pj-pants",
      name: "星星睡裤",
      svg: `
        <path d="M 116 246 L 184 246 L 190 364 L 156 364 L 150 286 L 144 364 L 110 364 Z" fill="#b8e1ff" stroke="#4a7ab5" stroke-width="2.5" stroke-linejoin="round" />
        <text x="120" y="320" font-size="13">⭐</text>
        <text x="162" y="340" font-size="13">🌙</text>
      `,
      thumb: `<path d="M 18 10 L 46 10 L 50 52 L 36 52 L 32 28 L 28 52 L 14 52 Z" fill="#b8e1ff" stroke="#4a7ab5" stroke-width="2.2" />`
    },
    {
      id: "red-heart-skirt",
      name: "原图红心裙",
      svg: `
        <!-- 致敬原图衣橱里的红色爱心裙 -->
        <path d="M 116 244 L 184 244 L 204 316 Q 150 326 96 316 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2.6" />
        <path d="M 150 298 C 136 286 136 270 146 270 C 149 270 150 274 150 276 C 150 274 151 270 154 270 C 164 270 164 286 150 298 Z" fill="#ffccd5" />
      `,
      thumb: `<path d="M 20 14 L 44 14 L 52 48 Q 32 54 12 48 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2.2" /><text x="24" y="40" font-size="14">🩷</text>`
    }
  ];

  // 连衣裙 / 礼服 / 沙滩裙
  const DRESSES = [
    {
      id: "ballgown",
      name: "梦幻公主礼服",
      svg: `
        <!-- 蓬蓬大礼服 -->
        <path d="M 122 166 Q 150 176 178 166 L 184 236 L 236 356 Q 150 382 64 356 L 116 236 Z" fill="#ff99cc" stroke="#b83b79" stroke-width="2.8" stroke-linejoin="round" />
        <!-- 渐变内层纱 -->
        <path d="M 122 238 L 178 238 L 204 360 Q 150 374 96 360 Z" fill="#ffd6f0" opacity="0.85" />
        <!-- 腰间大蝴蝶结 -->
        <rect x="116" y="232" width="68" height="12" rx="6" fill="#c77dff" stroke="#7b2cbf" stroke-width="2" />
        <circle cx="150" cy="238" r="7" fill="#ffe66d" stroke="#b8860b" stroke-width="2" />
        <!-- 蓬蓬袖 -->
        <circle cx="116" cy="176" r="14" fill="#ffb3db" stroke="#b83b79" stroke-width="2.2" />
        <circle cx="184" cy="176" r="14" fill="#ffb3db" stroke="#b83b79" stroke-width="2.2" />
        <text x="110" y="330" font-size="14">✨</text>
        <text x="174" y="330" font-size="14">✨</text>
      `,
      thumb: `<path d="M 24 12 L 40 12 L 54 50 Q 32 56 10 50 Z" fill="#ff99cc" stroke="#b83b79" stroke-width="2.2" /><rect x="22" y="24" width="20" height="5" rx="2" fill="#c77dff" />`
    },
    {
      id: "beach-dress",
      name: "热带花朵沙滩裙",
      svg: `
        <path d="M 126 174 L 174 174 L 204 308 Q 150 322 96 308 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.6" stroke-linejoin="round" />
        <!-- 细吊带 -->
        <line x1="130" y1="164" x2="130" y2="176" stroke="#0369a1" stroke-width="3" />
        <line x1="170" y1="164" x2="170" y2="176" stroke="#0369a1" stroke-width="3" />
        <!-- 热带花朵 -->
        <text x="120" y="230" font-size="18">🌺</text>
        <text x="156" y="276" font-size="18">🌼</text>
        <text x="114" y="294" font-size="15">🌺</text>
      `,
      thumb: `<path d="M 22 14 L 42 14 L 52 50 Q 32 54 12 50 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.2" /><text x="22" y="40" font-size="16">🌺</text>`
    },
    {
      id: "sketch-red-dress",
      name: "原图红心礼服",
      svg: `
        <!-- 致敬原图衣橱第一格的红色爱心连衣裙！ -->
        <path d="M 122 166 Q 150 176 178 166 L 184 236 L 210 324 Q 150 338 90 324 L 116 236 Z" fill="#f43f5e" stroke="#9f1239" stroke-width="2.8" stroke-linejoin="round" />
        <circle cx="116" cy="176" r="12" fill="#fb7185" stroke="#9f1239" stroke-width="2.2" />
        <circle cx="184" cy="176" r="12" fill="#fb7185" stroke="#9f1239" stroke-width="2.2" />
        <!-- 胸前大爱心 -->
        <path d="M 150 226 C 134 214 134 196 144 196 C 148 196 150 200 150 202 C 150 200 152 196 156 196 C 166 196 166 214 150 226 Z" fill="#fff1f2" />
        <path d="M 96 314 Q 150 326 204 314" fill="none" stroke="#fff1f2" stroke-width="4" stroke-dasharray="6 6" />
      `,
      thumb: `<path d="M 22 12 L 42 12 L 52 50 Q 32 54 12 50 Z" fill="#f43f5e" stroke="#9f1239" stroke-width="2.2" /><text x="23" y="34" font-size="14">🤍</text>`
    }
  ];

  // 鞋子与袜子
  const SHOES = [
    {
      id: "sketch-tights",
      name: "原图黑打底鞋",
      svg: `
        <!-- 致敬原图可爱的黑色打底裤+小黑鞋 -->
        <rect x="122" y="308" width="20" height="76" rx="8" fill="#2b2129" stroke="#1a1319" stroke-width="2.2" />
        <rect x="158" y="308" width="20" height="76" rx="8" fill="#2b2129" stroke="#1a1319" stroke-width="2.2" />
        <ellipse cx="129" cy="386" rx="16" ry="8.5" fill="#1a1319" />
        <ellipse cx="171" cy="386" rx="16" ry="8.5" fill="#1a1319" />
      `,
      thumb: `<rect x="16" y="14" width="10" height="30" rx="4" fill="#2b2129" /><rect x="38" y="14" width="10" height="30" rx="4" fill="#2b2129" /><ellipse cx="19" cy="46" rx="9" ry="5" fill="#1a1319" /><ellipse cx="45" cy="46" rx="9" ry="5" fill="#1a1319" />`
    },
    {
      id: "bunny-slippers",
      name: "粉红兔耳拖鞋",
      svg: `
        <ellipse cx="130" cy="386" rx="17" ry="10" fill="#ffb3cc" stroke="#b83b65" stroke-width="2.2" />
        <ellipse cx="170" cy="386" rx="17" ry="10" fill="#ffb3cc" stroke="#b83b65" stroke-width="2.2" />
        <ellipse cx="124" cy="374" rx="4" ry="8" fill="#ffb3cc" stroke="#b83b65" stroke-width="1.8" />
        <ellipse cx="134" cy="374" rx="4" ry="8" fill="#ffb3cc" stroke="#b83b65" stroke-width="1.8" />
        <ellipse cx="166" cy="374" rx="4" ry="8" fill="#ffb3cc" stroke="#b83b65" stroke-width="1.8" />
        <ellipse cx="176" cy="374" rx="4" ry="8" fill="#ffb3cc" stroke="#b83b65" stroke-width="1.8" />
      `,
      thumb: `<ellipse cx="20" cy="38" rx="11" ry="7" fill="#ffb3cc" stroke="#b83b65" stroke-width="2" /><ellipse cx="44" cy="38" rx="11" ry="7" fill="#ffb3cc" stroke="#b83b65" stroke-width="2" />`
    },
    {
      id: "beach-sandals",
      name: "阳光凉鞋",
      svg: `
        <ellipse cx="130" cy="388" rx="16" ry="7" fill="#fb923c" stroke="#9a3412" stroke-width="2" />
        <ellipse cx="170" cy="388" rx="16" ry="7" fill="#fb923c" stroke="#9a3412" stroke-width="2" />
        <path d="M 118 384 Q 130 374 142 384" fill="none" stroke="#ff6b9d" stroke-width="4" stroke-linecap="round" />
        <path d="M 158 384 Q 170 374 182 384" fill="none" stroke="#ff6b9d" stroke-width="4" stroke-linecap="round" />
      `,
      thumb: `<ellipse cx="20" cy="38" rx="11" ry="5" fill="#fb923c" stroke="#9a3412" stroke-width="2" /><ellipse cx="44" cy="38" rx="11" ry="5" fill="#fb923c" stroke="#9a3412" stroke-width="2" />`
    },
    {
      id: "crystal-shoes",
      name: "闪亮水晶鞋",
      svg: `
        <ellipse cx="130" cy="387" rx="16" ry="8.5" fill="#bae6fd" stroke="#0284c7" stroke-width="2.2" />
        <ellipse cx="170" cy="387" rx="16" ry="8.5" fill="#bae6fd" stroke="#0284c7" stroke-width="2.2" />
        <circle cx="130" cy="383" r="3.5" fill="#ffffff" />
        <circle cx="170" cy="383" r="3.5" fill="#ffffff" />
      `,
      thumb: `<ellipse cx="20" cy="38" rx="11" ry="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2" /><ellipse cx="44" cy="38" rx="11" ry="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2" />`
    },
    {
      id: "red-maryjane",
      name: "小红皮鞋",
      svg: `
        <rect x="123" y="346" width="18" height="36" rx="4" fill="#ffffff" stroke="#d4d4d8" stroke-width="2" />
        <rect x="159" y="346" width="18" height="36" rx="4" fill="#ffffff" stroke="#d4d4d8" stroke-width="2" />
        <ellipse cx="130" cy="387" rx="16" ry="8.5" fill="#f43f5e" stroke="#9f1239" stroke-width="2.2" />
        <ellipse cx="170" cy="387" rx="16" ry="8.5" fill="#f43f5e" stroke="#9f1239" stroke-width="2.2" />
      `,
      thumb: `<ellipse cx="20" cy="38" rx="11" ry="6" fill="#f43f5e" stroke="#9f1239" stroke-width="2" /><ellipse cx="44" cy="38" rx="11" ry="6" fill="#f43f5e" stroke="#9f1239" stroke-width="2" />`
    },
    {
      id: "white-sneakers",
      name: "元气小白鞋",
      svg: `
        <ellipse cx="130" cy="386" rx="17" ry="9" fill="#ffffff" stroke="#4a3340" stroke-width="2.2" />
        <ellipse cx="170" cy="386" rx="17" ry="9" fill="#ffffff" stroke="#4a3340" stroke-width="2.2" />
        <line x1="122" y1="382" x2="138" y2="382" stroke="#52b2ff" stroke-width="3" stroke-linecap="round" />
        <line x1="162" y1="382" x2="178" y2="382" stroke="#52b2ff" stroke-width="3" stroke-linecap="round" />
      `,
      thumb: `<ellipse cx="20" cy="38" rx="11" ry="6" fill="#fff" stroke="#4a3340" stroke-width="2" /><ellipse cx="44" cy="38" rx="11" ry="6" fill="#fff" stroke="#4a3340" stroke-width="2" />`
    }
  ];

  // 手拿玩偶 / 道具（握在举起的左手 cx=235, cy=129）
  const HANDHELD = [
    {
      id: "none",
      name: "空手",
      svg: "",
      thumb: `<circle cx="32" cy="30" r="16" fill="none" stroke="#ccc" stroke-width="3" stroke-dasharray="4 4" /><line x1="22" y1="20" x2="42" y2="40" stroke="#ccc" stroke-width="3" />`
    },
    {
      id: "sketch-bunny",
      name: "原图小白兔",
      svg: `
        <!-- 致敬原图手里举着的可爱小白兔玩偶！ -->
        <g transform="translate(238, 108)">
          <ellipse cx="-6" cy="-24" rx="5" ry="13" transform="rotate(-12 -6 -24)" fill="#ffffff" stroke="#4a3340" stroke-width="2.2" />
          <ellipse cx="6" cy="-24" rx="5" ry="13" transform="rotate(12 6 -24)" fill="#ffffff" stroke="#4a3340" stroke-width="2.2" />
          <ellipse cx="-6" cy="-24" rx="2.2" ry="7" transform="rotate(-12 -6 -24)" fill="#ffb3cc" />
          <ellipse cx="6" cy="-24" rx="2.2" ry="7" transform="rotate(12 6 -24)" fill="#ffb3cc" />
          <circle cx="0" cy="-6" r="13" fill="#ffffff" stroke="#4a3340" stroke-width="2.2" />
          <ellipse cx="0" cy="14" rx="10" ry="12" fill="#ffffff" stroke="#4a3340" stroke-width="2.2" />
          <circle cx="-4.5" cy="-8" r="2" fill="#4a3340" />
          <circle cx="4.5" cy="-8" r="2" fill="#4a3340" />
          <circle cx="0" cy="-4" r="1.8" fill="#ff6b9d" />
          <circle cx="-7" cy="-4" r="2.2" fill="#ffb3cc" opacity="0.7" />
          <circle cx="7" cy="-4" r="2.2" fill="#ffb3cc" opacity="0.7" />
        </g>
      `,
      thumb: `<g transform="translate(32, 34)"><ellipse cx="-5" cy="-16" rx="4" ry="9" fill="#fff" stroke="#4a3340" stroke-width="2" /><ellipse cx="5" cy="-16" rx="4" ry="9" fill="#fff" stroke="#4a3340" stroke-width="2" /><circle cx="0" cy="-2" r="11" fill="#fff" stroke="#4a3340" stroke-width="2" /><circle cx="-4" cy="-3" r="1.6" fill="#4a3340" /><circle cx="4" cy="-3" r="1.6" fill="#4a3340" /></g>`
    },
    {
      id: "sleepy-bear",
      name: "毛绒小熊",
      svg: `
        <g transform="translate(238, 112)">
          <circle cx="-10" cy="-18" r="6" fill="#c68b59" stroke="#5c3a21" stroke-width="2" />
          <circle cx="10" cy="-18" r="6" fill="#c68b59" stroke="#5c3a21" stroke-width="2" />
          <circle cx="0" cy="-6" r="13" fill="#c68b59" stroke="#5c3a21" stroke-width="2.2" />
          <ellipse cx="0" cy="14" rx="11" ry="12" fill="#c68b59" stroke="#5c3a21" stroke-width="2.2" />
          <ellipse cx="0" cy="-2" rx="5" ry="4" fill="#f3d5b5" />
          <circle cx="-4.5" cy="-8" r="1.8" fill="#3a231b" />
          <circle cx="4.5" cy="-8" r="1.8" fill="#3a231b" />
          <circle cx="0" cy="-3" r="1.8" fill="#3a231b" />
        </g>
      `,
      thumb: `<g transform="translate(32, 34)"><circle cx="-9" cy="-11" r="5" fill="#c68b59" stroke="#5c3a21" stroke-width="2" /><circle cx="9" cy="-11" r="5" fill="#c68b59" stroke="#5c3a21" stroke-width="2" /><circle cx="0" cy="0" r="12" fill="#c68b59" stroke="#5c3a21" stroke-width="2" /></g>`
    },
    {
      id: "magic-wand",
      name: "星星魔法棒",
      svg: `
        <g transform="translate(236, 128) rotate(18)">
          <line x1="0" y1="12" x2="0" y2="-46" stroke="#ff99cc" stroke-width="5" stroke-linecap="round" />
          <polygon points="0,-64 5,-52 18,-50 8,-41 11,-28 0,-35 -11,-28 -8,-41 -18,-50 -5,-52" fill="#ffe66d" stroke="#b8860b" stroke-width="2" />
          <circle cx="0" cy="-46" r="4" fill="#ff5c8a" />
        </g>
      `,
      thumb: `<line x1="20" y1="50" x2="38" y2="24" stroke="#ff99cc" stroke-width="4" stroke-linecap="round" /><text x="28" y="28" font-size="22">⭐</text>`
    },
    {
      id: "beach-ring",
      name: "彩虹泳圈",
      svg: `
        <g transform="translate(242, 124)">
          <circle cx="0" cy="0" r="22" fill="none" stroke="#ff6b9d" stroke-width="10" />
          <circle cx="0" cy="0" r="22" fill="none" stroke="#ffd23f" stroke-width="10" stroke-dasharray="18 28" />
          <circle cx="0" cy="0" r="22" fill="none" stroke="#4a3340" stroke-width="1.8" opacity="0.4" />
        </g>
      `,
      thumb: `<circle cx="32" cy="30" r="16" fill="none" stroke="#ff6b9d" stroke-width="8" /><circle cx="32" cy="30" r="16" fill="none" stroke="#ffd23f" stroke-width="8" stroke-dasharray="14 20" />`
    },
    {
      id: "palette",
      name: "彩色画板",
      svg: `
        <g transform="translate(238, 118)">
          <ellipse cx="0" cy="0" rx="18" ry="14" fill="#fde68a" stroke="#92400e" stroke-width="2.2" />
          <circle cx="-8" cy="-4" r="3.5" fill="#ef4444" />
          <circle cx="2" cy="-7" r="3.5" fill="#3b82f6" />
          <circle cx="10" cy="-1" r="3.5" fill="#22c55e" />
          <circle cx="2" cy="6" r="3.5" fill="#a855f7" />
        </g>
      `,
      thumb: `<ellipse cx="32" cy="30" rx="18" ry="13" fill="#fde68a" stroke="#92400e" stroke-width="2" /><circle cx="24" cy="27" r="3" fill="#ef4444" /><circle cx="33" cy="24" r="3" fill="#3b82f6" /><circle cx="40" cy="30" r="3" fill="#22c55e" />`
    }
  ];

  // 包包（挎在右侧手臂 cx=74, cy=229）
  const BAGS = [
    {
      id: "none",
      name: "不背包包",
      svg: "",
      thumb: `<circle cx="32" cy="30" r="16" fill="none" stroke="#ccc" stroke-width="3" stroke-dasharray="4 4" /><line x1="22" y1="20" x2="42" y2="40" stroke="#ccc" stroke-width="3" />`
    },
    {
      id: "sketch-yellow-bag",
      name: "原图黄花包",
      svg: `
        <!-- 致敬原图衣橱里的黄色花朵手提包！ -->
        <g transform="translate(52, 232)">
          <path d="M 10 0 Q 22 -24 34 0" fill="none" stroke="#8c6b00" stroke-width="3" />
          <rect x="2" y="0" width="40" height="32" rx="7" fill="#facc15" stroke="#8c6b00" stroke-width="2.5" />
          <circle cx="22" cy="16" r="7" fill="#f43f5e" />
          <circle cx="22" cy="16" r="3" fill="#fde047" />
        </g>
      `,
      thumb: `<path d="M 22 22 Q 32 8 42 22" fill="none" stroke="#8c6b00" stroke-width="2.5" /><rect x="14" y="22" width="36" height="28" rx="6" fill="#facc15" stroke="#8c6b00" stroke-width="2.2" /><circle cx="32" cy="36" r="6" fill="#f43f5e" />`
    },
    {
      id: "strawberry-bag",
      name: "草莓斜挎包",
      svg: `
        <g transform="translate(52, 232)">
          <path d="M 14 0 Q 22 -22 30 0" fill="none" stroke="#be123c" stroke-width="3" />
          <path d="M 6 6 Q 22 -4 38 6 Q 36 32 22 38 Q 8 32 6 6 Z" fill="#fb7185" stroke="#be123c" stroke-width="2.4" />
          <path d="M 14 4 L 22 10 L 30 4" fill="#4ade80" stroke="#15803d" stroke-width="1.8" />
          <circle cx="17" cy="18" r="1.6" fill="#fff" />
          <circle cx="27" cy="18" r="1.6" fill="#fff" />
          <circle cx="22" cy="26" r="1.6" fill="#fff" />
        </g>
      `,
      thumb: `<path d="M 16 18 Q 32 10 48 18 Q 46 44 32 50 Q 18 44 16 18 Z" fill="#fb7185" stroke="#be123c" stroke-width="2.2" /><path d="M 24 16 L 32 22 L 40 16" fill="#4ade80" />`
    }
  ];

  // 6 套一键主题套装
  const SETS = [
    {
      id: "set-sketch",
      name: "原图经典",
      icon: "🖍️",
      scene: "rainbow",
      outfit: {
        hair: "twintails",
        headwear: "sketch-crown",
        dress: null,
        top: "sketch-blue-top",
        bottom: "sketch-yellow-skirt",
        shoes: "sketch-tights",
        handheld: "sketch-bunny",
        bag: "sketch-yellow-bag"
      }
    },
    {
      id: "set-pajama",
      name: "甜梦睡衣",
      icon: "🌙",
      scene: "bedroom",
      outfit: {
        hair: "buns",
        headwear: "sleep-cap",
        dress: null,
        top: "cloud-pj-top",
        bottom: "cloud-pj-pants",
        shoes: "bunny-slippers",
        handheld: "sleepy-bear",
        bag: "none"
      }
    },
    {
      id: "set-beach",
      name: "阳光沙滩",
      icon: "🏖️",
      scene: "beach",
      outfit: {
        hair: "wavy",
        headwear: "straw-hat",
        dress: "beach-dress",
        top: null,
        bottom: null,
        shoes: "beach-sandals",
        handheld: "beach-ring",
        bag: "none"
      }
    },
    {
      id: "set-ballroom",
      name: "梦幻舞会",
      icon: "👸",
      scene: "ballroom",
      outfit: {
        hair: "princess",
        headwear: "tiara",
        dress: "ballgown",
        top: null,
        bottom: null,
        shoes: "crystal-shoes",
        handheld: "magic-wand",
        bag: "none"
      }
    },
    {
      id: "set-strawberry",
      name: "草莓甜心",
      icon: "🍓",
      scene: "rainbow",
      outfit: {
        hair: "braids",
        headwear: "strawberry-band",
        dress: "sketch-red-dress",
        top: null,
        bottom: null,
        shoes: "red-maryjane",
        handheld: "sketch-bunny",
        bag: "strawberry-bag"
      }
    },
    {
      id: "set-artist",
      name: "元气小画家",
      icon: "🎨",
      scene: "rainbow",
      outfit: {
        hair: "bob",
        headwear: "blue-beret",
        dress: null,
        top: "rainbow-tee",
        bottom: "sketch-yellow-shorts",
        shoes: "white-sneakers",
        handheld: "palette",
        bag: "sketch-yellow-bag"
      }
    }
  ];

  const CATEGORIES = [
    { id: "sets", label: "套装", icon: "✨" },
    { id: "dress", label: "礼服", icon: "👗" },
    { id: "top", label: "上衣", icon: "👕" },
    { id: "bottom", label: "下装", icon: "👖" },
    { id: "hair", label: "发型", icon: "💇" },
    { id: "headwear", label: "头饰", icon: "👑" },
    { id: "handheld", label: "玩偶", icon: "🧸" },
    { id: "bag", label: "包包", icon: "👜" },
    { id: "shoes", label: "鞋子", icon: "👟" }
  ];

  return {
    SCENES,
    HAIRS,
    HEADWEAR,
    TOPS,
    BOTTOMS,
    DRESSES,
    SHOES,
    HANDHELD,
    BAGS,
    SETS,
    CATEGORIES
  };
})();
