// Loaded in <head> without defer, so the theme is set before first paint.
(() => {
  const root = document.documentElement;
  const valid = t => t === "lavender" || t === "night";
  let t = null;
  try { t = localStorage.getItem("bh.theme"); } catch (e) {}
  const q = new URLSearchParams(location.search).get("theme");
  if (valid(q)) t = q;
  if (!valid(t)) t = matchMedia("(prefers-color-scheme: dark)").matches ? "night" : "lavender";
  root.dataset.theme = t;

  document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("theme");
    const label = () => btn.setAttribute("aria-label", root.dataset.theme === "night" ? "Switch to day" : "Switch to night");
    label();
    btn.hidden = false;
    btn.addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "night" ? "lavender" : "night";
      try { localStorage.setItem("bh.theme", root.dataset.theme); } catch (e) {}
      label();
    });
  });
})();
