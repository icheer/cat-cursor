(() => {
  const api = window.BlackCatCursor;
  const cat = api.cat;
  const $ = selector => document.querySelector(selector);
  const names = {
    black: "黑猫", orange: "橘猫", dog: "小狗", pug: "巴哥犬",
    dachshund: "腊肠犬", hamster: "仓鼠", rabbit: "兔子",
  };
  const pointers = {
    default: ["系统", '<path d="M6 3v17l5-5 4 7 3-2-4-7h6Z" stroke="#392644" stroke-width="2" fill="ivory"/>'],
    dots: ["灰点", '<g fill="#514952"><circle cx="12" cy="12" r="10" opacity=".16"/><circle cx="12" cy="12" r="7" opacity=".25"/><circle cx="12" cy="12" r="5" opacity=".6"/></g>'],
    laser: ["激光", '<g fill="#ff243f"><circle cx="12" cy="12" r="10" opacity=".16"/><circle cx="12" cy="12" r="6" opacity=".3"/><circle cx="12" cy="12" r="3"/></g>'],
    arrow: ["箭头", '<path d="M6 3v17l5-5 4 7 3-2-4-7h6Z" fill="#392644"/>'],
    ring: ["圆环", '<circle cx="12" cy="12" r="8" stroke="#392644" stroke-width="2.5" fill="none"/>'],
    cross: ["十字", '<path d="M12 2v7m0 6v7M2 12h7m6 0h7" stroke="#392644" stroke-width="2.5"/>'],
    yarn: ["毛线球", '<g stroke="#b9762a" stroke-width="1.5"><circle cx="12" cy="12" r="9" fill="#f7ad47"/><path d="M4 9q10 0 14 9M8 5q10 2 13 9M5 18l5-7m-2 9 6-7" fill="none"/></g>'],
  };
  const states = {
    idle: "发呆中", walk: "散步中", run: "奔跑中", sit: "坐着", lieDown: "趴下了",
    sleep: "睡觉中", wake: "睡醒了", pawLeft: "拍左爪", pawRight: "拍右爪",
    pawBoth: "拍双爪", stretch: "伸懒腰", meow: "打招呼", roll: "翻滚中",
    purr360: "转圈中", spinFall: "摔倒了", loading: "准备中",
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
  cat.on("hit", event => record(({left: "左爪", right: "右爪", both: "双爪"})[event.side]));
  cat.on("meow", () => record("叫一声"));

  for (const coat of api.COATS) {
    const button = document.createElement("button");
    button.dataset.value = coat;
    button.innerHTML = `<span class="portrait">${portraits[coat]}</span>${names[coat]}`;
    $("#coats").append(button);
  }
  for (const key of ["pointer", "settings"]) {
    $(`[data-open="${key}"] .portrait`).innerHTML = portraits[key];
  }
  for (const key of api.POINTER_STYLES) {
    const button = document.createElement("button");
    button.dataset.value = key;
    const [label, drawing] = pointers[key];
    button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${drawing}</svg>${label}`;
    $("#pointers").append(button);
  }
  $("#coat-list").textContent = api.COATS.join("、");
  $("#pointer-list").textContent = api.POINTER_STYLES.join("、");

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
    $("#buddy").textContent = s.coat === "black" ? "小黑猫" : names[s.coat];
    const muted = s.sound === "off";
    if (!muted) soundBeforeMute = s.sound;
    $("#mute").setAttribute("aria-pressed", !muted);
    $("#mute").title = muted ? "开启音效" : "静音";
    $("#mute use").setAttribute("href", muted ? "#muted" : "#volume");
    $("#cursor-note").textContent = s.pointer === "default"
      ? "选择「系统」时始终显示系统指针，切换至其他样式后才可隐藏。"
      : "选择「保留」时，系统指针和自定义指针会同时显示。";
    $("#tag").textContent = '<script src="black-cat-cursor-audio.js"></script>\n' +
      '<script src="black-cat-cursor.js"\n' +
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
      $("#copy").textContent = "复制代码";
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
    $("#copy").textContent = copied ? "已复制" : "代码已选中，请手动复制";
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
