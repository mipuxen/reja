const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function animateBars() {
  document.querySelectorAll(".left3_inline").forEach((bar, i) => {
    const width = getComputedStyle(bar).width;
    bar.animate([{ width: "0px" }, { width }], {
      duration: 1200,
      delay: 300 + i * 120,
      easing: "cubic-bezier(.2,.8,.2,1)",
      fill: "backwards",
    });
  });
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
    ".upper_left, .upper_right, .bottom_text, .bottom_text2, .container, .left1, .left2, .left3, .left4, .left5"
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
