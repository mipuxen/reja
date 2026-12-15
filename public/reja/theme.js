// qorong'i rejim: tanlov localStorage da saqlanadi
(function () {
  const btn = document.getElementById("theme-toggle");

  function apply(theme) {
    document.body.classList.toggle("dark", theme === "dark");
    btn.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  let theme = "light";
  try {
    theme = localStorage.getItem("reja-theme") || "light";
  } catch (e) {}
  apply(theme);

  btn.addEventListener("click", function () {
    theme = document.body.classList.contains("dark") ? "light" : "dark";
    apply(theme);
    try {
      localStorage.setItem("reja-theme", theme);
    } catch (e) {}
  });
})();
