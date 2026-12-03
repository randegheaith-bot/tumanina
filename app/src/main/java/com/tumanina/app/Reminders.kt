package com.tumanina.app

import android.app.AlarmManager
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.os.Build
import org.json.JSONArray
import org.json.JSONObject
import java.util.Calendar

/**
 * التذكيرات: أذكار الصباح والمساء والنوم وقراءة الكهف يوم الجمعة.
 * كل تذكير يُحفظ في SharedPreferences (مفعّل؟ الساعة، الدقيقة)،
 * ويُجدول بمنبّه AlarmManager يتكرر كل يوم (أو كل جمعة).
 */
object Reminders {

    const val CHANNEL = "adhkar"
    private const val PREFS = "reminders"

    /** تعريف تذكير: المعرّف، الصفحة التي يفتحها، العنوان، النص، الوقت الافتراضي، ويوم الجمعة فقط؟ */
    data class Def(
        val id: String,
        val go: String,
        val title: String,
        val body: String,
        val hour: Int,
        val minute: Int,
        val on: Boolean,
        val fridayOnly: Boolean = false,
    )

    val DEFS = listOf(
        Def("morning", "morning", "أذكار الصباح", "أصبحنا وأصبح الملك لله — حان وقت أذكار الصباح", 6, 30, true),
        Def("evening", "evening", "أذكار المساء", "أمسينا وأمسى الملك لله — حان وقت أذكار المساء", 17, 0, true),
        Def("sleep", "sleep", "أذكار النوم", "باسمك ربي وضعت جنبي — لا تنسَ أذكار النوم", 22, 30, false),
        Def("friday", "", "يوم الجمعة", "أكثروا من الصلاة على النبي ﷺ يوم الجمعة", 10, 0, false, fridayOnly = true),
    )

    private fun prefs(c: Context) = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE)

    fun isOn(c: Context, d: Def) = prefs(c).getBoolean(d.id + ".on", d.on)
    fun hour(c: Context, d: Def) = prefs(c).getInt(d.id + ".h", d.hour)
    fun minute(c: Context, d: Def) = prefs(c).getInt(d.id + ".m", d.minute)

    /** حالة كل التذكيرات بصيغة JSON لصفحة الإعدادات */
    fun toJson(c: Context): String {
        val arr = JSONArray()
        for (d in DEFS) arr.put(
            JSONObject()
                .put("id", d.id)
                .put("title", d.title)
                .put("on", isOn(c, d))
                .put("h", hour(c, d))
                .put("m", minute(c, d))
                .put("friday", d.fridayOnly)
        )
        return arr.toString()
    }

    fun set(c: Context, id: String, on: Boolean, h: Int, m: Int) {
        val d = DEFS.firstOrNull { it.id == id } ?: return
        prefs(c).edit()
            .putBoolean(d.id + ".on", on)
            .putInt(d.id + ".h", h.coerceIn(0, 23))
            .putInt(d.id + ".m", m.coerceIn(0, 59))
            .apply()
        schedule(c, d)
    }

    /** يجدول (أو يلغي) كل التذكيرات — عند فتح التطبيق وبعد إعادة تشغيل الجوال */
    fun scheduleAll(c: Context) = DEFS.forEach { schedule(c, it) }

    private fun pending(c: Context, d: Def): PendingIntent {
        val i = Intent(c, ReminderReceiver::class.java).putExtra("id", d.id)
        return PendingIntent.getBroadcast(
            c, d.id.hashCode(), i,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
    }

    fun schedule(c: Context, d: Def) {
        val am = c.getSystemService(Context.ALARM_SERVICE) as AlarmManager
        val pi = pending(c, d)
        am.cancel(pi)
        if (!isOn(c, d)) return

        val t = Calendar.getInstance().apply {
            set(Calendar.HOUR_OF_DAY, hour(c, d))
            set(Calendar.MINUTE, minute(c, d))
            set(Calendar.SECOND, 0)
            set(Calendar.MILLISECOND, 0)
        }
        val now = System.currentTimeMillis()
        if (d.fridayOnly) {
            while (t.get(Calendar.DAY_OF_WEEK) != Calendar.FRIDAY || t.timeInMillis <= now)
                t.add(Calendar.DAY_OF_MONTH, 1)
        } else if (t.timeInMillis <= now) {
            t.add(Calendar.DAY_OF_MONTH, 1)
        }

        // منبّه دقيق إن سمح النظام، وإلا منبّه قريب من الوقت (قد يتأخر دقائق قليلة)
        val exact = Build.VERSION.SDK_INT < Build.VERSION_CODES.S || am.canScheduleExactAlarms()
        if (exact) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t.timeInMillis, pi)
        else am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t.timeInMillis, pi)
    }

    fun createChannel(c: Context) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val ch = NotificationChannel(CHANNEL, "تذكير الأذكار", NotificationManager.IMPORTANCE_DEFAULT)
            ch.description = "تذكير بأذكار الصباح والمساء والنوم"
            c.getSystemService(NotificationManager::class.java).createNotificationChannel(ch)
        }
    }

    fun show(c: Context, d: Def) {
        createChannel(c)
        val open = Intent(c, MainActivity::class.java)
            .putExtra("go", d.go)
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP)
        val pi = PendingIntent.getActivity(
            c, d.id.hashCode(), open,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        val b = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) Notification.Builder(c, CHANNEL)
        else @Suppress("DEPRECATION") Notification.Builder(c)
        val n = b.setSmallIcon(R.drawable.ic_notify)
            .setContentTitle(d.title)
            .setContentText(d.body)
            .setStyle(Notification.BigTextStyle().bigText(d.body))
            .setContentIntent(pi)
            .setAutoCancel(true)
            .build()
        val nm = c.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        try {
            nm.notify(d.id.hashCode(), n)
        } catch (e: SecurityException) {
            // لم يسمح المستخدم بالإشعارات
        }
    }
}

/** يستقبل المنبّه: يعرض الإشعار ثم يجدول موعد الغد */
class ReminderReceiver : BroadcastReceiver() {
    override fun onReceive(c: Context, i: Intent) {
        val d = Reminders.DEFS.firstOrNull { it.id == i.getStringExtra("id") } ?: return
        if (Reminders.isOn(c, d)) Reminders.show(c, d)
        Reminders.schedule(c, d)
    }
}

/** بعد إعادة تشغيل الجوال أو تغيير الوقت تُمسح المنبّهات، فنعيد جدولتها */
class BootReceiver : BroadcastReceiver() {
    override fun onReceive(c: Context, i: Intent) = Reminders.scheduleAll(c)
}
