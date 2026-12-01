/*
 * الأساسيات المشتركة
 * الحفظ في الجوال، الأدوات المساعدة، الأيقونات، دوائر التقدّم، والتاريخ الهجري.
 */

const st = (() => {
  try {
    return JSON.parse(localStorage.getItem(K)) || {};
  } catch (e) {
    return {};
  }
})();
const today = new Date().toDateString();
if (st.day !== today) {
  st.day = today;
  st.p = {};
  st.td = 0;
}
st.fs = st.fs || 24;
st.vb = st.vb ?? 1;
st.th = st.th ?? "";
st.tb = st.tb || 0;
st.tz = st.tz || 0;
st.tw = st.tw || 0;
st.tt = st.tt ?? 33;
st.td = st.td || 0;
st.fav = st.fav || []; // الأذكار المفضلة: "قسم|رقم"
st.hist = st.hist || {}; // سجل الأيام لصفحة متابعة التقدم

const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// يحدّث سجل اليوم: عدد الأذكار المكتملة، وهل اكتملت أذكار الصباح والمساء
const logToday = () => {
  if (typeof C === "undefined") return;
  const n = C.reduce((a, c) => a + done(c), 0);
  st.hist[dayKey()] = {
    n,
    m: done(C[0]) === C[0].d.length,
    e: done(C[1]) === C[1].d.length,
    t: st.td,
  };
  const keys = Object.keys(st.hist).sort();
  while (keys.length > 60) delete st.hist[keys.shift()];
};

const save = () => {
  logToday();
  try {
    localStorage.setItem(K, JSON.stringify(st));
  } catch (e) {}
};
const app = document.getElementById("app");
const ar = (n) => n.toLocaleString("ar-EG");
const done = (c) => (st.p[c.id] || []).reduce((a, v, i) => a + (v >= c.d[i].c ? 1 : 0), 0);
const applyUI = () => {
  document.documentElement.style.setProperty("--fs", st.fs + "px");
  if (st.th) document.documentElement.dataset.mode = st.th;
  else delete document.documentElement.dataset.mode;
};
const buzz = (ms) => {
  if (st.vb && navigator.vibrate) {
    try {
      navigator.vibrate(ms);
    } catch (e) {}
  }
};
const toast = (m) => {
  const t = document.getElementById("toast");
  t.textContent = m;
  t.classList.add("on");
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove("on"), 1700);
};
const ico = (p) => `<svg class="i" viewBox="0 0 24 24">${p}</svg>`;
const IC = {
  morning:
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  evening: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  out: '<path d="M14 3H6v18h8M10 12h11m-3-3 3 3-3 3"/>',
  sleep: '<path d="M3 18v-6h18v6M3 15h18M7 12V9h5v3"/><path d="M15 3h4l-4 4h4"/>',
  wake: '<path d="M3 18h18M7 18a5 5 0 0 1 10 0M12 6v3M5 10l1.5 1.5M19 10l-1.5 1.5"/>',
  prayer: '<path d="M4 20h16M6 20v-7a6 6 0 0 1 12 0v7M12 4v3M10 20v-4h4v4"/>',
  adhan: '<path d="M8 21V9l4-5 4 5v12M6 21h12M10 13h4"/>',
  mosque: '<path d="M3 21h18M5 21v-8a7 7 0 0 1 14 0v8M12 3v3M9 21v-5a3 3 0 0 1 6 0v5"/>',
  wudu: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',
  toilet: '<path d="M6 3h12v18H6zM14 12h.01"/>',
  food: '<path d="M3 12h18a9 9 0 0 1-18 0zM8 8c0-2 2-2 2-4M13 8c0-2 2-2 2-4"/>',
  travel: '<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM7 19v2m10-2v2M5 11h14"/>',
  distress: '<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z"/>',
  misc: '<path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
};
// أيقونات إضافية للمربعات في الصفحة الرئيسية
IC.tasbih =
  '<circle cx="12" cy="10" r="6.5"/><circle cx="12" cy="3.5" r="1.4"/><circle cx="5.5" cy="10" r="1.4"/><circle cx="18.5" cy="10" r="1.4"/><circle cx="7.4" cy="5.4" r="1.4"/><circle cx="16.6" cy="5.4" r="1.4"/><path d="M12 16.5v2.5m-2 3 2-3 2 3"/>';
IC.fav = '<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z"/>';
IC.progress = '<path d="M4 20h16M6 16v-3M10 16v-6M14 16v-4M18 16V7M5 10l5-4 4 3 6-5"/>';
IC.misc =
  '<path d="M12 6c-2-1.5-5-2-8-1.5V19c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V4.5C17 4 14 4.5 12 6zM12 6v14.5"/>';
IC.distress =
  '<path d="M8 21v-6l-2-3V6a1.5 1.5 0 0 1 3 0v5M16 21v-6l2-3V6a1.5 1.5 0 0 0-3 0v5M9 11l1 2M15 11l-1 2"/>';

const CHEV = '<path d="m15 6-6 6 6 6"/>';
const ringSvg = (p, r, w, bg, fg) => {
  const L = 2 * Math.PI * r,
    s = r + w;
  return `<svg viewBox="0 0 ${2 * s} ${2 * s}"><circle cx="${s}" cy="${s}" r="${r}" fill="none" stroke="${bg}" stroke-width="${w}"/><circle cx="${s}" cy="${s}" r="${r}" fill="none" stroke="${fg}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${L * (1 - p)}"/></svg>`;
};
let hijri = "";
try {
  hijri = new Intl.DateTimeFormat("ar-SA-u-ca-islamic", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
} catch (e) {}

// قسم المفضلة يُبنى من الأذكار التي اختارها المستخدم
function favCat() {
  const d = st.fav
    .map((k) => {
      const [cid, i] = k.split("|"),
        c = C.find((x) => x.id === cid);
      return c && c.d[+i] ? { ...c.d[+i], k, from: c.n } : null;
    })
    .filter(Boolean);
  if (!st.p.fav || st.p.fav.length !== d.length) st.p.fav = d.map(() => 0);
  return { id: "fav", n: "الأذكار المفضلة", s: "ما اخترته", d };
}

function tabs(id) {
  ["home", "tasbih", "settings"].forEach((t) =>
    document
      .getElementById("t-" + t)
      .classList.toggle(
        "on",
        (id || "home") === t ||
          (t === "home" && (C.some((c) => c.id === id) || id === "fav" || id === "progress")),
      ),
  );
}
