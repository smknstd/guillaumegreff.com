/**
 * main.js
 * Minimal page — no framework, vanilla JS only.
 */

(function () {
  'use strict';

  /* ── Prevent scroll restoration on reload ── */
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  /* ── Image fade-in on load ── */
  function animateImage() {
    const img = document.querySelector('.scene__bg');
    if (!img) return;

    img.style.opacity = '0';
    img.style.transition = 'opacity 0.9s ease';

    function reveal() {
      img.style.opacity = '1';
    }

    if (img.complete) {
      reveal();
    } else {
      img.addEventListener('load', reveal);
    }
  }

  /* ── Init ── */
  document.addEventListener('DOMContentLoaded', function () {
    animateImage();
  });

}());
