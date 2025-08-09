/**
 * Unified Theme Toggle
 * Supports light, gray, dark themes with system preference detection and accessibility
 */

export function initThemeToggle({
  toggleId = 'theme-toggle',
  storageKey = 'theme-preference',
  themes = ['light', 'gray', 'dark'],
  icons = {
    light: '☀',
    gray: '🌗',
    dark: '🌙'
  }
} = {}) {
  const themeToggle = document.getElementById(toggleId);
  if (!themeToggle) return;

  const htmlElement = document.documentElement;

  // حدد الوضع الابتدائي
  const getInitialTheme = () => {
    const saved = localStorage.getItem(storageKey);
    if (saved && themes.includes(saved)) return saved;

    // استخدم تفضيل النظام إذا لم يتم الحفظ
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return systemPrefersDark ? 'dark' : 'light';
  };

  // تطبيق الوضع
  const applyTheme = (theme) => {
    htmlElement.setAttribute('data-theme', theme);
    themeToggle.textContent = icons[theme] || theme;
    themeToggle.setAttribute('aria-pressed', theme === 'dark');
    localStorage.setItem(storageKey, theme);
  };

  // الحصول على الوضع التالي
  const getNextTheme = (current) => {
    const currentIndex = themes.indexOf(current);
    const nextIndex = (currentIndex + 1) % themes.length;
    return themes[nextIndex];
  };

  // إعداد مبدئي
  let currentTheme = getInitialTheme();
  applyTheme(currentTheme);

  // تحديث عند تغيير النظام (في حالة عدم وجود تفضيل محفوظ)
  if (!localStorage.getItem(storageKey)) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      const newTheme = e.matches ? 'dark' : 'light';
      applyTheme(newTheme);
    });
  }

  // حدث النقر
  themeToggle.addEventListener('click', () => {
    currentTheme = getNextTheme(currentTheme);
    applyTheme(currentTheme);
  });

  // الوصول
  themeToggle.setAttribute('role', 'button');
  themeToggle.setAttribute('aria-label', 'تبديل وضع السمة');
}