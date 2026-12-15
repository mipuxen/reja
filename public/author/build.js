// home: kod yozilayotgandek chapdan o'ngga quriladi
(function () {
  const home = document.getElementById("home");
  if (!home || !home.classList.contains("active")) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const caret = document.createElement("span");
  caret.className = "caret";

  const steps = [];
  const typed = (el, max) => {
    const text = el.textContent.replace(/\s+/g, " ").trim();
    el.textContent = "";
    el.classList.add("typing");
    steps.push({ type: "text", el, text, max });
  };
  const shown = (el, from) => {
    el.classList.add("build_hidden");
    steps.push({ type: "show", el, from });
  };

  shown(home.querySelector(".upper_middle"), "fade");
  typed(home.querySelector(".upper_1 p"), 900);
  typed(home.querySelector(".upper_2 p"), 900);
  shown(home.querySelector(".upper_3"), "left");
  shown(home.querySelector(".upper_right"), "right");
  home.querySelectorAll(".upper_middle > div:not(.upper_left):not(.upper_right)").forEach((el) => shown(el, "pop"));
  typed(home.querySelector(".bottom_text"), 500);
  typed(home.querySelector(".bottom_text2"), 800);
  home.querySelectorAll(".container").forEach((box) => {
    shown(box, "up");
    box.querySelectorAll(".cont_htext, .cont_text").forEach((el) => typed(el, 450));
  });

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  function typeText(step) {
    return new Promise((resolve) => {
      const { el, text, max } = step;
      const perChar = Math.max(6, Math.min(40, max / text.length));
      const start = performance.now();
      el.textContent = "";
      el.appendChild(caret);
      const node = document.createTextNode("");
      el.insertBefore(node, caret);
      const tick = (now) => {
        const count = Math.min(text.length, Math.floor((now - start) / perChar) + 1);
        node.textContent = text.slice(0, count);
        if (count < text.length) return requestAnimationFrame(tick);
        el.classList.remove("typing");
        resolve();
      };
      requestAnimationFrame(tick);
    });
  }

  async function run() {
    for (const step of steps) {
      if (step.type === "text") {
        await typeText(step);
        await wait(60);
      } else {
        step.el.classList.add("build_in", "build_" + step.from);
        step.el.classList.remove("build_hidden");
        await wait(step.from === "pop" ? 40 : 120);
      }
    }
    await wait(1500);
    caret.remove();
  }

  window.addEventListener("load", () => setTimeout(run, 200));
})();
