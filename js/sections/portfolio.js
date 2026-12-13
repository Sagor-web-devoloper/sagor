/* =========================================================
   PORTFOLIO — PREMIUM 3D COVERFLOW SLIDER
   File: js/sections/portfolio.js (Mobile Optimized)
========================================================= */

(() => {
    'use strict';

    /* =========================================
       1. PROJECT DATA
    ========================================= */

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

    /* =========================================
       2. ELEMENTS & STATE
    ========================================= */

    const grid = document.getElementById('portfolio-grid');
    const filterWrap = document.getElementById('portfolio-filters');

    if (!grid) return;

    let filteredProjects = [...projects];
    let activeIndex = 0;
    let resizeFrame = null;
    let suppressCardClick = false;
    let carouselController = null;

    const isMobileView = () => window.innerWidth <= 767;

    /* =========================================
       3. SAFE HTML
    ========================================= */

    const escapeHTML = (value) => {
        return String(value).replace(/[&<>"']/g, (char) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[char]);
    };

    /* =========================================
       4. PROJECT PREVIEW
    ========================================= */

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

    /* =========================================
       5. PROJECT CARD
    ========================================= */

    const createProjectCard = (project, index) => `
        <article
            class="project-card"
            data-index="${index}"
            aria-label="${escapeHTML(project.title)}"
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

    /* =========================================
       6. CAROUSEL STRUCTURE
    ========================================= */

    const renderCarousel = () => {
        if (carouselController) {
            carouselController.abort();
        }
        carouselController = new AbortController();

        if (!filteredProjects.length) {
            grid.innerHTML = `
                <div class="portfolio-empty">
                    No projects found in this category.
                </div>
            `;
            return;
        }

        activeIndex = 0;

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

        requestAnimationFrame(() => {
            updateCarousel();
        });
    };

    /* =========================================
       7. UPDATE 3D POSITIONS
    ========================================= */

    const updateCarousel = () => {
        const stage = grid.querySelector('#portfolio-stage');

        if (!stage) return;

        const cards = [...stage.querySelectorAll('.project-card')];
        const dots = grid.querySelectorAll('.portfolio-dot');
        const counter = grid.querySelector('#portfolio-counter');

        const total = cards.length;
        const stageWidth = stage.clientWidth;

        if (!total || !stageWidth) return;

        const activeCard = cards[activeIndex];

        if (!activeCard) return;

        const cardWidth = activeCard.getBoundingClientRect().width;
        const mobile = isMobileView();

        const sideDistance = mobile
            ? Math.min(cardWidth * 0.85, stageWidth * 0.85)
            : Math.min(cardWidth * 0.72, (stageWidth + cardWidth) * 0.42);

        cards.forEach((card, index) => {
            let offset = index - activeIndex;

            if (offset > total / 2) {
                offset -= total;
            }

            if (offset < -total / 2) {
                offset += total;
            }

            const distance = Math.abs(offset);
            const isActive = index === activeIndex;
            const isSide = distance === 1;
            const isFar = distance === 2;

            card.classList.remove(
                'is-active',
                'is-side',
                'is-far',
                'is-visible',
                'is-hidden'
            );

            card.style.setProperty(
                '--translate-x',
                `${Math.round(offset * sideDistance)}px`
            );

            card.style.setProperty(
                '--rotate-y',
                mobile ? '0deg' : `${offset * -17}deg`
            );

            const scale = isActive
                ? 1
                : isSide
                    ? (mobile ? 0.9 : 0.86)
                    : 0.72;

            card.style.setProperty('--card-scale', scale);

            card.style.zIndex = isActive
                ? '100'
                : isSide
                    ? '50'
                    : isFar
                        ? '10'
                        : '0';

            if (isActive) {
                card.classList.add('is-active');
                card.setAttribute('aria-hidden', 'false');
            } else if (isSide) {
                card.classList.add('is-visible', 'is-side');
                card.setAttribute('aria-hidden', 'false');
            } else if (isFar) {
                card.classList.add('is-visible', 'is-far');
                card.setAttribute('aria-hidden', 'true');
            } else {
                card.classList.add('is-hidden');
                card.setAttribute('aria-hidden', 'true');
            }
        });

        dots.forEach((dot, index) => {
            const isActive = index === activeIndex;

            dot.classList.toggle('active', isActive);
            dot.setAttribute('aria-current', String(isActive));
        });

        if (counter) {
            counter.textContent =
                `${String(activeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
        }
    };

    /* =========================================
       8. SLIDE NAVIGATION
    ========================================= */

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

    /* =========================================
       9. CAROUSEL EVENTS + POINTER DRAG
    ========================================= */

    const attachCarouselEvents = (signal) => {
        const stage = grid.querySelector('#portfolio-stage');
        const prev = grid.querySelector('#portfolio-prev');
        const next = grid.querySelector('#portfolio-next');
        const pagination = grid.querySelector('#portfolio-pagination');

        if (!stage) return;

        prev?.addEventListener('click', prevSlide, { signal });
        next?.addEventListener('click', nextSlide, { signal });

        pagination?.addEventListener('click', (event) => {
            const dot = event.target.closest('[data-slide]');

            if (!dot) return;

            goToSlide(Number(dot.dataset.slide));
        }, { signal });

        let startX = 0;
        let startY = 0;
        let currentX = 0;
        let isPointerDown = false;
        let isDragging = false;

        stage.addEventListener('pointerdown', (event) => {
            if (event.pointerType === 'mouse' && event.button !== 0) return;
            if (event.target.closest('a, button')) return;

            isPointerDown = true;
            isDragging = false;

            startX = event.clientX;
            startY = event.clientY;
            currentX = event.clientX;

            stage.classList.add('is-grabbing');
            stage.setPointerCapture(event.pointerId);
        }, { signal });

        stage.addEventListener('pointermove', (event) => {
            if (!isPointerDown) return;

            currentX = event.clientX;
            const dx = currentX - startX;
            const dy = event.clientY - startY;

            if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
                isDragging = true;
                stage.classList.add('is-dragging');
            }

            if (isDragging && event.cancelable) {
                event.preventDefault();
            }
        }, { signal, passive: false });

        const finishDrag = () => {
            if (!isPointerDown) return;

            const distance = currentX - startX;

            if (isDragging && Math.abs(distance) > 50) {
                suppressCardClick = true;

                if (distance < 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }

                window.setTimeout(() => {
                    suppressCardClick = false;
                }, 350);
            }

            isPointerDown = false;
            isDragging = false;

            stage.classList.remove('is-grabbing', 'is-dragging');
        };

        stage.addEventListener('pointerup', finishDrag, { signal });
        stage.addEventListener('pointercancel', finishDrag, { signal });

        stage.addEventListener('lostpointercapture', () => {
            if (isPointerDown) {
                finishDrag();
            }
        }, { signal });

        stage.addEventListener('click', (event) => {
            if (suppressCardClick) return;
            if (event.target.closest('a, button')) return;

            const card = event.target.closest('.project-card');

            if (!card || card.classList.contains('is-hidden')) return;

            const index = Number(card.dataset.index);

            if (!Number.isInteger(index)) return;

            if (index !== activeIndex) {
                goToSlide(index);
            }
        }, { signal });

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

    /* =========================================
       10. CATEGORY FILTERS
    ========================================= */

    if (filterWrap) {
        filterWrap.addEventListener('click', (event) => {
            const button = event.target.closest('.filter-btn');

            if (!button || !filterWrap.contains(button)) return;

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

            activeIndex = 0;

            renderCarousel();
        });

        filterWrap.querySelectorAll('.filter-btn').forEach((button) => {
            button.setAttribute(
                'aria-pressed',
                String(button.classList.contains('active'))
            );
        });
    }

    /* =========================================
       11. RESPONSIVE RESIZE
    ========================================= */

    window.addEventListener('resize', () => {
        if (resizeFrame) {
            cancelAnimationFrame(resizeFrame);
        }

        resizeFrame = requestAnimationFrame(() => {
            updateCarousel();
            resizeFrame = null;
        });
    }, { passive: true });

    /* =========================================
       12. INITIALIZE
    ========================================= */

    renderCarousel();

})();