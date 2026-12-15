const navButtons = document.querySelectorAll(".right_icons[data-page]");
const pages = document.querySelectorAll(".page");

function openPage(name) {
  if (!document.getElementById(name)) name = "home";
  pages.forEach((page) => page.classList.toggle("active", page.id === name));
  navButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.page === name));
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (name !== "home") popIn(document.getElementById(name));
}

// bo'lim elementlari tepadan pastga ketma-ket otilib chiqadi
const POP_ITEMS =
  ".sec_title, .sec_desc, .plan, .review, .dots, .tl_item, .categories, .work:not(.hide), .post, .form_box label, .send_btn, .info_card, .map";

function popIn(page) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const items = [...page.querySelectorAll(POP_ITEMS), document.querySelector(".copyright")].filter(Boolean);
  items.sort((a, b) => {
    const ra = a.getBoundingClientRect();
    const rb = b.getBoundingClientRect();
    return ra.top - rb.top || ra.left - rb.left;
  });
  items.forEach((el, i) => {
    el.animate(
      [
        { opacity: 0, transform: "scale(0.4) translateY(30px)" },
        { opacity: 1, transform: "scale(1.06) translateY(-4px)", offset: 0.7 },
        { opacity: 1, transform: "none" },
      ],
      { duration: 420, delay: i * 55, easing: "cubic-bezier(.2,.9,.3,1.2)", fill: "backwards" }
    );
  });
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
