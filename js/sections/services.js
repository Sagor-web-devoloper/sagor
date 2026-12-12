/* =========================================================
   SERVICES — 3D COVERFLOW CAROUSEL
   File: js/sections/services.js
========================================================= */

(() => {
  'use strict';

  /* =========================================
     01. SERVICES DATA
  ========================================= */

  const servicesData = [
    {
      title: 'WordPress Website Development',
      desc: 'Custom, scalable WordPress websites built with clean architecture and easy content management.',
      category: 'WORDPRESS',
      icon: 'fab fa-wordpress'
    },
    {
      title: 'Elementor Pro Website Design',
      desc: 'Pixel-accurate, high-converting layouts crafted with Elementor Pro and custom CSS.',
      category: 'ELEMENTOR',
      icon: 'fas fa-layer-group'
    },
    {
      title: 'WooCommerce Development',
      desc: 'Complete online stores with product filters, cart optimization, and smooth checkout flows.',
      category: 'E-COMMERCE',
      icon: 'fas fa-shopping-cart'
    },
    {
      title: 'Custom Website Development',
      desc: 'Tailored HTML5, CSS3, JavaScript, and PHP websites built around your exact business goals.',
      category: 'DEVELOPMENT',
      icon: 'fas fa-code'
    },
    {
      title: 'Responsive Web Design',
      desc: 'Mobile-first layouts tested across desktop, laptop, tablet, and smartphone viewports.',
      category: 'RESPONSIVE',
      icon: 'fas fa-mobile-alt'
    },
    {
      title: 'UI/UX Design',
      desc: 'Clean, intuitive interfaces focused on visual hierarchy, readability, and user engagement.',
      category: 'UI / UX',
      icon: 'fas fa-pen-nib'
    },
    {
      title: 'Website Redesign',
      desc: 'Modernizing outdated websites into fast, contemporary digital experiences.',
      category: 'REDESIGN',
      icon: 'fas fa-palette'
    },
    {
      title: 'SEO Optimization',
      desc: 'Semantic HTML structure, meta tags, schema readiness, and technical on-page SEO setup.',
      category: 'SEO',
      icon: 'fas fa-chart-line'
    },
    {
      title: 'Website Speed Optimization',
      desc: 'Asset minification, caching configuration, and Core Web Vitals tuning for fast load times.',
      category: 'PERFORMANCE',
      icon: 'fas fa-bolt'
    },
    {
      title: 'Website Maintenance',
      desc: 'Ongoing plugin/theme updates, security hardening, and scheduled backups.',
      category: 'MAINTENANCE',
      icon: 'fas fa-shield-alt'
    },
    {
      title: 'Website Migration',
      desc: 'Domain and hosting transfers with SSL verification and database integrity checks.',
      category: 'MIGRATION',
      icon: 'fas fa-exchange-alt'
    },
    {
      title: 'Landing Page Design',
      desc: 'Focused single-page funnels built for product launches, services, and lead generation.',
      category: 'LANDING PAGE',
      icon: 'fas fa-window-maximize'
    }
  ];

  const grid = document.getElementById('services-grid');

  const modal = document.getElementById('service-modal');
  const mTitle = document.getElementById('modal-title');
  const mDesc = document.getElementById('modal-desc');
  const mClose = document.getElementById('modal-close');
  const mCta = document.getElementById('modal-cta');

  if (!grid) return;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  let activeIndex = 0;
  let autoPlayTimer = null;
  let previousFocus = null;

  /* =========================================
     02. CREATE CAROUSEL HTML
  ========================================= */

  grid.innerHTML = `
    <div class="services-carousel"
         aria-label="Services carousel"
         tabindex="0">

      <button
        type="button"
        class="service-arrow service-prev"
        aria-label="Previous service"
      >
        <i class="fas fa-arrow-left" aria-hidden="true"></i>
      </button>

      <div class="services-stage">
        <div class="services-track" aria-live="polite">

          ${servicesData.map((service, index) => `
            <article
              class="service-card"
              data-service-index="${index}"
              aria-label="${index + 1} of ${servicesData.length}: ${service.title}"
            >

              <div class="service-card-visual">

                <span class="service-card-category">
                  ${service.category}
                </span>

                <span class="service-card-number">
                  ${String(index + 1).padStart(2, '0')}
                </span>

                <div class="service-card-art">
                  <i class="${service.icon}" aria-hidden="true"></i>
                </div>

                <span class="service-card-caption">
                  DIGITAL SERVICES
                </span>

              </div>

              <div class="service-card-content">

                <div class="service-card-heading">

                  <span class="service-card-index">
                    SERVICE ${String(index + 1).padStart(2, '0')}
                  </span>

                  <h3>${service.title}</h3>

                </div>

                <p>${service.desc}</p>

                <button
                  type="button"
                  class="service-read-more"
                  data-idx="${index}"
                  aria-label="Read more about ${service.title}"
                >
                  Explore Service
                  <i class="fas fa-arrow-right" aria-hidden="true"></i>
                </button>

              </div>

            </article>
          `).join('')}

        </div>
      </div>

      <button
        type="button"
        class="service-arrow service-next"
        aria-label="Next service"
      >
        <i class="fas fa-arrow-right" aria-hidden="true"></i>
      </button>

      <div class="services-carousel-footer">

        <div class="services-counter">
          <span class="services-current">01</span>
          <span class="services-counter-line"></span>
          <span class="services-total">
            ${String(servicesData.length).padStart(2, '0')}
          </span>
        </div>

        <div class="services-dots" aria-label="Choose a service">

          ${servicesData.map((_, index) => `
            <button
              type="button"
              class="services-dot${index === 0 ? ' active' : ''}"
              data-slide="${index}"
              aria-label="Go to service ${index + 1}"
              aria-current="${index === 0 ? 'true' : 'false'}"
            ></button>
          `).join('')}

        </div>

        <span class="services-hint">
          EXPLORE SERVICES
        </span>

      </div>

    </div>
  `;

  /* =========================================
     03. SELECT ELEMENTS
  ========================================= */

  const carousel = grid.querySelector('.services-carousel');
  const track = grid.querySelector('.services-track');

  const cards = Array.from(
    grid.querySelectorAll('.service-card')
  );

  const prevBtn = grid.querySelector('.service-prev');
  const nextBtn = grid.querySelector('.service-next');

  const currentCounter = grid.querySelector('.services-current');

  const dots = Array.from(
    grid.querySelectorAll('.services-dot')
  );

  /* =========================================
     04. UPDATE CAROUSEL
  ========================================= */
   
function updateCarousel() {
  const total = cards.length;
  const stageWidth = track.clientWidth;

  cards.forEach((card, index) => {

    let offset = index - activeIndex;

    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    const distance = Math.abs(offset);

    const x = offset * stageWidth * 0.34;
    const z = -distance * 110;
    const rotation = -offset * 15;

    const scale =
      distance === 0 ? 1 :
      distance === 1 ? 0.84 : 0.70;

    card.style.transform = `
      translate(-50%, -50%)
      translateX(${x}px)
      translateZ(${z}px)
      rotateY(${rotation}deg)
      scale(${scale})
    `;

    card.style.zIndex = String(20 - distance);

    card.classList.toggle('is-active', distance === 0);
    card.classList.toggle('is-prev', offset === -1);
    card.classList.toggle('is-next', offset === 1);
    card.classList.toggle('is-far', distance === 2);
    card.classList.toggle('is-hidden', distance > 2);

    const visible = distance <= 2;

    card.setAttribute('aria-hidden', String(!visible));

    const readMore = card.querySelector('.service-read-more');

    if (readMore) {
      readMore.tabIndex = visible ? 0 : -1;
    }
  });

  if (currentCounter) {
    currentCounter.textContent = String(activeIndex + 1).padStart(2, '0');
  }

  dots.forEach((dot, index) => {
    const active = index === activeIndex;

    dot.classList.toggle('active', active);
    dot.setAttribute('aria-current', String(active));
  });
}


  /* =========================================
     05. SLIDE NAVIGATION
  ========================================= */

  function goToSlide(index) {
    activeIndex = (
      index + servicesData.length
    ) % servicesData.length;

    updateCarousel();
  }

  prevBtn.addEventListener('click', () => {
    goToSlide(activeIndex - 1);
  });

  nextBtn.addEventListener('click', () => {
    goToSlide(activeIndex + 1);
  });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      goToSlide(Number(dot.dataset.slide));
    });
  });

  /* =========================================
     06. KEYBOARD NAVIGATION
  ========================================= */

  carousel.addEventListener('keydown', (event) => {

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToSlide(activeIndex - 1);
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToSlide(activeIndex + 1);
    }

  });

  /* =========================================
     07. MOBILE TOUCH SWIPE
  ========================================= */

  let touchStartX = 0;
  let touchEndX = 0;

  track.addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', (event) => {

    touchEndX = event.changedTouches[0].screenX;

    const distance = touchEndX - touchStartX;

    if (Math.abs(distance) < 45) return;

    if (distance < 0) {
      goToSlide(activeIndex + 1);
    } else {
      goToSlide(activeIndex - 1);
    }

  }, { passive: true });

  /* =========================================
     08. AUTOPLAY
  ========================================= */

  function stopAutoPlay() {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
  }

  function startAutoPlay() {

    if (prefersReducedMotion || document.hidden) {
      return;
    }

    stopAutoPlay();

    autoPlayTimer = window.setInterval(() => {

      if (modal && modal.classList.contains('open')) {
        return;
      }

      goToSlide(activeIndex + 1);

    }, 5500);
  }

  carousel.addEventListener('mouseenter', stopAutoPlay);
  carousel.addEventListener('mouseleave', startAutoPlay);

  carousel.addEventListener('focusin', stopAutoPlay);
  carousel.addEventListener('focusout', (event) => {

    if (!carousel.contains(event.relatedTarget)) {
      startAutoPlay();
    }

  });

  document.addEventListener('visibilitychange', () => {

    if (document.hidden) {
      stopAutoPlay();
    } else {
      startAutoPlay();
    }

  });

  /* =========================================
     09. SERVICE MODAL
  ========================================= */

  function openModal(index) {

    const item = servicesData[index];

    if (!item || !modal || !mTitle || !mDesc) {
      return;
    }

    previousFocus = document.activeElement;

    mTitle.textContent = item.title;
    mDesc.textContent = item.desc;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');

    document.body.classList.add('modal-open');

    stopAutoPlay();

    if (mClose) {
      mClose.focus();
    }

  }

  function closeModal() {

    if (!modal) return;

    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');

    document.body.classList.remove('modal-open');

    if (previousFocus && typeof previousFocus.focus === 'function') {
      previousFocus.focus();
    }

    startAutoPlay();

  }

  grid.addEventListener('click', (event) => {

    const button = event.target.closest('.service-read-more');

    if (!button) return;

    openModal(Number(button.dataset.idx));

  });

  if (mClose) {
    mClose.addEventListener('click', closeModal);
  }

  if (mCta) {
    mCta.addEventListener('click', closeModal);
  }

  if (modal) {

    modal.addEventListener('click', (event) => {

      if (event.target === modal) {
        closeModal();
      }

    });

    modal.setAttribute('aria-hidden', 'true');
  }

  document.addEventListener('keydown', (event) => {

    if (
      event.key === 'Escape' &&
      modal &&
      modal.classList.contains('open')
    ) {
      closeModal();
    }

  });

  /* =========================================
     10. INITIALIZE
  ========================================= */

  updateCarousel();
  startAutoPlay();

})();
