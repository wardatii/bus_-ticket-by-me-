// Simple dark / light theme toggle shared across pages
(function () {
  const THEME_KEY = "busgo-theme";

  function applyTheme(theme) {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      // ignore storage errors
    }

    // Update label / icon where present (main navbar)
    const label = document.getElementById("themeLabel");
    const iconElems = document.querySelectorAll(".theme-toggle i");
    const isDark = theme === "dark";

    iconElems.forEach((icon) => {
      icon.classList.toggle("bi-moon-stars", !isDark);
      icon.classList.toggle("bi-sun", isDark);
    });

    if (label) {
      label.textContent = isDark ? "Light" : "Dark";
    }
  }

  function getStoredTheme() {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch (e) {
      return null;
    }
  }

  // Initial theme: stored value or prefers-color-scheme
  const stored = getStoredTheme();
  const prefersDark = window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initial = stored || (prefersDark ? "dark" : "light");
  applyTheme(initial);

  // Hook up toggle buttons
  document.addEventListener("DOMContentLoaded", () => {
    const toggles = document.querySelectorAll(".theme-toggle");
    toggles.forEach((btn) => {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        const next = current === "light" ? "dark" : "light";
        applyTheme(next);
      });
    });
  });
})();


