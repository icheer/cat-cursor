(() => {
  const api = window.BlackCatCursor;
  const cat = api.cat;
  const $ = selector => document.querySelector(selector);
  const en = document.documentElement.lang === "en";
  const names = en ? Object.fromEntries(
    api.COATS.map(coat => [coat, window.CatRig.COATS[coat].label])
  ) : {
    black: "黑猫", orange: "橘猫", dog: "小狗", pug: "巴哥犬",
    dachshund: "腊肠犬", hamster: "仓鼠", rabbit: "兔子",
  };
  const shortNames = en ? {
    black: "Black cat", orange: "Orange cat", dog: "Dog", hamster: "Hamster", rabbit: "Rabbit",
  } : {};
  const pointers = en ? {
    default: "System", dots: "Dots", laser: "Laser", arrow: "Arrow",
    ring: "Ring", cross: "Cross", yarn: "Yarn",
  } : {
    default: "系统", dots: "灰点", laser: "激光", arrow: "箭头",
    ring: "圆环", cross: "十字", yarn: "毛线球",
  };
  const states = en ? {
    idle: "Idling", walk: "Walking", run: "Running", sit: "Sitting", lieDown: "Lying down",
    sleep: "Sleeping", wake: "Waking up", pawLeft: "Left paw", pawRight: "Right paw",
    pawBoth: "Both paws", stretch: "Stretching", meow: "Saying hi", roll: "Rolling",
    purr360: "Spinning", spinFall: "Tripped", loading: "Getting ready",
  } : {
    idle: "发呆中", walk: "散步中", run: "奔跑中", sit: "坐着", lieDown: "趴下了",
    sleep: "睡觉中", wake: "睡醒了", pawLeft: "拍左爪", pawRight: "拍右爪",
    pawBoth: "拍双爪", stretch: "伸懒腰", meow: "打招呼", roll: "翻滚中",
    purr360: "转圈中", spinFall: "摔倒了", loading: "准备中",
  };
  const paws = en
    ? { left: "Left paw", right: "Right paw", both: "Both paws" }
    : { left: "左爪", right: "右爪", both: "双爪" };
  const messages = en ? {
    speak: "Speak", mute: "Mute", unmute: "Unmute",
    copied: "Copied!", copyManually: "Code selected. Copy it manually.",
    system: "Choose a custom pointer before hiding the system cursor.",
    keep: "Choose Keep to show both the system cursor and the custom pointer.",
    desktop: name => `Move your mouse and the ${name.toLowerCase()} will follow`,
    touch: name => `Tap or drag to lead the ${name.toLowerCase()}`,
  } : {
    speak: "叫一声", mute: "静音", unmute: "开启音效",
    copied: "已复制", copyManually: "代码已选中，请手动复制",
    system: "选择「系统」时始终显示系统指针，切换至其他样式后才可隐藏。",
    keep: "选择「保留」时，系统指针和自定义指针会同时显示。",
    desktop: name => `移动鼠标，让${name}跟着你`,
    touch: name => `轻触或滑动屏幕，让${name}跟着你`,
  };
  const history = [];
  function record(action) {
    history.push(action);
    if (history.length > 6) history.shift();
    $("#log").textContent = history.join(" → ");
  }
  function showState(state) {
    $("#state").textContent = states[state] || state;
    record($("#state").textContent);
  }
  showState(cat.state);
  cat.on("state", event => showState(event.state));
  cat.on("hit", event => record(paws[event.side]));
  cat.on("meow", () => record(messages.speak));

  for (const coat of api.COATS) {
    const button = document.createElement("button");
    button.dataset.value = coat;
    button.title = names[coat];
    button.setAttribute("aria-label", names[coat]);
    button.innerHTML = `<span class="portrait">${portraits[coat]}</span>`;
    button.append(shortNames[coat] || names[coat]);
    $("#coats").append(button);
  }
  for (const key of ["pointer", "settings"]) {
    $(`[data-open="${key}"] .portrait`).innerHTML = portraits[key];
  }
  for (const key of api.POINTER_STYLES) {
    const button = document.createElement("button");
    button.dataset.value = key;
    if (key === "default") {
      button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3v17l5-5 4 7 3-2-4-7h6Z" stroke="#392644" stroke-width="2" fill="ivory"/></svg>';
    } else {
      const preview = document.createElement("canvas");
      preview.setAttribute("aria-hidden", "true");
      preview.width = preview.height = 64;
      const ctx = preview.getContext("2d");
      ctx.scale(2, 2);
      // Center the silhouette, accounting for the arrow tip and yarn tail.
      const [x, y] = key === "arrow" ? [10, 7] : key === "yarn" ? [13, 16] : [16, 16];
      api.drawPointer(ctx, key, x, y);
      button.append(preview);
    }
    button.append(pointers[key]);
    $("#pointers").append(button);
  }
  $("#coat-list").textContent = api.COATS.join(en ? ", " : "、");
  $("#pointer-list").textContent = api.POINTER_STYLES.join(en ? ", " : "、");

  // Only the demo starts enlarged. Reset and the generated tag use actual plugin values.
  const compact = matchMedia("(max-height: 670px), (max-width: 560px)");
  let automaticSize = true;
  function center() {
    const x = innerWidth / 2 - 30 * api.settings().scale;
    cat.pointerMove(x, innerHeight * .61, performance.now());
  }
  function fitScene() {
    if (automaticSize) api.setScale(compact.matches ? 1 : 1.5);
    center();
    sync();
  }
  let soundBeforeMute = "on";
  function sync() {
    const s = api.settings();
    const values = {
      cursor: s.cursor ? "hide" : "keep", pointer: s.pointer,
      coat: s.coat, scale: s.scale, sound: s.sound,
    };
    for (const group of document.querySelectorAll("[data-key]")) {
      for (const button of group.querySelectorAll("[data-value]")) {
        button.setAttribute("aria-pressed", button.dataset.value === String(values[group.dataset.key]));
      }
    }
    $("#name").textContent = names[s.coat];
    $(".status .portrait").innerHTML = portraits[s.coat];
    const buddy = !en && s.coat === "black" ? "小黑猫" : names[s.coat];
    $(".intro .desktop").textContent = messages.desktop(buddy);
    $(".intro .touch").textContent = messages.touch(buddy);
    const muted = s.sound === "off";
    if (!muted) soundBeforeMute = s.sound;
    $("#mute").setAttribute("aria-pressed", !muted);
    $("#mute").title = muted ? messages.unmute : messages.mute;
    $("#mute use").setAttribute("href", muted ? "#muted" : "#volume");
    $("#cursor-note").textContent = s.pointer === "default" ? messages.system : messages.keep;
    $("#tag").textContent = '<script defer fetchpriority="low" src="black-cat-cursor-audio.js"></script>\n' +
      '<script defer fetchpriority="low" src="black-cat-cursor.js"\n' +
      Object.entries(values).map(([key, value]) => `  data-cat-${key}="${value}"`).join("\n") +
      '></script>';
  }

  const setters = {
    cursor: value => api.setCursor(value === "hide"),
    pointer: value => api.setPointer(value),
    coat(value) {
      api.setCoat(value);
      center();
    },
    scale(value) {
      automaticSize = false;
      api.setScale(Number(value));
      center();
    },
    sound: value => api.sound(value),
  };
  for (const group of document.querySelectorAll("[data-key]")) {
    group.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button) return;
      setters[group.dataset.key](button.dataset.value);
      sync();
    });
  }
  $("#mute").onclick = () => {
    api.sound(api.settings().sound === "off" ? soundBeforeMute : "off");
    sync();
  };
  // The plugin starts decoding on the first user gesture. A fast click can beat it.
  let firstCall = true;
  $('[data-act="meow"]').title = messages.speak;
  $('[data-act="meow"]').onclick = () => {
    if (firstCall && api.settings().sound !== "off") {
      firstCall = false;
      setTimeout(() => api.meow(true), 150);
    } else {
      api.meow(true);
    }
  };
  for (const button of document.querySelectorAll("dialog [data-act]")) {
    button.onclick = () => {
      const action = button.dataset.act;
      button.closest("dialog").close();
      if (action === "reset") {
        api.setCursor(true);
        api.setPointer("dots");
        api.setCoat("black");
        setters.scale(1);
        api.sound("on");
        sync();
      } else {
        cat.trigger(action);
      }
    };
  }

  const copyLabel = $("#copy").textContent;
  for (const dialog of document.querySelectorAll("dialog")) {
    dialog.prepend($("#dismiss").content.cloneNode(true));
    dialog.querySelector(".close").onclick = () => dialog.close();
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    $(`[data-open="${dialog.id}"]`).onclick = () => {
      $("#copy").textContent = copyLabel;
      dialog.showModal();
    };
  }

  $("#copy").onclick = async () => {
    const tag = $("#tag");
    let copied = false;
    try {
      await navigator.clipboard.writeText(tag.textContent);
      copied = true;
    } catch {
      // Local file previews can lack clipboard access. Leave the text selected for manual copying.
      const selection = getSelection();
      selection.selectAllChildren(tag);
      try { copied = document.execCommand("copy"); } catch {}
      if (copied) selection.removeAllRanges();
    }
    $("#copy").textContent = copied ? messages.copied : messages.copyManually;
  };

  // Keep button clicks out of the animation's window listeners.
  for (const ui of document.querySelectorAll("[data-ui]")) {
    for (const type of ["pointermove", "pointerdown", "wheel"]) {
      ui.addEventListener(type, event => event.stopPropagation());
    }
    ui.addEventListener("pointerenter", () => {
      document.documentElement.dispatchEvent(new PointerEvent("pointerleave"));
    });
  }

  let touch;
  $("#scene").addEventListener("pointerdown", event => {
    if (event.pointerType !== "touch" || !event.isPrimary) return;
    touch = {x: event.clientX, y: event.clientY};
    cat.pointerMove(event.clientX, event.clientY, event.timeStamp);
  });
  $("#scene").addEventListener("pointermove", event => {
    if (!touch || event.pointerType !== "touch" || !event.isPrimary) return;
    cat.pointerMove(event.clientX, event.clientY, event.timeStamp);
  });
  $("#scene").addEventListener("pointerup", event => {
    if (!touch || event.pointerType !== "touch" || !event.isPrimary) return;
    if (Math.hypot(event.clientX - touch.x, event.clientY - touch.y) < 10) {
      cat.press("left", event.clientX, event.clientY, event.timeStamp);
    }
    touch = null;
  });
  $("#scene").addEventListener("pointercancel", () => { touch = null; });
  window.addEventListener("resize", fitScene);
  fitScene();
})();
