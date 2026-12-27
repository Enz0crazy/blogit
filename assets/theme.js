(() => {
  const root = document.documentElement;
  const system = matchMedia("(prefers-color-scheme: dark)");
  try {
    const saved = localStorage.getItem("blogit-theme");
    if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  } catch {}
  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector("#theme");
    function sync() {
      const dark = root.dataset.theme ? root.dataset.theme === "dark" : system.matches;
      button.setAttribute("aria-pressed", String(dark));
      button.title = dark ? "Switch to light theme" : "Switch to dark theme";
    }
    button.onclick = () => {
      const theme = button.getAttribute("aria-pressed") === "true" ? "light" : "dark";
      root.dataset.theme = theme;
      try { localStorage.setItem("blogit-theme", theme); } catch {}
      sync();
    };
    system.addEventListener("change", sync);
    sync();
    button.hidden = false;
  });
})();
