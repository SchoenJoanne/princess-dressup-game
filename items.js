// 场景、捏脸、套装与所有矢量服饰数据（全部纯 SVG，无外部依赖）
window.GAME_DATA = (() => {
  // 8 大梦幻场景
  const SCENES = [
    {
      id: "rainbow",
      name: "彩虹舞台",
      icon: "🌈",
      svg: `
        <rect width="320" height="460" fill="url(#sky-rainbow)" />
        <path d="M -20 220 A 180 180 0 0 1 340 220" fill="none" stroke="#ff9ec4" stroke-width="16" opacity="0.55" />
        <path d="M -4 220 A 164 164 0 0 1 324 220" fill="none" stroke="#ffd27d" stroke-width="16" opacity="0.55" />
        <path d="M 12 220 A 148 148 0 0 1 308 220" fill="none" stroke="#a8e6cf" stroke-width="16" opacity="0.55" />
        <path d="M 28 220 A 132 132 0 0 1 292 220" fill="none" stroke="#9ad0ff" stroke-width="16" opacity="0.55" />
        <g fill="#ffffff" opacity="0.9">
          <circle cx="54" cy="70" r="22" /><circle cx="78" cy="64" r="26" /><circle cx="102" cy="72" r="20" />
          <circle cx="240" cy="90" r="18" /><circle cx="262" cy="84" r="22" /><circle cx="282" cy="92" r="16" />
        </g>
        <text x="26" y="138" font-size="18" opacity="0.7">✨</text>
        <text x="274" y="150" font-size="18" opacity="0.7">⭐</text>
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
        <rect x="28" y="34" width="96" height="110" rx="16" fill="#1e1b4b" stroke="#ffd6eb" stroke-width="5" />
        <circle cx="66" cy="74" r="16" fill="#ffe885" />
        <circle cx="74" cy="70" r="14" fill="#1e1b4b" />
        <circle cx="96" cy="58" r="2.5" fill="#fff" />
        <circle cx="104" cy="98" r="2" fill="#fff" />
        <circle cx="48" cy="112" r="2.5" fill="#fff" />
        <line x1="76" y1="34" x2="76" y2="144" stroke="#ffd6eb" stroke-width="3" />
        <line x1="28" y1="89" x2="124" y2="89" stroke="#ffd6eb" stroke-width="3" />
        <line x1="250" y1="0" x2="250" y2="62" stroke="#ffe885" stroke-width="2" />
        <text x="239" y="76" font-size="22">⭐</text>
        <line x1="284" y1="0" x2="284" y2="92" stroke="#ffd6eb" stroke-width="2" />
        <text x="273" y="106" font-size="18">✨</text>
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
        <circle cx="264" cy="64" r="30" fill="#ffd94a" />
        <circle cx="264" cy="64" r="38" fill="#ffd94a" opacity="0.28" />
        <g fill="#ffffff" opacity="0.9">
          <circle cx="54" cy="64" r="18" /><circle cx="74" cy="58" r="22" /><circle cx="94" cy="66" r="16" />
        </g>
        <rect x="0" y="294" width="320" height="74" fill="#38bdf8" />
        <path d="M 0 306 Q 40 296 80 306 T 160 306 T 240 306 T 320 306" fill="none" stroke="#e0f7ff" stroke-width="4" opacity="0.7" />
        <path d="M 0 330 Q 40 320 80 330 T 160 330 T 240 330 T 320 330" fill="none" stroke="#e0f7ff" stroke-width="3.5" opacity="0.55" />
        <path d="M 0 356 Q 160 336 320 358 L 320 460 L 0 460 Z" fill="#ffe194" />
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
        <path d="M 0 0 L 72 0 Q 52 120 0 180 Z" fill="#b83b79" opacity="0.75" />
        <path d="M 320 0 L 248 0 Q 268 120 320 180 Z" fill="#b83b79" opacity="0.75" />
        <line x1="160" y1="0" x2="160" y2="30" stroke="#ffe58f" stroke-width="3" />
        <path d="M 118 34 Q 160 54 202 34" fill="none" stroke="#ffe58f" stroke-width="4" />
        <circle cx="132" cy="36" r="5" fill="#fffbe6" />
        <circle cx="160" cy="44" r="6" fill="#fffbe6" />
        <circle cx="188" cy="36" r="5" fill="#fffbe6" />
        <text x="34" y="210" font-size="18">✨</text>
        <text x="272" y="190" font-size="20">✨</text>
        <text x="262" y="270" font-size="16">💎</text>
        <rect x="0" y="376" width="320" height="84" fill="#f5d0fe" />
        <polygon points="104,376 216,376 254,460 66,460" fill="#ff5c93" opacity="0.82" />
        <line x1="104" y1="376" x2="66" y2="460" stroke="#ffe58f" stroke-width="3" />
        <line x1="216" y1="376" x2="254" y2="460" stroke="#ffe58f" stroke-width="3" />
      `
    },
    {
      id: "candy",
      name: "糖果乐园",
      icon: "🍭",
      svg: `
        <rect width="320" height="460" fill="url(#sky-candy)" />
        <!-- 棉花糖云 -->
        <g fill="#ffffff" opacity="0.9">
          <circle cx="62" cy="64" r="20" /><circle cx="84" cy="58" r="24" /><circle cx="106" cy="66" r="18" />
        </g>
        <!-- 彩色气球 -->
        <circle cx="268" cy="74" r="16" fill="#ff7eb3" opacity="0.85" />
        <line x1="268" y1="90" x2="264" y2="132" stroke="#b85c87" stroke-width="2" />
        <circle cx="292" cy="96" r="14" fill="#70d6ff" opacity="0.85" />
        <line x1="292" y1="110" x2="288" y2="146" stroke="#b85c87" stroke-width="2" />
        <!-- 大棒棒糖 -->
        <line x1="44" y1="274" x2="44" y2="386" stroke="#ffffff" stroke-width="6" />
        <circle cx="44" cy="256" r="24" fill="#ff6b9d" stroke="#ffffff" stroke-width="4" />
        <circle cx="44" cy="256" r="13" fill="none" stroke="#ffe66d" stroke-width="4" />
        <line x1="276" y1="292" x2="276" y2="386" stroke="#ffffff" stroke-width="5" />
        <circle cx="276" cy="276" r="20" fill="#a78bfa" stroke="#ffffff" stroke-width="3.5" />
        <circle cx="276" cy="276" r="10" fill="none" stroke="#fbcfe8" stroke-width="3.5" />
        <!-- 奶油草地 -->
        <path d="M 0 368 Q 80 352 160 368 T 320 368 L 320 460 L 0 460 Z" fill="#ffb8d9" />
        <text x="26" y="424" font-size="20">🍬</text>
        <text x="268" y="424" font-size="20">🧁</text>
      `
    },
    {
      id: "forest",
      name: "魔法森林",
      icon: "🧚",
      svg: `
        <rect width="320" height="460" fill="url(#sky-forest)" />
        <!-- 树冠 -->
        <circle cx="30" cy="40" r="68" fill="#14532d" opacity="0.85" />
        <circle cx="290" cy="50" r="74" fill="#14532d" opacity="0.85" />
        <!-- 萤火虫星光 -->
        <circle cx="64" cy="140" r="4" fill="#fef08a" opacity="0.9" />
        <circle cx="254" cy="126" r="3.5" fill="#fef08a" opacity="0.9" />
        <circle cx="44" cy="236" r="3" fill="#bbf7d0" opacity="0.9" />
        <circle cx="278" cy="220" r="4" fill="#fef08a" opacity="0.9" />
        <text x="24" y="176" font-size="18">✨</text>
        <text x="270" y="166" font-size="18">🦋</text>
        <!-- 魔法草地与发光蘑菇 -->
        <path d="M 0 364 Q 160 344 320 364 L 320 460 L 0 460 Z" fill="#52b788" />
        <rect x="34" y="384" width="12" height="22" rx="4" fill="#fef3c7" />
        <path d="M 20 388 Q 40 362 60 388 Z" fill="#ff6b9d" />
        <circle cx="34" cy="380" r="3" fill="#fff" /><circle cx="46" cy="382" r="2.5" fill="#fff" />
        <text x="262" y="418" font-size="22">🌸</text>
      `
    },
    {
      id: "mermaid",
      name: "人鱼宫殿",
      icon: "🧜",
      svg: `
        <rect width="320" height="460" fill="url(#sky-mermaid)" />
        <!-- 水波光束 -->
        <polygon points="40,0 110,0 70,280 10,280" fill="#ffffff" opacity="0.14" />
        <polygon points="190,0 260,0 290,280 220,280" fill="#ffffff" opacity="0.14" />
        <!-- 气泡 -->
        <circle cx="46" cy="110" r="8" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.7" />
        <circle cx="62" cy="86" r="5" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.7" />
        <circle cx="272" cy="130" r="10" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.7" />
        <circle cx="256" cy="100" r="5" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.7" />
        <!-- 海底珍珠沙地与珊瑚 -->
        <path d="M 0 368 Q 160 348 320 368 L 320 460 L 0 460 Z" fill="#fde68a" />
        <text x="20" y="396" font-size="28">🪸</text>
        <text x="264" y="396" font-size="26">🐚</text>
        <text x="24" y="210" font-size="20">🐠</text>
        <text x="274" y="230" font-size="18">🫧</text>
      `
    },
    {
      id: "winter",
      name: "雪地城堡",
      icon: "❄️",
      svg: `
        <rect width="320" height="460" fill="url(#sky-winter)" />
        <!-- 远景冰雪城堡剪影 -->
        <g fill="#dbeafe" opacity="0.75">
          <rect x="34" y="180" width="24" height="190" />
          <polygon points="30,180 46,144 62,180" />
          <rect x="262" y="170" width="26" height="200" />
          <polygon points="258,170 275,134 292,170" />
        </g>
        <!-- 飘落雪花 -->
        <text x="32" y="74" font-size="18" fill="#ffffff">❄️</text>
        <text x="268" y="88" font-size="20" fill="#ffffff">❄️</text>
        <text x="72" y="150" font-size="14" fill="#ffffff">❄️</text>
        <text x="246" y="190" font-size="16" fill="#ffffff">❄️</text>
        <circle cx="120" cy="60" r="3" fill="#fff" /><circle cx="204" cy="48" r="3.5" fill="#fff" />
        <!-- 雪地 -->
        <path d="M 0 366 Q 160 344 320 366 L 320 460 L 0 460 Z" fill="#ffffff" />
        <text x="266" y="424" font-size="24">⛄</text>
      `
    },
    {
      id: "garden",
      name: "阳光花园",
      icon: "🌷",
      svg: `
        <rect width="320" height="460" fill="url(#sky-garden)" />
        <!-- 暖暖太阳与白云 -->
        <circle cx="272" cy="54" r="26" fill="#fde047" />
        <circle cx="272" cy="54" r="34" fill="#fde047" opacity="0.28" />
        <g fill="#ffffff" opacity="0.92">
          <circle cx="48" cy="58" r="16" /><circle cx="66" cy="52" r="20" /><circle cx="86" cy="60" r="15" />
        </g>
        <!-- 鲜花拱门 -->
        <path d="M 24 370 A 136 168 0 0 1 296 370" fill="none" stroke="#86efac" stroke-width="10" opacity="0.7" />
        <text x="22" y="246" font-size="18">🌸</text>
        <text x="278" y="246" font-size="18">🌼</text>
        <text x="46" y="168" font-size="18">🦋</text>
        <text x="252" y="154" font-size="18">🦋</text>
        <!-- 绿草坪与花间小径 -->
        <path d="M 0 358 Q 160 338 320 358 L 320 460 L 0 460 Z" fill="#86efac" />
        <path d="M 118 352 Q 160 398 92 460 L 228 460 Q 168 398 202 352 Z" fill="#fef3c7" opacity="0.88" />
        <!-- 五彩花丛 -->
        <text x="16" y="408" font-size="22">🌷</text>
        <text x="48" y="426" font-size="20">🌻</text>
        <text x="248" y="424" font-size="20">🌺</text>
        <text x="278" y="404" font-size="22">🌷</text>
      `
    },
    {
      id: "bloom-garden",
      name: "繁花花园",
      icon: "💐",
      svg: `
        <rect width="320" height="460" fill="url(#sky-bloom)" />
        <!-- 暖阳与白云 -->
        <circle cx="58" cy="56" r="24" fill="#fde047" />
        <circle cx="58" cy="56" r="34" fill="#fde047" opacity="0.28" />
        <g fill="#ffffff" opacity="0.92">
          <circle cx="218" cy="54" r="16" /><circle cx="240" cy="48" r="21" /><circle cx="262" cy="56" r="15" />
        </g>
        <!-- 爬满鲜花的大拱门 -->
        <path d="M 14 364 A 146 196 0 0 1 306 364" fill="none" stroke="#4ade80" stroke-width="14" opacity="0.85" />
        <text x="10" y="290" font-size="22">🌹</text>
        <text x="22" y="232" font-size="22">🌸</text>
        <text x="52" y="182" font-size="22">🌺</text>
        <text x="98" y="150" font-size="22">🌼</text>
        <text x="150" y="140" font-size="24">🌷</text>
        <text x="202" y="150" font-size="22">🌸</text>
        <text x="246" y="182" font-size="22">🌹</text>
        <text x="274" y="232" font-size="22">🌻</text>
        <text x="286" y="290" font-size="22">🌺</text>
        <!-- 翩翩蝴蝶与蜜蜂 -->
        <text x="64" y="122" font-size="20">🦋</text>
        <text x="234" y="114" font-size="18">🦋</text>
        <text x="274" y="150" font-size="16">🐝</text>
        <!-- 丰茂花海草坪 -->
        <path d="M 0 344 Q 80 326 160 342 T 320 340 L 320 460 L 0 460 Z" fill="#4ade80" />
        <path d="M 0 374 Q 160 356 320 374 L 320 460 L 0 460 Z" fill="#86efac" />
        <!-- 两侧密密麻麻的鲜花花丛（矢量花朵+丰富花朵群） -->
        <g>
          <circle cx="26" cy="364" r="18" fill="#22c55e" /><circle cx="52" cy="370" r="16" fill="#22c55e" />
          <circle cx="268" cy="366" r="18" fill="#22c55e" /><circle cx="294" cy="362" r="18" fill="#22c55e" />
        </g>
        <text x="6" y="376" font-size="22">🌷</text>
        <text x="34" y="388" font-size="22">🌸</text>
        <text x="62" y="376" font-size="20">🌼</text>
        <text x="18" y="414" font-size="24">🌻</text>
        <text x="52" y="424" font-size="22">🌹</text>
        <text x="86" y="438" font-size="20">🌺</text>
        <text x="6" y="446" font-size="20">💐</text>
        <text x="128" y="444" font-size="19">🌼</text>
        <text x="166" y="446" font-size="19">🌸</text>
        <text x="204" y="440" font-size="20">🌷</text>
        <text x="238" y="426" font-size="22">🌺</text>
        <text x="270" y="416" font-size="24">🌻</text>
        <text x="248" y="382" font-size="20">🌹</text>
        <text x="278" y="386" font-size="22">🌸</text>
        <text x="292" y="446" font-size="20">💐</text>
      `
    }
  ];

  // 捏脸：5 种肤色
  const SKIN_TONES = [
    { id: "porcelain", name: "白皙瓷肌", top: "#fff0e6", bottom: "#ffe0cc" },
    { id: "rosy", name: "粉嫩元气", top: "#ffe6d5", bottom: "#ffd2b8" },
    { id: "warm", name: "自然暖肤", top: "#f7d3b5", bottom: "#ebb994" },
    { id: "honey", name: "阳光小麦", top: "#e5b58a", bottom: "#d49a6a" },
    { id: "caramel", name: "健康焦糖", top: "#c68b59", bottom: "#ad7142" }
  ];

  // 捏脸：8 种发色（动态替换所有发型颜色）
  const HAIR_COLORS = [
    { id: "black", name: "经典黑", fill: "#2f242c", stroke: "#1a1319" },
    { id: "chestnut", name: "栗子棕", fill: "#6b4232", stroke: "#3e241a" },
    { id: "blonde", name: "奶油金", fill: "#f7c443", stroke: "#b88212" },
    { id: "pink", name: "草莓粉", fill: "#ff7eb3", stroke: "#c43e76" },
    { id: "purple", name: "梦幻紫", fill: "#b77dff", stroke: "#6d28d9" },
    { id: "blue", name: "晴空蓝", fill: "#52b2ff", stroke: "#1d6fb8" },
    { id: "mint", name: "薄荷绿", fill: "#4ad6a8", stroke: "#15805d" },
    { id: "peach", name: "蜜桃橘", fill: "#ff925c", stroke: "#c24e1b" }
  ];

  // 捏脸：5 种眼睛
  const EYES = [
    {
      id: "classic",
      name: "经典大眼",
      svg: `
        <ellipse cx="128" cy="100" rx="10" ry="12" fill="#3a2632" />
        <circle cx="131" cy="95" r="4" fill="#ffffff" />
        <circle cx="125" cy="104" r="2" fill="#ffffff" />
        <path d="M 117 92 L 111 87 M 120 89 L 116 83" stroke="#3a2632" stroke-width="2.2" stroke-linecap="round" />
        <ellipse cx="172" cy="100" rx="10" ry="12" fill="#3a2632" />
        <circle cx="175" cy="95" r="4" fill="#ffffff" />
        <circle cx="169" cy="104" r="2" fill="#ffffff" />
        <path d="M 183 92 L 189 87 M 180 89 L 184 83" stroke="#3a2632" stroke-width="2.2" stroke-linecap="round" />
      `,
      thumb: `<circle cx="14" cy="13" r="6" fill="#3a2632" /><circle cx="16" cy="11" r="2" fill="#fff" /><circle cx="30" cy="13" r="6" fill="#3a2632" /><circle cx="32" cy="11" r="2" fill="#fff" />`
    },
    {
      id: "starry",
      name: "星星眼",
      svg: `
        <ellipse cx="128" cy="100" rx="11" ry="12.5" fill="#4c1d95" />
        <polygon points="128,91 130,97 136,99 130,101 128,107 126,101 120,99 126,97" fill="#fef08a" />
        <circle cx="133" cy="93" r="2.2" fill="#ffffff" />
        <ellipse cx="172" cy="100" rx="11" ry="12.5" fill="#4c1d95" />
        <polygon points="172,91 174,97 180,99 174,101 172,107 170,101 164,99 170,97" fill="#fef08a" />
        <circle cx="177" cy="93" r="2.2" fill="#ffffff" />
      `,
      thumb: `<circle cx="14" cy="13" r="6.5" fill="#4c1d95" /><circle cx="14" cy="13" r="2.5" fill="#fef08a" /><circle cx="30" cy="13" r="6.5" fill="#4c1d95" /><circle cx="30" cy="13" r="2.5" fill="#fef08a" />`
    },
    {
      id: "happy",
      name: "弯弯笑眼",
      svg: `
        <path d="M 116 104 Q 128 88 140 104" fill="none" stroke="#3a2632" stroke-width="3.6" stroke-linecap="round" />
        <path d="M 160 104 Q 172 88 184 104" fill="none" stroke="#3a2632" stroke-width="3.6" stroke-linecap="round" />
      `,
      thumb: `<path d="M 8 16 Q 14 7 20 16" fill="none" stroke="#3a2632" stroke-width="2.6" stroke-linecap="round" /><path d="M 24 16 Q 30 7 36 16" fill="none" stroke="#3a2632" stroke-width="2.6" stroke-linecap="round" />`
    },
    {
      id: "wink",
      name: "眨眼卖萌",
      svg: `
        <ellipse cx="128" cy="100" rx="10" ry="12" fill="#3a2632" />
        <circle cx="131" cy="95" r="4" fill="#ffffff" />
        <circle cx="125" cy="104" r="2" fill="#ffffff" />
        <path d="M 161 102 Q 172 91 183 102" fill="none" stroke="#3a2632" stroke-width="3.6" stroke-linecap="round" />
      `,
      thumb: `<circle cx="14" cy="13" r="6" fill="#3a2632" /><circle cx="16" cy="11" r="2" fill="#fff" /><path d="M 24 15 Q 30 8 36 15" fill="none" stroke="#3a2632" stroke-width="2.6" stroke-linecap="round" />`
    },
    {
      id: "sparkle",
      name: "水灵杏眼",
      svg: `
        <ellipse cx="128" cy="100" rx="11" ry="10.5" fill="#2563eb" />
        <ellipse cx="128" cy="102" rx="7.5" ry="7" fill="#1e3a8a" />
        <circle cx="132" cy="95" r="3.8" fill="#ffffff" />
        <circle cx="124" cy="104" r="2" fill="#bae6fd" />
        <ellipse cx="172" cy="100" rx="11" ry="10.5" fill="#2563eb" />
        <ellipse cx="172" cy="102" rx="7.5" ry="7" fill="#1e3a8a" />
        <circle cx="176" cy="95" r="3.8" fill="#ffffff" />
        <circle cx="168" cy="104" r="2" fill="#bae6fd" />
      `,
      thumb: `<circle cx="14" cy="13" r="6" fill="#2563eb" /><circle cx="16" cy="11" r="2" fill="#fff" /><circle cx="30" cy="13" r="6" fill="#2563eb" /><circle cx="32" cy="11" r="2" fill="#fff" />`
    }
  ];

  // 捏脸：5 种嘴巴
  const MOUTHS = [
    {
      id: "laugh",
      name: "开心大笑",
      svg: `
        <path d="M 138 120 Q 150 137 162 120 Z" fill="#ff6b8b" stroke="#4a3340" stroke-width="2.5" stroke-linejoin="round" />
        <path d="M 143 128 Q 150 124 157 128 Q 150 134 143 128 Z" fill="#ff9eb5" />
      `,
      thumb: `<path d="M 14 10 Q 22 22 30 10 Z" fill="#ff6b8b" stroke="#4a3340" stroke-width="2" />`
    },
    {
      id: "smile",
      name: "甜美微笑",
      svg: `<path d="M 138 122 Q 150 133 162 122" fill="none" stroke="#4a3340" stroke-width="3" stroke-linecap="round" />`,
      thumb: `<path d="M 14 12 Q 22 20 30 12" fill="none" stroke="#4a3340" stroke-width="2.6" stroke-linecap="round" />`
    },
    {
      id: "cat",
      name: "猫咪嘴",
      svg: `<path d="M 137 123 Q 143.5 130 150 123 Q 156.5 130 163 123" fill="none" stroke="#4a3340" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />`,
      thumb: `<path d="M 13 13 Q 17.5 19 22 13 Q 26.5 19 31 13" fill="none" stroke="#4a3340" stroke-width="2.4" stroke-linecap="round" />`
    },
    {
      id: "pout",
      name: "萌嘟嘟嘴",
      svg: `<path d="M 143 124 Q 150 120 157 124 Q 150 130 143 124 Z" fill="#ff7597" stroke="#4a3340" stroke-width="2.2" />`,
      thumb: `<ellipse cx="22" cy="14" rx="6" ry="4" fill="#ff7597" stroke="#4a3340" stroke-width="2" />`
    },
    {
      id: "wow",
      name: "惊喜小O嘴",
      svg: `<ellipse cx="150" cy="126" rx="6.5" ry="8" fill="#ff6b8b" stroke="#4a3340" stroke-width="2.5" />`,
      thumb: `<ellipse cx="22" cy="14" rx="4.5" ry="6" fill="#ff6b8b" stroke="#4a3340" stroke-width="2" />`
    }
  ];

  // 捏脸：4 种眉毛
  const BROWS = [
    {
      id: "natural",
      name: "自然弯眉",
      svg: `
        <path d="M 118 82 Q 128 77 137 82" fill="none" stroke="#4a3340" stroke-width="2.4" stroke-linecap="round" />
        <path d="M 163 82 Q 172 77 182 82" fill="none" stroke="#4a3340" stroke-width="2.4" stroke-linecap="round" />
      `,
      thumb: `<path d="M 9 14 Q 14 10 19 14 M 25 14 Q 30 10 35 14" fill="none" stroke="#4a3340" stroke-width="2.2" stroke-linecap="round" />`
    },
    {
      id: "energetic",
      name: "元气粗眉",
      svg: `
        <path d="M 117 82 Q 128 78 138 82" fill="none" stroke="#4a3340" stroke-width="4.2" stroke-linecap="round" />
        <path d="M 162 82 Q 172 78 183 82" fill="none" stroke="#4a3340" stroke-width="4.2" stroke-linecap="round" />
      `,
      thumb: `<path d="M 9 14 Q 14 11 19 14 M 25 14 Q 30 11 35 14" fill="none" stroke="#4a3340" stroke-width="3.6" stroke-linecap="round" />`
    },
    {
      id: "soft",
      name: "柔和细眉",
      svg: `
        <path d="M 118 83 Q 128 80 137 81" fill="none" stroke="#4a3340" stroke-width="1.8" stroke-linecap="round" />
        <path d="M 163 81 Q 172 80 182 83" fill="none" stroke="#4a3340" stroke-width="1.8" stroke-linecap="round" />
      `,
      thumb: `<path d="M 9 15 Q 14 12 19 13 M 25 13 Q 30 12 35 15" fill="none" stroke="#4a3340" stroke-width="1.8" stroke-linecap="round" />`
    },
    {
      id: "playful",
      name: "可爱挑眉",
      svg: `
        <path d="M 118 83 Q 128 75 137 81" fill="none" stroke="#4a3340" stroke-width="2.6" stroke-linecap="round" />
        <path d="M 163 80 Q 172 73 182 80" fill="none" stroke="#4a3340" stroke-width="2.6" stroke-linecap="round" />
      `,
      thumb: `<path d="M 9 15 Q 14 9 19 14 M 25 13 Q 30 7 35 12" fill="none" stroke="#4a3340" stroke-width="2.2" stroke-linecap="round" />`
    }
  ];

  // 8 种发型（使用 {{HAIR_FILL}} 和 {{HAIR_STROKE}} 动态同步发色！）
  const HAIRS = [
    {
      id: "twintails",
      name: "原图双马尾",
      back: `
        <path d="M 102 82 Q 66 94 64 148 Q 74 164 88 152 Q 96 122 104 106 Z" fill="{{HAIR_FILL}}" stroke="{{HAIR_STROKE}}" stroke-width="2.5" />
        <path d="M 198 82 Q 234 94 236 148 Q 226 164 212 152 Q 204 122 196 106 Z" fill="{{HAIR_FILL}}" stroke="{{HAIR_STROKE}}" stroke-width="2.5" />
        <circle cx="101" cy="86" r="6" fill="#ffc845" stroke="#4a3340" stroke-width="2" />
        <circle cx="199" cy="86" r="6" fill="#ffc845" stroke="#4a3340" stroke-width="2" />
      `,
      front: `<path d="M 96 92 Q 100 46 150 46 Q 200 46 204 92 Q 186 72 164 76 Q 150 62 136 76 Q 114 72 96 92 Z" fill="{{HAIR_FILL}}" stroke="{{HAIR_STROKE}}" stroke-width="2.5" />`,
      thumb: `<circle cx="32" cy="30" r="14" fill="#ffe0cc" stroke="#4a3340" stroke-width="2" /><path d="M 18 24 Q 8 28 8 44 Q 14 48 18 42 Z" fill="{{HAIR_FILL}}" /><path d="M 46 24 Q 56 28 56 44 Q 50 48 46 42 Z" fill="{{HAIR_FILL}}" /><path d="M 18 28 Q 20 12 32 12 Q 44 12 46 28 Q 38 20 32 22 Q 26 20 18 28 Z" fill="{{HAIR_FILL}}" />`
    },
    {
      id: "buns",
      name: "软萌丸子头",
      back: `
        <circle cx="102" cy="56" r="22" fill="{{HAIR_FILL}}" stroke="{{HAIR_STROKE}}" stroke-width="2.5" />
        <circle cx="198" cy="56" r="22" fill="{{HAIR_FILL}}" stroke="{{HAIR_STROKE}}" stroke-width="2.5" />
        <path d="M 92 70 Q 104 76 112 66" fill="none" stroke="#ff9ec4" stroke-width="5" stroke-linecap="round" />
        <path d="M 208 70 Q 196 76 188 66" fill="none" stroke="#ff9ec4" stroke-width="5" stroke-linecap="round" />
      `,
      front: `<path d="M 96 96 Q 98 46 150 46 Q 202 46 204 96 Q 184 74 150 76 Q 116 74 96 96 Z" fill="{{HAIR_FILL}}" stroke="{{HAIR_STROKE}}" stroke-width="2.5" />`,
      thumb: `<circle cx="18" cy="18" r="8" fill="{{HAIR_FILL}}" /><circle cx="46" cy="18" r="8" fill="{{HAIR_FILL}}" /><circle cx="32" cy="32" r="14" fill="#ffe0cc" stroke="#4a3340" stroke-width="2" /><path d="M 18 30 Q 20 16 32 16 Q 44 16 46 30 Q 32 22 18 30 Z" fill="{{HAIR_FILL}}" />`
    },
    {
      id: "wavy",
      name: "飘逸波浪发",
      back: `<path d="M 96 80 Q 74 140 82 220 Q 102 238 118 214 L 182 214 Q 198 238 218 220 Q 226 140 204 80 Z" fill="{{HAIR_FILL}}" stroke="{{HAIR_STROKE}}" stroke-width="2.5" />`,
      front: `<path d="M 94 100 Q 98 44 150 44 Q 202 44 206 100 Q 184 70 156 78 Q 144 66 130 78 Q 112 72 94 100 Z" fill="{{HAIR_FILL}}" stroke="{{HAIR_STROKE}}" stroke-width="2.5" />`,
      thumb: `<path d="M 14 24 Q 8 42 14 54 L 50 54 Q 56 42 50 24 Z" fill="{{HAIR_FILL}}" /><circle cx="32" cy="28" r="13" fill="#ffe0cc" stroke="#4a3340" stroke-width="2" /><path d="M 18 26 Q 20 12 32 12 Q 44 12 46 26 Q 32 18 18 26 Z" fill="{{HAIR_FILL}}" />`
    },
    {
      id: "princess",
      name: "梦幻公主卷",
      back: `
        <path d="M 94 84 Q 68 156 78 242 Q 106 258 122 230 L 178 230 Q 194 258 222 242 Q 232 156 206 84 Z" fill="{{HAIR_FILL}}" stroke="{{HAIR_STROKE}}" stroke-width="2.5" />
        <circle cx="88" cy="236" r="14" fill="{{HAIR_FILL}}" stroke="{{HAIR_STROKE}}" stroke-width="2" />
        <circle cx="212" cy="236" r="14" fill="{{HAIR_FILL}}" stroke="{{HAIR_STROKE}}" stroke-width="2" />
      `,
      front: `<path d="M 94 98 Q 98 44 150 44 Q 202 44 206 98 Q 182 70 150 80 Q 118 70 94 98 Z" fill="{{HAIR_FILL}}" stroke="{{HAIR_STROKE}}" stroke-width="2.5" />`,
      thumb: `<path d="M 14 24 Q 8 44 14 56 L 50 56 Q 56 44 50 24 Z" fill="{{HAIR_FILL}}" /><circle cx="32" cy="28" r="13" fill="#ffe0cc" stroke="#4a3340" stroke-width="2" /><path d="M 18 26 Q 20 12 32 12 Q 44 12 46 26 Q 32 18 18 26 Z" fill="{{HAIR_FILL}}" />`
    },
    {
      id: "braids",
      name: "甜美双麻花",
      back: `
        <g fill="{{HAIR_FILL}}" stroke="{{HAIR_STROKE}}" stroke-width="2.2">
          <circle cx="94" cy="136" r="11" /><circle cx="90" cy="156" r="10" /><circle cx="88" cy="176" r="9" />
          <circle cx="206" cy="136" r="11" /><circle cx="210" cy="156" r="10" /><circle cx="212" cy="176" r="9" />
        </g>
        <circle cx="88" cy="186" r="5" fill="#ff5c8a" /><circle cx="212" cy="186" r="5" fill="#ff5c8a" />
      `,
      front: `<path d="M 96 96 Q 98 46 150 46 Q 202 46 204 96 Q 180 72 150 76 Q 120 72 96 96 Z" fill="{{HAIR_FILL}}" stroke="{{HAIR_STROKE}}" stroke-width="2.5" />`,
      thumb: `<circle cx="16" cy="42" r="5" fill="{{HAIR_FILL}}" /><circle cx="16" cy="50" r="4" fill="{{HAIR_FILL}}" /><circle cx="48" cy="42" r="5" fill="{{HAIR_FILL}}" /><circle cx="48" cy="50" r="4" fill="{{HAIR_FILL}}" /><circle cx="32" cy="28" r="13" fill="#ffe0cc" stroke="#4a3340" stroke-width="2" /><path d="M 18 26 Q 20 12 32 12 Q 44 12 46 26 Q 32 18 18 26 Z" fill="{{HAIR_FILL}}" />`
    },
    {
      id: "bob",
      name: "活力短发",
      back: `<path d="M 94 86 Q 82 132 98 158 L 202 158 Q 218 132 206 86 Z" fill="{{HAIR_FILL}}" stroke="{{HAIR_STROKE}}" stroke-width="2.5" />`,
      front: `<path d="M 94 96 Q 98 45 150 45 Q 202 45 206 96 Q 186 72 162 78 Q 150 68 138 78 Q 114 72 94 96 Z" fill="{{HAIR_FILL}}" stroke="{{HAIR_STROKE}}" stroke-width="2.5" />`,
      thumb: `<path d="M 14 26 Q 10 42 18 48 L 46 48 Q 54 42 50 26 Z" fill="{{HAIR_FILL}}" /><circle cx="32" cy="28" r="13" fill="#ffe0cc" stroke="#4a3340" stroke-width="2" /><path d="M 18 26 Q 20 12 32 12 Q 44 12 46 26 Q 32 18 18 26 Z" fill="{{HAIR_FILL}}" />`
    },
    {
      id: "high-ponytail",
      name: "元气高马尾",
      back: `<path d="M 150 38 Q 216 20 226 112 Q 212 134 196 116 Q 194 74 150 64 Z" fill="{{HAIR_FILL}}" stroke="{{HAIR_STROKE}}" stroke-width="2.5" /><circle cx="158" cy="46" r="8" fill="#ff6b9d" stroke="#4a3340" stroke-width="2" />`,
      front: `<path d="M 96 94 Q 98 44 150 44 Q 202 44 204 94 Q 182 70 150 74 Q 118 70 96 94 Z" fill="{{HAIR_FILL}}" stroke="{{HAIR_STROKE}}" stroke-width="2.5" />`,
      thumb: `<path d="M 34 12 Q 54 8 54 34 Q 48 40 44 32 Z" fill="{{HAIR_FILL}}" /><circle cx="30" cy="30" r="13" fill="#ffe0cc" stroke="#4a3340" stroke-width="2" /><path d="M 16 28 Q 18 14 30 14 Q 42 14 44 28 Q 30 20 16 28 Z" fill="{{HAIR_FILL}}" />`
    },
    {
      id: "mermaid-long",
      name: "人鱼超长发",
      back: `<path d="M 92 84 Q 62 180 76 284 Q 108 298 124 268 L 176 268 Q 192 298 224 284 Q 238 180 208 84 Z" fill="{{HAIR_FILL}}" stroke="{{HAIR_STROKE}}" stroke-width="2.5" />`,
      front: `<path d="M 94 98 Q 98 44 150 44 Q 202 44 206 98 Q 186 72 158 80 Q 150 68 142 80 Q 114 72 94 98 Z" fill="{{HAIR_FILL}}" stroke="{{HAIR_STROKE}}" stroke-width="2.5" />`,
      thumb: `<path d="M 14 22 Q 6 46 14 58 L 50 58 Q 58 46 50 22 Z" fill="{{HAIR_FILL}}" /><circle cx="32" cy="26" r="12" fill="#ffe0cc" stroke="#4a3340" stroke-width="2" /><path d="M 19 24 Q 21 12 32 12 Q 43 12 45 24 Q 32 17 19 24 Z" fill="{{HAIR_FILL}}" />`
    }
  ];

  // 10 种头饰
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
      svg: `<path d="M 122 52 Q 124 30 134 40 Q 150 22 166 40 Q 176 30 178 52 Z" fill="#ffd23f" stroke="#4a3340" stroke-width="2.6" stroke-linejoin="round" /><circle cx="150" cy="43" r="3.5" fill="#ff5c8a" />`,
      thumb: `<path d="M 14 42 Q 16 18 24 28 Q 32 12 40 28 Q 48 18 50 42 Z" fill="#ffd23f" stroke="#4a3340" stroke-width="2.5" />`
    },
    {
      id: "sleep-cap",
      name: "星星睡帽",
      svg: `<path d="M 102 62 Q 134 14 196 36 Q 212 48 206 66 Q 150 48 102 62 Z" fill="#a8d8ff" stroke="#4a3340" stroke-width="2.5" /><circle cx="208" cy="54" r="10" fill="#ffffff" stroke="#4a3340" stroke-width="2.2" /><text x="142" y="48" font-size="14">⭐</text>`,
      thumb: `<path d="M 12 42 Q 26 10 50 26 Q 54 36 50 42 Q 32 34 12 42 Z" fill="#a8d8ff" stroke="#4a3340" stroke-width="2.2" /><circle cx="52" cy="36" r="5" fill="#fff" stroke="#4a3340" stroke-width="2" />`
    },
    {
      id: "straw-hat",
      name: "蝴蝶结草帽",
      svg: `<ellipse cx="150" cy="56" rx="74" ry="14" fill="#f7d794" stroke="#8c6239" stroke-width="2.5" /><path d="M 110 54 Q 114 22 150 22 Q 186 22 190 54 Z" fill="#f5cd79" stroke="#8c6239" stroke-width="2.5" /><path d="M 110 50 Q 150 56 190 50" fill="none" stroke="#ff6b9d" stroke-width="6" /><circle cx="176" cy="50" r="6" fill="#ff6b9d" />`,
      thumb: `<ellipse cx="32" cy="38" rx="26" ry="7" fill="#f7d794" stroke="#8c6239" stroke-width="2" /><path d="M 18 36 Q 20 18 32 18 Q 44 18 46 36 Z" fill="#f5cd79" stroke="#8c6239" stroke-width="2" /><line x1="18" y1="34" x2="46" y2="34" stroke="#ff6b9d" stroke-width="4" />`
    },
    {
      id: "tiara",
      name: "闪亮水晶冠",
      svg: `<path d="M 114 54 L 122 30 L 136 42 L 150 18 L 164 42 L 178 30 L 186 54 Z" fill="#ffe66d" stroke="#b8860b" stroke-width="2.4" stroke-linejoin="round" /><polygon points="150,24 155,34 150,42 145,34" fill="#ff6b9d" /><circle cx="122" cy="28" r="3.5" fill="#70d6ff" /><circle cx="178" cy="28" r="3.5" fill="#70d6ff" />`,
      thumb: `<path d="M 12 44 L 18 22 L 25 32 L 32 14 L 39 32 L 46 22 L 52 44 Z" fill="#ffe66d" stroke="#b8860b" stroke-width="2" /><circle cx="32" cy="28" r="3.5" fill="#ff6b9d" />`
    },
    {
      id: "strawberry-band",
      name: "草莓发箍",
      svg: `<path d="M 102 72 Q 150 22 198 72" fill="none" stroke="#ff5c8a" stroke-width="7" stroke-linecap="round" /><ellipse cx="128" cy="44" rx="14" ry="9" transform="rotate(-24 128 44)" fill="#ff5c8a" stroke="#4a3340" stroke-width="2" /><ellipse cx="150" cy="38" rx="14" ry="9" transform="rotate(14 150 38)" fill="#ff5c8a" stroke="#4a3340" stroke-width="2" /><circle cx="139" cy="41" r="6" fill="#ffd23f" stroke="#4a3340" stroke-width="2" />`,
      thumb: `<path d="M 12 44 Q 32 14 52 44" fill="none" stroke="#ff5c8a" stroke-width="5" stroke-linecap="round" /><circle cx="32" cy="24" r="6" fill="#ff5c8a" />`
    },
    {
      id: "blue-beret",
      name: "原图小蓝帽",
      svg: `<ellipse cx="150" cy="46" rx="44" ry="18" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.6" /><line x1="150" y1="22" x2="150" y2="30" stroke="#1e3a8a" stroke-width="4" stroke-linecap="round" /><circle cx="150" cy="44" r="6" fill="#ffd23f" />`,
      thumb: `<ellipse cx="32" cy="34" rx="22" ry="11" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.2" /><circle cx="32" cy="33" r="4" fill="#ffd23f" />`
    },
    {
      id: "flower-wreath",
      name: "花仙子花环",
      svg: `<path d="M 102 64 Q 150 36 198 64" fill="none" stroke="#22c55e" stroke-width="7" stroke-linecap="round" /><text x="108" y="60" font-size="18">🌸</text><text x="140" y="52" font-size="20">🌼</text><text x="172" y="60" font-size="18">🌸</text>`,
      thumb: `<path d="M 12 38 Q 32 22 52 38" fill="none" stroke="#22c55e" stroke-width="5" stroke-linecap="round" /><text x="22" y="34" font-size="18">🌸</text>`
    },
    {
      id: "winter-beanie",
      name: "冬日毛绒帽",
      svg: `<path d="M 100 66 Q 106 20 150 20 Q 194 20 200 66 Z" fill="#fb7185" stroke="#9f1239" stroke-width="2.5" /><rect x="96" y="56" width="108" height="16" rx="8" fill="#ffffff" stroke="#9f1239" stroke-width="2.2" /><circle cx="150" cy="18" r="12" fill="#ffffff" stroke="#9f1239" stroke-width="2.2" />`,
      thumb: `<path d="M 14 42 Q 16 18 32 18 Q 48 18 50 42 Z" fill="#fb7185" stroke="#9f1239" stroke-width="2" /><rect x="12" y="36" width="40" height="8" rx="4" fill="#fff" stroke="#9f1239" stroke-width="1.8" /><circle cx="32" cy="14" r="6" fill="#fff" stroke="#9f1239" stroke-width="1.8" />`
    },
    {
      id: "shell-crown",
      name: "贝壳珍珠冠",
      svg: `<path d="M 118 54 Q 150 38 182 54" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round" /><text x="139" y="48" font-size="22">🐚</text><circle cx="122" cy="50" r="4.5" fill="#ffffff" stroke="#0284c7" stroke-width="1.5" /><circle cx="178" cy="50" r="4.5" fill="#ffffff" stroke="#0284c7" stroke-width="1.5" />`,
      thumb: `<text x="20" y="40" font-size="26">🐚</text>`
    },
    {
      id: "swim-goggles",
      name: "粉色泳镜",
      svg: `
        <path d="M 102 68 Q 150 54 198 68" fill="none" stroke="#ff6b9d" stroke-width="5" stroke-linecap="round" />
        <ellipse cx="130" cy="64" rx="16" ry="11" fill="#7dd3fc" stroke="#ff4785" stroke-width="3.2" opacity="0.92" />
        <ellipse cx="170" cy="64" rx="16" ry="11" fill="#7dd3fc" stroke="#ff4785" stroke-width="3.2" opacity="0.92" />
        <line x1="146" y1="64" x2="154" y2="64" stroke="#ff4785" stroke-width="3.5" />
        <line x1="123" y1="60" x2="132" y2="60" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" />
        <line x1="163" y1="60" x2="172" y2="60" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" />
      `,
      thumb: `<ellipse cx="21" cy="32" rx="11" ry="8" fill="#7dd3fc" stroke="#ff4785" stroke-width="2.5" /><ellipse cx="43" cy="32" rx="11" ry="8" fill="#7dd3fc" stroke="#ff4785" stroke-width="2.5" /><line x1="32" y1="32" x2="32" y2="32" stroke="#ff4785" stroke-width="3" />`
    }
  ];

  // 6 种上衣
  const TOPS = [
    {
      id: "sketch-blue-top",
      name: "原图蓝花衣",
      svg: `
        <path d="M 124 166 Q 150 174 176 166 L 190 248 Q 150 256 110 248 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.8" stroke-linejoin="round" />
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
      name: "云朵睡衣",
      svg: `
        <path d="M 120 166 Q 150 176 180 166 L 192 252 Q 150 260 108 252 Z" fill="#c7e8ff" stroke="#4a7ab5" stroke-width="2.6" />
        <path d="M 134 168 L 150 184 L 166 168" fill="#ffffff" stroke="#4a7ab5" stroke-width="2" />
        <circle cx="150" cy="202" r="3" fill="#ff9ec4" /><circle cx="150" cy="222" r="3" fill="#ff9ec4" />
        <text x="122" y="220" font-size="14">☁️</text><text x="162" y="236" font-size="13">⭐</text>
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
    },
    {
      id: "sailor-top",
      name: "学院水手衫",
      svg: `
        <path d="M 122 166 Q 150 174 178 166 L 188 248 Q 150 254 112 248 Z" fill="#ffffff" stroke="#1e3a8a" stroke-width="2.6" />
        <path d="M 122 166 L 150 198 L 178 166 L 178 188 L 150 212 L 122 188 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2" />
        <polygon points="150,204 138,224 150,218 162,224" fill="#f43f5e" />
      `,
      thumb: `<path d="M 20 12 L 44 12 L 50 50 L 14 50 Z" fill="#fff" stroke="#1e3a8a" stroke-width="2.2" /><path d="M 20 12 L 32 28 L 44 12 Z" fill="#2563eb" /><circle cx="32" cy="30" r="4" fill="#f43f5e" />`
    },
    {
      id: "winter-coat",
      name: "毛绒暖冬衣",
      svg: `
        <path d="M 118 166 Q 150 176 182 166 L 194 256 Q 150 264 106 256 Z" fill="#fb7185" stroke="#9f1239" stroke-width="2.6" />
        <rect x="114" y="164" width="72" height="14" rx="7" fill="#ffffff" stroke="#9f1239" stroke-width="2" />
        <rect x="106" y="244" width="88" height="14" rx="7" fill="#ffffff" stroke="#9f1239" stroke-width="2" />
        <circle cx="150" cy="202" r="4" fill="#fff" /><circle cx="150" cy="224" r="4" fill="#fff" />
      `,
      thumb: `<path d="M 18 12 L 46 12 L 52 50 L 12 50 Z" fill="#fb7185" stroke="#9f1239" stroke-width="2.2" /><rect x="14" y="42" width="36" height="8" rx="4" fill="#fff" />`
    }
  ];

  // 6 种下装
  const BOTTOMS = [
    {
      id: "sketch-yellow-skirt",
      name: "原图黄百褶裙",
      svg: `
        <path d="M 114 244 L 186 244 L 210 314 Q 196 322 184 314 Q 170 322 158 314 Q 144 322 132 314 Q 118 322 106 314 Q 96 322 90 314 Z" fill="#f5c518" stroke="#8c6b00" stroke-width="2.6" stroke-linejoin="round" />
        <line x1="128" y1="246" x2="116" y2="312" stroke="#b88d00" stroke-width="2" />
        <line x1="144" y1="246" x2="138" y2="312" stroke="#b88d00" stroke-width="2" />
        <line x1="160" y1="246" x2="164" y2="312" stroke="#b88d00" stroke-width="2" />
        <line x1="176" y1="246" x2="188" y2="312" stroke="#b88d00" stroke-width="2" />
      `,
      thumb: `<path d="M 20 14 L 44 14 L 54 48 Q 32 54 10 48 Z" fill="#f5c518" stroke="#8c6b00" stroke-width="2.2" />`
    },
    {
      id: "sketch-yellow-shorts",
      name: "原图黄短裤",
      svg: `
        <path d="M 116 244 L 184 244 L 192 302 L 158 302 L 150 280 L 142 302 L 108 302 Z" fill="#ffd23f" stroke="#8c6b00" stroke-width="2.6" stroke-linejoin="round" />
        <circle cx="132" cy="256" r="3" fill="#ff6b9d" /><circle cx="168" cy="256" r="3" fill="#ff6b9d" />
      `,
      thumb: `<path d="M 16 14 L 48 14 L 52 48 L 36 48 L 32 34 L 28 48 L 12 48 Z" fill="#ffd23f" stroke="#8c6b00" stroke-width="2.2" />`
    },
    {
      id: "cloud-pj-pants",
      name: "星星睡裤",
      svg: `
        <path d="M 116 246 L 184 246 L 190 364 L 156 364 L 150 286 L 144 364 L 110 364 Z" fill="#b8e1ff" stroke="#4a7ab5" stroke-width="2.5" stroke-linejoin="round" />
        <text x="120" y="320" font-size="13">⭐</text><text x="162" y="340" font-size="13">🌙</text>
      `,
      thumb: `<path d="M 18 10 L 46 10 L 50 52 L 36 52 L 32 28 L 28 52 L 14 52 Z" fill="#b8e1ff" stroke="#4a7ab5" stroke-width="2.2" />`
    },
    {
      id: "red-heart-skirt",
      name: "原图红心裙",
      svg: `
        <path d="M 116 244 L 184 244 L 204 316 Q 150 326 96 316 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2.6" />
        <path d="M 150 298 C 136 286 136 270 146 270 C 149 270 150 274 150 276 C 150 274 151 270 154 270 C 164 270 164 286 150 298 Z" fill="#ffccd5" />
      `,
      thumb: `<path d="M 20 14 L 44 14 L 52 48 Q 32 54 12 48 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2.2" /><text x="24" y="40" font-size="14">🩷</text>`
    },
    {
      id: "plaid-skirt",
      name: "学院格子裙",
      svg: `
        <path d="M 114 244 L 186 244 L 206 314 Q 150 324 94 314 Z" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2.6" />
        <line x1="106" y1="274" x2="194" y2="274" stroke="#93c5fd" stroke-width="3" />
        <line x1="98" y1="298" x2="202" y2="298" stroke="#93c5fd" stroke-width="3" />
        <line x1="134" y1="246" x2="124" y2="314" stroke="#93c5fd" stroke-width="2.5" />
        <line x1="166" y1="246" x2="176" y2="314" stroke="#93c5fd" stroke-width="2.5" />
      `,
      thumb: `<path d="M 20 14 L 44 14 L 52 48 Q 32 54 12 48 Z" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2.2" /><line x1="16" y1="34" x2="48" y2="34" stroke="#93c5fd" stroke-width="2.5" />`
    },
    {
      id: "winter-pants",
      name: "暖冬长裤",
      svg: `<path d="M 116 246 L 184 246 L 188 364 L 156 364 L 150 286 L 144 364 L 112 364 Z" fill="#fef3c7" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round" />`,
      thumb: `<path d="M 18 10 L 46 10 L 50 52 L 36 52 L 32 28 L 28 52 L 14 52 Z" fill="#fef3c7" stroke="#b45309" stroke-width="2.2" />`
    }
  ];

  // 6 种连衣裙/礼服
  const DRESSES = [
    {
      id: "ballgown",
      name: "梦幻公主礼服",
      svg: `
        <path d="M 122 166 Q 150 176 178 166 L 184 236 L 236 356 Q 150 382 64 356 L 116 236 Z" fill="#ff99cc" stroke="#b83b79" stroke-width="2.8" stroke-linejoin="round" />
        <path d="M 122 238 L 178 238 L 204 360 Q 150 374 96 360 Z" fill="#ffd6f0" opacity="0.85" />
        <rect x="116" y="232" width="68" height="12" rx="6" fill="#c77dff" stroke="#7b2cbf" stroke-width="2" />
        <circle cx="150" cy="238" r="7" fill="#ffe66d" stroke="#b8860b" stroke-width="2" />
        <circle cx="116" cy="176" r="14" fill="#ffb3db" stroke="#b83b79" stroke-width="2.2" />
        <circle cx="184" cy="176" r="14" fill="#ffb3db" stroke="#b83b79" stroke-width="2.2" />
        <text x="110" y="330" font-size="14">✨</text><text x="174" y="330" font-size="14">✨</text>
      `,
      thumb: `<path d="M 24 12 L 40 12 L 54 50 Q 32 56 10 50 Z" fill="#ff99cc" stroke="#b83b79" stroke-width="2.2" /><rect x="22" y="24" width="20" height="5" rx="2" fill="#c77dff" />`
    },
    {
      id: "beach-dress",
      name: "热带沙滩裙",
      svg: `
        <path d="M 126 174 L 174 174 L 204 308 Q 150 322 96 308 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.6" stroke-linejoin="round" />
        <line x1="130" y1="164" x2="130" y2="176" stroke="#0369a1" stroke-width="3" />
        <line x1="170" y1="164" x2="170" y2="176" stroke="#0369a1" stroke-width="3" />
        <text x="120" y="230" font-size="18">🌺</text><text x="156" y="276" font-size="18">🌼</text><text x="114" y="294" font-size="15">🌺</text>
      `,
      thumb: `<path d="M 22 14 L 42 14 L 52 50 Q 32 54 12 50 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.2" /><text x="22" y="40" font-size="16">🌺</text>`
    },
    {
      id: "sketch-red-dress",
      name: "原图红心礼服",
      svg: `
        <path d="M 122 166 Q 150 176 178 166 L 184 236 L 210 324 Q 150 338 90 324 L 116 236 Z" fill="#f43f5e" stroke="#9f1239" stroke-width="2.8" stroke-linejoin="round" />
        <circle cx="116" cy="176" r="12" fill="#fb7185" stroke="#9f1239" stroke-width="2.2" />
        <circle cx="184" cy="176" r="12" fill="#fb7185" stroke="#9f1239" stroke-width="2.2" />
        <path d="M 150 226 C 134 214 134 196 144 196 C 148 196 150 200 150 202 C 150 200 152 196 156 196 C 166 196 166 214 150 226 Z" fill="#fff1f2" />
        <path d="M 96 314 Q 150 326 204 314" fill="none" stroke="#fff1f2" stroke-width="4" stroke-dasharray="6 6" />
      `,
      thumb: `<path d="M 22 12 L 42 12 L 52 50 Q 32 54 12 50 Z" fill="#f43f5e" stroke="#9f1239" stroke-width="2.2" /><text x="23" y="34" font-size="14">🤍</text>`
    },
    {
      id: "fairy-dress",
      name: "花仙子叶裙",
      svg: `
        <!-- 透明仙女小翅膀 -->
        <ellipse cx="96" cy="206" rx="28" ry="16" transform="rotate(-24 96 206)" fill="#dcfce7" stroke="#22c55e" stroke-width="2" opacity="0.85" />
        <ellipse cx="204" cy="206" rx="28" ry="16" transform="rotate(24 204 206)" fill="#dcfce7" stroke="#22c55e" stroke-width="2" opacity="0.85" />
        <path d="M 124 168 Q 150 176 176 168 L 184 236 L 214 322 Q 182 310 150 332 Q 118 310 86 322 L 116 236 Z" fill="#4ade80" stroke="#15803d" stroke-width="2.6" stroke-linejoin="round" />
        <text x="138" y="218" font-size="18">🌸</text>
        <text x="114" y="294" font-size="16">🌼</text><text x="168" y="294" font-size="16">🌸</text>
      `,
      thumb: `<path d="M 22 14 L 42 14 L 54 50 Q 32 46 10 50 Z" fill="#4ade80" stroke="#15803d" stroke-width="2.2" /><text x="23" y="38" font-size="15">🌸</text>`
    },
    {
      id: "mermaid-dress",
      name: "人鱼星光礼服",
      svg: `
        <path d="M 124 172 Q 150 182 176 172 L 182 240 L 194 336 Q 150 364 106 336 L 118 240 Z" fill="#22d3ee" stroke="#0e7490" stroke-width="2.6" stroke-linejoin="round" />
        <path d="M 106 336 Q 82 362 96 376 Q 124 366 150 352 Q 176 366 204 376 Q 218 362 194 336 Z" fill="#a78bfa" stroke="#6d28d9" stroke-width="2.2" opacity="0.9" />
        <text x="139" y="216" font-size="18">🐚</text>
        <text x="128" y="290" font-size="14">✨</text><text x="160" y="308" font-size="14">✨</text>
      `,
      thumb: `<path d="M 22 14 L 42 14 L 48 48 Q 32 54 16 48 Z" fill="#22d3ee" stroke="#0e7490" stroke-width="2.2" /><text x="23" y="36" font-size="15">🐚</text>`
    },
    {
      id: "candy-dress",
      name: "糖果蓬蓬裙",
      svg: `
        <path d="M 122 166 Q 150 176 178 166 L 184 236 L 216 328 Q 150 344 84 328 L 116 236 Z" fill="#fde047" stroke="#ca8a04" stroke-width="2.6" stroke-linejoin="round" />
        <rect x="116" y="232" width="68" height="12" rx="6" fill="#ff6b9d" />
        <circle cx="122" cy="284" r="7" fill="#ff6b9d" /><circle cx="150" cy="304" r="7" fill="#38bdf8" /><circle cx="178" cy="284" r="7" fill="#a78bfa" />
      `,
      thumb: `<path d="M 22 12 L 42 12 L 54 50 Q 32 54 10 50 Z" fill="#fde047" stroke="#ca8a04" stroke-width="2.2" /><circle cx="32" cy="38" r="4" fill="#ff6b9d" />`
    },
    {
      id: "beach-swimsuit",
      name: "荷叶甜美泳衣",
      svg: `
        <!-- 珊瑚粉荷叶边连体泳衣 -->
        <line x1="128" y1="164" x2="128" y2="180" stroke="#e11d48" stroke-width="4" stroke-linecap="round" />
        <line x1="172" y1="164" x2="172" y2="180" stroke="#e11d48" stroke-width="4" stroke-linecap="round" />
        <path d="M 122 180 Q 150 188 178 180 L 184 268 Q 168 286 150 282 Q 132 286 116 268 Z" fill="#ff6b9d" stroke="#be123c" stroke-width="2.5" stroke-linejoin="round" />
        <!-- 蓝白波浪条纹 -->
        <path d="M 120 218 Q 135 212 150 218 T 180 218" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" />
        <path d="M 118 236 Q 134 230 150 236 T 182 236" fill="none" stroke="#7dd3fc" stroke-width="4" stroke-linecap="round" />
        <!-- 腰间可爱小荷叶裙边 -->
        <path d="M 114 252 Q 126 266 138 256 Q 150 268 162 256 Q 174 266 186 252 L 184 268 Q 150 280 116 268 Z" fill="#ff8fb8" stroke="#be123c" stroke-width="2.2" />
        <!-- 胸前小海星 -->
        <text x="140" y="206" font-size="16">⭐</text>
      `,
      thumb: `<path d="M 20 14 Q 32 20 44 14 L 48 48 Q 38 54 32 50 Q 26 54 16 48 Z" fill="#ff6b9d" stroke="#be123c" stroke-width="2.2" /><line x1="20" y1="30" x2="44" y2="30" stroke="#fff" stroke-width="3" /><text x="25" y="27" font-size="12">⭐</text>`
    }
  ];

  // 9 种鞋子（含光脚/不穿鞋选项！）
  const SHOES = [
    {
      id: "none",
      name: "光脚不穿鞋",
      svg: `
        <!-- 可爱的小光脚 -->
        <ellipse cx="130" cy="385" rx="13" ry="7" fill="url(#skin-grad)" stroke="#4a3340" stroke-width="2.2" />
        <ellipse cx="170" cy="385" rx="13" ry="7" fill="url(#skin-grad)" stroke="#4a3340" stroke-width="2.2" />
      `,
      thumb: `<circle cx="32" cy="30" r="16" fill="none" stroke="#f0a6c4" stroke-width="2.5" stroke-dasharray="4 4" /><text x="20" y="38" font-size="22">🦶</text>`
    },
    {
      id: "sketch-tights",
      name: "原图黑打底鞋",
      svg: `
        <rect x="122" y="308" width="20" height="76" rx="8" fill="#2b2129" stroke="#1a1319" stroke-width="2.2" />
        <rect x="158" y="308" width="20" height="76" rx="8" fill="#2b2129" stroke="#1a1319" stroke-width="2.2" />
        <ellipse cx="129" cy="386" rx="16" ry="8.5" fill="#1a1319" />
        <ellipse cx="171" cy="386" rx="16" ry="8.5" fill="#1a1319" />
      `,
      thumb: `<rect x="16" y="14" width="10" height="30" rx="4" fill="#2b2129" /><rect x="38" y="14" width="10" height="30" rx="4" fill="#2b2129" /><ellipse cx="19" cy="46" rx="9" ry="5" fill="#1a1319" /><ellipse cx="45" cy="46" rx="9" ry="5" fill="#1a1319" />`
    },
    {
      id: "bunny-slippers",
      name: "兔耳拖鞋",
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
        <circle cx="130" cy="383" r="3.5" fill="#ffffff" /><circle cx="170" cy="383" r="3.5" fill="#ffffff" />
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
    },
    {
      id: "snow-boots",
      name: "毛绒雪地靴",
      svg: `
        <rect x="118" y="346" width="26" height="42" rx="8" fill="#d97706" stroke="#78350f" stroke-width="2.2" />
        <rect x="156" y="346" width="26" height="42" rx="8" fill="#d97706" stroke="#78350f" stroke-width="2.2" />
        <rect x="116" y="344" width="30" height="10" rx="5" fill="#ffffff" stroke="#78350f" stroke-width="1.8" />
        <rect x="154" y="344" width="30" height="10" rx="5" fill="#ffffff" stroke="#78350f" stroke-width="1.8" />
      `,
      thumb: `<rect x="14" y="20" width="14" height="28" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2" /><rect x="36" y="20" width="14" height="28" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2" />`
    },
    {
      id: "fairy-shoes",
      name: "精灵绿叶鞋",
      svg: `
        <ellipse cx="130" cy="387" rx="16" ry="8.5" fill="#4ade80" stroke="#15803d" stroke-width="2.2" />
        <ellipse cx="170" cy="387" rx="16" ry="8.5" fill="#4ade80" stroke="#15803d" stroke-width="2.2" />
        <circle cx="130" cy="383" r="3.5" fill="#fde047" /><circle cx="170" cy="383" r="3.5" fill="#fde047" />
      `,
      thumb: `<ellipse cx="20" cy="38" rx="11" ry="6" fill="#4ade80" stroke="#15803d" stroke-width="2" /><ellipse cx="44" cy="38" rx="11" ry="6" fill="#4ade80" stroke="#15803d" stroke-width="2" />`
    }
  ];

  // 9 种手拿玩偶/道具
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
        <g transform="translate(238, 108)">
          <ellipse cx="-6" cy="-24" rx="5" ry="13" transform="rotate(-12 -6 -24)" fill="#ffffff" stroke="#4a3340" stroke-width="2.2" />
          <ellipse cx="6" cy="-24" rx="5" ry="13" transform="rotate(12 6 -24)" fill="#ffffff" stroke="#4a3340" stroke-width="2.2" />
          <ellipse cx="-6" cy="-24" rx="2.2" ry="7" transform="rotate(-12 -6 -24)" fill="#ffb3cc" />
          <ellipse cx="6" cy="-24" rx="2.2" ry="7" transform="rotate(12 6 -24)" fill="#ffb3cc" />
          <circle cx="0" cy="-6" r="13" fill="#ffffff" stroke="#4a3340" stroke-width="2.2" />
          <ellipse cx="0" cy="14" rx="10" ry="12" fill="#ffffff" stroke="#4a3340" stroke-width="2.2" />
          <circle cx="-4.5" cy="-8" r="2" fill="#4a3340" /><circle cx="4.5" cy="-8" r="2" fill="#4a3340" />
          <circle cx="0" cy="-4" r="1.8" fill="#ff6b9d" />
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
          <circle cx="-4.5" cy="-8" r="1.8" fill="#3a231b" /><circle cx="4.5" cy="-8" r="1.8" fill="#3a231b" />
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
          <circle cx="-8" cy="-4" r="3.5" fill="#ef4444" /><circle cx="2" cy="-7" r="3.5" fill="#3b82f6" />
          <circle cx="10" cy="-1" r="3.5" fill="#22c55e" /><circle cx="2" cy="6" r="3.5" fill="#a855f7" />
        </g>
      `,
      thumb: `<ellipse cx="32" cy="30" rx="18" ry="13" fill="#fde68a" stroke="#92400e" stroke-width="2" /><circle cx="24" cy="27" r="3" fill="#ef4444" /><circle cx="33" cy="24" r="3" fill="#3b82f6" /><circle cx="40" cy="30" r="3" fill="#22c55e" />`
    },
    {
      id: "flower-wand",
      name: "仙女花朵棒",
      svg: `<g transform="translate(236, 128) rotate(14)"><line x1="0" y1="12" x2="0" y2="-40" stroke="#4ade80" stroke-width="5" stroke-linecap="round" /><text x="-14" y="-36" font-size="26">🌸</text></g>`,
      thumb: `<line x1="22" y1="50" x2="36" y2="26" stroke="#4ade80" stroke-width="4" stroke-linecap="round" /><text x="26" y="30" font-size="22">🌸</text>`
    },
    {
      id: "snowman-plush",
      name: "迷你小雪人",
      svg: `<g transform="translate(238, 112)"><circle cx="0" cy="10" r="12" fill="#ffffff" stroke="#64748b" stroke-width="2" /><circle cx="0" cy="-8" r="9" fill="#ffffff" stroke="#64748b" stroke-width="2" /><circle cx="-3" cy="-9" r="1.5" fill="#334155" /><circle cx="3" cy="-9" r="1.5" fill="#334155" /><polygon points="0,-6 6,-5 0,-4" fill="#f97316" /></g>`,
      thumb: `<text x="18" y="42" font-size="28">⛄</text>`
    },
    {
      id: "lollipop",
      name: "大棒棒糖",
      svg: `<g transform="translate(238, 126) rotate(12)"><line x1="0" y1="12" x2="0" y2="-28" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" /><circle cx="0" cy="-42" r="16" fill="#ff6b9d" stroke="#ffffff" stroke-width="3" /><circle cx="0" cy="-42" r="8" fill="none" stroke="#fde047" stroke-width="3" /></g>`,
      thumb: `<text x="18" y="42" font-size="28">🍭</text>`
    }
  ];

  // 5 种包包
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
        <g transform="translate(52, 232)">
          <path d="M 10 0 Q 22 -24 34 0" fill="none" stroke="#8c6b00" stroke-width="3" />
          <rect x="2" y="0" width="40" height="32" rx="7" fill="#facc15" stroke="#8c6b00" stroke-width="2.5" />
          <circle cx="22" cy="16" r="7" fill="#f43f5e" /><circle cx="22" cy="16" r="3" fill="#fde047" />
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
        </g>
      `,
      thumb: `<path d="M 16 18 Q 32 10 48 18 Q 46 44 32 50 Q 18 44 16 18 Z" fill="#fb7185" stroke="#be123c" stroke-width="2.2" /><path d="M 24 16 L 32 22 L 40 16" fill="#4ade80" />`
    },
    {
      id: "school-bag",
      name: "学院小书包",
      svg: `
        <g transform="translate(52, 232)">
          <path d="M 12 0 Q 22 -20 32 0" fill="none" stroke="#1e3a8a" stroke-width="3" />
          <rect x="4" y="0" width="36" height="32" rx="6" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.4" />
          <path d="M 4 12 L 40 12" stroke="#1e3a8a" stroke-width="2" />
          <circle cx="22" cy="18" r="3.5" fill="#fde047" />
        </g>
      `,
      thumb: `<rect x="14" y="20" width="36" height="30" rx="6" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.2" /><circle cx="32" cy="34" r="3.5" fill="#fde047" />`
    },
    {
      id: "shell-bag",
      name: "珍珠贝壳包",
      svg: `
        <g transform="translate(52, 234)">
          <path d="M 12 0 Q 22 -22 32 0" fill="none" stroke="#f472b6" stroke-width="2.6" stroke-dasharray="3 3" />
          <ellipse cx="22" cy="16" rx="18" ry="15" fill="#fbcfe8" stroke="#db2777" stroke-width="2.2" />
          <circle cx="22" cy="16" r="4.5" fill="#ffffff" />
        </g>
      `,
      thumb: `<ellipse cx="32" cy="34" rx="18" ry="14" fill="#fbcfe8" stroke="#db2777" stroke-width="2.2" /><circle cx="32" cy="34" r="4" fill="#fff" />`
    }
  ];

  // 10 套一键主题套装
  const SETS = [
    {
      id: "set-sketch",
      name: "原图经典",
      icon: "🖍️",
      scene: "rainbow",
      hairColor: "black",
      outfit: { hair: "twintails", headwear: "sketch-crown", dress: null, top: "sketch-blue-top", bottom: "sketch-yellow-skirt", shoes: "sketch-tights", handheld: "sketch-bunny", bag: "sketch-yellow-bag" }
    },
    {
      id: "set-pajama",
      name: "甜梦睡衣",
      icon: "🌙",
      scene: "bedroom",
      hairColor: "chestnut",
      outfit: { hair: "buns", headwear: "sleep-cap", dress: null, top: "cloud-pj-top", bottom: "cloud-pj-pants", shoes: "bunny-slippers", handheld: "sleepy-bear", bag: "none" }
    },
    {
      id: "set-beach",
      name: "阳光沙滩",
      icon: "🏖️",
      scene: "beach",
      hairColor: "blonde",
      outfit: { hair: "wavy", headwear: "straw-hat", dress: "beach-dress", top: null, bottom: null, shoes: "beach-sandals", handheld: "beach-ring", bag: "none" }
    },
    {
      id: "set-swimsuit",
      name: "沙滩泳装",
      icon: "🏊",
      scene: "beach",
      pose: "swim",
      hairColor: "peach",
      outfit: { hair: "high-ponytail", headwear: "swim-goggles", dress: "beach-swimsuit", top: null, bottom: null, shoes: "none", handheld: "beach-ring", bag: "none" }
    },
    {
      id: "set-ballroom",
      name: "梦幻舞会",
      icon: "👸",
      scene: "ballroom",
      hairColor: "purple",
      outfit: { hair: "princess", headwear: "tiara", dress: "ballgown", top: null, bottom: null, shoes: "crystal-shoes", handheld: "magic-wand", bag: "none" }
    },
    {
      id: "set-strawberry",
      name: "草莓甜心",
      icon: "🍓",
      scene: "candy",
      hairColor: "pink",
      outfit: { hair: "braids", headwear: "strawberry-band", dress: "sketch-red-dress", top: null, bottom: null, shoes: "red-maryjane", handheld: "lollipop", bag: "strawberry-bag" }
    },
    {
      id: "set-artist",
      name: "元气画家",
      icon: "🎨",
      scene: "rainbow",
      hairColor: "black",
      outfit: { hair: "bob", headwear: "blue-beret", dress: null, top: "rainbow-tee", bottom: "sketch-yellow-shorts", shoes: "white-sneakers", handheld: "palette", bag: "sketch-yellow-bag" }
    },
    {
      id: "set-fairy",
      name: "花仙子",
      icon: "🧚",
      scene: "bloom-garden",
      hairColor: "mint",
      outfit: { hair: "wavy", headwear: "flower-wreath", dress: "fairy-dress", top: null, bottom: null, shoes: "fairy-shoes", handheld: "flower-wand", bag: "none" }
    },
    {
      id: "set-winter",
      name: "冬日毛绒",
      icon: "❄️",
      scene: "winter",
      hairColor: "chestnut",
      outfit: { hair: "princess", headwear: "winter-beanie", dress: null, top: "winter-coat", bottom: "winter-pants", shoes: "snow-boots", handheld: "snowman-plush", bag: "none" }
    },
    {
      id: "set-academy",
      name: "可爱学院",
      icon: "🎀",
      scene: "candy",
      hairColor: "black",
      outfit: { hair: "high-ponytail", headwear: "blue-beret", dress: null, top: "sailor-top", bottom: "plaid-skirt", shoes: "red-maryjane", handheld: "sketch-bunny", bag: "school-bag" }
    },
    {
      id: "set-mermaid",
      name: "人鱼派对",
      icon: "🧜",
      scene: "mermaid",
      hairColor: "blue",
      outfit: { hair: "mermaid-long", headwear: "shell-crown", dress: "mermaid-dress", top: null, bottom: null, shoes: "crystal-shoes", handheld: "magic-wand", bag: "shell-bag" }
    }
  ];

  // 10 种自然日常与可爱动作（Pose）：左右手臂独立绘制真实姿态，玩偶与包包精准跟随手部坐标
  const POSES = [
    {
      id: "relaxed",
      name: "自然垂手",
      icon: "🙂",
      body: "",
      head: "",
      leftPath: "M 176 176 Q 192 212 196 248",
      leftHand: [197, 251],
      rightPath: "M 124 176 Q 108 212 104 248",
      rightHand: [103, 251]
    },
    {
      id: "classic",
      name: "原图经典",
      icon: "🖍️",
      body: "",
      head: "",
      leftPath: "M 176 176 Q 210 162 232 132",
      leftHand: [235, 129],
      rightPath: "M 124 176 Q 92 198 76 226",
      rightHand: [74, 229]
    },
    {
      id: "akimbo",
      name: "俏皮叉腰",
      icon: "💁",
      body: "",
      head: "rotate(-6 150 152)",
      leftPath: "M 176 176 Q 218 206 186 242",
      leftHand: [184, 243],
      rightPath: "M 124 176 Q 82 206 114 242",
      rightHand: [116, 243]
    },
    {
      id: "model",
      name: "模特站姿",
      icon: "✨",
      body: "rotate(-3 150 380)",
      head: "rotate(8 150 152)",
      leftPath: "M 176 176 Q 194 214 198 248",
      leftHand: [199, 251],
      rightPath: "M 124 176 Q 82 206 114 242",
      rightHand: [116, 243]
    },
    {
      id: "behind",
      name: "乖巧背手",
      icon: "🎀",
      body: "",
      head: "rotate(9 150 152)",
      leftPath: "M 176 176 Q 196 210 176 242",
      leftHand: [176, 242],
      rightPath: "M 124 176 Q 104 210 124 242",
      rightHand: [124, 242],
      hideHands: true
    },
    {
      id: "curtsy",
      name: "轻轻提裙",
      icon: "👗",
      body: "translate(0 6)",
      head: "rotate(7 150 152)",
      leftPath: "M 176 176 Q 204 212 212 254",
      leftHand: [213, 257],
      rightPath: "M 124 176 Q 96 212 88 254",
      rightHand: [87, 257]
    },
    {
      id: "hug",
      name: "胸前抱抱",
      icon: "🤗",
      body: "",
      head: "rotate(-5 150 152)",
      leftPath: "M 176 176 Q 202 210 166 220",
      leftHand: [163, 220],
      rightPath: "M 124 176 Q 98 210 134 220",
      rightHand: [137, 220]
    },
    {
      id: "wave",
      name: "挥手你好",
      icon: "👋",
      body: "",
      head: "rotate(-10 150 152)",
      leftPath: "M 176 176 Q 214 156 234 118",
      leftHand: [236, 115],
      rightPath: "M 124 176 Q 108 212 104 248",
      rightHand: [103, 251]
    },
    {
      id: "cheer",
      name: "开心欢呼",
      icon: "🙌",
      body: "translate(0 -10)",
      head: "rotate(4 150 152)",
      leftPath: "M 176 176 Q 212 150 232 114",
      leftHand: [234, 110],
      rightPath: "M 124 176 Q 88 150 68 114",
      rightHand: [66, 110]
    },
    {
      id: "dance",
      name: "快乐舞步",
      icon: "💃",
      body: "rotate(6 150 380) translate(0 -6)",
      head: "rotate(-9 150 152)",
      leftPath: "M 176 176 Q 216 164 236 134",
      leftHand: [238, 131],
      rightPath: "M 124 176 Q 88 188 72 158",
      rightHand: [70, 155]
    },
    {
      id: "sleep",
      name: "呼呼大睡",
      icon: "😴",
      body: "rotate(-10 150 280) translate(4 12)",
      head: "rotate(-14 150 152)",
      leftPath: "M 176 176 Q 198 164 188 134",
      leftHand: [186, 131],
      rightPath: "M 124 176 Q 100 182 118 148",
      rightHand: [120, 145],
      animClass: "pose-sleep-anim",
      sleepFace: true,
      hideBag: true,
      hideHandheld: true,
      fxSvg: `
        <!-- 呼噜鼻涕泡 -->
        <circle cx="164" cy="122" r="10" fill="#bae6fd" stroke="#38bdf8" stroke-width="2" opacity="0.88" class="snore-bubble" />
        <circle cx="161" cy="119" r="3" fill="#ffffff" class="snore-bubble" />
        <!-- 飘动 Zzz 打呼噜动画 -->
        <text x="196" y="72" font-size="24" class="snore-z">Z</text>
        <text x="218" y="48" font-size="19" class="snore-z snore-z-2">z</text>
        <text x="236" y="30" font-size="15" class="snore-z snore-z-3">z</text>
      `
    },
    {
      id: "swim",
      name: "快乐游泳",
      icon: "🏊",
      body: "rotate(-20 150 230) translate(0 -6)",
      head: "rotate(14 150 152)",
      leftPath: "M 176 176 Q 214 148 238 112",
      leftHand: [240, 108],
      rightPath: "M 124 176 Q 82 198 62 174",
      rightHand: [59, 171],
      animClass: "pose-swim-anim",
      hideBag: true,
      fxSvg: `
        <!-- 蔚蓝水波与晶莹水花 -->
        <g class="swim-wave">
          <path d="M 46 312 Q 86 296 126 312 T 206 312 T 264 312" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round" opacity="0.82" />
          <path d="M 60 336 Q 100 322 140 336 T 220 336 T 260 336" fill="none" stroke="#7dd3fc" stroke-width="5" stroke-linecap="round" opacity="0.78" />
          <circle cx="64" cy="276" r="4.5" fill="#bae6fd" />
          <circle cx="242" cy="264" r="5" fill="#bae6fd" />
          <circle cx="256" cy="284" r="3.5" fill="#ffffff" />
          <circle cx="52" cy="292" r="3.5" fill="#ffffff" />
        </g>
      `
    }
  ];

  const CATEGORIES = [
    { id: "sets", label: "套装", icon: "✨" },
    { id: "pose", label: "动作", icon: "💃" },
    { id: "face", label: "捏脸", icon: "🎨" },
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
    SKIN_TONES,
    HAIR_COLORS,
    EYES,
    MOUTHS,
    BROWS,
    HAIRS,
    HEADWEAR,
    TOPS,
    BOTTOMS,
    DRESSES,
    SHOES,
    HANDHELD,
    BAGS,
    SETS,
    POSES,
    CATEGORIES
  };
})();
