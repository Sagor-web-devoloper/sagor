/* =========================================================
   MD SAGOR HOSSAIN — PREMIUM SERVICES
   Fiverr Style Service Showcase
   Version 9.0
   - 3D Coverflow
   - Grid View
   - Swipe / Drag
   - Service Details Modal
   - Package Comparison
   - Contact Integration
========================================================= */

(() => {
  'use strict';

  const section = document.getElementById('services');

  if (!section || section.dataset.initialized === 'true') return;
  section.dataset.initialized = 'true';

  const services = [
    {
      title: 'WordPress Website Development',
      category: 'WordPress Development',
      icon: 'fab fa-wordpress',
      description: 'I will build a professional, modern and responsive WordPress website for your business, personal brand or company.',
      short: 'Professional WordPress websites designed to grow your online presence.',
      price: '$80',
      delivery: '3–7 Days',
      badge: 'POPULAR',
      features: [
        'Custom WordPress website design',
        'Responsive desktop, tablet and mobile layout',
        'Elementor page builder setup',
        'Contact form integration',
        'Basic on-page SEO setup',
        'Security and performance basics'
      ],
      packages: [
        { name: 'Basic', price: '$80', pages: 'Up to 3 pages', delivery: '3 days', desc: 'Perfect for a simple business or personal website.' },
        { name: 'Standard', price: '$150', pages: 'Up to 5 pages', delivery: '5 days', desc: 'A complete website for a growing business.' },
        { name: 'Premium', price: '$250', pages: 'Up to 10 pages', delivery: '7 days', desc: 'A larger website with more custom sections.' }
      ],
      faq: [
        ['Will my website work on mobile?', 'Yes. The layout will be designed for mobile, tablet and desktop screens.'],
        ['Can I edit the website later?', 'Yes. You can manage supported content through the WordPress dashboard.']
      ]
    },
    {
      title: 'Elementor Pro Website Design',
      category: 'WordPress Design',
      icon: 'fas fa-layer-group',
      description: 'I will design beautiful and modern WordPress pages using Elementor Pro, tailored to your brand and business goals.',
      short: 'Beautiful Elementor pages with a clean, modern and professional layout.',
      price: '$60',
      delivery: '2–5 Days',
      badge: 'ELEMENTOR',
      features: [
        'Custom Elementor page design',
        'Elementor Pro widgets and features',
        'Responsive section layouts',
        'Header and footer design',
        'Global colors and typography',
        'Reusable design sections'
      ],
      packages: [
        { name: 'Basic', price: '$60', pages: '1 page', delivery: '2 days', desc: 'A professional single-page design.' },
        { name: 'Standard', price: '$120', pages: 'Up to 3 pages', delivery: '4 days', desc: 'Multiple custom-designed pages.' },
        { name: 'Premium', price: '$200', pages: 'Up to 5 pages', delivery: '5 days', desc: 'A complete Elementor website design.' }
      ],
      faq: [
        ['Do I need Elementor Pro?', 'A valid Elementor Pro license may be required for Pro features.'],
        ['Can you redesign my existing page?', 'Yes. I can redesign an existing Elementor page.']
      ]
    },
    {
      title: 'WooCommerce E-commerce Store',
      category: 'E-commerce',
      icon: 'fas fa-shopping-cart',
      description: 'I will create a user-friendly WooCommerce store where customers can browse products and place orders easily.',
      short: 'Launch your online shop with a professional WooCommerce experience.',
      price: '$120',
      delivery: '5–10 Days',
      badge: 'ONLINE STORE',
      features: [
        'WooCommerce installation and setup',
        'Shop and product page design',
        'Cart and checkout configuration',
        'Product category setup',
        'Payment method configuration support',
        'Responsive shopping experience'
      ],
      packages: [
        { name: 'Basic', price: '$120', pages: 'Up to 10 products', delivery: '5 days', desc: 'A starter online store.' },
        { name: 'Standard', price: '$220', pages: 'Up to 25 products', delivery: '7 days', desc: 'A growing e-commerce store.' },
        { name: 'Premium', price: '$350', pages: 'Up to 50 products', delivery: '10 days', desc: 'A larger store with advanced page customization.' }
      ],
      faq: [
        ['Can you configure payment methods?', 'I can help configure supported payment gateways when the required account details are provided.'],
        ['Can I add products myself?', 'Yes. You can manage products from the WooCommerce dashboard.']
      ]
    },
    {
      title: 'Custom HTML, CSS & JavaScript Website',
      category: 'Frontend Development',
      icon: 'fas fa-code',
      description: 'I will develop a fast, modern and responsive website using clean HTML, CSS and JavaScript.',
      short: 'Custom-coded websites with modern layouts and interactive elements.',
      price: '$100',
      delivery: '3–7 Days',
      badge: 'CUSTOM CODE',
      features: [
        'Semantic HTML structure',
        'Modern CSS styling',
        'Interactive JavaScript features',
        'Responsive layouts',
        'Clean and organized code',
        'Cross-browser testing'
      ],
      packages: [
        { name: 'Basic', price: '$100', pages: '1 page', delivery: '3 days', desc: 'A custom-coded landing page.' },
        { name: 'Standard', price: '$180', pages: 'Up to 3 pages', delivery: '5 days', desc: 'A multi-page responsive website.' },
        { name: 'Premium', price: '$300', pages: 'Up to 5 pages', delivery: '7 days', desc: 'A larger custom-coded website.' }
      ],
      faq: [
        ['Will I receive the source code?', 'Yes. The agreed project source files will be delivered.'],
        ['Can you add animations?', 'Yes. Interactive animations can be included according to the project scope.']
      ]
    },
    {
      title: 'Responsive Website Design',
      category: 'Responsive Design',
      icon: 'fas fa-mobile-screen-button',
      description: 'I will make your website look clean and work smoothly across mobile phones, tablets and desktop screens.',
      short: 'A consistent browsing experience on every screen size.',
      price: '$50',
      delivery: '2–4 Days',
      badge: 'MOBILE READY',
      features: [
        'Mobile responsive layout',
        'Tablet optimization',
        'Desktop layout adjustments',
        'Navigation and spacing fixes',
        'Image and content resizing',
        'Responsive testing'
      ],
      packages: [
        { name: 'Basic', price: '$50', pages: '1 page', delivery: '2 days', desc: 'Responsive fixes for one page.' },
        { name: 'Standard', price: '$100', pages: 'Up to 3 pages', delivery: '3 days', desc: 'Responsive optimization for several pages.' },
        { name: 'Premium', price: '$160', pages: 'Up to 5 pages', delivery: '4 days', desc: 'Responsive improvements across a larger site.' }
      ],
      faq: [
        ['Can you fix my existing website?', 'Yes. I can improve the responsive layout of an existing website.']
      ]
    },
    {
      title: 'UI/UX Design in Figma',
      category: 'UI/UX Design',
      icon: 'fab fa-figma',
      description: 'I will create clean and user-friendly website interface designs in Figma before development.',
      short: 'Thoughtful website interfaces designed around user experience.',
      price: '$70',
      delivery: '3–5 Days',
      badge: 'DESIGN',
      features: [
        'Website UI design',
        'Visual hierarchy and layout',
        'Color and typography system',
        'Reusable components',
        'Desktop and mobile screens',
        'Figma source file'
      ],
      packages: [
        { name: 'Basic', price: '$70', pages: '1 screen', delivery: '3 days', desc: 'One custom website screen.' },
        { name: 'Standard', price: '$140', pages: '3 screens', delivery: '4 days', desc: 'A small multi-page interface.' },
        { name: 'Premium', price: '$240', pages: '5 screens', delivery: '5 days', desc: 'A larger website UI design.' }
      ],
      faq: [
        ['Will I get the Figma file?', 'Yes. The agreed Figma design file will be delivered.']
      ]
    },
    {
      title: 'Website Redesign & Customization',
      category: 'Website Customization',
      icon: 'fas fa-wand-magic-sparkles',
      description: 'I will redesign or customize your existing website to give it a more modern, professional appearance.',
      short: 'Refresh your existing website with a better design and layout.',
      price: '$60',
      delivery: '2–6 Days',
      badge: 'REDESIGN',
      features: [
        'Modern layout improvements',
        'Color and typography updates',
        'Section redesign',
        'Content layout improvements',
        'Responsive adjustments',
        'Visual consistency improvements'
      ],
      packages: [
        { name: 'Basic', price: '$60', pages: '1 page', delivery: '2 days', desc: 'A focused page redesign.' },
        { name: 'Standard', price: '$130', pages: 'Up to 3 pages', delivery: '4 days', desc: 'A multi-page visual refresh.' },
        { name: 'Premium', price: '$230', pages: 'Up to 5 pages', delivery: '6 days', desc: 'A broader website redesign.' }
      ],
      faq: [
        ['Will my existing content remain?', 'Existing content can be retained unless changes are agreed.']
      ]
    },
    {
      title: 'Basic On-Page SEO Setup',
      category: 'SEO',
      icon: 'fas fa-magnifying-glass-chart',
      description: 'I will configure essential on-page SEO elements to help search engines understand your website content.',
      short: 'Essential on-page SEO setup for a better-organized website.',
      price: '$50',
      delivery: '2–4 Days',
      badge: 'SEO',
      features: [
        'SEO title and meta description',
        'Heading structure review',
        'Image alt text setup',
        'XML sitemap configuration',
        'Basic indexing settings review',
        'SEO-friendly URL review'
      ],
      packages: [
        { name: 'Basic', price: '$50', pages: 'Up to 3 pages', delivery: '2 days', desc: 'Essential SEO setup for a small site.' },
        { name: 'Standard', price: '$100', pages: 'Up to 5 pages', delivery: '3 days', desc: 'On-page setup for a growing website.' },
        { name: 'Premium', price: '$160', pages: 'Up to 10 pages', delivery: '4 days', desc: 'On-page setup for a larger website.' }
      ],
      faq: [
        ['Can you guarantee Google ranking?', 'No. SEO rankings depend on many factors and cannot be guaranteed.']
      ]
    },
    {
      title: 'Website Speed Optimization',
      category: 'Performance',
      icon: 'fas fa-gauge-high',
      description: 'I will review your website and improve its loading performance through suitable optimization techniques.',
      short: 'Improve loading performance and create a smoother website experience.',
      price: '$60',
      delivery: '2–4 Days',
      badge: 'PERFORMANCE',
      features: [
        'Performance review',
        'Image optimization',
        'Caching configuration',
        'CSS and JavaScript optimization',
        'Unnecessary asset review',
        'Before and after performance report'
      ],
      packages: [
        { name: 'Basic', price: '$60', pages: 'Basic review', delivery: '2 days', desc: 'A performance review and basic fixes.' },
        { name: 'Standard', price: '$120', pages: 'Full website', delivery: '3 days', desc: 'A wider performance optimization.' },
        { name: 'Premium', price: '$180', pages: 'Advanced review', delivery: '4 days', desc: 'Deeper optimization and reporting.' }
      ],
      faq: [
        ['Can you guarantee a 100 score?', 'No. Results depend on hosting, plugins, theme and third-party scripts.']
      ]
    },
    {
      title: 'Website Maintenance & Support',
      category: 'Maintenance',
      icon: 'fas fa-screwdriver-wrench',
      description: 'I will help maintain your website with updates, content changes and routine technical checks.',
      short: 'Keep your website updated, maintained and running smoothly.',
      price: '$40',
      delivery: 'Ongoing',
      badge: 'SUPPORT',
      features: [
        'WordPress and plugin updates',
        'Content and image updates',
        'Basic website checks',
        'Backup configuration support',
        'Minor layout fixes',
        'Technical assistance'
      ],
      packages: [
        { name: 'Basic', price: '$40', pages: 'Small updates', delivery: '2 days', desc: 'A small maintenance task.' },
        { name: 'Standard', price: '$90', pages: 'Monthly support', delivery: 'Monthly', desc: 'Regular website maintenance.' },
        { name: 'Premium', price: '$160', pages: 'Extended support', delivery: 'Monthly', desc: 'More extensive ongoing support.' }
      ],
      faq: [
        ['Is maintenance a one-time service?', 'It can be one-time or recurring, depending on the selected agreement.']
      ]
    },
    {
      title: 'Website Migration',
      category: 'Website Management',
      icon: 'fas fa-right-left',
      description: 'I will help move your website to a new hosting environment while carefully checking the migrated website.',
      short: 'Move your website to a new hosting provider with care.',
      price: '$70',
      delivery: '2–5 Days',
      badge: 'MIGRATION',
      features: [
        'Website file migration',
        'Database migration',
        'Domain connection assistance',
        'Basic DNS guidance',
        'Post-migration testing',
        'Broken link and asset review'
      ],
      packages: [
        { name: 'Basic', price: '$70', pages: 'Small website', delivery: '2 days', desc: 'Migration of a simple website.' },
        { name: 'Standard', price: '$130', pages: 'Business website', delivery: '3 days', desc: 'Migration of a standard website.' },
        { name: 'Premium', price: '$200', pages: 'Large website', delivery: '5 days', desc: 'Migration of a larger website.' }
      ],
      faq: [
        ['Will my domain change?', 'Not necessarily. Your existing domain can usually remain the same.']
      ]
    },
    {
      title: 'Landing Page Design & Development',
      category: 'Landing Pages',
      icon: 'fas fa-window-maximize',
      description: 'I will create a focused landing page designed to present your offer clearly and encourage visitors to take action.',
      short: 'Conversion-focused landing pages for products, services and campaigns.',
      price: '$70',
      delivery: '2–5 Days',
      badge: 'CONVERSION',
      features: [
        'Custom landing page layout',
        'Hero and CTA sections',
        'Benefits and feature sections',
        'Responsive design',
        'Contact or lead form',
        'Basic on-page SEO'
      ],
      packages: [
        { name: 'Basic', price: '$70', pages: 'Single page', delivery: '2 days', desc: 'A clean, focused landing page.' },
        { name: 'Standard', price: '$140', pages: 'Advanced sections', delivery: '4 days', desc: 'A more detailed campaign landing page.' },
        { name: 'Premium', price: '$220', pages: 'Custom layout', delivery: '5 days', desc: 'A custom landing page with additional sections.' }
      ],
      faq: [
        ['Can you connect a contact form?', 'Yes. A contact or lead form can be included in the agreed scope.']
      ]
    }
  ];

  const container = document.createElement('div');
  container.className = 'sh-srv-container';

  container.innerHTML = `
    <header class="sh-srv-header">
      <span class="sh-srv-eyebrow">WHAT I DO / MY EXPERTISE</span>
      <h2 class="sh-srv-title">Services I <span>Provide</span></h2>
      <p class="sh-srv-subtitle">
        Professional web solutions designed to help your business
        build a stronger and more effective online presence.
      </p>

      <div class="sh-srv-view-switch" aria-label="Service display mode">
        <button class="sh-srv-view-btn is-active" data-view="carousel" type="button">
          <i class="fas fa-cubes"></i> Showcase
        </button>
        <button class="sh-srv-view-btn" data-view="grid" type="button">
          <i class="fas fa-grip"></i> All Services
        </button>
      </div>
    </header>

    <div class="sh-srv-stage" id="shSrvStage">
      <div class="sh-srv-track" id="shSrvTrack"></div>
    </div>

    <div class="sh-srv-controls">
      <button class="sh-srv-nav-btn" id="shSrvPrev" aria-label="Previous service" type="button">
        <i class="fas fa-arrow-left"></i>
      </button>
      <div class="sh-srv-dots" id="shSrvDots"></div>
      <button class="sh-srv-nav-btn" id="shSrvNext" aria-label="Next service" type="button">
        <i class="fas fa-arrow-right"></i>
      </button>
    </div>

    <div class="sh-srv-modal-backdrop" id="shSrvModalBackdrop"
         aria-hidden="true">
      <div class="sh-srv-modal" role="dialog" aria-modal="true"
           aria-labelledby="shSrvModalTitle">
        <button class="sh-srv-modal-close" id="shSrvModalClose"
                type="button" aria-label="Close details">
          <i class="fas fa-times"></i>
        </button>
        <div id="shSrvModalContent"></div>
      </div>
    </div>
  `;

  section.replaceChildren(container);

  const track = container.querySelector('#shSrvTrack');
  const stage = container.querySelector('#shSrvStage');
  const dots = container.querySelector('#shSrvDots');
  const backdrop = container.querySelector('#shSrvModalBackdrop');
  const modalContent = container.querySelector('#shSrvModalContent');
  const closeButton = container.querySelector('#shSrvModalClose');

  let activeIndex = 0;
  let isGrid = false;
  let previousFocus = null;
  let startX = 0;
  let dragging = false;

  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);

  track.innerHTML = services.map((service, index) => `
    <article class="sh-srv-card" data-index="${index}">
      <div class="sh-srv-media">
        <div class="sh-srv-spotlight"></div>
        <div class="sh-srv-img sh-srv-visual-${index % 6}">
          <span class="sh-srv-visual-icon">
            <i class="${service.icon}"></i>
          </span>
          <span class="sh-srv-visual-number">${String(index + 1).padStart(2, '0')}</span>
        </div>
        <div class="sh-srv-card-top">
          <span class="sh-srv-badge">${escapeHTML(service.badge)}</span>
          <span class="sh-srv-num">${String(index + 1).padStart(2, '0')}</span>
        </div>
      </div>

      <div class="sh-srv-body">
        <div class="sh-srv-meta-row">
          <span class="sh-srv-kicker">${escapeHTML(service.category)}</span>
          <span class="sh-srv-delivery">
            <i class="far fa-clock"></i> ${escapeHTML(service.delivery)}
          </span>
        </div>
        <h3 class="sh-srv-card-title">${escapeHTML(service.title)}</h3>
        <p class="sh-srv-card-desc">${escapeHTML(service.short)}</p>
        <div class="sh-srv-tags">
          <span class="sh-srv-tag">Professional</span>
          <span class="sh-srv-tag">Responsive</span>
        </div>
        <div class="sh-srv-footer">
          <div class="sh-srv-price">
            <small>Starting at</small>
            <strong>${escapeHTML(service.price)}</strong>
          </div>
          <button class="sh-srv-cta" data-details="${index}" type="button">
            View More Details <i class="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </article>
  `).join('');

  dots.innerHTML = services.map((_, index) => `
    <button class="sh-srv-dot ${index === 0 ? 'is-active' : ''}"
      data-dot="${index}" aria-label="Go to service ${index + 1}"
      type="button"></button>
  `).join('');

  const cards = [...track.querySelectorAll('.sh-srv-card')];
  const dotButtons = [...dots.querySelectorAll('.sh-srv-dot')];

  function renderPosition() {
    if (isGrid) {
      stage.classList.add('is-grid');
      cards.forEach(card => {
        card.style.transform = '';
        card.style.opacity = '';
        card.style.zIndex = '';
        card.style.pointerEvents = '';
      });
      dots.hidden = true;
      return;
    }

    stage.classList.remove('is-grid');
    dots.hidden = false;

    cards.forEach((card, index) => {
      let offset = index - activeIndex;

      if (offset > services.length / 2) offset -= services.length;
      if (offset < -services.length / 2) offset += services.length;

      const abs = Math.abs(offset);
      const x = offset * 245;
      const z = -abs * 110;
      const rotate = offset * -7;
      const scale = Math.max(0.72, 1 - abs * 0.12);

      card.style.transform =
        `translate3d(${x}px, 0, ${z}px) rotateY(${rotate}deg) scale(${scale})`;
      card.style.opacity = abs > 2 ? '0' : String(1 - abs * 0.2);
      card.style.zIndex = String(20 - abs);
      card.style.pointerEvents = abs > 1 ? 'none' : 'auto';
    });

    dotButtons.forEach((dot, index) => {
      dot.classList.toggle('is-active', index === activeIndex);
    });
  }

  function goTo(index) {
    activeIndex = (index + services.length) % services.length;
    renderPosition();
  }

  function openDetails(index) {
    const service = services[index];
    if (!service) return;

    previousFocus = document.activeElement;

    const features = service.features.map(item => `
      <li><i class="fas fa-check"></i><span>${escapeHTML(item)}</span></li>
    `).join('');

    const packages = service.packages.map((pkg, packageIndex) => `
      <article class="sh-srv-package ${packageIndex === 1 ? 'is-popular' : ''}">
        ${packageIndex === 1 ? '<span class="sh-srv-package-popular">POPULAR</span>' : ''}
        <h4 class="sh-srv-package-name">${escapeHTML(pkg.name)}</h4>
        <strong class="sh-srv-package-price">${escapeHTML(pkg.price)}</strong>
        <p class="sh-srv-package-desc">${escapeHTML(pkg.desc)}</p>
        <ul class="sh-srv-package-includes">
          <li><i class="fas fa-file-alt"></i> ${escapeHTML(pkg.pages)}</li>
          <li><i class="far fa-clock"></i> ${escapeHTML(pkg.delivery)} delivery</li>
        </ul>
        <button class="sh-srv-package-select" data-package="${packageIndex}" type="button">
          Choose ${escapeHTML(pkg.name)}
        </button>
      </article>
    `).join('');

    const faqs = (service.faq || []).map(item => `
      <details class="sh-srv-faq-item">
        <summary>${escapeHTML(item[0])}</summary>
        <p>${escapeHTML(item[1])}</p>
      </details>
    `).join('');

    modalContent.innerHTML = `
      <span class="sh-srv-eyebrow">SERVICE DETAILS / ${escapeHTML(service.category)}</span>
      <h2 class="sh-srv-modal-heading" id="shSrvModalTitle">
        ${escapeHTML(service.title)}
      </h2>
      <p class="sh-srv-modal-intro">${escapeHTML(service.description)}</p>

      <div class="sh-srv-modal-meta">
        <span><i class="far fa-clock"></i> ${escapeHTML(service.delivery)}</span>
        <span><i class="fas fa-tag"></i> Starting at ${escapeHTML(service.price)}</span>
      </div>

      <div class="sh-srv-detail-grid">
        <section class="sh-srv-included-panel">
          <h3>What's Included</h3>
          <p>Here is what you can expect from this service:</p>
          <ul class="sh-srv-modal-list">${features}</ul>
        </section>

        <aside class="sh-srv-order-panel">
          <h3>How It Works</h3>
          <ol class="sh-srv-modal-list sh-srv-steps">
            <li><span>01</span> Share your project requirements.</li>
            <li><span>02</span> Confirm the package and project scope.</li>
            <li><span>03</span> I start working on your project.</li>
            <li><span>04</span> Review the work and receive delivery.</li>
          </ol>
          <div class="sh-srv-revision-note">
            <i class="fas fa-rotate"></i>
            <span>Revisions are provided according to the agreed project scope.</span>
          </div>
        </aside>
      </div>

      <section class="sh-srv-packages-section">
        <span class="sh-srv-eyebrow">FIND THE RIGHT OPTION</span>
        <h3>Choose Your Package</h3>
        <p>Compare the packages and choose the one that matches your project.</p>
        <div class="sh-srv-package-grid">${packages}</div>
      </section>

      ${faqs ? `
        <section class="sh-srv-faq">
          <h3>Frequently Asked Questions</h3>
          ${faqs}
        </section>
      ` : ''}

      <div class="sh-srv-modal-bottom">
        <div>
          <strong>Have a custom requirement?</strong>
          <p>Let's discuss your project and find the right solution.</p>
        </div>
        <a class="sh-srv-modal-primary" id="shSrvContactLink" href="#contact">
          Discuss Your Project <i class="fas fa-arrow-right"></i>
        </a>
      </div>

      <p class="sh-srv-modal-bottom-note">
        Final pricing and delivery time depend on the confirmed project requirements.
      </p>
    `;

    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('sh-srv-modal-open');
    document.body.style.overflow = 'hidden';
    closeButton.focus();
  }

  function closeDetails() {
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('sh-srv-modal-open');
    document.body.style.overflow = '';

    if (previousFocus && typeof previousFocus.focus === 'function') {
      previousFocus.focus();
    }
  }

  container.addEventListener('click', event => {
    const detailsButton = event.target.closest('[data-details]');
    if (detailsButton) {
      openDetails(Number(detailsButton.dataset.details));
      return;
    }

    const dot = event.target.closest('[data-dot]');
    if (dot) {
      goTo(Number(dot.dataset.dot));
      return;
    }

    const packageButton = event.target.closest('[data-package]');
    if (packageButton) {
      const packageIndex = Number(packageButton.dataset.package);
      const serviceIndex = services.findIndex(service =>
        modalContent.querySelector('.sh-srv-modal-heading')?.textContent.trim() === service.title
      );
      const service = services[serviceIndex];
      const pkg = service?.packages[packageIndex];

      if (!service || !pkg) return;

      const message = [
        `Hello, I am interested in your ${service.title} service.`,
        `Package: ${pkg.name}`,
        `Price reference: ${pkg.price}`,
        `Scope: ${pkg.pages}`,
        `Delivery: ${pkg.delivery}`,
        'Please contact me to discuss the project details.'
      ].join('\n');

      const contact = document.getElementById('contact');
      const subjectField = document.querySelector('#contact-form [name="subject"]');
      const messageField = document.querySelector('#contact-form [name="message"]');

      if (subjectField) subjectField.value = `Service Inquiry: ${service.title}`;
      if (messageField) messageField.value = message;

      closeDetails();
      contact?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (event.target.closest('#shSrvModalClose')) {
      closeDetails();
      return;
    }

    if (event.target === backdrop) closeDetails();

    const viewButton = event.target.closest('[data-view]');
    if (viewButton) {
      isGrid = viewButton.dataset.view === 'grid';
      container.querySelectorAll('.sh-srv-view-btn').forEach(button => {
        button.classList.toggle('is-active', button === viewButton);
      });
      renderPosition();
    }

    if (event.target.closest('#shSrvPrev')) goTo(activeIndex - 1);
    if (event.target.closest('#shSrvNext')) goTo(activeIndex + 1);
  });

  document.addEventListener('keydown', event => {
    if (!backdrop.classList.contains('is-open')) return;

    if (event.key === 'Escape') closeDetails();

    if (event.key === 'Tab') {
      const focusable = [...backdrop.querySelectorAll(
        'button, a[href], input, select, textarea, summary, [tabindex]:not([tabindex="-1"])'
      )].filter(element => !element.disabled && element.offsetParent !== null);

      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // Touch swipe and mouse drag
  stage.addEventListener('pointerdown', event => {
    if (isGrid || event.target.closest('button, a')) return;
    startX = event.clientX;
    dragging = true;
  });

  stage.addEventListener('pointerup', event => {
    if (!dragging) return;
    const difference = event.clientX - startX;
    if (Math.abs(difference) > 45) {
      goTo(activeIndex + (difference < 0 ? 1 : -1));
    }
    dragging = false;
  });

  stage.addEventListener('pointercancel', () => {
    dragging = false;
  });

  // Card spotlight
  cards.forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduceMotion) {
    let wheelLock = false;

    stage.addEventListener('wheel', event => {
      if (isGrid || Math.abs(event.deltaX) < Math.abs(event.deltaY)) return;
      if (wheelLock) return;

      wheelLock = true;
      goTo(activeIndex + (event.deltaX > 0 ? 1 : -1));

      window.setTimeout(() => {
        wheelLock = false;
      }, 450);
    }, { passive: true });
  }

  renderPosition();
})();
