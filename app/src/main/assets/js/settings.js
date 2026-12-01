/*
 * الإعدادات
 * حجم الخط، المظهر الفاتح والداكن، الاهتزاز، ومسح التقدّم.
 */

function settings() {
  const r = () => {
    app.innerHTML = `<div class="set"><h1>الإعدادات</h1>
 <div class="list">
 <div class="row"><span>حجم الخط</span><div class="b"><button data-fs="-">أ−</button><button data-fs="+">أ+</button></div></div>
 <div class="row"><span>المظهر</span><div class="b">${[
   ["", "تلقائي"],
   ["light", "فاتح"],
   ["dark", "داكن"],
 ]
   .map(([v, l]) => `<button data-th="${v}" class="${st.th === v ? "on" : ""}">${l}</button>`)
   .join("")}</div></div>
 <div class="row"><span>الاهتزاز</span><div class="b"><button data-vb="1" class="${st.vb ? "on" : ""}">تشغيل</button><button data-vb="0" class="${st.vb ? "" : "on"}">إيقاف</button></div></div>
 <div class="row"><span>مسح تقدّم اليوم</span><div class="b"><button id="rsAll">مسح</button></div></div></div>
 <div class="list prev">سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ</div>
 <p class="foot">طُمأنينة · الإصدار ١٫٠</p></div>`;
  };
  r();
  window.scrollTo(0, 0);
  app.onclick = (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.fs) st.fs = Math.min(40, Math.max(18, st.fs + (t.dataset.fs === "+" ? 2 : -2)));
    if (t.dataset.th !== undefined) st.th = t.dataset.th;
    if (t.dataset.vb !== undefined) st.vb = +t.dataset.vb;
    if (t.id === "rsAll") {
      st.p = {};
      toast("تم مسح تقدّم اليوم");
    }
    save();
    applyUI();
    r();
  };
}
