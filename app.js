(() => {
  const D = window.GAME_DATA;

  // 当前装扮状态（默认致敬原图经典款！）
  const state = {
    sceneIndex: 0,
    activeCategory: "sets",
    soundEnabled: true,
    outfit: { ...D.SETS[0].outfit }
  };

  // DOM 引用
  const els = {
    stageSvg: document.getElementById("stage-svg"),
    characterRoot: document.getElementById("character-root"),
    layerScene: document.getElementById("layer-scene"),
    layerBackHair: document.getElementById("layer-back-hair"),
    layerFrontHair: document.getElementById("layer-front-hair"),
    layerHeadwear: document.getElementById("layer-headwear"),
    layerTop: document.getElementById("layer-top"),
    layerBottom: document.getElementById("layer-bottom"),
    layerDress: document.getElementById("layer-dress"),
    layerShoes: document.getElementById("layer-shoes"),
    layerBag: document.getElementById("layer-bag"),
    layerHandheld: document.getElementById("layer-handheld"),
    layerEffects: document.getElementById("layer-effects"),
    categoryTabs: document.getElementById("category-tabs"),
    wardrobeList: document.getElementById("wardrobe-list"),
    btnScene: document.getElementById("btn-scene"),
    sceneIcon: document.getElementById("scene-icon"),
    sceneLabel: document.getElementById("scene-label"),
    btnSound: document.getElementById("btn-sound"),
    btnRandom: document.getElementById("btn-random"),
    btnReset: document.getElementById("btn-reset"),
    btnConfetti: document.getElementById("btn-confetti"),
    btnPhoto: document.getElementById("btn-photo"),
    toastBadge: document.getElementById("toast-badge"),
    photoModal: document.getElementById("photo-modal"),
    photoPreview: document.getElementById("photo-preview"),
    photoCaption: document.getElementById("photo-caption"),
    btnDownloadPhoto: document.getElementById("btn-download-photo"),
    btnCloseModal: document.getElementById("btn-close-modal"),
    btnModalOk: document.getElementById("btn-modal-ok")
  };

  // Web Audio 合成柔和音效（无需外部音频文件）
  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration = 0.14, type = "sine", delay = 0, vol = 0.12) {
    if (!state.soundEnabled) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playPop() {
    playTone(587.33, 0.12, "triangle", 0, 0.13);
    playTone(880, 0.14, "sine", 0.05, 0.1);
  }

  function playMagic() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      playTone(f, 0.18, "triangle", i * 0.06, 0.12);
    });
  }

  function playCheer() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
      playTone(f, 0.22, "sine", i * 0.055, 0.13);
    });
  }

  function playShutter() {
    playTone(1200, 0.05, "square", 0, 0.06);
    playTone(750, 0.08, "triangle", 0.05, 0.08);
  }

  // 气泡提示
  let toastTimer = null;
  function showToast(text) {
    els.toastBadge.textContent = text;
    els.toastBadge.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toastBadge.classList.remove("show");
    }, 1500);
  }

  // 角色弹跳 + 星星闪烁
  function triggerBounceAndSparkles() {
    els.characterRoot.classList.remove("pop-bounce");
    void els.characterRoot.offsetWidth;
    els.characterRoot.classList.add("pop-bounce");

    const stars = ["✨", "⭐", "💖", "🌟"];
    let html = "";
    for (let i = 0; i < 6; i++) {
      const x = 70 + Math.random() * 180;
      const y = 90 + Math.random() * 250;
      const emoji = stars[i % stars.length];
      html += `<text x="${x.toFixed(0)}" y="${y.toFixed(0)}" font-size="${16 + (i % 3) * 4}" class="sparkle-burst">${emoji}</text>`;
    }
    els.layerEffects.innerHTML = html;
    setTimeout(() => {
      if (els.layerEffects.innerHTML === html) {
        els.layerEffects.innerHTML = "";
      }
    }, 700);
  }

  // 撒花特效
  function triggerConfetti() {
    playCheer();
    const colors = ["#ff6b9d", "#ffd23f", "#52b2ff", "#a8e6cf", "#c77dff", "#ff9e7d"];
    let html = "";
    for (let i = 0; i < 24; i++) {
      const x = 16 + Math.random() * 288;
      const y = -10 + Math.random() * 90;
      const color = colors[i % colors.length];
      const delay = (Math.random() * 0.35).toFixed(2);
      if (i % 3 === 0) {
        html += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="5" fill="${color}" class="confetti-piece" style="animation-delay:${delay}s" />`;
      } else {
        html += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="8" height="12" rx="2" fill="${color}" class="confetti-piece" style="animation-delay:${delay}s" />`;
      }
    }
    els.layerEffects.innerHTML = html;
    showToast("🎉 好漂亮呀！太棒啦！");
    setTimeout(() => {
      if (els.layerEffects.innerHTML === html) {
        els.layerEffects.innerHTML = "";
      }
    }, 1700);
  }

  // 辅助查找
  const findById = (list, id) => list.find((x) => x.id === id) || null;

  // 渲染舞台场景与角色
  function renderStage() {
    const scene = D.SCENES[state.sceneIndex];
    els.layerScene.innerHTML = scene.svg;
    els.sceneIcon.textContent = scene.icon;
    els.sceneLabel.textContent = scene.name;

    const o = state.outfit;
    const hair = findById(D.HAIRS, o.hair) || D.HAIRS[0];
    els.layerBackHair.innerHTML = hair.back;
    els.layerFrontHair.innerHTML = hair.front;

    const headwear = findById(D.HEADWEAR, o.headwear);
    els.layerHeadwear.innerHTML = headwear ? headwear.svg : "";

    const shoes = findById(D.SHOES, o.shoes);
    els.layerShoes.innerHTML = shoes ? shoes.svg : "";

    if (o.dress) {
      const dress = findById(D.DRESSES, o.dress);
      els.layerDress.innerHTML = dress ? dress.svg : "";
      els.layerTop.innerHTML = "";
      els.layerBottom.innerHTML = "";
    } else {
      els.layerDress.innerHTML = "";
      const top = findById(D.TOPS, o.top);
      const bottom = findById(D.BOTTOMS, o.bottom);
      els.layerTop.innerHTML = top ? top.svg : "";
      els.layerBottom.innerHTML = bottom ? bottom.svg : "";
    }

    const bag = findById(D.BAGS, o.bag);
    els.layerBag.innerHTML = bag ? bag.svg : "";

    const handheld = findById(D.HANDHELD, o.handheld);
    els.layerHandheld.innerHTML = handheld ? handheld.svg : "";
  }

  // 渲染分类标签
  function renderCategoryTabs() {
    els.categoryTabs.innerHTML = D.CATEGORIES.map((cat) => {
      const active = cat.id === state.activeCategory ? "active" : "";
      return `
        <button class="cat-tab ${active}" data-cat="${cat.id}" type="button" role="tab" aria-selected="${cat.id === state.activeCategory}">
          <span class="cat-icon">${cat.icon}</span>
          <span>${cat.label}</span>
        </button>
      `;
    }).join("");
  }

  // 判断当前是否选中了某个套装
  function isSetActive(setObj) {
    return Object.keys(setObj.outfit).every((k) => state.outfit[k] === setObj.outfit[k]);
  }

  // 渲染右侧竖向衣橱卡片
  function renderWardrobeList() {
    const cat = state.activeCategory;
    if (cat === "sets") {
      els.wardrobeList.innerHTML = D.SETS.map((s) => {
        const selected = isSetActive(s) ? "selected" : "";
        return `
          <button class="item-card ${selected}" data-type="set" data-id="${s.id}" type="button">
            <div class="item-thumb" style="font-size:36px;">${s.icon}</div>
            <div class="item-name">${s.name}</div>
          </button>
        `;
      }).join("");
      return;
    }

    const map = {
      dress: D.DRESSES,
      top: D.TOPS,
      bottom: D.BOTTOMS,
      hair: D.HAIRS,
      headwear: D.HEADWEAR,
      handheld: D.HANDHELD,
      bag: D.BAGS,
      shoes: D.SHOES
    };
    const items = map[cat] || [];
    els.wardrobeList.innerHTML = items.map((item) => {
      const selected = state.outfit[cat] === item.id ? "selected" : "";
      return `
        <button class="item-card ${selected}" data-type="${cat}" data-id="${item.id}" type="button">
          <div class="item-thumb">
            <svg viewBox="0 0 64 60" xmlns="http://www.w3.org/2000/svg">${item.thumb}</svg>
          </div>
          <div class="item-name">${item.name}</div>
        </button>
      `;
    }).join("");
  }

  // 应用整套主题
  function applySet(setId) {
    const s = findById(D.SETS, setId);
    if (!s) return;
    state.outfit = { ...s.outfit };
    const sceneIdx = D.SCENES.findIndex((sc) => sc.id === s.scene);
    if (sceneIdx >= 0) state.sceneIndex = sceneIdx;
    renderStage();
    renderWardrobeList();
    triggerBounceAndSparkles();
    playMagic();
    showToast(`✨ 换上「${s.name}」啦！`);
  }

  // 单件换装
  function applyItem(type, id) {
    if (type === "dress") {
      state.outfit.dress = id;
      state.outfit.top = null;
      state.outfit.bottom = null;
    } else if (type === "top") {
      state.outfit.dress = null;
      state.outfit.top = id;
      if (!state.outfit.bottom) state.outfit.bottom = "sketch-yellow-skirt";
    } else if (type === "bottom") {
      state.outfit.dress = null;
      state.outfit.bottom = id;
      if (!state.outfit.top) state.outfit.top = "sketch-blue-top";
    } else {
      state.outfit[type] = id;
    }
    renderStage();
    renderWardrobeList();
    triggerBounceAndSparkles();
    playPop();
  }

  // 随机混搭
  function randomizeOutfit() {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)].id;
    const useDress = Math.random() < 0.45;
    state.outfit = {
      hair: pick(D.HAIRS),
      headwear: pick(D.HEADWEAR),
      dress: useDress ? pick(D.DRESSES) : null,
      top: useDress ? null : pick(D.TOPS),
      bottom: useDress ? null : pick(D.BOTTOMS),
      shoes: pick(D.SHOES),
      handheld: pick(D.HANDHELD),
      bag: pick(D.BAGS)
    };
    renderStage();
    renderWardrobeList();
    triggerBounceAndSparkles();
    playMagic();
    showToast("🎲 叮咚！随机新造型！");
  }

  // 拍照留念（把 SVG 渲染到 Canvas 生成可保存的纪念卡）
  function takeSnapshot() {
    playShutter();
    els.layerEffects.innerHTML = "";
    const svgClone = els.stageSvg.cloneNode(true);
    svgClone.setAttribute("width", "640");
    svgClone.setAttribute("height", "920");
    const serializer = new XMLSerializer();
    const svgStr = serializer.serializeToString(svgClone);
    const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 640;
      canvas.height = 920;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff0f7";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);

      const dataUrl = canvas.toDataURL("image/png");
      els.photoPreview.src = dataUrl;
      els.btnDownloadPhoto.href = dataUrl;
      const sceneName = D.SCENES[state.sceneIndex].name;
      els.photoCaption.textContent = `✨ 小公主换装屋 · ${sceneName} ✨`;
      els.photoModal.classList.remove("hidden");
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      showToast("拍照遇到小问题，请再试一次哦");
    };
    img.src = url;
  }

  // 事件绑定
  els.categoryTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-tab");
    if (!btn) return;
    state.activeCategory = btn.dataset.cat;
    renderCategoryTabs();
    renderWardrobeList();
    els.wardrobeList.scrollTop = 0;
    playTone(660, 0.08, "sine", 0, 0.08);
  });

  els.wardrobeList.addEventListener("click", (e) => {
    const card = e.target.closest(".item-card");
    if (!card) return;
    const { type, id } = card.dataset;
    if (type === "set") {
      applySet(id);
    } else {
      applyItem(type, id);
    }
  });

  els.btnScene.addEventListener("click", () => {
    state.sceneIndex = (state.sceneIndex + 1) % D.SCENES.length;
    renderStage();
    playPop();
    showToast(`${D.SCENES[state.sceneIndex].icon} 切换到「${D.SCENES[state.sceneIndex].name}」`);
  });

  els.btnSound.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    els.btnSound.textContent = state.soundEnabled ? "🔊" : "🔇";
    if (state.soundEnabled) playPop();
    showToast(state.soundEnabled ? "🔊 音效已开启" : "🔇 音效已静音");
  });

  els.btnRandom.addEventListener("click", randomizeOutfit);
  els.btnReset.addEventListener("click", () => applySet("set-sketch"));
  els.btnConfetti.addEventListener("click", triggerConfetti);
  els.btnPhoto.addEventListener("click", takeSnapshot);

  const closeModal = () => els.photoModal.classList.add("hidden");
  els.btnCloseModal.addEventListener("click", closeModal);
  els.btnModalOk.addEventListener("click", closeModal);
  els.photoModal.addEventListener("click", (e) => {
    if (e.target === els.photoModal) closeModal();
  });

  // 初始化
  renderCategoryTabs();
  renderWardrobeList();
  renderStage();
})();
