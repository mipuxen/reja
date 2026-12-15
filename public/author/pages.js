const navButtons = document.querySelectorAll(".right_icons[data-page]");
const pages = document.querySelectorAll(".page");

function openPage(name) {
  if (!document.getElementById(name)) name = "home";
  pages.forEach((page) => page.classList.toggle("active", page.id === name));
  navButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.page === name));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    history.replaceState(null, "", "#" + btn.dataset.page);
    openPage(btn.dataset.page);
  });
});

// portfolio filtr
document.querySelectorAll(".cat").forEach((cat) => {
  cat.addEventListener("click", () => {
    document.querySelectorAll(".cat").forEach((c) => c.classList.toggle("active", c === cat));
    document.querySelectorAll(".work").forEach((work) => {
      work.classList.toggle("hide", cat.dataset.cat !== "all" && work.dataset.cat !== cat.dataset.cat);
    });
  });
});

if (location.hash) openPage(location.hash.slice(1));

// o'ng tugmalar tepadan pastga bittalab otilib chiqadi
(function buttonsIn() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const STEP = 260;
  const items = [document.getElementById("theme-toggle"), ...navButtons].filter(Boolean);
  items.forEach((el, i) => {
    el.animate(
      [
        { opacity: 0, transform: "scale(0)" },
        { opacity: 1, transform: "scale(1.25)", offset: 0.6 },
        { opacity: 1, transform: "scale(1)" },
      ],
      { duration: 480, delay: 200 + i * STEP, easing: "cubic-bezier(.2,.9,.3,1.3)", fill: "backwards" }
    );
    if (!el.dataset.page) return;
    setTimeout(() => el.classList.add("peek"), 200 + i * STEP + 250);
    setTimeout(() => el.classList.remove("peek"), 200 + i * STEP + 250 + STEP);
  });
})();
