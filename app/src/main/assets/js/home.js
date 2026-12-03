/*
 * الصفحة الرئيسية
 * التاريخ الهجري (وتنبيه الأيام البيض)، بطاقة أذكار الوقت الحالي، ومربعات الأقسام.
 */

// مربعات الصفحة الرئيسية: الصورة من مجلد images/tiles والوجهة عند الضغط
const TILES = [
  { go: "morning", img: "morning", n: "أذكار الصباح" },
  { go: "evening", img: "evening", n: "أذكار المساء" },
  { go: "tasbih", img: "tasbih", n: "المسبحة الإلكترونية" },
  { go: "wake", img: "wake", n: "أذكار الاستيقاظ" },
  { go: "sleep", img: "sleep", n: "أذكار النوم" },
  { go: "out", img: "out", n: "دخول وخروج المنزل" },
  { go: "prayer", img: "prayer", n: "أذكار بعد الصلاة" },
  { go: "wudu", img: "wudu", n: "أذكار الوضوء" },
  { go: "adhan", img: "adhan", n: "أذكار الأذان" },
  { go: "distress", img: "distress", n: "الهمّ والكرب" },
  { go: "more", img: "book", n: "أذكار متنوعة" },
  { go: "progress", img: "progress", n: "متابعة التقدم" },
];

function home() {
  const h = new Date().getHours(),
    m = h >= 3 && h < 14,
    c = C.find((x) => x.id === (m ? "morning" : "evening")),
    d = done(c),
    pr = d / c.d.length;
  const greg = new Date().toLocaleDateString("ar-EG", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/></svg>';

  app.innerHTML = `
  <header class="today">
    <div class="dt">
      <b>${hijri || greg}</b>
      ${hijri ? `<span>${greg}</span>` : ""}
    </div>
    ${isWhiteDay() ? `<span class="white">${MOON}<span>الأيام البيض<small>يُسنّ صيامها</small></span></span>` : ""}
  </header>

  <section class="hero">
    <img class="hero-ic" src="images/tiles/${m ? "morning" : "evening"}.png" alt="">
    <div class="hero-t">
      <small>${m ? "وقت الصباح" : "وقت المساء"}</small>
      <h2>${c.n}</h2>
      <p>${d === c.d.length ? "أتممتها اليوم، تقبّل الله منك" : d ? `بقي ${ar(c.d.length - d)} من ${ar(c.d.length)} ذكراً` : `${ar(c.d.length)} ذكراً`}</p>
      <div class="hbar"><i style="width:${pr * 100}%"></i></div>
    </div>
    <button class="cta" data-go="${c.id}">${d === c.d.length ? "مراجعة" : d ? "تابع" : "ابدأ"}</button>
  </section>

  <button class="bk-card" data-go="book">
    <img src="images/tiles/book.png" alt="">
    <span class="t"><small>كتاب كامل</small><b>صحيح الأذكار</b><span>${ar(C.filter((x) => x.book).length)} باباً من الأذكار الصحيحة</span></span>
    <span class="ch">${ico(CHEV)}</span>
  </button>

  <div class="sec"><span>الأقسام</span></div>
  <div class="tiles">
    ${TILES.map((t) => {
      const cat = C.find((x) => x.id === t.go),
        full = cat && done(cat) === cat.d.length;
      return `<button class="tile" data-go="${t.go}">
        <span class="sq"><img src="images/tiles/${t.img}.png" alt="">${full ? '<i class="ok">✓</i>' : ""}</span>
        <b>${t.n}</b>
      </button>`;
    }).join("")}
  </div>
  <p class="foot">المصدر: حصن المسلم وصحيح الأذكار</p>`;

  window.scrollTo(0, 0);
  app.onclick = (e) => {
    const t = e.target.closest("[data-go]");
    if (t) location.hash = t.dataset.go;
  };
}
