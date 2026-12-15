const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function animateBars() {
  const values = document.querySelectorAll(".left3_value");
  document.querySelectorAll(".left3_inline").forEach((bar, i) => {
    const width = getComputedStyle(bar).width;
    const delay = 300 + i * 120;
    bar.animate([{ width: "0px" }, { width }], {
      duration: 1200,
      delay,
      easing: "cubic-bezier(.2,.8,.2,1)",
      fill: "backwards",
    });
    if (values[i]) countUp(values[i], 1200, delay);
  });
}

// foiz 0 dan qiymatgacha sanaydi
function countUp(el, duration, delay) {
  const target = parseInt(el.textContent, 10);
  if (isNaN(target)) return;
  const suffix = el.textContent.trim().replace(/^\d+/, "");
  el.textContent = "0" + suffix;
  setTimeout(() => {
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, delay);
}

function floatShapes() {
  const shapes = document.querySelectorAll(
    ".upper_middle .circle, .upper_middle .circle2, .upper_middle .circle3, .upper_middle .circle4, .upper_middle .square, .upper_middle .square2, .upper_middle .triangle"
  );
  shapes.forEach((shape, i) => {
    const y = 8 + (i % 3) * 4;
    const turn = shape.className.includes("circle") ? 0 : 25;
    shape.animate(
      [
        { transform: "translateY(0) rotate(0deg)" },
        { transform: `translateY(-${y}px) rotate(${turn}deg)` },
        { transform: "translateY(0) rotate(0deg)" },
      ],
      { duration: 3000 + i * 400, iterations: Infinity, easing: "ease-in-out" }
    );
  });
}

function revealOnScroll() {
  const items = document.querySelectorAll(
    ".left1, .left2, .left3, .left4, .left5"
  );
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = el.classList.contains("container")
          ? [...el.parentNode.children].indexOf(el) * 120
          : 0;
        el.animate(
          [
            { opacity: 0, transform: "translateY(30px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          { duration: 700, delay, easing: "ease-out", fill: "backwards" }
        );
        observer.unobserve(el);
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((el) => observer.observe(el));
}

function hoverLift() {
  document.querySelectorAll(".container, .icon, .right_icon, .right_icons, .btn").forEach((el) => {
    el.style.transition = "transform .25s ease, box-shadow .25s ease";
    el.addEventListener("mouseenter", () => {
      el.style.transform = "translateY(-4px)";
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  hoverLift();
  if (reduceMotion) return;
  animateBars();
  floatShapes();
  revealOnScroll();
});
