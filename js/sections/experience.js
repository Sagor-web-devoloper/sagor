/* =========================================================
   MD SAGOR HOSSAIN — PREMIUM EXPERIENCE ENGINE
   Version 8.0
   - Dynamic Experience Timeline
   - Scroll Reveal
   - Optional Number Counter
   - Neon Mouse Glow
   - Responsive Interaction
   - Reduced Motion Support
========================================================= */

(() => {
  'use strict';

  const section = document.getElementById('experience');

  if (!section || section.dataset.initialized === 'true') return;

  section.dataset.initialized = 'true';

  /* =====================================================
     SETTINGS
  ===================================================== */

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const hasIntersectionObserver =
    'IntersectionObserver' in window;

  const canHover = window.matchMedia(
    '(hover: hover) and (pointer: fine)'
  ).matches;


  /* =====================================================
     EXPERIENCE DATA
  ===================================================== */

  const experienceData = [
    {
      number: '01',
      icon: 'fa-brands fa-wordpress',
      title: 'WordPress Website Development',
      type: 'CMS DEVELOPMENT',
      description:
        'Building modern, responsive and user-friendly WordPress websites for different business needs.',
      tags: [
        'WordPress',
        'Website Development',
        'Responsive Design'
      ]
    },
    {
      number: '02',
      icon: 'fa-solid fa-pen-ruler',
      title: 'Elementor Pro Design',
      type: 'WEBSITE DESIGN',
      description:
        'Creating attractive website layouts and customized page designs using Elementor Pro.',
      tags: [
        'Elementor Pro',
        'UI Design',
        'Customization'
      ]
    },
    {
      number: '03',
      icon: 'fa-solid fa-cart-shopping',
      title: 'WooCommerce Projects',
      type: 'E-COMMERCE',
      description:
        'Developing online store experiences with product layouts, shopping features and responsive interfaces.',
      tags: [
        'WooCommerce',
        'E-commerce',
        'Online Store'
      ]
    },
    {
      number: '04',
      icon: 'fa-solid fa-code',
      title: 'Frontend Development',
      type: 'WEB DEVELOPMENT',
      description:
        'Building interactive and responsive web interfaces with modern frontend technologies.',
      tags: [
        'HTML',
        'CSS',
        'JavaScript'
      ]
    },
    {
      number: '05',
      icon: 'fa-solid fa-screwdriver-wrench',
      title: 'Website Customization & Maintenance',
      type: 'WEBSITE MANAGEMENT',
      description:
        'Customizing existing websites and helping maintain their design, functionality and usability.',
      tags: [
        'Customization',
        'Maintenance',
        'Optimization'
      ]
    },
    {
      number: '06',
      icon: 'fa-solid fa-laptop-code',
      title: 'Freelance Client Projects',
      type: 'CLIENT PROJECTS',
      description:
        'Working on freelance website projects and delivering digital solutions based on client requirements.',
      tags: [
        'Fiverr',
        'Freelancer',
        'Upwork'
      ]
    }
  ];


  /* =====================================================
     RENDER EXPERIENCE TIMELINE
  ===================================================== */

  const timeline = document.getElementById(
    'experience-timeline'
  );

  if (timeline && !timeline.dataset.rendered) {

    timeline.innerHTML = experienceData.map(item => `
      <article class="exp-timeline-card">

        <div class="exp-timeline-marker">
          <i class="${item.icon}" aria-hidden="true"></i>
        </div>

        <div class="exp-timeline-content">

          <div class="exp-timeline-meta">

            <span class="exp-timeline-number">
              ${item.number}
            </span>

            <span class="exp-timeline-type">
              ${item.type}
            </span>

          </div>

          <h4>${item.title}</h4>

          <p>${item.description}</p>

          <div class="exp-timeline-tags">
            ${item.tags.map(tag => `
              <span>${tag}</span>
            `).join('')}
          </div>

        </div>

        <span class="exp-timeline-arrow" aria-hidden="true">
          <i class="fa-solid fa-arrow-right"></i>
        </span>

      </article>
    `).join('');

    timeline.dataset.rendered = 'true';
  }


  /* =====================================================
     SCROLL REVEAL
  ===================================================== */

  const revealItems = section.querySelectorAll('.reveal');

  if (hasIntersectionObserver && !reduceMotion) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (!entry.isIntersecting) return;

          entry.target.classList.add('is-visible');

          observer.unobserve(entry.target);

        });

      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -35px 0px'
      }
    );

    revealItems.forEach((item, index) => {

      item.style.transitionDelay =
        `${(index % 3) * 100}ms`;

      revealObserver.observe(item);

    });

  } else {

    revealItems.forEach(item => {
      item.classList.add('is-visible');
    });

  }


  /* =====================================================
     OPTIONAL NUMBER COUNTER
  ===================================================== */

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

      const progress = Math.min(
        (time - startTime) / duration,
        1
      );

      const eased =
        1 - Math.pow(1 - progress, 3);

      element.textContent =
        Math.round(target * eased) + suffix;

      if (progress < 1) {

        requestAnimationFrame(animate);

      } else {

        element.dataset.counted = 'true';

      }
    }

    requestAnimationFrame(animate);
  }

  const counters = section.querySelectorAll('[data-count]');

  if (hasIntersectionObserver && !reduceMotion) {

    const counterObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (!entry.isIntersecting) return;

          countUp(entry.target);

          observer.unobserve(entry.target);

        });

      },
      { threshold: 0.5 }
    );

    counters.forEach(counter => {
      counterObserver.observe(counter);
    });

  } else {

    counters.forEach(countUp);

  }


  /* =====================================================
     NEON MOUSE GLOW
  ===================================================== */

  const glowCards = section.querySelectorAll(
    '.exp-stat-card, ' +
    '.exp-profile-card, ' +
    '.exp-timeline-card, ' +
    '.exp-bottom-cta, ' +
    '.exp-expertise-badge'
  );

  if (canHover && !reduceMotion) {

    glowCards.forEach(card => {

      card.addEventListener('pointermove', event => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);

      }, { passive: true });

    });

  }


  /* =====================================================
     TIMELINE CARD STAGGER
  ===================================================== */

  const timelineCards = section.querySelectorAll(
    '.exp-timeline-card'
  );

  timelineCards.forEach((card, index) => {

    card.style.setProperty(
      '--timeline-index',
      index
    );

  });


  /* =====================================================
     INITIALIZATION COMPLETE
  ===================================================== */

})();
