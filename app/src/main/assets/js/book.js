/*
 * كتاب «صحيح الأذكار»
 * فهرس أبواب الكتاب الـ٩٩ بترتيبه، مع بحث في العناوين والنصوص. كل باب يُفتح في صفحة القراءة.
 */

let bookQ = "", // نص البحث الأخير
  bookY = 0; // موضع التمرير عند العودة من باب

// يحذف التشكيل ويوحّد الهمزات ليعمل البحث بلا تشكيل
const plain = (s) =>
  s
    .replace(/[ً-ٰٟۖ-ۭ]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه");

function book() {
  const BK = C.filter((x) => x.book);
  app.innerHTML = `<div class="set">
  <div class="ph"><button class="rb" data-go="" aria-label="رجوع">${ico('<path d="m9 6 6 6-6 6"/>')}</button><h1>صحيح الأذكار</h1></div>
  <p class="bk-by">جمع وحيد بن عبد السلام بالي — ${ar(BK.length)} باباً</p>
  <label class="bk-q">${ico('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>')}<input id="q" type="search" placeholder="ابحث: النوم، السفر، المطر…" value="${bookQ.replace(/"/g, "&quot;")}" /></label>
  <div class="list" id="bl">
    ${BK.map((x) => {
      const dd = done(x),
        full = dd === x.d.length;
      return `<button class="li" data-go="${x.id}" data-k="${plain(x.n + " " + x.d.map((y) => y.t).join(" "))}">
          <span class="ic bk-no">${ar(x.no)}</span>
          <span class="t"><b>${x.n}</b><small>${countWord(x.d.length)}</small></span>
          ${full ? '<span class="chk">✓</span>' : ""}
          <span class="ch">${ico(CHEV)}</span>
        </button>`;
    }).join("")}
    <p class="bk-none" id="none" hidden>لا توجد نتائج</p>
  </div>
  <p class="foot">المصدر: كتاب «صحيح الأذكار» — شبكة الألوكة</p></div>`;

  const q = document.getElementById("q");
  const filter = () => {
    bookQ = q.value;
    const k = plain(q.value.trim());
    let n = 0;
    document.querySelectorAll("#bl .li").forEach((b) => {
      const ok = !k || b.dataset.k.includes(k);
      b.hidden = !ok;
      n += ok;
    });
    document.getElementById("none").hidden = n > 0;
  };
  q.addEventListener("input", filter);
  filter();
  window.scrollTo(0, bookY);
  app.onclick = (e) => {
    const t = e.target.closest("[data-go]");
    if (!t) return;
    if (t.dataset.go) bookY = window.scrollY;
    else bookY = 0;
    location.hash = t.dataset.go;
  };
}
