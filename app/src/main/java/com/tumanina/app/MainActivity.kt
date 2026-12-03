package com.tumanina.app

import android.Manifest
import android.annotation.SuppressLint
import android.app.Activity
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Color
import android.os.Build
import android.os.Bundle
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient

/**
 * الشاشة الوحيدة في التطبيق: تعرض واجهة الأذكار (ملف assets/index.html)
 * داخل WebView بملء الشاشة، وتربط صفحة الإعدادات بنظام التذكيرات.
 */
class MainActivity : Activity() {

    private lateinit var web: WebView

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // لون شريط الحالة وشريط التنقّل بلون التطبيق
        window.statusBarColor = Color.parseColor("#0E3B31")
        window.navigationBarColor = Color.parseColor("#0E3B31")

        web = WebView(this).apply {
            settings.javaScriptEnabled = true      // تشغيل العدّاد والمسبحة
            settings.domStorageEnabled = true      // حفظ التقدّم والإعدادات
            settings.allowFileAccess = true
            settings.textZoom = 100                // لا يتأثر بحجم خط النظام
            setBackgroundColor(Color.parseColor("#F8F3E8"))
            webChromeClient = WebChromeClient()
            webViewClient = object : WebViewClient() {
                // أي رابط خارجي لا يُفتح داخل التطبيق
                override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest) =
                    !request.url.toString().startsWith("file:///android_asset/")
            }
            // الجسر بين صفحة الإعدادات (JavaScript) والتذكيرات
            addJavascriptInterface(Bridge(), "TumaninaNative")
        }
        setContentView(web)

        // تجهيز التذكيرات وجدولتها، وطلب إذن الإشعارات أول مرة (أندرويد 13+)
        Reminders.createChannel(this)
        Reminders.scheduleAll(this)
        val p = getSharedPreferences("reminders", MODE_PRIVATE)
        if (!p.getBoolean("asked", false)) {
            p.edit().putBoolean("asked", true).apply()
            askNotifications()
        }

        if (savedInstanceState != null) web.restoreState(savedInstanceState)
        else web.loadUrl("file:///android_asset/index.html" + hashFrom(intent))
    }

    // عند الضغط على إشعار والتطبيق مفتوح: ننتقل إلى الصفحة المطلوبة
    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        val go = intent.getStringExtra("go") ?: return
        web.evaluateJavascript("location.hash='$go'", null)
    }

    private fun hashFrom(i: Intent?): String {
        val go = i?.getStringExtra("go") ?: return ""
        return if (go.matches(Regex("[a-z0-9]+"))) "#$go" else ""
    }

    private fun askNotifications() {
        if (Build.VERSION.SDK_INT >= 33 &&
            checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED
        ) requestPermissions(arrayOf(Manifest.permission.POST_NOTIFICATIONS), 1)
    }

    private fun notificationsAllowed() =
        Build.VERSION.SDK_INT < 33 ||
            checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED

    /** دوال تستدعيها صفحة الإعدادات عبر window.TumaninaNative */
    inner class Bridge {
        @JavascriptInterface
        fun getReminders(): String = Reminders.toJson(this@MainActivity)

        @JavascriptInterface
        fun setReminder(id: String, on: Boolean, h: Int, m: Int) {
            Reminders.set(this@MainActivity, id, on, h, m)
            if (on) runOnUiThread { askNotifications() }
        }

        @JavascriptInterface
        fun allowed(): Boolean = notificationsAllowed()

        @JavascriptInterface
        fun test() = Reminders.show(this@MainActivity, Reminders.DEFS[0])
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        web.saveState(outState)
    }

    // زر الرجوع في الجوال: يرجع داخل التطبيق أولاً، ثم يغلقه
    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        if (web.canGoBack()) web.goBack() else super.onBackPressed()
    }
}
