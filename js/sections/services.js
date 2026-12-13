(() => {
  const section = document.getElementById('services');
  if (!section) return;

  /* =========================================
     01. RICH SERVICES DATA (MATCHING images/ FOLDER)
  ========================================= */
  const servicesData = [
    {
      title: 'WordPress Website Development',
      desc: 'Custom, scalable WordPress websites built with clean architecture and easy content management.',
      category: 'WORDPRESS',
      icon: 'fab fa-wordpress',
      image: 'images/wordpress.png',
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
      image: 'images/elementor.png',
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
      image: 'images/woocommerce.png',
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
      image: 'images/custom-dev.png',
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
      image: 'images/responsive.png',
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
      image: 'images/ui-ux.png',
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
      image: 'images/redesign.png',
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
      image: 'images/seo.png',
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
      image: 'images/speed.png',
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
      image: 'images/maintenance.png',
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
      image: 'images/migration.png',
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
      image: 'images/landing-page.png',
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

  /* =========================================
     02. RENDER SECTION STRUCTURE
  ========================================= */
  section.innerHTML = `
    <div class="sh-srv-container">
      <div class="sh-srv-header">
        <div>
          <span class="sh-srv-eyebrow"><i class="fas fa-sparkles"></i> What I Deliver</span>
          <h2 class="sh-srv-title">Web &amp; WordPress <span>Services</span></h2>
          <p class="sh-srv-subtitle">High-performance websites engineered for speed, modern aesthetics, and measurable business conversions.</p>
        </div>

        <div class="sh-srv-view-switch" role="group" aria-label="Services View Mode">
          <button type="button" class="sh-srv-view-btn is-active" data-view="carousel">
            <i class="fas fa-layer-group"></i> 3D Carousel
          </button>
          <button type="button" class="sh-srv-view-btn" data-view="grid">
            <i class="fas fa-th-large"></i> Grid View
          </button>
        </div>
      </div>

      <div class="sh-srv-stage" id="shSrvStage">
        <div class="sh-srv-track" id="shSrvTrack"></div>

        <div class="sh-srv-controls">
          <button type="button" class="sh-srv-nav-btn" id="shSrvPrev" aria-label="Previous Service">
            <i class="fas fa-chevron-left"></i>
          </button>
          <div class="sh-srv-dots" id="shSrvDots"></div>
          <button type="button" class="sh-srv-nav-btn" id="shSrvNext" aria-label="Next Service">
            <i class="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>
    </div>

    <div class="sh-srv-modal-backdrop" id="shSrvModalBackdrop" aria-hidden="true">
      <div class="sh-srv-modal" role="dialog" aria-modal="true" aria-labelledby="shSrvModalTitle">
        <button type="button" class="sh-srv-modal-close" id="shSrvModalClose" aria-label="Close modal">
          <i class="fas fa-times"></i>
        </button>
        <span class="sh-srv-eyebrow" id="shSrvModalBadge">SERVICE</span>
        <h3 class="sh-srv-card-title" id="shSrvModalTitle" style="font-size:1.6rem;margin-top:8px;"></h3>
        <p class="sh-srv-subtitle" id="shSrvModalDesc" style="margin-top:8px;"></p>
        <ul class="sh-srv-modal-list" id="shSrvModalList"></ul>
        <div class="sh-srv-modal-actions">
          <a href="#contact" class="sh-srv-modal-primary" id="shSrvModalHireBtn">
            Start This Project <i class="fas fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
  `;

  const stage = document.getElementById('shSrvStage');
  const track = document.getElementById('shSrvTrack');
  const dotsWrap = document.getElementById('shSrvDots');
  const prevBtn = document.getElementById('shSrvPrev');
  const nextBtn = document.getElementById('shSrvNext');
  const viewBtns = section.querySelectorAll('.sh-srv-view-btn');

  const modalBackdrop = document.getElementById('shSrvModalBackdrop');
  const modalClose = document.getElementById('shSrvModalClose');
  const modalBadge = document.getElementById('shSrvModalBadge');
  const modalTitle = document.getElementById('shSrvModalTitle');
  const modalDesc = document.getElementById('shSrvModalDesc');
  const modalList = document.getElementById('shSrvModalList');
  const modalHireBtn = document.getElementById('shSrvModalHireBtn');

  let activeIndex = 0;
  let isGrid = false;
  const total = servicesData.length;

  /* =========================================
     03. BUILD CARDS & DOTS
  ========================================= */
  const cards = servicesData.map((srv, idx) => {
    const numStr = String(idx + 1).padStart(2, '0');
    const card = document.createElement('article');
    card.className = 'sh-srv-card';
    card.dataset.index = idx;

    card.innerHTML = `
      <div class="sh-srv-spotlight"></div>

      <div class="sh-srv-media">
        <img
          src="${srv.image}"
          alt="${srv.title}"
          class="sh-srv-img"
          loading="${idx < 3 ? 'eager' : 'lazy'}"
          decoding="async"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
        />
        <i class="${srv.icon} sh-srv-fallback-icon" style="display:none;"></i>
      </div>

      <div class="sh-srv-card-top">
        <span class="sh-srv-badge">${srv.category}</span>
        <span class="sh-srv-num">${numStr}</span>
      </div>

      <div class="sh-srv-body">
        <div class="sh-srv-meta-row">
          <span class="sh-srv-kicker">SERVICE ${numStr} — ${srv.category}</span>
          <span class="sh-srv-trust"><span class="sh-srv-trust-dot"></span>${srv.trust}</span>
        </div>

        <h3 class="sh-srv-card-title">${srv.title}</h3>
        <p class="sh-srv-card-desc">${srv.desc}</p>

        <div class="sh-srv-tags">
          ${srv.tags.map((t) => `<span class="sh-srv-tag">+ ${t}</span>`).join('')}
        </div>

        <div class="sh-srv-footer">
          <button type="button" class="sh-srv-cta" data-open-modal="${idx}">
            Explore Service <i class="fas fa-arrow-right"></i>
          </button>
          <span class="sh-srv-delivery">Guaranteed Delivery: ${srv.delivery}</span>
        </div>
      </div>
    `;

    // Clicking a side card brings it to center
    card.addEventListener('click', (e) => {
      if (isGrid) return;
      if (e.target.closest('[data-open-modal]')) return;
      if (idx !== activeIndex) {
        goTo(idx);
      }
    });

    // Desktop cursor spotlight (throttled with rAF)
    let rafId = null;
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || (!card.classList.contains('is-active') && !isGrid)) return;
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
        rafId = null;
      });
    });

    track.appendChild(card);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'sh-srv-dot';
    dot.setAttribute('aria-label', `Go to ${srv.title}`);
    dot.addEventListener('click', () => goTo(idx));
    dotsWrap.appendChild(dot);

    return card;
  });

  const dots = Array.from(dotsWrap.querySelectorAll('.sh-srv-dot'));

  /* =========================================
     04. ADAPTIVE 60FPS COVERFLOW LAYOUT ENGINE
  ========================================= */
  function getSignedOffset(index, current, len) {
    let diff = index - current;
    const half = Math.floor(len / 2);
    if (diff > half) diff -= len;
    if (diff < -half) diff += len;
    return diff;
  }

  function updateCarousel(dragDeltaX = 0) {
    const vw = window.innerWidth;
    const isMobile = vw < 768;
    const isTablet = vw >= 768 && vw <= 1024;

    cards.forEach((card, idx) => {
      const offset = getSignedOffset(idx, activeIndex, total);
      const absOffset = Math.abs(offset);
      const isCenter = offset === 0;

      card.classList.toggle('is-active', isCenter);
      dots[idx].classList.toggle('is-active', isCenter);

      if (isGrid) {
        card.style.transform = '';
        card.style.opacity = '';
        card.style.zIndex = '';
        card.style.pointerEvents = '';
        return;
      }

      if (isMobile) {
        // Lightweight 2D GPU-only translation for locked 60fps on mobile
        if (absOffset > 1) {
          card.style.opacity = '0';
          card.style.pointerEvents = 'none';
          card.style.zIndex = '0';
          card.style.transform = `translate3d(${offset * 105}%, 0, 0) scale(0.92)`;
        } else {
          const baseTx = offset * (vw * 0.88) + dragDeltaX;
          const scale = isCenter ? 1 : 0.92;
          card.style.opacity = isCenter ? '1' : '0.45';
          card.style.pointerEvents = 'auto';
          card.style.zIndex = String(10 - absOffset);
          card.style.transform = `translate3d(${baseTx}px, 0, 0) scale(${scale})`;
        }
      } else {
        // Desktop & Tablet 3D Coverflow
        const maxVisible = isTablet ? 1 : 2;
        if (absOffset > maxVisible) {
          card.style.opacity = '0';
          card.style.pointerEvents = 'none';
          card.style.zIndex = '0';
          card.style.transform = `translate3d(${offset * 340}px, 0, -320px) scale(0.72)`;
        } else {
          const spacing = isTablet ? 270 : 330;
          const tx = offset * spacing + dragDeltaX * 0.65;
          const tz = -absOffset * 130;
          const ry = offset * (isTablet ? -14 : -18);
          const scale = isCenter ? 1 : Math.max(0.78, 1 - absOffset * 0.11);

          card.style.opacity = isCenter ? '1' : absOffset === 1 ? '0.62' : '0.32';
          card.style.pointerEvents = 'auto';
          card.style.zIndex = String(20 - absOffset);
          card.style.transform = `translate3d(${tx}px, 0, ${tz}px) rotateY(${ry}deg) scale(${scale})`;
        }
      }
    });
  }

  function goTo(index) {
    activeIndex = (index + total) % total;
    updateCarousel(0);
  }

  prevBtn.addEventListener('click', () => goTo(activeIndex - 1));
  nextBtn.addEventListener('click', () => goTo(activeIndex + 1));

  /* =========================================
     05. TOUCH & POINTER SWIPE SUPPORT
  ========================================= */
  let startX = 0;
  let startY = 0;
  let currentDeltaX = 0;
  let isPointerDown = false;
  let isHorizontalSwipe = null;

  track.addEventListener('pointerdown', (e) => {
    if (isGrid || e.target.closest('button, a')) return;
    isPointerDown = true;
    isHorizontalSwipe = null;
    startX = e.clientX;
    startY = e.clientY;
    currentDeltaX = 0;
  });

  window.addEventListener('pointermove', (e) => {
    if (!isPointerDown || isGrid) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (isHorizontalSwipe === null) {
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
        isHorizontalSwipe = Math.abs(dx) > Math.abs(dy);
        if (isHorizontalSwipe) {
          cards.forEach((c) => c.classList.add('is-dragging'));
        }
      }
    }

    if (isHorizontalSwipe) {
      currentDeltaX = dx;
      updateCarousel(currentDeltaX);
    }
  }, { passive: true });

  window.addEventListener('pointerup', () => {
    if (!isPointerDown) return;
    isPointerDown = false;
    cards.forEach((c) => c.classList.remove('is-dragging'));

    if (isHorizontalSwipe) {
      const threshold = 48;
      if (currentDeltaX < -threshold) {
        goTo(activeIndex + 1);
      } else if (currentDeltaX > threshold) {
        goTo(activeIndex - 1);
      } else {
        updateCarousel(0);
      }
    }
    currentDeltaX = 0;
    isHorizontalSwipe = null;
  });

  /* =========================================
     06. VIEW SWITCHER & MODAL LOGIC
  ========================================= */
  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      viewBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      isGrid = btn.dataset.view === 'grid';
      stage.classList.toggle('is-grid', isGrid);
      updateCarousel(0);
    });
  });

  function openServiceModal(idx) {
    const srv = servicesData[idx];
    if (!srv) return;
    modalBadge.textContent = `SERVICE ${String(idx + 1).padStart(2, '0')} • ${srv.delivery}`;
    modalTitle.textContent = srv.title;
    modalDesc.textContent = srv.desc;
    modalList.innerHTML = srv.features
      .map((f) => `<li><i class="fas fa-check-circle"></i><span>${f}</span></li>`)
      .join('');
    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
  }

  function closeServiceModal() {
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
  }

  section.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-modal]');
    if (trigger) {
      e.stopPropagation();
      openServiceModal(Number(trigger.dataset.openModal));
    }
  });

  modalClose.addEventListener('click', closeServiceModal);
  modalHireBtn.addEventListener('click', closeServiceModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeServiceModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('is-open')) {
      closeServiceModal();
    }
  });

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => updateCarousel(0), 100);
  });

  // Initial render
  updateCarousel(0);
})();