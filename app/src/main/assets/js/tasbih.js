/*
 * المسبحة
 * مسبحة من ٣٣ حبة، اختيار الذكر والعدد المطلوب، وعدّاد اليوم والمجموع.
 */

const TS = [
  "سُبْحَانَ اللَّهِ",
  "الْحَمْدُ لِلَّهِ",
  "اللَّهُ أَكْبَرُ",
  "لَا إِلَٰهَ إِلَّا اللَّهُ",
  "أَسْتَغْفِرُ اللَّهَ",
  "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
  "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
  "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ",
];
function tasbih() {
  const R = 150,
    G = 34,
    step = (360 - G) / 32;
  const pos = [...Array(33)].map((_, k) => {
    const a = ((90 + G / 2 + k * step) * Math.PI) / 180;
    return [R * Math.cos(a), R * Math.sin(a)];
  });
  app.innerHTML = `<div class="tb"><h3>المسبحة <button class="rb" id="rs" aria-label="تصفير">${ico('<path d="M4 4v6h6"/><path d="M4 10a8 8 0 1 1 2 6"/>')}</button></h3>
 <div class="pick">${TS.map((w, i) => `<button data-w="${i}" class="${i === st.tw ? "on" : ""}">${w}</button>`).join("")}</div>
 <div class="mb" id="mb" role="button" aria-label="اضغط للتسبيح"><svg viewBox="-190 -180 380 420">
  <defs><radialGradient id="bp" cx=".35" cy=".3"><stop offset="0" stop-color="#4fae8c"/><stop offset=".6" stop-color="#14513f"/><stop offset="1" stop-color="#06241d"/></radialGradient>
  <radialGradient id="bg" cx=".35" cy=".3"><stop offset="0" stop-color="#fff1d6"/><stop offset=".55" stop-color="#d4b06a"/><stop offset="1" stop-color="#94612b"/></radialGradient></defs>
  <circle r="${R}" fill="none" stroke="var(--mute)" stroke-width="1.5" opacity=".5"/>
  <path d="M-12 ${R + 4} L0 ${R + 40} L12 ${R + 4}" fill="none" stroke="var(--mute)" stroke-width="1.5" opacity=".5"/>
  ${pos.map(([x, y], k) => `<circle class="bd" id="b${k}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${k === 10 || k === 21 ? 12 : 10.5}" fill="url(#bp)"/>`).join("")}
  <ellipse cx="0" cy="${R + 52}" rx="11" ry="17" fill="url(#bg)"/>
  <g stroke="#d4b06a" stroke-width="2" stroke-linecap="round">${[-8, -4, 0, 4, 8].map((d) => `<path d="M${d / 2} ${R + 68} Q${d * 1.6} ${R + 92} ${d * 2} ${R + 112}"/>`).join("")}</g>
  <text id="tn" y="8" text-anchor="middle" font-family="IBM Plex Sans Arabic" font-weight="700" font-size="68" fill="var(--ink)"></text>
  <text id="tw" y="52" text-anchor="middle" font-family="Amiri" font-size="22" fill="var(--pri2)"></text>
  <text id="tr" y="-58" text-anchor="middle" font-family="IBM Plex Sans Arabic" font-size="14" fill="var(--mute)"></text>
 </svg></div>
 <div class="tg">${[33, 99, 100, 0].map((v) => `<button data-t="${v}" class="${st.tt === v ? "on" : ""}">${v ? ar(v) : "∞"}</button>`).join("")}</div>
 <div class="stat"><span><b id="sd">${ar(st.td)}</b>اليوم</span><span><b id="sz">${ar(st.tz)}</b>المجموع</span></div></div>`;
  window.scrollTo(0, 0);
  const paint = (hit) => {
    const n = st.tb,
      f = n === 0 ? 0 : n % 33 || 33;
    for (let k = 0; k < 33; k++) {
      const b = document.getElementById("b" + k);
      b.setAttribute("fill", k < f ? "url(#bg)" : "url(#bp)");
      b.classList.remove("hit");
    }
    if (hit && f) {
      const b = document.getElementById("b" + (f - 1));
      void b.getBBox();
      b.classList.add("hit");
    }
    document.getElementById("tn").textContent = ar(n);
    document.getElementById("tw").textContent = TS[st.tw];
    document.getElementById("tr").textContent = st.tt
      ? `من ${ar(st.tt)}`
      : `الدورة ${ar(Math.floor(Math.max(n - 1, 0) / 33) + 1)}`;
    document.getElementById("sd").textContent = ar(st.td);
    document.getElementById("sz").textContent = ar(st.tz);
    save();
  };
  paint();
  app.onclick = (e) => {
    const t = e.target.closest("[data-w],[data-t],#rs,#mb");
    if (!t) return;
    if (t.dataset.w !== undefined) {
      st.tw = +t.dataset.w;
      st.tb = 0;
      save();
      return tasbih();
    }
    if (t.dataset.t !== undefined) {
      st.tt = +t.dataset.t;
      st.tb = 0;
      save();
      return tasbih();
    }
    if (t.id === "rs") {
      st.tb = 0;
      return paint();
    }
    if (st.tt && st.tb >= st.tt) st.tb = 0;
    st.tb++;
    st.tz++;
    st.td++;
    if (st.tt && st.tb === st.tt) {
      buzz([60, 60, 60]);
      toast("اكتمل العدد ✓");
    } else buzz(st.tb % 33 === 0 ? [40, 50, 40] : 12);
    paint(true);
  };
}
