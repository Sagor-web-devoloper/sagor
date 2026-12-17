/* =========================================================
   MD SAGOR HOSSAIN — FOOTER
   AUTO YEAR & BACK TO TOP
   VERSION 3.0
========================================================= */

(() => {
  'use strict';

  const yearEl = document.getElementById('footer-year');
  const topBtn = document.getElementById('back-to-top');

  // Automatic copyright year
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Back to top
  if (!topBtn || topBtn.dataset.initialized === 'true') {
    return;
  }

  topBtn.dataset.initialized = 'true';

  topBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

})();
