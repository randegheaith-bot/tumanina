package com.tumanina.app

import android.annotation.SuppressLint
import android.app.Activity
import android.graphics.Color
import android.os.Bundle
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient

/**
 * الشاشة الوحيدة في التطبيق: تعرض واجهة الأذكار (ملف assets/index.html)
 * داخل WebView بملء الشاشة.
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
        }
        setContentView(web)

        if (savedInstanceState != null) web.restoreState(savedInstanceState)
        else web.loadUrl("file:///android_asset/index.html")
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
