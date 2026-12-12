(() => {
  const D = window.GAME_DATA;

  const DEFAULT_FACE = {
    skin: "rosy",
    hairColor: "black",
    eyes: "classic",
    mouth: "laugh",
    brows: "natural"
  };

  // 当前装扮、捏脸与动作状态（默认致敬原图经典款！）
  const state = {
    sceneIndex: 0,
    activeCategory: "sets",
    soundEnabled: true,
    pose: "classic",
    face: { ...DEFAULT_FACE },
    outfit: { ...D.SETS[0].outfit }
  };

  // DOM 引用
  const els = {
    sceneSvg: document.getElementById("scene-svg"),
    charSvg: document.getElementById("char-svg"),
    characterRoot: document.getElementById("character-root"),
    poseBody: document.getElementById("pose-body"),
    poseHead: document.getElementById("pose-head"),
    armLeftShape: document.getElementById("arm-left-shape"),
    armRightShape: document.getElementById("arm-right-shape"),
    skinStop1: document.getElementById("skin-stop-1"),
    skinStop2: document.getElementById("skin-stop-2"),
    layerScene: document.getElementById("layer-scene"),
    layerBackHair: document.getElementById("layer-back-hair"),
    layerFrontHair: document.getElementById("layer-front-hair"),
    layerEyes: document.getElementById("layer-eyes"),
    layerBrows: document.getElementById("layer-brows"),
    layerMouth: document.getElementById("layer-mouth"),
    layerHeadwear: document.getElementById("layer-headwear"),
    layerTop: document.getElementById("layer-top"),
    layerBottom: document.getElementById("layer-bottom"),
    layerDress: document.getElementById("layer-dress"),
    layerShoes: document.getElementById("layer-shoes"),
    layerBag: document.getElementById("layer-bag"),
    layerHandheld: document.getElementById("layer-handheld"),
    layerPoseFx: document.getElementById("layer-pose-fx"),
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

  function playSnore() {
    playTone(220, 0.28, "sine", 0, 0.09);
    playTone(185, 0.34, "sine", 0.26, 0.08);
    playTone(240, 0.26, "sine", 0.62, 0.07);
  }

  function playSplash() {
    [440, 554, 659, 880, 988].forEach((f, i) => {
      playTone(f, 0.11, "sine", i * 0.045, 0.1);
    });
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
      const x = 66 + Math.random() * 188;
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

  // 把发型占位符替换为当前选中的发色
  function applyHairColor(svgStr) {
    const hc = findById(D.HAIR_COLORS, state.face.hairColor) || D.HAIR_COLORS[0];
    return svgStr
      .replaceAll("{{HAIR_FILL}}", hc.fill)
      .replaceAll("{{HAIR_STROKE}}", hc.stroke);
  }

  // 渲染舞台场景、捏脸与服饰
  function renderStage() {
    const scene = D.SCENES[state.sceneIndex];
    els.layerScene.innerHTML = scene.svg;
    els.sceneIcon.textContent = scene.icon;
    els.sceneLabel.textContent = scene.name;

    // 肤色
    const skin = findById(D.SKIN_TONES, state.face.skin) || D.SKIN_TONES[1];
    els.skinStop1.setAttribute("stop-color", skin.top);
    els.skinStop2.setAttribute("stop-color", skin.bottom);

    // 眼睛、眉毛、嘴巴（睡觉动作时自动闭眼呼呼大睡）
    const pose = findById(D.POSES, state.pose) || D.POSES[0];
    const eyes = findById(D.EYES, state.face.eyes) || D.EYES[0];
    const brows = findById(D.BROWS, state.face.brows) || D.BROWS[0];
    const mouth = findById(D.MOUTHS, state.face.mouth) || D.MOUTHS[0];
    if (pose.sleepFace) {
      els.layerEyes.classList.add("no-blink");
      els.layerEyes.innerHTML = `
        <path d="M 116 102 Q 128 112 140 102" fill="none" stroke="#3a2632" stroke-width="3.2" stroke-linecap="round" />
        <path d="M 160 102 Q 172 112 184 102" fill="none" stroke="#3a2632" stroke-width="3.2" stroke-linecap="round" />
      `;
      els.layerMouth.innerHTML = `<ellipse cx="150" cy="126" rx="5.5" ry="6.5" fill="#ff7597" stroke="#4a3340" stroke-width="2.2" />`;
    } else {
      els.layerEyes.classList.remove("no-blink");
      els.layerEyes.innerHTML = eyes.svg;
      els.layerMouth.innerHTML = mouth.svg;
    }
    els.layerBrows.innerHTML = brows.svg;

    // 发型 + 发色
    const o = state.outfit;
    const hair = findById(D.HAIRS, o.hair) || D.HAIRS[0];
    els.layerBackHair.innerHTML = applyHairColor(hair.back);
    els.layerFrontHair.innerHTML = applyHairColor(hair.front);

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

    // 应用动作（Pose）：动态绘制真实左右手臂路径，并让玩偶和包包精准跟随手部坐标
    const setTf = (el, val) => {
      if (val) el.setAttribute("transform", val);
      else el.removeAttribute("transform");
    };
    setTf(els.poseBody, pose.body);
    setTf(els.poseHead, pose.head);
    setTf(els.layerBackHair, pose.head);

    const buildArmSvg = (pathD, [hx, hy], hideHand) => `
      <path d="${pathD}" fill="none" stroke="#4a3340" stroke-width="18" stroke-linecap="round" />
      <path d="${pathD}" fill="none" stroke="url(#skin-grad)" stroke-width="13" stroke-linecap="round" />
      ${hideHand ? "" : `<circle cx="${hx}" cy="${hy}" r="9.5" fill="url(#skin-grad)" stroke="#4a3340" stroke-width="2.5" />`}
    `;
    els.armLeftShape.innerHTML = buildArmSvg(pose.leftPath, pose.leftHand, pose.hideHands);
    els.armRightShape.innerHTML = buildArmSvg(pose.rightPath, pose.rightHand, pose.hideHands);

    const [lx, ly] = pose.leftHand;
    const [rx, ry] = pose.rightHand;
    if (pose.hideHands || pose.hideHandheld) {
      els.layerHandheld.innerHTML = "";
    } else {
      setTf(els.layerHandheld, `translate(${lx - 235} ${ly - 129})`);
    }
    if (pose.hideHands || pose.hideBag) {
      els.layerBag.innerHTML = "";
    } else {
      setTf(els.layerBag, `translate(${rx - 74} ${ry - 229})`);
    }

    // 动作专属特效（打呼噜 Zzz/呼噜泡、游泳水花等）与持续微动画
    els.layerPoseFx.innerHTML = pose.fxSvg || "";
    els.characterRoot.classList.remove("pose-sleep-anim", "pose-swim-anim");
    if (pose.animClass) {
      els.characterRoot.classList.add(pose.animClass);
    }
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

  // 渲染捏脸面板
  function renderFacePanel() {
    const skinHtml = D.SKIN_TONES.map((s) => `
      <button class="swatch-btn ${state.face.skin === s.id ? "selected" : ""}"
        data-face="skin" data-id="${s.id}" type="button" title="${s.name}"
        style="background: linear-gradient(135deg, ${s.top}, ${s.bottom});"></button>
    `).join("");

    const hairColorHtml = D.HAIR_COLORS.map((c) => `
      <button class="swatch-btn ${state.face.hairColor === c.id ? "selected" : ""}"
        data-face="hairColor" data-id="${c.id}" type="button" title="${c.name}"
        style="background: ${c.fill};"></button>
    `).join("");

    const eyesHtml = D.EYES.map((e) => `
      <button class="face-card ${state.face.eyes === e.id ? "selected" : ""}" data-face="eyes" data-id="${e.id}" type="button">
        <svg viewBox="0 0 44 26" xmlns="http://www.w3.org/2000/svg">${e.thumb}</svg>
        <span>${e.name}</span>
      </button>
    `).join("");

    const mouthsHtml = D.MOUTHS.map((m) => `
      <button class="face-card ${state.face.mouth === m.id ? "selected" : ""}" data-face="mouth" data-id="${m.id}" type="button">
        <svg viewBox="0 0 44 26" xmlns="http://www.w3.org/2000/svg">${m.thumb}</svg>
        <span>${m.name}</span>
      </button>
    `).join("");

    const browsHtml = D.BROWS.map((b) => `
      <button class="face-card ${state.face.brows === b.id ? "selected" : ""}" data-face="brows" data-id="${b.id}" type="button">
        <svg viewBox="0 0 44 26" xmlns="http://www.w3.org/2000/svg">${b.thumb}</svg>
        <span>${b.name}</span>
      </button>
    `).join("");

    els.wardrobeList.innerHTML = `
      <div class="face-section">
        <div class="face-section-title">🌈 发色</div>
        <div class="swatch-grid">${hairColorHtml}</div>
      </div>
      <div class="face-section">
        <div class="face-section-title">🍑 肤色</div>
        <div class="swatch-grid">${skinHtml}</div>
      </div>
      <div class="face-section">
        <div class="face-section-title">👀 眼睛</div>
        <div class="face-grid">${eyesHtml}</div>
      </div>
      <div class="face-section">
        <div class="face-section-title">👄 嘴巴</div>
        <div class="face-grid">${mouthsHtml}</div>
      </div>
      <div class="face-section">
        <div class="face-section-title">✨ 眉毛</div>
        <div class="face-grid">${browsHtml}</div>
      </div>
    `;
  }

  // 渲染右侧竖向衣橱卡片
  function renderWardrobeList() {
    const cat = state.activeCategory;
    if (cat === "face") {
      renderFacePanel();
      return;
    }

    if (cat === "pose") {
      els.wardrobeList.innerHTML = D.POSES.map((p) => {
        const selected = state.pose === p.id ? "selected" : "";
        return `
          <button class="item-card ${selected}" data-type="pose" data-id="${p.id}" type="button">
            <div class="item-thumb" style="font-size:36px;">${p.icon}</div>
            <div class="item-name">${p.name}</div>
          </button>
        `;
      }).join("");
      return;
    }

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
      const thumbSvg = cat === "hair" ? applyHairColor(item.thumb) : item.thumb;
      return `
        <button class="item-card ${selected}" data-type="${cat}" data-id="${item.id}" type="button">
          <div class="item-thumb">
            <svg viewBox="0 0 64 60" xmlns="http://www.w3.org/2000/svg">${thumbSvg}</svg>
          </div>
          <div class="item-name">${item.name}</div>
        </button>
      `;
    }).join("");
  }

  // 应用整套主题
  function applySet(setId, resetFace = false) {
    const s = findById(D.SETS, setId);
    if (!s) return;
    state.outfit = { ...s.outfit };
    if (resetFace) {
      state.face = { ...DEFAULT_FACE };
      state.pose = "classic";
    } else {
      if (s.hairColor) state.face.hairColor = s.hairColor;
      if (s.pose) state.pose = s.pose;
    }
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

  // 随机混搭（同时随机捏脸与场景！）
  function randomizeOutfit() {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)].id;
    const useDress = Math.random() < 0.45;
    state.sceneIndex = Math.floor(Math.random() * D.SCENES.length);
    state.pose = pick(D.POSES);
    state.face = {
      skin: state.face.skin,
      hairColor: pick(D.HAIR_COLORS),
      eyes: pick(D.EYES),
      mouth: pick(D.MOUTHS),
      brows: pick(D.BROWS)
    };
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

  // 拍照留念（将底层场景 SVG 与顶层人物 SVG 合成到 Canvas 生成可保存 PNG）
  function svgToImage(svgEl, width, height) {
    return new Promise((resolve, reject) => {
      const clone = svgEl.cloneNode(true);
      clone.setAttribute("width", String(width));
      clone.setAttribute("height", String(height));
      const svgStr = new XMLSerializer().serializeToString(clone);
      const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = (err) => {
        URL.revokeObjectURL(url);
        reject(err);
      };
      img.src = url;
    });
  }

  function takeSnapshot() {
    playShutter();
    els.layerEffects.innerHTML = "";
    Promise.all([
      svgToImage(els.sceneSvg, 640, 920),
      svgToImage(els.charSvg, 560, 840)
    ])
      .then(([sceneImg, charImg]) => {
        const canvas = document.createElement("canvas");
        canvas.width = 640;
        canvas.height = 920;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#fff0f7";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(sceneImg, 0, 0, 640, 920);
        ctx.drawImage(charImg, 40, 48, 560, 840);

        const dataUrl = canvas.toDataURL("image/png");
        els.photoPreview.src = dataUrl;
        els.btnDownloadPhoto.href = dataUrl;
        const sceneName = D.SCENES[state.sceneIndex].name;
        els.photoCaption.textContent = `✨ 小公主换装屋 · ${sceneName} ✨`;
        els.photoModal.classList.remove("hidden");
      })
      .catch(() => {
        showToast("拍照遇到小问题，请再试一次哦");
      });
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
    const faceBtn = e.target.closest("[data-face]");
    if (faceBtn) {
      const { face, id } = faceBtn.dataset;
      state.face[face] = id;
      renderStage();
      renderWardrobeList();
      triggerBounceAndSparkles();
      playPop();
      return;
    }

    const card = e.target.closest(".item-card");
    if (!card) return;
    const { type, id } = card.dataset;
    if (type === "set") {
      applySet(id, false);
    } else if (type === "pose") {
      state.pose = id;
      const p = findById(D.POSES, id);
      renderStage();
      renderWardrobeList();
      if (id === "sleep") {
        playSnore();
        showToast("😴 呼噜噜…睡得好香呀！");
      } else if (id === "swim") {
        playSplash();
        showToast("🏊 扑通！一起去游泳吧！");
      } else {
        triggerBounceAndSparkles();
        playPop();
        if (p) showToast(`${p.icon} 摆出「${p.name}」动作！`);
      }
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
  els.btnReset.addEventListener("click", () => applySet("set-sketch", true));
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
