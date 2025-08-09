// js/app.js

// --- [١] استيراد جميع الوحدات ---
import { Navigation } from './navigation.js';
// ✅ استيراد وظائف التذييل بشكل صحيح
import { updateClock, updateCopyrightYear } from './footer.js'; 
import { initThemeToggle } from './theme-switcher.js';
import { initBackToTop } from './back-to-top.js';
import { loadComponent } from './component-loader.js';


// --- [٢] نقطة الدخول الرئيسية للتطبيق ---
document.addEventListener('DOMContentLoaded', () => {
  
  // تهيئة الوظائف التي لا تعتمد على تحميل مكونات
  initBackToTop();

  // تحميل المكونات الرئيسية مثل شريط التنقل والتذييل
  Promise.all([
    loadComponent('footer-container', 'includes/footer.html'),
    loadComponent('navbar-container', 'includes/navbar.html'),
    loadComponent('floating-icons-container', 'includes/floating-icons.html'),
  ]).then(() => {
    console.log('All components successfully loaded.');
    
    // --- [٣] تهيئة الوظائف بعد تحميل المكونات ---
    
    // تهيئة شريط التنقل
    const mainNavigation = new Navigation();
    mainNavigation.init();

        // ==========================================================
    // ▼▼▼ أضف الكود الجديد هنا ▼▼▼
    // ==========================================================
    // هذا الكود يحل مشكلة تداخل المحتوى مع الشريط الثابت
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      const navbarHeight = navbar.offsetHeight;
      document.body.style.paddingTop = `${navbarHeight}px`;
    }
    // ==========================================================
    // ▲▲▲ نهاية الكود الجديد ▲▲▲
    // ==========================================================


    // تهيئة زر تبديل الوضع
    initThemeToggle();
    
    // ✅ أفضل مكان: تشغيل وظائف التذييل بعد ضمان تحميله
    updateCopyrightYear();
    updateClock();
    setInterval(updateClock, 1000); // إعادة تشغيل عداد الساعة
    
  }).catch(error => {
    console.error('Error loading one or more components:', error);
  });
});