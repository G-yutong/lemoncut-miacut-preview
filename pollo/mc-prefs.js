/* Theme + language for the Pollo build (2026-12-08).
   Black = Mia Cut; white = the same Mia Cut design in the Voltline colours (miacut-light.css). Chinese = the page as written; English = i18n-en.js display layer.
   Choices live in localStorage (mc-theme: dark|light, mc-lang: en|zh); ?theme= and ?lang= set them too.
   Loaded synchronously in <head> at the stylesheet position, so it writes the right stylesheets before first paint. */
(function () {
  var d = document.documentElement, q = new URLSearchParams(location.search);
  function get(k, def) { try { return localStorage.getItem(k) || def; } catch (e) { return def; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var qt = q.get("theme"), ql = q.get("lang");
  if (qt === "light" || qt === "dark" || qt === "system") set("mc-theme", qt);
  if (ql === "en" || ql === "zh") set("mc-lang", ql);
  if (qt || ql) { q.delete("theme"); q.delete("lang"); try { history.replaceState(history.state, "", location.pathname + (q.toString() ? "?" + q : "") + location.hash); } catch (e) {} }
  var themePref = get("mc-theme", "dark");
  var theme = themePref === "system" ? (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark") : themePref === "light" ? "light" : "dark";
  var lang = get("mc-lang", "en") === "zh" ? "zh" : "en";
  window.MC_THEME = theme; window.MC_THEME_PREF = themePref; window.MC_LANG = lang;
  d.lang = lang === "zh" ? "zh-CN" : "en";
  d.classList.add(theme === "light" ? "theme-white" : "theme-black");
  if (theme === "light") d.classList.add("mc-light");
  var css = theme === "light"
    ? ["miacut-colors.css", "miacut-colors-light.css", "miacut.css", "miacut-signature.css", "miacut-light.css"]
    : ["miacut-colors.css", "miacut.css", "miacut-signature.css"];
  var html = '<meta name="color-scheme" content="' + (theme === "light" ? "light" : "dark") + '">';
  css.forEach(function (f) { html += '<link rel="stylesheet" href="./' + f + '">'; });
  html += '<link rel="stylesheet" href="./mc-prefs.css">';
  if (lang === "en") html += '<script src="./i18n-en.js"><\/script>';
  document.write(html);

  window.mcSetPref = function (key, value) { set(key, value); location.reload(); };

  /* Always-visible switch, bottom right. Labels come from CSS so the translation layer leaves them alone. */
  function mount() {
    if (document.getElementById("mc-switch")) return;
    var box = document.createElement("div");
    box.id = "mc-switch";
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Language and theme");
    box.innerHTML =
      '<span class="mc-seg" role="group" aria-label="Language">' +
        '<button type="button" data-k="mc-lang" data-v="zh" class="l-zh" aria-label="Chinese" aria-pressed="' + (lang === "zh") + '"></button>' +
        '<button type="button" data-k="mc-lang" data-v="en" class="l-en" aria-label="English" aria-pressed="' + (lang === "en") + '"></button>' +
      '</span>' +
      '<span class="mc-seg" role="group" aria-label="Theme">' +
        '<button type="button" data-k="mc-theme" data-v="light" class="t-white" aria-label="White theme" aria-pressed="' + (theme === "light") + '"></button>' +
        '<button type="button" data-k="mc-theme" data-v="dark" class="t-black" aria-label="Black theme" aria-pressed="' + (theme === "dark") + '"></button>' +
      '</span>';
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-k]");
      if (b && b.getAttribute("aria-pressed") !== "true") window.mcSetPref(b.dataset.k, b.dataset.v);
    });
    document.body.appendChild(box);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
