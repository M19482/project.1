export class Navigation {
  /**
   * Initialize navigation with customizable options
   * @param {Object} options - Configuration options
   * @param {string} [options.navbarSelector='.navbar'] - Selector for the navbar container
   * @param {string} [options.togglerSelector='.hamburger'] - Selector for the mobile menu toggler
   * @param {string} [options.collapseSelector='.nav-links'] - Selector for the mobile menu
   * @param {string} [options.navLinkSelector='.nav-link'] - Selector for navigation links
   * @param {string} [options.dropdownToggleSelector='.dropdown-toggle'] - Selector for dropdown toggles
   * @param {string} [options.activeClass='active'] - Active class for navigation links
   * @param {number} [options.linkTransitionDelay=0.05] - Delay between link animations in seconds
   */
  constructor({
    navbarSelector = '.navbar',
    togglerSelector = '.hamburger',
    collapseSelector = '.nav-links',
    navLinkSelector = '.nav-link',
    dropdownToggleSelector = '.dropdown > a',
    activeClass = 'active',
    linkTransitionDelay = 0.05
  } = {}) {
    this.navbar = document.querySelector(navbarSelector);
    this.toggler = document.querySelector(togglerSelector);
    this.collapse = document.querySelector(collapseSelector);
    this.navLinks = document.querySelectorAll(navLinkSelector);
    this.dropdownToggles = document.querySelectorAll(dropdownToggleSelector);
    this.lastScrollTop = 0;
    this.scrollDelta = 5; // قيمة التحكم في حساسية التمرير
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.activeClass = activeClass;
    this.linkTransitionDelay = linkTransitionDelay;
    this._scrollHandler = null;
    this._scrollTimer = null;

    // Debug: تحقق من العناصر
    if (!this.toggler) {
      console.warn('زر الهامبرغر (.hamburger) غير موجود في الصفحة!');
    }
    if (!this.collapse) {
      console.warn('قائمة الروابط (.nav-links) غير موجودة في الصفحة!');
    }
  }

  /**
   * Initialize all navigation functionality
   */
  init() {
    if (!this.navbar) return;

    // Debug: تحقق من وجود الشريط
    this.navbar.classList.remove('navbar-hide');
    this._setupEventListeners();
    this._setActiveNavLink();
    this._setupLinkTransitions();
  }

  /**
   * Set up all event listeners for the navigation
   * @private
   */
  _setupEventListeners() {
    window.addEventListener('scroll', () => this._handleScroll());
    document.addEventListener('click', (e) => this._handleClickOutside(e));
    this.toggler?.addEventListener('click', () => this._toggleMobileMenu());

    // Enhanced smooth scroll with prefersReducedMotion check
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => this._smoothScroll(e));
    });

    this.dropdownToggles.forEach(toggle => {
      toggle.addEventListener('click', (e) => this._toggleDropdown(e));
    });
  }
/**
   /**
   * Handle scroll events for navbar effects
   * @private
   */
  _handleScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    // ▼▼▼ قمنا بتعريف متغير جديد هنا ليحتوي على ارتفاع الشريط ▼▼▼
    const navbarHeight = this.navbar.offsetHeight; 

    if (Math.abs(scrollTop - this.lastScrollTop) > this.scrollDelta) {
      // ▼▼▼ قمنا بتغيير الرقم 100 إلى المتغير الديناميكي navbarHeight ▼▼▼
      if (scrollTop > this.lastScrollTop && scrollTop > navbarHeight) {
        this.navbar.classList.add('navbar-hide');
      } else {
        this.navbar.classList.remove('navbar-hide');
      }
    }


    // تحديث موضع التمرير الأخير
    // نضعه خارج الشرط ليتم التحديث دائماً بشكل صحيح
    this.lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; 

    // إضافة/إزالة كلاس "scrolled" لتغيير شفافية الشريط عند التمرير
    this.navbar.classList.toggle('scrolled', scrollTop > 50);

    // إذا كانت قائمة الجوال مفتوحة، أغلقها عند التمرير
    if (this.collapse.classList.contains(this.activeClass)) {
      this._closeMobileMenu();
    }
  }
  /**
   * Handle clicks outside the navigation elements
   * @param {Event} e - The click event
   * @private
   */
  _handleClickOutside(e) {
    const target = e.target;

    // 1. أغلق قائمة الهامبرجر إذا كان الضغط خارج الشريط بأكمله
    if (!target.closest('.navbar') && this.collapse?.classList.contains(this.activeClass)) {
      this._closeMobileMenu();
    }

    // 2. أغلق القوائم المنسدلة إذا كان الضغط خارجها
    if (!target.closest('.dropdown')) {
      this._closeAllDropdowns();
    }
  }

  /**
   * Toggle the mobile menu
   * @private
   */
  _toggleMobileMenu() {
    const isOpening = !this.collapse.classList.contains(this.activeClass);
    this.collapse.classList.toggle(this.activeClass, isOpening);
    this.toggler.classList.toggle(this.activeClass, isOpening);
    document.body.classList.toggle('no-scroll', isOpening);
    this.toggler.setAttribute('aria-expanded', isOpening);
    this._dispatchEvent('menuToggle', { isExpanded: isOpening });

    // إعادة تعيين التأخيرات عند فتح القائمة
    if (isOpening) {
      this._setupLinkTransitions();
    }
  }

  /**
   * Close the mobile menu
   * @private
   */
  _closeMobileMenu() {
    this.collapse.classList.remove(this.activeClass);
    this.toggler.classList.remove(this.activeClass);
    document.body.classList.remove('no-scroll');
    this.toggler.setAttribute('aria-expanded', 'false');
    this._dispatchEvent('menuToggle', { isExpanded: false });
  }

  /**
   * Toggle dropdown menu
   * @param {Event} e - The click event
   * @private
   */
  _toggleDropdown(e) {
    e.preventDefault();
    const parent = e.target.closest('.dropdown');
    if (!parent) return;

    const wasOpen = parent.classList.contains('open');

    // أغلق جميع القوائم المنسدلة أولاً
    this._closeAllDropdowns();

    // إذا لم تكن القائمة المفتوحة هي التي تم الضغط عليها، قم بفتحها
    if (!wasOpen) {
      parent.classList.add('open');
    }
  }

  /**
   * Close all dropdown menus
   * @private
   */
  _closeAllDropdowns() {
    document.querySelectorAll('.dropdown.open').forEach(dropdown => {
      dropdown.classList.remove('open');
    });
  }

  /**
   * Set active state for current page nav link
   * @private
   */
  _setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    this.navLinks.forEach(link => {
      const linkPage = link.getAttribute('href').split('/').pop();
      
      if (linkPage === currentPage) {
        link.classList.add(this.activeClass);
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove(this.activeClass);
        link.removeAttribute('aria-current');
      }
    });
  }

  /**
   * Set up transition delays for navigation links
   * @private
   */
  _setupLinkTransitions() {
    this.navLinks.forEach((link, index) => {
      link.style.setProperty('--i', index);
      link.style.setProperty('--delay', `${this.linkTransitionDelay}s`);
    });
  }

  /**
   * Smooth scroll to section
   * @param {Event} e - The click event
   * @private
   */
  _smoothScroll(e) {
    e.preventDefault();
    const targetId = e.currentTarget.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: this.prefersReducedMotion ? 'auto' : 'smooth'
      });
      this._closeMobileMenu();
    }
  }

  /**
   * Dispatch custom event
   * @param {string} name - Event name
   * @param {Object} detail - Event details
   * @private
   */
  _dispatchEvent(name, detail = {}) {
    document.dispatchEvent(new CustomEvent(`navigation:${name}`, { detail }));
  }
}