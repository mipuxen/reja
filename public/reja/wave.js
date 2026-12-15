// orqa fondagi to'lqin: nuqtalar to'lqinlanadi va sichqonchani his qiladi
(function () {
  const canvas = document.getElementById("wave-bg");
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const GAP = 22;
  const RADIUS = 160;

  let w = 0;
  let h = 0;
  let dpr = 1;
  const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, power: 0 };
  const ripples = [];
  let lastRipple = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = innerWidth;
    h = innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // pufak ovozi: katta to'lqin bilan birga chalinadi
  const bubble = new Audio("/reja/bubble.mp3");
  bubble.preload = "auto";
  bubble.volume = 0.45;
  let lastMove = 0;
  let lastBubble = 0;

  // matn, input va tugmalar turgan markaz (+30px) — u yerda ovoz chiqmaydi
  const page = document.querySelector(".page");
  function inCenter(x, target) {
    if (target && target.closest && target.closest("button, input, textarea, a, label, li, form")) return true;
    if (!page) return false;
    const r = page.getBoundingClientRect();
    return x > r.left - 30 && x < r.right + 30;
  }

  function splash(x, y, target) {
    const now = performance.now();
    ripples.push({ x, y, born: now, big: true });
    if (inCenter(x, target) || now - lastBubble < 900) return;
    const snd = window.eagleSound;
    if (snd && snd.isMuted()) return;
    lastBubble = now;
    bubble.currentTime = 0;
    const p = bubble.play();
    if (p && p.catch) p.catch(() => {});
  }

  addEventListener("reja-mute", () => {
    bubble.pause();
    bubble.currentTime = 0;
  });

  addEventListener("resize", resize);
  addEventListener("pointermove", (e) => {
    mouse.tx = e.clientX;
    mouse.ty = e.clientY;
    mouse.power = 1;
    const now = performance.now();
    const idle = now - lastMove > 2000;
    lastMove = now;
    if (idle) {
      splash(e.clientX, e.clientY, e.target);
      lastRipple = now;
      return;
    }
    if (now - lastRipple > 140) {
      ripples.push({ x: e.clientX, y: e.clientY, born: now });
      if (ripples.length > 8) ripples.shift();
      lastRipple = now;
    }
  });
  addEventListener("pointerdown", (e) => {
    if (e.target.classList && e.target.classList.contains("eagle")) return;
    splash(e.clientX, e.clientY, e.target);
  });
  document.addEventListener("pointerleave", () => {
    mouse.power = 0;
  });

  function colors() {
    const dark = document.body.classList.contains("dark");
    return dark
      ? { base: [52, 55, 78], glow: [179, 169, 255] }
      : { base: [201, 203, 222], glow: [106, 92, 246] };
  }

  function frame(now) {
    const t = now / 1000;
    mouse.x += (mouse.tx - mouse.x) * 0.15;
    mouse.y += (mouse.ty - mouse.y) * 0.15;
    mouse.power *= 0.985;

    while (ripples.length && now - ripples[0].born > 1600) ripples.shift();

    const c = colors();
    ctx.clearRect(0, 0, w, h);

    for (let y = GAP / 2; y < h + GAP; y += GAP) {
      for (let x = GAP / 2; x < w + GAP; x += GAP) {
        let dx = 0;
        let dy = reduce ? 0 : Math.sin(x * 0.012 + t * 1.4) * 4 + Math.sin(y * 0.018 + t * 0.9) * 2;
        let glow = 0;

        const mx = x - mouse.x;
        const my = y - mouse.y;
        const md = Math.hypot(mx, my);
        if (md < RADIUS && md > 0.01) {
          const k = (1 - md / RADIUS) * mouse.power;
          const push = Math.sin(k * Math.PI) * 14;
          dx += (mx / md) * push;
          dy += (my / md) * push;
          glow = Math.max(glow, k);
        }

        for (const r of ripples) {
          const age = (now - r.born) / 1000;
          const front = age * (r.big ? 420 : 300);
          const rd = Math.hypot(x - r.x, y - r.y);
          const band = Math.abs(rd - front);
          if (band < 26 && rd > 0.01) {
            const fade = Math.max(0, 1 - age / 1.6) * (r.big ? 1 : 0.6);
            const k = (1 - band / 26) * fade;
            dx += ((x - r.x) / rd) * k * 6;
            dy += ((y - r.y) / rd) * k * 6;
            glow = Math.max(glow, k * 0.8);
          }
        }

        const R = c.base[0] + (c.glow[0] - c.base[0]) * glow;
        const G = c.base[1] + (c.glow[1] - c.base[1]) * glow;
        const B = c.base[2] + (c.glow[2] - c.base[2]) * glow;
        ctx.fillStyle = `rgb(${R | 0},${G | 0},${B | 0})`;
        const size = 1.1 + glow * 1.6;
        ctx.beginPath();
        ctx.arc(x + dx, y + dy, size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    requestAnimationFrame(frame);
  }

  resize();
  document.body.classList.add("has-wave");
  requestAnimationFrame(frame);
})();
