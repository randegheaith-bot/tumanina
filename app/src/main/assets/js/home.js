/*
 * الصفحة الرئيسية
 * الشعار والعبارة، بطاقة أذكار الوقت الحالي، ومربعات كل الأقسام.
 */

// منظر المساجد الباهت خلف الشعار
const SKYLINE = `<svg class="sky" viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <g fill="currentColor">
    <path d="M20 120V80h10V60l5-10 5 10v20h10v40z"/>
    <path d="M70 120V90a30 30 0 0 1 60 0v30z"/><rect x="97" y="48" width="6" height="14"/>
    <path d="M150 120V40l6-16 6 16v80z"/>
    <path d="M250 120V40l6-16 6 16v80z"/>
    <path d="M175 120V85a31 31 0 0 1 62 0v35z"/><rect x="203" y="40" width="6" height="16"/>
    <path d="M280 120V95a22 22 0 0 1 44 0v25z"/>
    <path d="M340 120V70h8V55l5-10 5 10v15h8v50z"/>
  </g></svg>`;

// غصن الزيتون في زاوية الرأس
const BRANCH = `<svg class="branch" viewBox="0 0 120 120" aria-hidden="true">
  <path d="M110 10C80 30 50 60 20 110" fill="none" stroke="currentColor" stroke-width="2"/>
  <g fill="currentColor">${[
    [96, 22, -40],
    [84, 30, 20],
    [78, 42, -40],
    [64, 50, 20],
    [58, 64, -40],
    [44, 72, 20],
    [40, 86, -40],
  ]
    .map(
      ([x, y, r]) =>
        `<ellipse cx="${x}" cy="${y}" rx="11" ry="4.5" transform="rotate(${r} ${x} ${y})"/>`,
    )
    .join("")}</g></svg>`;

// المربعات: أقسام مميزة أولاً، ثم كل أقسام الأذكار
const tilesList = () => [
  C[0],
  C[1],
  { id: "tasbih", n: "المسبحة الإلكترونية" },
  { id: "fav", n: "الأذكار المفضلة" },
  { id: "progress", n: "متابعة التقدم" },
  ...C.slice(2),
];

function home() {
  const h = new Date().getHours(),
    m = h >= 3 && h < 14,
    c = C[m ? 0 : 1],
    d = done(c),
    pr = d / c.d.length;
  const date =
    hijri ||
    new Date().toLocaleDateString("ar-EG", { weekday: "long", day: "numeric", month: "long" });

  app.innerHTML = `
  <header class="brand">
    ${SKYLINE}${BRANCH}
    <h1>طُمأنينة</h1>
    <div class="flour"></div>
    <p class="tag">ذِكرٌ .. سكينة .. حياة أهدأ</p>
    <p class="date">${date}</p>
  </header>

  <section class="hero">
    <div>
      <small>${m ? "وقت الصباح" : "وقت المساء"}</small>
      <h2>${c.n}</h2>
      <p>${d === c.d.length ? "أتممتها اليوم، تقبّل الله" : d ? `بقي ${ar(c.d.length - d)} ذكراً` : `${ar(c.d.length)} ذكراً`}</p>
      <button class="cta" data-go="${c.id}">${d ? "تابع" : "ابدأ الآن"}</button>
    </div>
    <div class="ring">${ringSvg(pr, 48, 8, "rgba(255,255,255,.15)", "#d4b06a")}<b>${ar(Math.round(pr * 100))}٪</b></div>
  </section>

  <div class="sec">الأقسام</div>
  <div class="tiles">
    ${tilesList()
      .map((x) => {
        const isCat = x.d && x.d.length,
          full = isCat && done(x) === x.d.length;
        return `<button class="tile" data-go="${x.id}">
          <span class="sq">${ico(IC[x.id])}${full ? '<i class="ok">✓</i>' : ""}</span>
          <b>${x.n}</b>
        </button>`;
      })
      .join("")}
  </div>
  <p class="foot">المصدر: حصن المسلم وصحيح الأذكار · يُحفظ تقدّمك على هذا الجهاز</p>`;

  window.scrollTo(0, 0);
  app.onclick = (e) => {
    const t = e.target.closest("[data-go]");
    if (t) location.hash = t.dataset.go;
  };
}
