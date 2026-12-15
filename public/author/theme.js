// qorong'u rejim: tanlov localStorage da saqlanadi
(function () {
  const btn = document.getElementById("theme-toggle");

  function apply(theme) {
    document.body.classList.toggle("dark", theme === "dark");
    btn.title = theme === "dark" ? "Light mode" : "Dark mode";
  }

  let theme = "light";
  try {
    theme = localStorage.getItem("author-theme") || "light";
  } catch (e) {}
  apply(theme);

  btn.addEventListener("click", function () {
    theme = document.body.classList.contains("dark") ? "light" : "dark";
    apply(theme);
    try {
      localStorage.setItem("author-theme", theme);
    } catch (e) {}
  });
})();
