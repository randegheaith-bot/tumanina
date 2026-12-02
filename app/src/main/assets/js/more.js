/*
 * أذكار متنوعة
 * قائمة بقية الأذكار: المسجد، الخلاء، الطعام واللباس، السفر، وأدعية متفرقة.
 */

// صيغة العدد بالعربية: ذكر واحد، ذكران، ٣ أذكار، ١١ ذكراً
const countWord = (n) =>
  n === 1 ? "ذكر واحد" : n === 2 ? "ذكران" : n <= 10 ? `${ar(n)} أذكار` : `${ar(n)} ذكراً`;

const MORE = ["mosque", "toilet", "food", "travel", "misc"];

function more() {
  app.innerHTML = `<div class="set">
  <div class="ph"><button class="rb" data-go="" aria-label="رجوع">${ico('<path d="m9 6 6 6-6 6"/>')}</button><h1>أذكار متنوعة</h1></div>
  <div class="list">
    ${MORE.map((id) => C.find((x) => x.id === id))
      .filter(Boolean)
      .map((x) => {
        const dd = done(x),
          full = dd === x.d.length;
        return `<button class="li" data-go="${x.id}">
          <span class="ic">${ico(IC[x.id])}</span>
          <span class="t"><b>${x.n}</b><small>${x.s} — ${countWord(x.d.length)}</small></span>
          ${full ? '<span class="chk">✓</span>' : ""}
          <span class="ch">${ico(CHEV)}</span>
        </button>`;
      })
      .join("")}
  </div></div>`;
  window.scrollTo(0, 0);
  app.onclick = (e) => {
    const t = e.target.closest("[data-go]");
    if (t) location.hash = t.dataset.go;
  };
}
