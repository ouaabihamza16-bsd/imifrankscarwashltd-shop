/* IMI Frank's Carwash - mobile menu, smooth scroll, modals */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Mobile menu ---------- */
  var toggle = document.getElementById('menu-toggle');
  var menu = document.getElementById('mobile-menu');
  var iconOpen = toggle ? toggle.querySelector('[data-icon-open]') : null;
  var iconClose = toggle ? toggle.querySelector('[data-icon-close]') : null;

  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.hidden = !open;
    if (iconOpen) iconOpen.classList.toggle('hidden', open);
    if (iconClose) iconClose.classList.toggle('hidden', !open);
  }

  function menuIsOpen() {
    return toggle && toggle.getAttribute('aria-expanded') === 'true';
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setMenu(!menuIsOpen());
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuIsOpen()) {
        setMenu(false);
        toggle.focus();
      }
    });

    var desktop = window.matchMedia('(min-width: 768px)');
    var onBreakpoint = function (e) {
      if (e.matches) setMenu(false);
    };
    if (desktop.addEventListener) {
      desktop.addEventListener('change', onBreakpoint);
    } else if (desktop.addListener) {
      desktop.addListener(onBreakpoint);
    }
  }

  /* ---------- Smooth scroll for in-page links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      var id = link.getAttribute('href').slice(1);
      if (!id) return;
      var target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      if (menuIsOpen()) setMenu(false);

      target.scrollIntoView({
        behavior: reduceMotion.matches ? 'auto' : 'smooth',
        block: 'start'
      });

      if (!target.hasAttribute('tabindex')) {
        target.setAttribute('tabindex', '-1');
      }
      target.focus({ preventScroll: true });

      if (window.history && window.history.pushState) {
        window.history.pushState(null, '', '#' + id);
      }
    });
  });

  /* ---------- Privacy and Terms modals ---------- */
  var lastTrigger = null;

  document.querySelectorAll('[data-open-modal]').forEach(function (button) {
    button.addEventListener('click', function () {
      var dialog = document.getElementById(button.getAttribute('data-open-modal'));
      if (!dialog) return;
      lastTrigger = button;
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    });
  });

  document.querySelectorAll('dialog').forEach(function (dialog) {
    function closeDialog() {
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
        if (lastTrigger) lastTrigger.focus();
      }
    }

    dialog.querySelectorAll('[data-close-modal]').forEach(function (button) {
      button.addEventListener('click', closeDialog);
    });

    /* Clicking the dimmed backdrop closes the dialog */
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) closeDialog();
    });

    /* Esc closes natively; return focus to the button that opened it */
    dialog.addEventListener('close', function () {
      if (lastTrigger) lastTrigger.focus();
    });
  });

  /* ---------- Footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
