/*
 * التنقّل وتشغيل التطبيق
 * يختار الصفحة حسب الرابط (#morning، #tasbih...) ويشغّل التطبيق. يُحمَّل آخر ملف.
 */

function route() {
  const id = location.hash.slice(1),
    c = C.find((x) => x.id === id);
  tabs(id);
  document.body.classList.toggle("full", !!c);
  if (c) return reader(c);
  if (id === "tasbih") return tasbih();
  if (id === "settings") return settings();
  if (id === "progress") return progress();
  if (id === "more") return more();
  if (id === "book") return book();
  home();
}
addEventListener("hashchange", route);
document.querySelector(".tabs").onclick = (e) => {
  const t = e.target.closest("[data-tab]");
  if (!t) return;
  if (t.dataset.tab) location.hash = t.dataset.tab;
  else {
    history.replaceState(null, "", location.pathname + location.search);
    route();
  }
};
applyUI();
route();
