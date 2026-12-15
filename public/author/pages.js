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

// o'ng tugmalar: home'da agentlar tugagach, sekin bittalab chiqadi
(function buttonsIn() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const STEP = 420;
  const all = [document.getElementById("theme-toggle"), ...navButtons].filter(Boolean);
  all.forEach((el) => (el.style.opacity = 0));

  let started = false;
  function start() {
    if (started) return;
    started = true;
    // bosilgan menyu birinchi chiqadi
    const active = all.find((el) => el.classList.contains("active"));
    const items = active ? [active, ...all.filter((el) => el !== active)] : all;
    items.forEach((el, i) => {
      setTimeout(() => {
        el.style.opacity = "";
        el.animate(
          [
            { opacity: 0, transform: "scale(0)" },
            { opacity: 1, transform: "scale(1.3)", offset: 0.6 },
            { opacity: 1, transform: "scale(1)" },
          ],
          { duration: 650, easing: "cubic-bezier(.2,.9,.3,1.3)" }
        );
        if (!el.dataset.page) return;
        setTimeout(() => el.classList.add("peek"), 300);
        setTimeout(() => el.classList.remove("peek"), 300 + STEP);
      }, i * STEP);
    });
  }

  if (document.getElementById("home").classList.contains("active")) {
    document.addEventListener("agents:done", start);
    setTimeout(start, 9000);
  } else {
    window.addEventListener("load", () => setTimeout(start, 200));
  }
})();
