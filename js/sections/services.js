/* =========================================================
   SERVICES — ULTRA-PREMIUM 3D COVERFLOW, SPOTLIGHT & GRID UI
   File: js/sections/services.js
========================================================= */

(() => {
  'use strict';

  /* =========================================
     01. RICH SERVICES DATA
  ========================================= */

  const servicesData = [
    {
      title: 'WordPress Website Development',
      desc: 'Custom, scalable WordPress websites built with clean architecture and easy content management.',
      category: 'WORDPRESS',
      icon: 'fab fa-wordpress',
      trust: '45+ Sites Built • 99% Satisfaction',
      delivery: '5–10 Days',
      tags: ['Custom Theme', 'Clean Code', 'Easy Admin', 'SEO Ready'],
      features: [
        'Custom responsive WordPress architecture',
        'Essential security, caching & SEO plugins configured',
        'Easy drag-and-drop content management training',
        'Cross-browser & mobile viewport optimization'
      ]
    },
    {
      title: 'Elementor Pro Website Design',
      desc: 'Pixel-accurate, high-converting layouts crafted with Elementor Pro and custom CSS.',
      category: 'ELEMENTOR',
      icon: 'fas fa-layer-group',
      trust: '60+ Pages Crafted • 5.0 Rating',
      delivery: '3–7 Days',
      tags: ['Pixel-Perfect', 'Custom CSS', 'Fast Load', 'Zero Bloat'],
      features: [
        'Custom Flexbox container layouts with zero bloat',
        'Bespoke CSS micro-interactions & animations',
        'Global typography and brand color system setup',
        '100% responsive across mobile, tablet & desktop'
      ]
    },
    {
      title: 'WooCommerce Development',
      desc: 'Complete online stores with product filters, cart optimization, and smooth checkout flows.',
      category: 'E-COMMERCE',
      icon: 'fas fa-shopping-cart',
      trust: '25+ Stores Launched • High ROI',
      delivery: '7–14 Days',
      tags: ['AJAX Filters', 'Fast Checkout', 'Payment Setup', 'Mobile Store'],
      features: [
        'Custom shop grid, AJAX filters & quick-view setup',
        'Streamlined cart and friction-free checkout flow',
        'Payment gateway, shipping & tax configuration',
        'Order notification emails & inventory management'
      ]
    },
    {
      title: 'Custom Website Development',
      desc: 'Tailored HTML5, CSS3, JavaScript, and PHP websites built around your exact business goals.',
      category: 'DEVELOPMENT',
      icon: 'fas fa-code',
      trust: '30+ Custom Builds • Clean Stack',
      delivery: '7–15 Days',
      tags: ['HTML5 / CSS3', 'Vanilla JS', 'PHP Backend', '99+ Speed'],
      features: [
        'Hand-coded semantic HTML5, modern CSS3 & ES6+ JS',
        'Custom interactive UI components & modals',
        'Lightweight codebase for ultra-fast loading',
        'Full source code ownership & deployment support'
      ]
    },
    {
      title: 'Responsive Web Design',
      desc: 'Mobile-first layouts tested across desktop, laptop, tablet, and smartphone viewports.',
      category: 'RESPONSIVE',
      icon: 'fas fa-mobile-alt',
      trust: '100% Mobile Passed • Google Ready',
      delivery: '2–5 Days',
      tags: ['Mobile-First', 'Fluid Grids', 'Retina Ready', 'Touch Friendly'],
      features: [
        'Fluid breakpoints for all screen resolutions',
        'Touch-optimized navigation menus & buttons',
        'Fix horizontal overflow and mobile layout bugs',
        'Google Mobile-Friendly & Core Web Vitals compliance'
      ]
    },
    {
      title: 'UI/UX Design',
      desc: 'Clean, intuitive interfaces focused on visual hierarchy, readability, and user engagement.',
      category: 'UI / UX',
      icon: 'fas fa-pen-nib',
      trust: '40+ Interfaces • Conversion Focused',
      delivery: '4–8 Days',
      tags: ['Wireframing', 'Design System', 'Modern UI', 'Figma to Code'],
      features: [
        'Clear visual hierarchy & user journey mapping',
        'Modern dark/light glassmorphic UI components',
        'Accessible contrast ratios & readable typography',
        'Developer-ready assets and style guidelines'
      ]
    },
    {
      title: 'Website Redesign',
      desc: 'Modernizing outdated websites into fast, contemporary digital experiences.',
      category: 'REDESIGN',
      icon: 'fas fa-palette',
      trust: '14+ Projects Delivered • 99% Satisfaction',
      delivery: '7–14 Days',
      tags: ['Speed 95+ Score', 'Mobile-Optimized', 'Modern UI Refresh', 'SEO Retained'],
      features: [
        'Complete visual overhaul with modern UI standards',
        'Full URL & on-page SEO ranking preservation',
        'PageSpeed 95+ optimization & image compression',
        'Zero-downtime staging build and live launch'
      ]
    },
    {
      title: 'SEO Optimization',
      desc: 'Semantic HTML structure, meta tags, schema readiness, and technical on-page SEO setup.',
      category: 'SEO',
      icon: 'fas fa-chart-line',
      trust: '35+ Sites Ranked • Technical SEO',
      delivery: '3–6 Days',
      tags: ['On-Page SEO', 'Schema Markup', 'XML Sitemap', 'Meta Optimization'],
      features: [
        'Complete technical SEO audit & heading hierarchy fix',
        'Title tags, meta descriptions & OpenGraph setup',
        'Rich snippet Schema markup & XML sitemap submission',
        'Google Search Console & Analytics integration'
      ]
    },
    {
      title: 'Website Speed Optimization',
      desc: 'Asset minification, caching configuration, and Core Web Vitals tuning for fast load times.',
      category: 'PERFORMANCE',
      icon: 'fas fa-bolt',
      trust: '90–99 PageSpeed • Sub-2s Load',
      delivery: '2–4 Days',
      tags: ['Core Web Vitals', 'WebP Images', 'Cache Tuning', 'JS Defer'],
      features: [
        'CSS/JS minification & render-blocking resource fix',
        'Next-gen WebP image compression & lazy loading',
        'LiteSpeed / server caching & CDN configuration',
        'Before-and-after GTmetrix & PageSpeed report'
      ]
    },
    {
      title: 'Website Maintenance',
      desc: 'Ongoing plugin/theme updates, security hardening, and scheduled backups.',
      category: 'MAINTENANCE',
      icon: 'fas fa-shield-alt',
      trust: '24/7 Monitoring • Zero Downtime',
      delivery: 'Monthly / On-Demand',
      tags: ['Malware Shield', 'Cloud Backups', 'Core Updates', 'Uptime Check'],
      features: [
        'Safe weekly WordPress core, theme & plugin updates',
        'Automated off-site cloud backups & 1-click restore',
        'Firewall hardening & brute-force login protection',
        'Broken link monitoring & database cleanup'
      ]
    },
    {
      title: 'Website Migration',
      desc: 'Domain and hosting transfers with SSL verification and database integrity checks.',
      category: 'MIGRATION',
      icon: 'fas fa-exchange-alt',
      trust: '50+ Migrations • Zero Data Loss',
      delivery: '1–2 Days',
      tags: ['Zero Downtime', 'Free SSL Setup', 'DNS Config', 'DB Integrity'],
      features: [
        'Complete files & database transfer to new host/domain',
        'DNS propagation management with zero downtime',
        'Let’s Encrypt / Cloudflare SSL & HTTPS enforcement',
        'Post-migration link, form & checkout verification'
      ]
    },
    {
      title: 'Landing Page Design',
      desc: 'Focused single-page funnels built for product launches, services, and lead generation.',
      category: 'LANDING PAGE',
      icon: 'fas fa-window-maximize',
      trust: '40+ Funnels Built • High CTR',
      delivery: '2–5 Days',
      tags: ['High Converting', 'Lead Forms', 'Fast Load', 'A/B Ready'],
      features: [
        'Persuasive hero section & clear call-to-action flow',
        'Integrated lead capture forms & WhatsApp/email alerts',
        'Social proof, FAQ accordion & trust badges',
        'Ultra-fast loading speed for paid ad campaigns'
      ]
    }
  ];

  const grid = document.getElementById('services-grid');
  const modal = document.getElementById('service-modal');
  const mCategory = document.getElementById('modal-category');
  const mTitle = document.getElementById('modal-title');
  const mDesc = document.getElementById('modal-desc');
  const mFeatures = document.getElementById('modal-features');
  const mDelivery = document.getElementById('modal-delivery');
  const mClose = document.getElementById('modal-close');
  const mCta = document.getElementById('modal-cta');

  if (!grid) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let activeIndex = 0;
  let autoPlayTimer = null;
  let previousFocus = null;
  let isGridView = false;

  /* =========================================
     02. RENDER CAROUSEL & VIEW SWITCHER
  ========================================= */

  grid.innerHTML = `
    <div class="services-topbar">
      <div class="services-view-switcher" role="group" aria-label="Switch services layout">
        <button type="button" class="view-switch-btn active" data-view="carousel">Carousel View</button>
        <button type="button" class="view-switch-btn" data-view="grid">Grid View</button>
      </div>
    </div>

    <div class="services-carousel" aria-label="Services carousel" tabindex="0">
      <button type="button" class="service-arrow service-prev" aria-label="Previous service">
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
                <span class="service-card-category">${service.category}</span>
                <span class="service-card-number">${String(index + 1).padStart(2, '0')}</span>

                <div class="service-card-art">
                  <i class="${service.icon}" aria-hidden="true"></i>
                </div>
              </div>

              <div class="service-card-content">
                <div class="service-card-meta-row">
                  <span class="service-card-index">
                    SERVICE ${String(index + 1).padStart(2, '0')} — ${service.category}
                  </span>
                  <span class="service-trust-pill">
                    <span class="trust-dot"></span>
                    ${service.trust}
                  </span>
                </div>

                <div class="service-card-heading">
                  <h3>${service.title}</h3>
                </div>

                <p>${service.desc}</p>

                <div class="service-feature-tags">
                  ${service.tags.map(tag => `
                    <span class="service-feature-tag">
                      <i class="fas fa-plus" aria-hidden="true"></i> ${tag}
                    </span>
                  `).join('')}
                </div>

                <div class="service-card-actions">
                  <button
                    type="button"
                    class="service-read-more"
                    data-idx="${index}"
                    aria-label="Explore ${service.title}"
                  >
                    Explore Service
                    <i class="fas fa-arrow-right" aria-hidden="true"></i>
                  </button>

                  <span class="service-delivery-badge">
                    <i class="fas fa-sparkles" aria-hidden="true"></i>
                    Guaranteed Delivery: ${service.delivery}
                  </span>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </div>

      <button type="button" class="service-arrow service-next" aria-label="Next service">
        <i class="fas fa-arrow-right" aria-hidden="true"></i>
      </button>

      <div class="services-carousel-footer">
        <div class="services-counter">
          <span class="services-current">01</span>
          <span class="services-counter-line"></span>
          <span class="services-total">${String(servicesData.length).padStart(2, '0')}</span>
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

        <button type="button" class="services-hint" aria-label="View all services in grid">
          EXPLORE ALL SERVICES
        </button>

        <div class="services-progress-track" aria-hidden="true">
          <div class="services-progress-bar is-running"></div>
        </div>
      </div>
    </div>
  `;

  /* =========================================
     03. SELECT ELEMENTS
  ========================================= */

  const carousel = grid.querySelector('.services-carousel');
  const track = grid.querySelector('.services-track');
  const cards = Array.from(grid.querySelectorAll('.service-card'));
  const prevBtn = grid.querySelector('.service-prev');
  const nextBtn = grid.querySelector('.service-next');
  const hintBtn = grid.querySelector('.services-hint');
  const currentCounter = grid.querySelector('.services-current');
  const dots = Array.from(grid.querySelectorAll('.services-dot'));
  const progressBar = grid.querySelector('.services-progress-bar');
  const viewSwitchBtns = Array.from(grid.querySelectorAll('.view-switch-btn'));

  /* =========================================
     04. CAROUSEL 3D POSITIONING
  ========================================= */

  function updateCarousel() {
    if (isGridView) return;

    const total = cards.length;
    const stageWidth = track.clientWidth || window.innerWidth;

    cards.forEach((card, index) => {
      let offset = index - activeIndex;

      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;

      const distance = Math.abs(offset);
      const x = offset * stageWidth * 0.34;
      const z = -distance * 115;
      const rotation = -offset * 15;
      const scale = distance === 0 ? 1 : distance === 1 ? 0.84 : 0.70;

      card.dataset.baseTransform = `translate(-50%, -50%) translateX(${x}px) translateZ(${z}px) rotateY(${rotation}deg) scale(${scale})`;
      card.style.transform = card.dataset.baseTransform;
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
        readMore.tabIndex = distance === 0 ? 0 : -1;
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

    restartProgressAnimation();
  }

  function restartProgressAnimation() {
    if (!progressBar || prefersReducedMotion) return;
    progressBar.classList.remove('is-running');
    void progressBar.offsetWidth;
    progressBar.classList.add('is-running');
  }

  /* =========================================
     05. MAGNETIC CURSOR SPOTLIGHT & 3D TILT (60FPS)
  ========================================= */

  cards.forEach((card) => {
    let rafId = null;

    card.addEventListener('mouseenter', () => {
      if (prefersReducedMotion || isGridView || !card.classList.contains('is-active')) return;
      card.classList.add('is-tilting');
    });

    card.addEventListener('mousemove', (e) => {
      if (prefersReducedMotion) return;
      if (!isGridView && !card.classList.contains('is-active')) return;

      if (rafId) cancelAnimationFrame(rafId);

      rafId = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);

        if (!isGridView) {
          const rotateX = ((y / rect.height) - 0.5) * -5;
          const rotateY = ((x / rect.width) - 0.5) * 5;
          card.style.transform = `translate3d(-50%, -50%, 15px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.01)`;
        }
      });
    });

    card.addEventListener('mouseleave', () => {
      if (rafId) cancelAnimationFrame(rafId);
      card.classList.remove('is-tilting');
      if (!isGridView && card.dataset.baseTransform) {
        card.style.transform = card.dataset.baseTransform;
      }
    });

    card.addEventListener('click', (e) => {
      if (isGridView) return;
      if (e.target.closest('.service-read-more')) return;
      const idx = Number(card.dataset.serviceIndex);
      if (idx !== activeIndex) {
        goToSlide(idx);
      }
    });
  });

  /* =========================================
     06. VIEW SWITCHER (CAROUSEL VS GRID)
  ========================================= */

  function setLayoutView(view) {
    isGridView = view === 'grid';
    carousel.classList.toggle('is-grid-mode', isGridView);

    viewSwitchBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === view);
    });

    if (isGridView) {
      stopAutoPlay();
      cards.forEach((card) => {
        card.removeAttribute('aria-hidden');
        const btn = card.querySelector('.service-read-more');
        if (btn) btn.tabIndex = 0;
      });
    } else {
      updateCarousel();
      startAutoPlay();
    }
  }

  viewSwitchBtns.forEach((btn) => {
    btn.addEventListener('click', () => setLayoutView(btn.dataset.view));
  });

  if (hintBtn) {
    hintBtn.addEventListener('click', () => setLayoutView('grid'));
  }

  /* =========================================
     07. NAVIGATION, SWIPE & AUTOPLAY
  ========================================= */

  function goToSlide(index) {
    activeIndex = (index + servicesData.length) % servicesData.length;
    updateCarousel();
  }

  prevBtn.addEventListener('click', () => goToSlide(activeIndex - 1));
  nextBtn.addEventListener('click', () => goToSlide(activeIndex + 1));

  dots.forEach((dot) => {
    dot.addEventListener('click', () => goToSlide(Number(dot.dataset.slide)));
  });

  window.addEventListener('resize', updateCarousel);

  carousel.addEventListener('keydown', (event) => {
    if (isGridView) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToSlide(activeIndex - 1);
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToSlide(activeIndex + 1);
    }
  });

  let touchStartX = 0;
  track.addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', (event) => {
    if (isGridView) return;
    const distance = event.changedTouches[0].screenX - touchStartX;
    if (Math.abs(distance) < 45) return;
    goToSlide(distance < 0 ? activeIndex + 1 : activeIndex - 1);
  }, { passive: true });

  function stopAutoPlay() {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
    if (progressBar) progressBar.classList.remove('is-running');
  }

  function startAutoPlay() {
    if (prefersReducedMotion || document.hidden || isGridView) return;
    stopAutoPlay();
    restartProgressAnimation();

    autoPlayTimer = window.setInterval(() => {
      if (modal && modal.classList.contains('open')) return;
      goToSlide(activeIndex + 1);
    }, 5500);
  }

  carousel.addEventListener('mouseenter', stopAutoPlay);
  carousel.addEventListener('mouseleave', startAutoPlay);

  /* =========================================
     08. RICH SERVICE MODAL & BOOKING PREFILL
  ========================================= */

  function openModal(index) {
    const item = servicesData[index];
    if (!item || !modal || !mTitle || !mDesc) return;

    previousFocus = document.activeElement;

    if (mCategory) mCategory.textContent = `SERVICE ${String(index + 1).padStart(2, '0')} // ${item.category}`;
    mTitle.textContent = item.title;
    mDesc.textContent = item.desc;

    if (mFeatures && item.features) {
      mFeatures.innerHTML = item.features.map(feat => `
        <li><i class="fas fa-check-circle" aria-hidden="true"></i> <span>${feat}</span></li>
      `).join('');
    }

    if (mDelivery) {
      mDelivery.innerHTML = `<i class="fas fa-clock" aria-hidden="true"></i> Delivery: <strong>${item.delivery}</strong>`;
    }

    if (mCta) {
      mCta.dataset.serviceName = item.title;
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    stopAutoPlay();

    if (mClose) mClose.focus();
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

  if (mClose) mClose.addEventListener('click', closeModal);

  if (mCta) {
    mCta.addEventListener('click', () => {
      const chosenService = mCta.dataset.serviceName;
      closeModal();

      // Auto-select service in Contact form if a select/subject field exists
      const serviceSelect = document.querySelector('#contact select, #contact input[name="subject"]');
      if (serviceSelect && chosenService) {
        if (serviceSelect.tagName === 'SELECT') {
          const match = Array.from(serviceSelect.options).find(opt =>
            opt.text.toLowerCase().includes(chosenService.toLowerCase().split(' ')[0])
          );
          if (match) serviceSelect.value = match.value;
        } else {
          serviceSelect.value = `Inquiry: ${chosenService}`;
        }
      }
    });
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeModal();
    }
  });

  /* =========================================
     09. INITIALIZE
  ========================================= */

  updateCarousel();
  startAutoPlay();
})();