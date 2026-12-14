/* =========================================================
   MD SAGOR HOSSAIN — PREMIUM 3D PORTFOLIO ENGINE
   File: js/sections/portfolio.js

   Features:
   - 3D Circular Coverflow
   - Smooth Perspective Rotation
   - Infinite Navigation
   - Touch Swipe & Mouse Drag
   - Category Filtering
   - Responsive Layout
   - Performance Optimized
========================================================= */

(() => {
    'use strict';


    /* =====================================================
       01. PROJECT DATA
    ===================================================== */

    const projects = [
        {
            title: 'Corporate WordPress Platform',
            cat: 'WordPress Websites',
            desc: 'Custom WordPress architecture with responsive blocks and SEO-ready markup.'
        },
        {
            title: 'Modern Business Showcase',
            cat: 'Business Websites',
            desc: 'Clean corporate identity website designed for service clarity and lead capture.'
        },
        {
            title: 'WooCommerce Storefront',
            cat: 'E-commerce Websites',
            desc: 'Full online shop with product filtering, cart drawer, and optimized checkout.'
        },
        {
            title: 'High-Conversion Product Funnel',
            cat: 'Landing Pages',
            desc: 'Focused single-page layout engineered for fast loading and clear calls to action.'
        },
        {
            title: 'Dark SaaS Interface Concept',
            cat: 'UI/UX Designs',
            desc: 'Glassmorphic dashboard and landing page UI crafted in Figma.'
        },
        {
            title: 'Creative Developer Portfolio',
            cat: 'Portfolio Websites',
            desc: 'Personal brand showcase featuring smooth scroll reveals and modular sections.'
        }
    ];


    /* =====================================================
       02. ELEMENTS & STATE
    ===================================================== */

    const grid = document.getElementById('portfolio-grid');
    const filterWrap = document.getElementById('portfolio-filters');

    if (!grid) return;

    let filteredProjects = [...projects];

    let activeIndex = 0;

    let resizeFrame = null;
    let carouselController = null;

    let suppressCardClick = false;

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    const getDevice = () => {
        const width = window.innerWidth;

        if (width <= 520) return 'mobile';
        if (width <= 768) return 'tablet';
        if (width <= 1100) return 'small-desktop';

        return 'desktop';
    };


    /* =====================================================
       03. SAFE HTML
    ===================================================== */

    const escapeHTML = (value) => {
        return String(value).replace(/[&<>"']/g, (char) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[char]);
    };


    /* =====================================================
       04. PROJECT PREVIEW
    ===================================================== */

    const createPreview = (index) => `
        <div class="project-preview preview-theme-${(index % 6) + 1}">

            <div class="preview-browser">
                <span></span>
                <span></span>
                <span></span>
                <div class="preview-address"></div>
            </div>

            <div class="preview-content">

                <div class="preview-nav">

                    <div class="preview-logo"></div>

                    <div class="preview-nav-lines">
                        <i></i>
                        <i></i>
                        <i></i>
                    </div>

                </div>

                <div class="preview-hero">

                    <div class="preview-copy">

                        <span class="preview-kicker"></span>

                        <span class="preview-heading"></span>
                        <span class="preview-heading short"></span>

                        <span class="preview-description"></span>
                        <span class="preview-description short"></span>

                        <span class="preview-button"></span>

                    </div>

                    <div class="preview-art"></div>

                </div>

                <div class="preview-bottom">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

            </div>

        </div>
    `;


    /* =====================================================
       05. PROJECT CARD
    ===================================================== */

    const createProjectCard = (project, index) => `
        <article
            class="project-card"
            data-index="${index}"
            aria-label="${escapeHTML(project.title)}"
            aria-hidden="true"
        >

            <div class="project-thumb">

                ${createPreview(index)}

            </div>

            <div class="project-body">

                <div>

                    <div class="project-info-top">

                        <span class="project-cat">
                            ${escapeHTML(project.cat)}
                        </span>

                        <span class="project-number">
                            ${String(index + 1).padStart(2, '0')}
                            /
                            ${String(filteredProjects.length).padStart(2, '0')}
                        </span>

                    </div>

                    <h3>${escapeHTML(project.title)}</h3>

                    <p>${escapeHTML(project.desc)}</p>

                </div>

                <div class="project-actions">

                    <a href="#contact" class="btn btn-primary">
                        Request Demo
                    </a>

                    <a href="#contact" class="btn btn-outline">
                        Project Details
                    </a>

                </div>

            </div>

        </article>
    `;


    /* =====================================================
       06. RENDER CAROUSEL
    ===================================================== */

    const renderCarousel = () => {

        if (carouselController) {
            carouselController.abort();
        }

        carouselController = new AbortController();

        activeIndex = 0;

        if (!filteredProjects.length) {

            grid.innerHTML = `
                <div class="portfolio-empty">
                    No projects found in this category.
                </div>
            `;

            return;
        }

        grid.innerHTML = `

            <div class="portfolio-carousel">

                <div
                    class="portfolio-stage"
                    id="portfolio-stage"
                    role="region"
                    aria-label="Project showcase"
                    aria-roledescription="carousel"
                    tabindex="0"
                >

                    ${filteredProjects.map((project, index) =>
                        createProjectCard(project, index)
                    ).join('')}

                </div>

                <div class="portfolio-controls">

                    <button
                        type="button"
                        class="portfolio-arrow"
                        id="portfolio-prev"
                        aria-label="Previous project"
                    >
                        &#8592;
                    </button>

                    <div
                        class="portfolio-pagination"
                        id="portfolio-pagination"
                        aria-label="Choose project"
                    >

                        ${filteredProjects.map((project, index) => `
                            <button
                                type="button"
                                class="portfolio-dot ${index === 0 ? 'active' : ''}"
                                data-slide="${index}"
                                aria-label="Show project ${index + 1}"
                                aria-current="${index === 0 ? 'true' : 'false'}"
                            ></button>
                        `).join('')}

                    </div>

                    <span
                        class="portfolio-counter"
                        id="portfolio-counter"
                        aria-live="polite"
                    >
                        01 / ${String(filteredProjects.length).padStart(2, '0')}
                    </span>

                    <button
                        type="button"
                        class="portfolio-arrow"
                        id="portfolio-next"
                        aria-label="Next project"
                    >
                        &#8594;
                    </button>

                </div>

            </div>
        `;

        attachCarouselEvents(carouselController.signal);

        requestAnimationFrame(updateCarousel);
    };


    /* =====================================================
       07. 3D POSITION ENGINE
    ===================================================== */

    const updateCarousel = () => {

        const stage = grid.querySelector('#portfolio-stage');

        if (!stage) return;

        const cards = [
            ...stage.querySelectorAll('.project-card')
        ];

        const dots = grid.querySelectorAll('.portfolio-dot');

        const counter = grid.querySelector('#portfolio-counter');

        const total = cards.length;

        if (!total) return;

        const activeCard = cards[activeIndex];

        if (!activeCard) return;

        const stageWidth = stage.clientWidth;

        const cardWidth = activeCard.offsetWidth;

        const device = getDevice();

        if (!stageWidth || !cardWidth) return;


        /* DEVICE-SPECIFIC DISTANCE */

        const distanceFactor = {
            mobile: 0.87,
            tablet: 0.78,
            'small-desktop': 0.70,
            desktop: 0.67
        };

        const sideDistance = Math.min(
            cardWidth * distanceFactor[device],
            stageWidth * (
                device === 'mobile' ? 0.88 : 0.65
            )
        );


        /* DEVICE-SPECIFIC 3D ROTATION */

        const rotationAmount = {
            mobile: 10,
            tablet: 15,
            'small-desktop': 19,
            desktop: 23
        };

        const rotation = rotationAmount[device];

        const activeScale = 1;

        cards.forEach((card, index) => {

            let offset = index - activeIndex;

            /* INFINITE CIRCULAR POSITION */

            if (offset > total / 2) {
                offset -= total;
            }

            if (offset < -total / 2) {
                offset += total;
            }

            const distance = Math.abs(offset);

            const isActive = offset === 0;
            const isSide = distance === 1;
            const isFar = distance === 2;

            const isVisible = isActive || isSide || isFar;


            /* REMOVE PREVIOUS STATES */

            card.classList.remove(
                'is-active',
                'is-side',
                'is-far',
                'is-visible',
                'is-hidden'
            );


            /* SCALE */

            let scale = 0.66;

            if (isActive) {
                scale = activeScale;
            } else if (isSide) {
                scale = device === 'mobile' ? 0.83 : 0.84;
            } else if (isFar) {
                scale = 0.68;
            }


            /* DEPTH */

            let depth = -260;

            if (isActive) {
                depth = 0;
            } else if (isSide) {
                depth = device === 'mobile' ? -75 : -100;
            } else if (isFar) {
                depth = -280;
            }


            /* VERTICAL POSITION */

            const vertical = isActive
                ? 0
                : isSide
                    ? 12
                    : 24;


            /* ROTATION */

            const rotateY = offset * -rotation;


            /* TRANSFORM VALUES */

            card.style.setProperty(
                '--translate-x',
                `${Math.round(offset * sideDistance)}px`
            );

            card.style.setProperty(
                '--translate-y',
                `${vertical}px`
            );

            card.style.setProperty(
                '--translate-z',
                `${depth}px`
            );

            card.style.setProperty(
                '--rotate-y',
                `${rotateY}deg`
            );

            card.style.setProperty(
                '--card-scale',
                scale
            );


            /* Z-INDEX */

            card.style.zIndex = String(
                isActive ? 100 :
                isSide ? 50 :
                isFar ? 10 : 0
            );


            /* VISIBILITY */

            if (isActive) {

                card.classList.add('is-active');

            } else if (isSide) {

                card.classList.add('is-visible', 'is-side');

            } else if (isFar) {

                card.classList.add('is-visible', 'is-far');

            } else {

                card.classList.add('is-hidden');

            }

            card.setAttribute(
                'aria-hidden',
                String(!isActive)
            );

            /* Hide non-active card actions from keyboard navigation. */

            card.querySelectorAll('a, button').forEach((element) => {
                element.tabIndex = isActive ? 0 : -1;
            });

        });


        /* PAGINATION */

        dots.forEach((dot, index) => {

            const isActive = index === activeIndex;

            dot.classList.toggle('active', isActive);

            dot.setAttribute(
                'aria-current',
                String(isActive)
            );

        });


        /* COUNTER */

        if (counter) {

            counter.textContent =
                `${String(activeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

        }

    };


    /* =====================================================
       08. SLIDE NAVIGATION
    ===================================================== */

    const goToSlide = (index) => {

        const total = filteredProjects.length;

        if (!total) return;

        activeIndex = (index + total) % total;

        updateCarousel();

    };

    const nextSlide = () => {
        goToSlide(activeIndex + 1);
    };

    const prevSlide = () => {
        goToSlide(activeIndex - 1);
    };


    /* =====================================================
       09. POINTER DRAG & TOUCH SWIPE
    ===================================================== */

    const attachCarouselEvents = (signal) => {

        const stage = grid.querySelector('#portfolio-stage');

        const prev = grid.querySelector('#portfolio-prev');

        const next = grid.querySelector('#portfolio-next');

        const pagination = grid.querySelector('#portfolio-pagination');

        if (!stage) return;


        /* BUTTON EVENTS */

        prev?.addEventListener('click', prevSlide, { signal });

        next?.addEventListener('click', nextSlide, { signal });


        /* DOT NAVIGATION */

        pagination?.addEventListener('click', (event) => {

            const dot = event.target.closest('[data-slide]');

            if (!dot) return;

            goToSlide(Number(dot.dataset.slide));

        }, { signal });


        /* POINTER STATE */

        let startX = 0;
        let startY = 0;

        let currentX = 0;

        let pointerId = null;

        let isPointerDown = false;
        let isDragging = false;


        /* POINTER DOWN */

        stage.addEventListener('pointerdown', (event) => {

            if (event.pointerType === 'mouse' && event.button !== 0) {
                return;
            }

            if (event.target.closest('a, button')) {
                return;
            }

            isPointerDown = true;
            isDragging = false;

            pointerId = event.pointerId;

            startX = event.clientX;
            startY = event.clientY;

            currentX = event.clientX;

            stage.classList.add('is-grabbing');

            try {
                stage.setPointerCapture(event.pointerId);
            } catch (_) {}

        }, { signal });


        /* POINTER MOVE */

        stage.addEventListener('pointermove', (event) => {

            if (!isPointerDown || event.pointerId !== pointerId) {
                return;
            }

            currentX = event.clientX;

            const dx = currentX - startX;

            const dy = event.clientY - startY;

            if (
                Math.abs(dx) > 9 &&
                Math.abs(dx) > Math.abs(dy) * 1.15
            ) {

                isDragging = true;

                stage.classList.add('is-dragging');

            }

            if (isDragging && event.cancelable) {
                event.preventDefault();
            }

        }, { signal, passive: false });


        /* POINTER END */

        const finishDrag = (event) => {

            if (!isPointerDown) return;

            if (event && event.pointerId !== pointerId) return;

            const distance = currentX - startX;

            if (isDragging && Math.abs(distance) > 45) {

                suppressCardClick = true;

                if (distance < 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }

                requestAnimationFrame(() => {
                    suppressCardClick = false;
                });

            }

            isPointerDown = false;
            isDragging = false;

            pointerId = null;

            stage.classList.remove(
                'is-grabbing',
                'is-dragging'
            );

        };


        stage.addEventListener('pointerup', finishDrag, { signal });

        stage.addEventListener('pointercancel', finishDrag, { signal });

        stage.addEventListener('lostpointercapture', finishDrag, { signal });


        /* CLICK SIDE CARDS */

        stage.addEventListener('click', (event) => {

            if (suppressCardClick) return;

            if (event.target.closest('a, button')) return;

            const card = event.target.closest('.project-card');

            if (!card || card.classList.contains('is-hidden')) {
                return;
            }

            const index = Number(card.dataset.index);

            if (!Number.isInteger(index)) return;

            if (index !== activeIndex) {
                goToSlide(index);
            }

        }, { signal });


        /* KEYBOARD */

        stage.addEventListener('keydown', (event) => {

            if (event.key === 'ArrowRight') {

                event.preventDefault();

                nextSlide();

            }

            if (event.key === 'ArrowLeft') {

                event.preventDefault();

                prevSlide();

            }

        }, { signal });

    };


    /* =====================================================
       10. CATEGORY FILTERS
    ===================================================== */

    if (filterWrap) {

        filterWrap.addEventListener('click', (event) => {

            const button = event.target.closest('.filter-btn');

            if (!button || !filterWrap.contains(button)) {
                return;
            }

            filterWrap.querySelectorAll('.filter-btn').forEach((item) => {

                item.classList.remove('active');

                item.setAttribute('aria-pressed', 'false');

            });

            button.classList.add('active');

            button.setAttribute('aria-pressed', 'true');

            const category = button.dataset.cat || 'All';

            filteredProjects = category === 'All'
                ? [...projects]
                : projects.filter((project) => project.cat === category);

            renderCarousel();

        });

    }


    /* =====================================================
       11. RESPONSIVE RESIZE
    ===================================================== */

    window.addEventListener('resize', () => {

        if (resizeFrame) {
            cancelAnimationFrame(resizeFrame);
        }

        resizeFrame = requestAnimationFrame(() => {

            updateCarousel();

            resizeFrame = null;

        });

    }, { passive: true });


    /* =====================================================
       12. INITIALIZE
    ===================================================== */

    renderCarousel();


})();
