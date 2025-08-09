// js/component-loader.js (النسخة النهائية)

export async function loadComponent(containerId, filePath) {
  const container = document.getElementById(containerId);
  if (!container) return;

  try {
    const response = await fetch(filePath);
    if (!response.ok) {
      // هذه الرسالة واضحة ولا تسبب مشاكل
      throw new Error(`فشل تحميل الملف: ${filePath}. الحالة: ${response.status}`);
    }
    const data = await response.text();
    container.innerHTML = data;
  } catch (error) {
    // ✨ تعديل نهائي: دمج المتغير "error" داخل النص لحل مشكلة المحرر
    console.error(`فشل تحميل المكون "${containerId}": ${error}`);
    
    // عرض رسالة للمستخدم
    container.innerHTML = '<p class="error">عفواً، فشل تحميل هذا الجزء.</p>';
  }
}