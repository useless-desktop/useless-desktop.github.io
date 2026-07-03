// ============================================
// useless-desktop — Interactive Behaviors
// Theme toggle: localStorage + system preference
// ============================================

(function () {
  'use strict';

  // ===== Theme Toggle =====
  var STORAGE_KEY = 'uds-theme';
  var html = document.documentElement;

  // NOTE: Initial theme application is handled by an inline <script> in
  // <head> (layouts/default.html) that runs BEFORE the CSS link to prevent
  // the "flash of wrong theme" (FOWT). The code below handles toggle
  // interaction and system-preference change listeners only.

  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  window.addEventListener('load', function () {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  });

  function applyTheme(t) {
    html.setAttribute('data-theme', t);
    localStorage.setItem(STORAGE_KEY, t);
  }

  // Wire up the toggle button once DOM is ready
  function initThemeToggle() {
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var current = html.getAttribute('data-theme') || 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initThemeToggle);
  } else {
    initThemeToggle();
  }

  // Listen for system theme changes (only when user hasn't set a preference)
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    if (!localStorage.getItem(STORAGE_KEY)) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });

  // ===== Language Dropdown =====
  var langDropdown = document.getElementById('langDropdown');
  var langBtn = document.getElementById('langBtn');

  if (langBtn && langDropdown) {
    var currentPath = window.location.pathname || '/';
    var isEnglishPath = currentPath.indexOf('/en/') === 0 || currentPath === '/en' || currentPath === '/en/';
    var zhHref = isEnglishPath ? currentPath.replace(/^\/en/, '') || '/' : currentPath;
    var enHref = isEnglishPath ? currentPath : '/en' + currentPath;

    var zhOption = langDropdown.querySelector('.lang-option[data-lang="zh"]');
    var enOption = langDropdown.querySelector('.lang-option[data-lang="en"]');

    if (zhOption) { zhOption.href = zhHref; }
    if (enOption) { enOption.href = enHref; }

    langBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = langDropdown.classList.toggle('open');
      langBtn.setAttribute('aria-expanded', isOpen);
    });

    document.addEventListener('click', function () {
      langDropdown.classList.remove('open');
      langBtn.setAttribute('aria-expanded', false);
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && langDropdown.classList.contains('open')) {
        langDropdown.classList.remove('open');
        langBtn.setAttribute('aria-expanded', false);
        langBtn.focus();
      }
    });
  }

  // --- Mobile Navigation Toggle ---
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('open');
      navToggle.classList.toggle('active', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close on link click (mobile)
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 768) {
          navLinks.classList.remove('open');
          navToggle.classList.remove('active');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) {
        navLinks.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // --- Header Scroll Effect ---
  var header = document.getElementById('siteHeader');

  function onScroll() {
    if (header) {
      if (window.scrollY > 20) {
        header.style.paddingTop = '0.4rem';
        header.style.paddingBottom = '0.4rem';
      } else {
        header.style.paddingTop = '';
        header.style.paddingBottom = '';
      }
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // --- Reveal on Scroll ---
  var revealElements = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window && revealElements.length > 0) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Clear the stagger delay ONCE the reveal transition finishes,
          // so theme toggles later won't re-use the delay and create
          // an unintended cascading stagger effect.
          entry.target.addEventListener('transitionend', function onEnd(e) {
            if (e.propertyName === 'opacity' || e.propertyName === 'transform') {
              entry.target.style.transitionDelay = '';
              entry.target.removeEventListener('transitionend', onEnd);
            }
          });
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(function (el, index) {
      el.style.transitionDelay = (index % 4) * 80 + 'ms';
      observer.observe(el);
    });
  } else {
    // Fallback: show all (no stagger needed since no observer)
    revealElements.forEach(function (el) {
      el.classList.add('revealed');
    });
  }

  // --- Smooth Anchor Scroll ---
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href === '#' || href.length < 2) return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --- Year in footer ---
  var yearEls = document.querySelectorAll('[data-year]');
  yearEls.forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
