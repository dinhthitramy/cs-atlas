// Apply the saved palette before the browser paints the page.
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
let chosenTheme;
try {
 const saved = localStorage.getItem("cs-atlas-theme");
 if (saved === "light" || saved === "dark") chosenTheme = saved;
} catch {}

function applyTheme() {
 const theme = chosenTheme || (systemTheme.matches ? "dark" : "light");
 document.documentElement.dataset.theme = theme;
 document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#101815" : "#f8faf8";
 document.querySelectorAll(".theme-toggle").forEach(button => {
   button.setAttribute("aria-pressed", String(theme === "dark"));
 });
}

applyTheme();
systemTheme.addEventListener("change", applyTheme);
document.addEventListener("DOMContentLoaded", () => {
 applyTheme();
 document.querySelectorAll(".theme-toggle").forEach(button => {
   button.addEventListener("click", () => {
     chosenTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
     try { localStorage.setItem("cs-atlas-theme", chosenTheme); } catch {}
     applyTheme();
   });
 });
});
