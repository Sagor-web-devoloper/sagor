/* =========================================================
   MD SAGOR HOSSAIN — PREMIUM HERO INTERACTIONS
   File: js/sections/hero.js
========================================================= */

(() => {
  'use strict';

  const heroVisual = document.querySelector('.hero-visual');

  if (!heroVisual || heroVisual.dataset.heroReady === 'true') return;

  heroVisual.dataset.heroReady = 'true';

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const isTouchDevice = window.matchMedia(
    '(hover: none), (pointer: coarse)'
  ).matches;

  /* =====================================================
     01. TYPING ANIMATION
  ===================================================== */

  const roles = [
    'WordPress Developer',
    'Frontend Developer',
    'WooCommerce Expert',
    'UI/UX Designer',
    'Web Developer'
  ];

  const typedEl = document.getElementById('typed-role');

  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let typingTimer = null;

  function typeLoop() {
    if (!typedEl) return;

    const current = roles[roleIdx];

    typedEl.textContent = deleting
      ? current.substring(0, charIdx - 1)
      : current.substring(0, charIdx + 1);

    charIdx += deleting ? -1 : 1;

    let speed = deleting ? 45 : 85;

    if (!deleting && charIdx > current.length) {
      deleting = true;
      speed = 1600;
    } else if (deleting && charIdx < 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      charIdx = 0;
      speed = 350;
    }

    typingTimer = setTimeout(typeLoop, speed);
  }

  if (typedEl) {
    if (prefersReducedMotion) {
      typedEl.textContent = roles[0];
    } else {
      typeLoop();
    }
  }

  /* =====================================================
     02. PORTRAIT BOTTOM BLUR
  ===================================================== */

  const heroRing = heroVisual.querySelector('.hero-ring');
  const heroImg = heroVisual.querySelector('.hero-img');

  if (heroRing && heroImg &&
      !heroRing.querySelector('.hero-img-blur')) {

    const blurLayer = heroImg.cloneNode(false);

    blurLayer.removeAttribute('id');
    blurLayer.removeAttribute('alt');
    blurLayer.removeAttribute('fetchpriority');

    blurLayer.classList.remove('hero-img');
    blurLayer.classList.add('hero-img-blur');

    blurLayer.setAttribute('aria-hidden', 'true');

    heroRing.appendChild(blurLayer);
  }
  /* CREATE THIRD ORBIT */

if (!heroVisual.querySelector('.hero-orbit-three')) {
  const thirdOrbit = document.createElement('div');

  thirdOrbit.className = 'hero-orbit-three';

  heroVisual.insertBefore(
    thirdOrbit,
    heroVisual.querySelector('.hero-ring')
  );
}

  /* =====================================================
     03. TECHNOLOGY LOGOS — CIRCULAR ORBITS
  ===================================================== */

  const technologies = [
    {
      name: 'WordPress',
      logo: 'https://cdn.simpleicons.org/wordpress/21759B',
      orbit: 1
    },
    {
      name: 'React',
      logo: 'https://cdn.simpleicons.org/react/61DAFB',
      orbit: 2
    },
    {
      name: 'JavaScript',
      logo: 'https://cdn.simpleicons.org/javascript/F7DF1E',
      orbit: 1
    },
    {
      name: 'HTML5',
      logo: 'https://cdn.simpleicons.org/html5/E34F26',
      orbit: 3
    },
    {
      name: 'CSS3',
      logo: 'https://cdn.simpleicons.org/css/663399',
      orbit: 2
    },
    {
      name: 'WooCommerce',
      logo: 'https://cdn.simpleicons.org/woocommerce/96588A',
      orbit: 3
    },
    {
      name: 'Elementor',
      logo: 'https://cdn.simpleicons.org/elementor/92003B',
      orbit: 2
    },
    {
      name: 'Figma',
      logo: 'https://cdn.simpleicons.org/figma/F24E1E',
      orbit: 1
    }
  ];

  const oldBadges = heroVisual.querySelector(
    '.hero-tech-badges'
  );

  if (oldBadges) oldBadges.remove();

  const badgeContainer = document.createElement('div');

  badgeContainer.className = 'hero-tech-badges';

  technologies.forEach((tech, index) => {

    const badge = document.createElement('div');

    badge.className = 'hero-tech-badge';
    badge.setAttribute('aria-label', tech.name);
    badge.title = tech.name;

    badge.dataset.orbit = tech.orbit;

    badge.style.setProperty(
      '--orbit-delay',
      `${-(index * 3.25)}s`
    );

    badge.style.setProperty(
      '--orbit-duration',
      `${26 + tech.orbit * 5}s`
    );

    const logo = document.createElement('img');

    logo.src = tech.logo;
    logo.alt = '';
    logo.loading = 'eager';
    logo.decoding = 'async';

    logo.addEventListener('error', () => {
      badge.classList.add('logo-fallback');
      badge.textContent = tech.name.substring(0, 2);
    }, { once: true });

    badge.appendChild(logo);

    const tooltip = document.createElement('span');

    tooltip.className = 'hero-tech-tooltip';
    tooltip.textContent = tech.name;

    badge.appendChild(tooltip);

    badgeContainer.appendChild(badge);
  });

  heroVisual.appendChild(badgeContainer);

  /* =====================================================
     04. MOUSE TILT
  ===================================================== */

  if (
    heroRing &&
    heroImg &&
    !isTouchDevice &&
    !prefersReducedMotion
  ) {
    let frameId = null;

    function handleMouseMove(event) {
      const rect = heroRing.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      const rotateX = (0.5 - y) * 9;
      const rotateY = (x - 0.5) * 9;

      if (frameId) cancelAnimationFrame(frameId);

      frameId = requestAnimationFrame(() => {
        const transform = `
          perspective(1000px)
          rotateX(${rotateX}deg)
          rotateY(${rotateY}deg)
          scale3d(1.025, 1.025, 1.025)
        `;

        heroImg.style.transform = transform;

        const blurImg = heroRing.querySelector(
          '.hero-img-blur'
        );

        if (blurImg) {
          blurImg.style.transform = transform;
        }
      });
    }

    function resetTilt() {
      if (frameId) cancelAnimationFrame(frameId);

      frameId = requestAnimationFrame(() => {
        heroImg.style.transform = '';

        const blurImg = heroRing.querySelector(
          '.hero-img-blur'
        );

        if (blurImg) blurImg.style.transform = '';
      });
    }

    heroVisual.addEventListener('mousemove', handleMouseMove, {
      passive: true
    });

    heroVisual.addEventListener('mouseleave', resetTilt);

    window.addEventListener('blur', resetTilt);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) resetTilt();
    });
  }

  /* =====================================================
     05. CV BUTTON
  ===================================================== */

  const cvBtn = document.getElementById('download-cv-btn');

  if (cvBtn) {
    cvBtn.addEventListener('click', (event) => {
      event.preventDefault();
      window.print();
    });
  }

  /* =====================================================
     06. CLEANUP
  ===================================================== */

  window.addEventListener('pagehide', () => {

    if (typingTimer) {
      clearTimeout(typingTimer);
      typingTimer = null;
    }

    if (heroImg) heroImg.style.transform = '';

    const blurImg = heroRing?.querySelector(
      '.hero-img-blur'
    );

    if (blurImg) blurImg.style.transform = '';

  });

})();
