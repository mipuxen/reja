// burgut: reja yozilganda "Reja" va "Maqsadlar" ustiga uchib kelib qo'nadi
(function () {
  const CFG = {
    fly: { feetX: 0.42, feetY: 0.9, aspect: 362 / 520, dir: 1, scale: 1.0 },
    land: { feetX: 0.5, feetY: 0.93, aspect: 250 / 560, dir: -1, scale: 1.08 },
    up: { feetX: 0.587, feetY: 0.97, aspect: 363 / 440, dir: -1, scale: 0.74 },
    stand: { feetX: 0.37, feetY: 0.89, aspect: 390 / 320, dir: -1, scale: 0.58 },
    poseSwitch: 0.55,
    touch: 0.9,
    foldMs: 650,
    cruiseMs: 900,
  };

  const bird = document.getElementById("bird");
  const perches = [...document.querySelectorAll("[data-perch]")];
  if (!bird || !perches.length) return;

  const IM = {
    fly: document.getElementById("eagleFly"),
    land: document.getElementById("eagleLand"),
    up: document.getElementById("eagleUp"),
    stand: document.getElementById("eagleStand"),
  };
  const NAMES = Object.keys(IM);
  const W8 = { fly: 0, land: 0, up: 0, stand: 0 };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let S = 120;
  let H = 80;
  function measure() {
    S = parseFloat(getComputedStyle(bird).getPropertyValue("--bs")) || 120;
    NAMES.forEach((n) => {
      const c = CFG[n];
      const w = S * c.scale;
      const h = w * c.aspect;
      Object.assign(IM[n].style, {
        width: w + "px",
        left: -w * c.feetX + "px",
        top: -h * c.feetY + "px",
        transformOrigin: `${c.feetX * 100}% ${c.feetY * 100}%`,
      });
      if (n === "stand") H = h;
    });
  }

  const pos = { x: innerWidth + 160, y: -120 };
  const vel = { x: 0, y: 0 };
  let mode = "hidden";
  let perch = null;
  let perchFrac = 0.5;
  let facing = -1;
  let land = null;
  let target = "fly";
  let t = 0;
  let lastT = performance.now();
  let foldUntil = 0;
  let upUntil = 0;
  let cruiseUntil = 0;
  let flapT = 0;
  let flapping = 0;
  let flapPhase = 0;
  let nextIdle = 3000;
  let look = 0;
  let lookT = -1;
  let settleT = 0;

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

  const ctx = document.createElement("canvas").getContext("2d");
  const metricCache = new Map();
  // harflarning tepa chizig'i
  function xTop(el) {
    if (metricCache.has(el)) return metricCache.get(el);
    const cs = getComputedStyle(el);
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const m = ctx.measureText("x");
    const fs = parseFloat(cs.fontSize);
    const fA = m.fontBoundingBoxAscent || fs * 0.92;
    const fD = m.fontBoundingBoxDescent || fs * 0.24;
    const rects = el.getClientRects();
    const L = rects.length ? rects[0].height : fs * 1.3;
    const baseline = (L - (fA + fD)) / 2 + fA;
    const v = baseline - (m.actualBoundingBoxAscent || fs * 0.52);
    metricCache.set(el, v);
    return v;
  }
  function boxOf(el) {
    const rs = el.getClientRects();
    return rs.length ? rs[0] : el.getBoundingClientRect();
  }
  function pointOf(el, frac) {
    const r = boxOf(el);
    return { x: r.left + r.width * frac, y: r.top + xTop(el) };
  }
  function fracFor(el) {
    const r = boxOf(el);
    const node = el.firstChild;
    const half = (S * CFG.land.scale) / 2 + 8;
    const spots = [];
    if (node && node.nodeType === 3) {
      const txt = node.textContent;
      const range = document.createRange();
      for (let i = 0; i < txt.length; i++) {
        if (!/[a-z]/i.test(txt[i])) continue;
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const cr = range.getBoundingClientRect();
        const cx = cr.left + cr.width / 2;
        if (cx - half < 4 || cx + half > innerWidth - 4) continue;
        spots.push((cx - r.left) / Math.max(r.width, 1));
      }
    }
    return spots.length ? spots[Math.floor(Math.random() * spots.length)] : 0.5;
  }
  function otherPerch() {
    if (!perch) return perches[0];
    return perches[(perches.indexOf(perch) + 1) % perches.length];
  }

  function startLanding(el) {
    perch = el;
    perchFrac = fracFor(el);
    const end = pointOf(el, perchFrac);
    const dist = Math.hypot(end.x - pos.x, end.y - pos.y);
    land = { sx: pos.x, sy: pos.y, k: 0, dur: clamp(dist / 820, 0.6, 1.25), lift: 30 + dist * 0.12 };
    mode = "landing";
  }
  function takeOff() {
    if (mode === "perched") {
      vel.x = facing * 160;
      vel.y = -380;
      upUntil = performance.now() + 160;
    }
    flapping = 1;
    flapT = 0.8;
    mode = "flying";
    land = null;
  }
  function settle() {
    mode = "perched";
    land = null;
    settleT = 1;
    nextIdle = 3000 + Math.random() * 3000;
    foldUntil = performance.now() + CFG.foldMs;
  }

  // reja qo'shilganda burgut uchib, boshqa so'zga qo'nadi
  function onNewPlan() {
    if (reduce) {
      perch = otherPerch();
      perchFrac = fracFor(perch);
      return;
    }
    const next = otherPerch();
    showUntil = 0;
    takeOff();
    cruiseUntil = performance.now() + CFG.cruiseMs;
    setTimeout(() => startLanding(next), CFG.cruiseMs);
  }

  const list = document.getElementById("item-list");
  const isEmpty = () => !!list && list.children.length === 0;

  // reja yo'q paytda burgut sahifa bo'ylab aylanib uchib yuradi
  const wander = { x: 0, y: 0, next: 0 };
  let showUntil = 0;
  let scream = 0;
  function pickWander(now) {
    wander.x = 60 + Math.random() * Math.max(innerWidth - 120, 1);
    wander.y = 70 + Math.random() * Math.max(innerHeight - 160, 1);
    wander.next = now + 2200 + Math.random() * 1800;
  }
  function startWander() {
    if (window.eagleSound) window.eagleSound.auto();
    if (reduce) return;
    takeOff();
    pickWander(performance.now());
  }

  if (list) {
    new MutationObserver((muts) => {
      if (muts.some((m) => m.addedNodes.length)) {
        if (window.eagleSound) window.eagleSound.stopAuto();
        onNewPlan();
      }
      else if (isEmpty()) startWander();
    }).observe(list, { childList: true });
  }

  NAMES.forEach((n) =>
    IM[n].addEventListener("click", () => {
      const snd = window.eagleSound;
      const now = performance.now();
      if (isEmpty()) {
        if (snd) snd.toggle();
        return pickWander(now);
      }
      if (mode === "perched") upUntil = now + 160;
      flapping = 1;
      flapT = 0.8;
      // ovoz davomida butun ekran bo'ylab uchadi, qayta bosilsa qo'nadi
      if (showUntil > now) {
        showUntil = 0;
        if (snd) snd.stop();
        startLanding(otherPerch());
        return;
      }
      if (snd) snd.play();
      showUntil = now + (snd ? snd.duration : 10.8) * 1000;
      takeOff();
      pickWander(now);
    })
  );

  addEventListener("resize", () => {
    measure();
    metricCache.clear();
  });
  if (document.fonts) document.fonts.ready.then(() => metricCache.clear());

  function frame(now) {
    const dt = Math.min((now - lastT) / 1000, 0.05);
    lastT = now;
    t += dt;
    const lvl = window.eagleSound ? window.eagleSound.level() : 0;
    scream = Math.max(lvl, scream * Math.pow(0.02, dt));

    if (reduce) {
      if (!perch) {
        perch = perches[0];
        perchFrac = fracFor(perch);
      }
      const p = pointOf(perch, perchFrac);
      pos.x = p.x;
      pos.y = p.y;
      mode = "perched";
    } else if (mode === "flying" && showUntil && now >= showUntil && !isEmpty()) {
      showUntil = 0;
      startLanding(otherPerch());
    } else if (mode === "flying" && (isEmpty() || showUntil > now)) {
      if (now > wander.next || Math.hypot(wander.x - pos.x, wander.y - pos.y) < 40) pickWander(now);
      vel.x += ((wander.x - pos.x) * 2.2 - vel.x * 1.6) * dt;
      vel.y += ((wander.y - pos.y) * 2.2 - vel.y * 1.6) * dt;
      pos.x += vel.x * dt;
      pos.y += vel.y * dt;
    } else if (mode === "flying") {
      const narrow = innerWidth < 700;
      const tx = innerWidth * (narrow ? 0.62 : 0.72) + Math.sin(t * 0.55) * (narrow ? 50 : 140);
      const ty = innerHeight * 0.22 + Math.sin(t * 0.9) * 30;
      vel.x += ((tx - pos.x) * 6 - vel.x * 2.6) * dt;
      vel.y += ((ty - pos.y) * 6 - vel.y * 2.6) * dt;
      pos.x += vel.x * dt;
      pos.y += vel.y * dt;
      if (now > cruiseUntil + 2000) startLanding(otherPerch());
    } else if (mode === "landing" && land) {
      land.k = Math.min(land.k + dt / land.dur, 1);
      const e = ease(land.k);
      const end = pointOf(perch, perchFrac);
      const cx = (land.sx + end.x) / 2;
      const cy = Math.min(land.sy, end.y) - land.lift;
      const u = 1 - e;
      const nx = u * u * land.sx + 2 * u * e * cx + e * e * end.x;
      const ny = u * u * land.sy + 2 * u * e * cy + e * e * end.y;
      vel.x = (nx - pos.x) / Math.max(dt, 0.001);
      vel.y = (ny - pos.y) / Math.max(dt, 0.001);
      pos.x = nx;
      pos.y = ny;
      if (land.k >= 1) settle();
    } else if (mode === "perched" && perch) {
      const p = pointOf(perch, perchFrac);
      pos.x = p.x;
      pos.y = p.y;
      vel.x = vel.y = 0;
      nextIdle -= dt * 1000;
      if (nextIdle <= 0) {
        lookT = 0;
        nextIdle = 3500 + Math.random() * 4000;
      }
    }

    if (vel.x > 40) facing = 1;
    else if (vel.x < -40) facing = -1;

    if (lookT >= 0) {
      lookT += dt / 0.5;
      look = Math.sin(Math.min(lookT, 1) * Math.PI);
      if (lookT >= 0.5 && lookT - dt / 0.5 < 0.5 && mode === "perched") facing *= -1;
      if (lookT >= 1) lookT = -1;
    }
    settleT = Math.max(0, settleT - dt * 2.2);

    // uchish → qanot yoyish → qanot tepada → tik turish
    if (reduce) target = "stand";
    else if (mode === "perched") target = now < foldUntil ? "up" : "stand";
    else if (mode === "landing" && land) target = land.k > CFG.touch ? "up" : land.k > CFG.poseSwitch ? "land" : "fly";
    else target = now < upUntil ? "up" : "fly";
    const kf = reduce ? 1 : 1 - Math.pow(0.000002, dt);
    NAMES.forEach((n) => (W8[n] = lerp(W8[n], n === target ? 1 : 0, kf)));

    if (mode === "flying") {
      flapT -= dt;
      if (flapT <= 0) {
        flapping = flapping ? 0 : 1;
        flapT = flapping ? 0.9 + Math.random() * 0.5 : 1.6 + Math.random() * 1.6;
      }
      if (vel.y < -260) flapping = 1;
      if (scream > 0.25) flapping = 1;
    } else if (mode === "landing") flapping = land && land.k > CFG.poseSwitch ? 0 : flapping;
    else flapping = 0;
    flapPhase += dt * Math.PI * 2 * (flapping ? 2.6 * (1 + scream * 1.4) : 0);
    const flap = flapping ? Math.sin(flapPhase) : 0;

    const bank = clamp(vel.y * 0.03, -14, 14);
    const fdir = facing * CFG.fly.dir;
    const head = scream * (8 + Math.sin(t * 22) * 4);
    IM.fly.style.transform = `scale(${fdir * (1 - Math.abs(flap) * 0.04) * (1 + scream * 0.08)},${(1 + flap * 0.18) * (1 + scream * 0.08)}) rotate(${(bank - head) * fdir}deg) translateY(${Math.cos(flapPhase) * S * 0.015}px)`;
    const ldir = facing * CFG.land.dir;
    IM.land.style.transform = `scale(${ldir},1) rotate(${mode === "landing" ? clamp(-vel.x * 0.01 * facing, -8, 8) : 0}deg)`;
    const sink = Math.sin(settleT * Math.PI) * 0.07;
    IM.up.style.transform = `scale(${facing * CFG.up.dir},${1 - sink})`;
    const sdir = facing * CFG.stand.dir;
    const breathe = Math.sin(t * 1.8) * 0.012;
    IM.stand.style.transform = `scale(${sdir * (1 + breathe * 0.5)},${1 + breathe}) rotate(${look * -3 * sdir}deg)`;
    NAMES.forEach((n) => (IM[n].style.opacity = W8[n].toFixed(3)));

    bird.style.transform = `translate(${pos.x}px,${pos.y}px)`;
    requestAnimationFrame(frame);
  }

  let booted = false;
  function boot() {
    if (booted) return;
    booted = true;
    measure();
    bird.classList.add("ready");
    if (reduce) {
      perch = perches[0];
      perchFrac = fracFor(perch);
    } else {
      setTimeout(() => {
        if (isEmpty()) return startWander();
        flapping = 1;
        flapT = 1;
        startLanding(perches[0]);
      }, 500);
    }
    requestAnimationFrame((n) => {
      lastT = n;
      requestAnimationFrame(frame);
    });
  }
  const imgs = NAMES.map((n) => IM[n]);
  const ready = (im) => im.complete && im.naturalWidth;
  if (imgs.every(ready)) boot();
  else {
    let n = 0;
    const go = () => {
      if (++n >= imgs.length) boot();
    };
    imgs.forEach((im) => (ready(im) ? go() : im.addEventListener("load", go, { once: true })));
    setTimeout(boot, 2500);
  }
})();
