/**
 * Calvary Baptist Church — Interactions
 */
(function () {
  'use strict';

  function initHeaderScroll() {
    const header = document.getElementById('site-header');
    if (!header) return;

    function onScroll() {
      header.classList.toggle('header--scrolled', window.scrollY > 20);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initMobileMenu() {
    document.addEventListener('click', function (e) {
      const toggle = e.target.closest('#menu-toggle');
      const mobileNav = document.getElementById('mobile-nav');

      if (toggle && mobileNav) {
        const isOpen = mobileNav.classList.toggle('mobile-nav--open');
        toggle.classList.toggle('menu-toggle--open', isOpen);
        toggle.setAttribute('aria-expanded', isOpen);
        toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
        mobileNav.setAttribute('aria-hidden', !isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
        return;
      }

      if (mobileNav && mobileNav.classList.contains('mobile-nav--open')) {
        const link = e.target.closest('.mobile-nav a');
        if (link) {
          mobileNav.classList.remove('mobile-nav--open');
          const btn = document.getElementById('menu-toggle');
          if (btn) {
            btn.classList.remove('menu-toggle--open');
            btn.setAttribute('aria-expanded', 'false');
          }
          document.body.style.overflow = '';
        }
      }
    });
  }

  function initDropdowns() {
    document.addEventListener('click', function (e) {
      const toggle = e.target.closest('.nav__dropdown-toggle');
      const dropdown = e.target.closest('[data-dropdown]');

      document.querySelectorAll('[data-dropdown]').forEach(function (d) {
        if (d !== dropdown) {
          d.classList.remove('nav__dropdown--open');
          const btn = d.querySelector('.nav__dropdown-toggle');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }
      });

      if (toggle && dropdown) {
        e.preventDefault();
        const isOpen = dropdown.classList.toggle('nav__dropdown--open');
        toggle.setAttribute('aria-expanded', isOpen);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        document.querySelectorAll('[data-dropdown]').forEach(function (d) {
          d.classList.remove('nav__dropdown--open');
        });
      }
    });
  }

  function initAnnouncement() {
    document.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-dismiss-announcement]');
      if (btn) {
        const bar = document.getElementById('announcement');
        if (bar) {
          bar.hidden = true;
          try {
            sessionStorage.setItem('cbc-announcement-dismissed', '1');
          } catch (_) {}
        }
      }
    });

    try {
      if (sessionStorage.getItem('cbc-announcement-dismissed')) {
        const bar = document.getElementById('announcement');
        if (bar) bar.hidden = true;
      }
    } catch (_) {}
  }

  function initAccordions() {
    document.querySelectorAll('.accordion').forEach(function (accordion) {
      accordion.querySelectorAll('.accordion__trigger').forEach(function (trigger) {
        trigger.addEventListener('click', function () {
          const item = trigger.closest('.accordion__item');
          const isOpen = item.classList.contains('accordion__item--open');

          accordion.querySelectorAll('.accordion__item').forEach(function (i) {
            i.classList.remove('accordion__item--open');
            i.querySelector('.accordion__trigger').setAttribute('aria-expanded', 'false');
          });

          if (!isOpen) {
            item.classList.add('accordion__item--open');
            trigger.setAttribute('aria-expanded', 'true');
          }
        });
      });
    });
  }

  function initMinistryCards() {
    document.querySelectorAll('[data-ministry-card]').forEach(function (card) {
      card.addEventListener('click', function () {
        card.classList.toggle('ministry-card--expanded');
        const expand = card.querySelector('.ministry-card__expand');
        if (expand) {
          expand.textContent = card.classList.contains('ministry-card--expanded')
            ? 'Show less'
            : 'Read more';
        }
      });

      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.click();
        }
      });
    });
  }

  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length || !('IntersectionObserver' in window)) {
      els.forEach(function (el) {
        el.classList.add('reveal--visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    els.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const success = document.getElementById('form-success');
      if (success) {
        success.hidden = false;
        form.reset();
        success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  function initVbsForm() {
    const form = document.getElementById('vbs-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const success = document.getElementById('vbs-success');
      if (success) {
        success.hidden = false;
        form.reset();
      }
    });
  }

  function initAll() {
    initHeaderScroll();
    initMobileMenu();
    initDropdowns();
    initAnnouncement();
    initAccordions();
    initMinistryCards();
    initReveal();
    initContactForm();
    initVbsForm();
  }

  document.addEventListener('DOMContentLoaded', initAll);
})();
