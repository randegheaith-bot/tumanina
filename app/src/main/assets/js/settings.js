/*
 * الإعدادات
 * حجم الخط، المظهر الفاتح والداكن، الاهتزاز، التذكيرات، ومسح التقدّم.
 */

// التذكيرات: في تطبيق أندرويد تُحفظ وتُجدول عبر window.TumaninaNative (ملف Reminders.kt).
// في المتصفح تُحفظ الاختيارات فقط للمعاينة، ولا تصل إشعارات.
const NAT = window.TumaninaNative;
const REM0 = [
  { id: "morning", title: "أذكار الصباح", on: true, h: 6, m: 30 },
  { id: "evening", title: "أذكار المساء", on: true, h: 17, m: 0 },
  { id: "sleep", title: "أذكار النوم", on: false, h: 22, m: 30 },
  { id: "friday", title: "الصلاة على النبي ﷺ", on: false, h: 10, m: 0, friday: true },
];
const getRem = () => {
  try {
    const r = JSON.parse(NAT ? NAT.getReminders() : localStorage.getItem("tm_rem"));
    if (Array.isArray(r)) return REM0.map((d) => ({ ...d, ...r.find((x) => x.id === d.id), title: d.title }));
  } catch (e) {}
  return REM0.map((d) => ({ ...d }));
};
const setRem = (x) => {
  if (NAT) NAT.setReminder(x.id, x.on, x.h, x.m);
  else
    try {
      localStorage.setItem("tm_rem", JSON.stringify(getRem().map((d) => (d.id === x.id ? x : d))));
    } catch (e) {}
};
const hhmm = (x) => `${String(x.h).padStart(2, "0")}:${String(x.m).padStart(2, "0")}`;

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
 <div class="sec rem-h"><span>التذكيرات</span></div>
 <div class="list">
 ${getRem()
   .map(
     (x) => `<div class="row rem"><span class="rt"><b>${x.title}</b><small>${x.friday ? "كل يوم جمعة" : "كل يوم"}</small></span>
   <div class="b"><input type="time" data-rem="${x.id}" value="${hhmm(x)}" ${x.on ? "" : "disabled"} aria-label="وقت ${x.title}" />
   <button data-ron="${x.id}" class="sw ${x.on ? "on" : ""}" aria-pressed="${x.on}">${x.on ? "مفعّل" : "متوقف"}</button></div></div>`,
   )
   .join("")}
 ${NAT ? `<div class="row"><span>${NAT.allowed() ? "جرّب شكل الإشعار" : "الإشعارات غير مسموحة — فعّلها من إعدادات الجوال"}</span><div class="b"><button id="rTest">تجربة</button></div></div>` : ""}
 </div>
 ${NAT ? "" : '<p class="foot" style="margin-top:10px">الإشعارات تصل في تطبيق أندرويد فقط؛ هنا تُحفظ الاختيارات للمعاينة.</p>'}
 <div class="list prev">سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ</div>
 <p class="foot">طُمأنينة · الإصدار ١٫٢</p></div>`;
  };
  r();
  window.scrollTo(0, 0);
  // تغيير وقت التذكير
  app.onchange = (e) => {
    const t = e.target.closest("[data-rem]");
    if (!t || !t.value) return;
    const x = getRem().find((d) => d.id === t.dataset.rem),
      [h, m] = t.value.split(":").map(Number);
    setRem({ ...x, h, m });
    toast(`سيصلك التذكير الساعة ${t.value}`);
  };
  app.onclick = (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.ron) {
      const x = getRem().find((d) => d.id === t.dataset.ron);
      x.on = !x.on;
      setRem(x);
      toast(x.on ? `تم تفعيل تذكير ${x.title}` : `تم إيقاف تذكير ${x.title}`);
      return r();
    }
    if (t.id === "rTest") {
      NAT.test();
      return toast("أُرسل إشعار تجريبي");
    }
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
