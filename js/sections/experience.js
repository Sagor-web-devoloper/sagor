/* =====================================================
   EXPERIENCE — INTERACTIVE ENGINE
   Scroll Reveal / Counter / Mouse Glow
===================================================== */

(() => {
  'use strict';

  const section = document.getElementById('experience');

  if (!section || section.dataset.initialized === 'true') return;

  section.dataset.initialized = 'true';

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  /* REVEAL */

  const revealItems = section.querySelectorAll('.reveal');

  if (!reduceMotion && 'IntersectionObserver' in window) {

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -35px 0px'
    });

    revealItems.forEach((item, index) => {
      item.style.transitionDelay = `${(index % 3) * 90}ms`;
      revealObserver.observe(item);
    });

  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  /* COUNTER */

  function countUp(element) {
    if (element.dataset.counted === 'true') return;

    const target = Number(element.dataset.count);
    const suffix = element.dataset.suffix || '';

    if (!Number.isFinite(target)) return;

    if (reduceMotion) {
      element.textContent = target + suffix;
      element.dataset.counted = 'true';
      return;
    }

    const duration = 1400;
    let startTime = null;

    function animate(time) {
      if (startTime === null) startTime = time;

      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      element.textContent = Math.round(target * eased) +
        (progress === 1 ? suffix : '');

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        element.dataset.counted = 'true';
      }
    }

    requestAnimationFrame(animate);
  }

  const counters = section.querySelectorAll('[data-count]');

  if ('IntersectionObserver' in window && !reduceMotion) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        countUp(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
  } else {
    counters.forEach(countUp);
  }

  /* MOUSE FOLLOWING GLOW */

  const cards = section.querySelectorAll(
    '.exp-skill-card, .exp-stat-card, .exp-intro-card'
  );

  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    cards.forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();

        card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        card.style.setProperty('--my', `${event.clientY - rect.top}px`);
      }, { passive: true });
    });
  }

})();
