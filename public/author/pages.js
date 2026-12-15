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
