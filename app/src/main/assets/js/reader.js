/*
 * صفحة قراءة الأذكار
 * صفحة لكل ذكر تُسحب جانبياً، مع زر العدّ الدائري والانتقال التلقائي.
 */

function reader(c) {
  const p = (st.p[c.id] = st.p[c.id] || c.d.map(() => 0));
  let cur = Math.max(
    0,
    p.findIndex((v, i) => v < c.d[i].c),
  );
  if (done(c) === c.d.length) cur = 0;
  const N = c.d.length;
  // مفتاح الذكر في المفضلة: "قسم|رقم"
  const keyOf = (i) => c.d[i].k || `${c.id}|${i}`;
  const isFav = (i) => st.fav.includes(keyOf(i));
  if (!N) {
    app.innerHTML = `<div class="rd"><div class="rh"><button class="rb" data-go="" aria-label="رجوع">${ico('<path d="m9 6 6 6-6 6"/>')}</button><h3>${c.n}</h3><span style="width:44px"></span></div>
    <div class="fin" style="margin:auto">لا توجد أذكار مفضلة بعد<br><small style="font-size:16px;color:var(--mute)">اضغط ♡ على أي ذكر لإضافته هنا</small></div></div>`;
    app.onclick = (e) => {
      if (e.target.closest("[data-go]")) location.hash = "";
    };
    return;
  }
  app.innerHTML = `<div class="rd">
 <div class="rh"><button class="rb" data-go="" aria-label="رجوع">${ico('<path d="m9 6 6 6-6 6"/>')}</button><h3>${c.n}</h3><button class="rb" id="rs" aria-label="إعادة">${ico('<path d="M4 4v6h6"/><path d="M4 10a8 8 0 1 1 2 6"/>')}</button></div>
 <div class="steps" id="steps"></div>
 <div class="sl" id="sl">${c.d.map((x, i) => `<section class="pg" id="p${i}"><div class="pc"><span class="no">${ar(i + 1)} / ${ar(N)}</span><button class="fv ${isFav(i) ? "on" : ""}" data-f="${i}" aria-label="المفضلة">${ico(IC.fav)}</button>${x.from ? `<div class="from">${x.from}</div>` : ""}<div class="tx">${x.t}</div>${x.n ? `<div class="nt">${x.n}</div>` : ""}</div></section>`).join("")}
 <section class="pg" id="p${N}"><div class="fin">تقبّل الله منك<br><small style="font-size:16px;color:var(--mute)">أتممت ${c.n}</small></div></section></div>
 <div class="ctl"><button class="rb" id="nx" aria-label="التالي">${ico('<path d="m15 6-6 6 6 6"/>')}</button>
 <button class="big" id="big"></button>
 <button class="rb" id="pv" aria-label="السابق">${ico('<path d="m9 6 6 6-6 6"/>')}</button></div></div>`;
  const sl = document.getElementById("sl"),
    big = document.getElementById("big");
  const paint = () => {
    document.getElementById("steps").innerHTML = c.d
      .map((x, i) => `<i class="${p[i] >= x.c ? "d" : i === cur ? "c" : ""}"></i>`)
      .join("");
    for (let i = 0; i < N; i++)
      document.getElementById("p" + i).classList.toggle("done", p[i] >= c.d[i].c);
    if (cur >= N) {
      big.style.visibility = "hidden";
      return;
    }
    big.style.visibility = "visible";
    const x = c.d[cur],
      ok = p[cur] >= x.c;
    big.classList.toggle("ok", ok);
    big.innerHTML = `${ringSvg(Math.min(p[cur] / x.c, 1), 48, 4, "rgba(255,255,255,.18)", ok ? "#0e3b31" : "#d4b06a")}<b>${ok ? "✓" : ar(x.c - p[cur])}</b><small>${ok ? "تمّ" : x.c > 1 ? "متبقٍّ" : "اضغط"}</small>`;
    save();
  };
  const goTo = (i, sm = true) => {
    cur = Math.max(0, Math.min(N, i));
    document
      .getElementById("p" + cur)
      .scrollIntoView({ behavior: sm ? "smooth" : "auto", inline: "center", block: "nearest" });
    paint();
  };
  let tm;
  sl.addEventListener("scroll", () => {
    clearTimeout(tm);
    tm = setTimeout(() => {
      const i = Math.round(Math.abs(sl.scrollLeft) / sl.clientWidth);
      if (i !== cur) {
        cur = i;
        paint();
      }
    }, 80);
  });
  const count = () => {
    if (cur >= N) return;
    const x = c.d[cur];
    if (p[cur] >= x.c) return goTo(cur + 1);
    p[cur]++;
    buzz(15);
    paint();
    if (p[cur] >= x.c) {
      buzz([30, 40, 30]);
      const i = cur;
      setTimeout(() => {
        if (cur === i) {
          const nx = p.findIndex((v, j) => j > i && v < c.d[j].c);
          goTo(nx > -1 ? nx : done(c) === N ? N : i + 1);
        }
      }, 380);
    }
  };
  app.onclick = (e) => {
    const t = e.target.closest("[data-f],[data-go],#rs,#nx,#pv,#big,.pc");
    if (!t) return;
    // زر القلب: إضافة أو إزالة من المفضلة
    if (t.dataset.f !== undefined) {
      const k = keyOf(+t.dataset.f),
        on = !st.fav.includes(k);
      st.fav = on ? [...st.fav, k] : st.fav.filter((x) => x !== k);
      t.classList.toggle("on", on);
      toast(on ? "أُضيف إلى المفضلة" : "أُزيل من المفضلة");
      save();
      return;
    }
    if (t.dataset.go !== undefined) {
      location.hash = t.dataset.go;
      return;
    }
    if (t.id === "rs") {
      p.fill(0);
      goTo(0);
      toast("تمت إعادة التعيين");
      return;
    }
    if (t.id === "nx") return goTo(cur + 1);
    if (t.id === "pv") return goTo(cur - 1);
    count();
  };
  requestAnimationFrame(() => goTo(cur, false));
}
