/*
 * متابعة التقدم
 * أيام المواظبة المتتالية، أذكار آخر ٧ أيام، ومجموع التسبيح.
 */

function progress() {
  save(); // يسجّل يوم اليوم قبل العرض
  const days = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return { d, h: st.hist[dayKey(d)] || { n: 0, m: false, e: false, t: 0 } };
  });
  const max = Math.max(1, ...days.map((x) => x.h.n));

  // أيام متتالية فيها ذكر واحد على الأقل
  let streak = 0;
  for (let i = 0; ; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const h = st.hist[dayKey(d)];
    if (h && h.n > 0) streak++;
    else if (i > 0 || !h) break;
    if (i > 365) break;
  }
  const dn = (d) => d.toLocaleDateString("ar-EG", { weekday: "short" });

  app.innerHTML = `<div class="set">
  <h1>متابعة التقدم</h1>
  <div class="kpis">
    <div><b>${ar(streak)}</b><span>أيام متتالية</span></div>
    <div><b>${ar(st.hist[dayKey()]?.n || 0)}</b><span>ذكراً اليوم</span></div>
    <div><b>${ar(st.tz)}</b><span>مجموع التسبيح</span></div>
  </div>

  <div class="list chart">
    <div class="ct">الأذكار المكتملة في آخر ٧ أيام</div>
    <div class="bars">
      ${days
        .map(
          ({ d, h }) => `<div class="bar">
            <em>${h.n ? ar(h.n) : ""}</em>
            <i style="height:${(h.n / max) * 100}%"></i>
            <span>${dn(d)}</span>
            <small>${h.m ? "☀" : "·"}${h.e ? "☾" : "·"}</small>
          </div>`,
        )
        .join("")}
    </div>
    <p class="foot" style="margin:10px 0 0">☀ أتممت أذكار الصباح · ☾ أتممت أذكار المساء</p>
  </div>
  </div>`;
  window.scrollTo(0, 0);
  app.onclick = null;
}
