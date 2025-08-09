/*
 * footer.js
 * يحتوي هذا الملف على الوظائف الديناميكية لتذييل الصفحة.
 */

// ✅ إضافة "export" لجعل الدالة قابلة للاستيراد
export function updateClock() {
  const clockElement = document.getElementById('clock');
  if (!clockElement) return;
  
  const now = new Date();
  const options = {
    timeZone: 'Asia/Riyadh',
    hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit'
  };
  clockElement.textContent = now.toLocaleTimeString('en-GB', options);
}

// ✅ إضافة "export" لجعل الدالة قابلة للاستيراد
export function updateCopyrightYear() {
    const yearElement = document.getElementById('current-year');
    if(yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// ❌ تم حذف التشغيل التلقائي من هنا، لأن app.js سيقوم به
// updateClock();
// updateCopyrightYear();
// setInterval(updateClock, 1000);