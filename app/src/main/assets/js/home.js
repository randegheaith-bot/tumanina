/*
 * الصفحة الرئيسية
 * بطاقة أذكار الوقت الحالي، الوصول السريع، وقائمة كل الأقسام.
 */

function home() {
  const h = new Date().getHours(),
    m = h >= 3 && h < 14,
    c = C[m ? 0 : 1],
    d = done(c),
    pr = d / c.d.length;
  app.innerHTML = `<header class="hello"><div><small style="color:var(--acc);font-weight:700;font-size:14px">طُمأنينة</small><h1>السلام عليكم</h1><p>${hijri || new Date().toLocaleDateString("ar-EG", { weekday: "long", day: "numeric", month: "long" })}</p></div></header>
 <section class="hero">
  <svg class="art" viewBox="0 0 300 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="#e0a96d" stroke-width=".8" opacity=".55">${[0, 1, 2, 3, 4].map((i) => `<circle cx="${m ? 250 : 240}" cy="${m ? 150 : 30}" r="${30 + i * 26}"/>`).join("")}</g>${m ? '<circle cx="250" cy="150" r="22" fill="#f0c08a" opacity=".9"/>' : '<circle cx="240" cy="30" r="14" fill="#f4ead2"/><circle cx="246" cy="26" r="12" fill="#3a1b4b"/>'}</svg>
  <div><small>${m ? "وقت الصباح" : "وقت المساء"}</small><h2>${c.n}</h2><p>${d === c.d.length ? "أتممتها اليوم، تقبّل الله" : d ? `بقي ${ar(c.d.length - d)} ذكراً` : `${ar(c.d.length)} ذكراً`}</p><button class="cta" data-go="${c.id}">${d ? "تابع" : "ابدأ الآن"}</button></div>
  <div class="ring">${ringSvg(pr, 48, 8, "rgba(255,255,255,.15)", "#e0a96d")}<b>${ar(Math.round(pr * 100))}٪</b></div>
 </section>
 <div class="quick">${C.slice(0, 6)
   .map(
     (x) =>
       `<button data-go="${x.id}"><span>${ico(IC[x.id])}</span>${x.n.replace("أذكار ", "")}</button>`,
   )
   .join("")}</div>
 <div class="sec">جميع الأذكار</div>
 <div class="list">${C.map((x) => {
   const dd = done(x);
   return `<button class="li" data-go="${x.id}"><span class="ic">${ico(IC[x.id])}</span><span class="t"><b>${x.n}</b><small>${x.s} · ${ar(x.d.length)} ذكر</small></span><span class="mini">${ringSvg(dd / x.d.length, 13, 4, "var(--line)", "var(--acc)")}</span><span class="ch">${ico(CHEV)}</span></button>`;
 }).join("")}</div>
 <p class="foot">المصدر: حصن المسلم وصحيح الأذكار · يُحفظ تقدّمك على هذا الجهاز ويبدأ من جديد كل يوم</p>`;
  window.scrollTo(0, 0);
  app.onclick = (e) => {
    const t = e.target.closest("[data-go]");
    if (t) location.hash = t.dataset.go;
  };
}
