/* =========================================================
   MD SAGOR HOSSAIN — PORTFOLIO ENGINE
   Lightweight Responsive Coverflow
========================================================= */

(() => {
    'use strict';

    const grid = document.getElementById('portfolio-grid');
    const filterWrap = document.getElementById('portfolio-filters');

    if (!grid || grid.dataset.portfolioReady === 'true') return;
    grid.dataset.portfolioReady = 'true';

    /* ================= PROJECT DATA ================= */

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

    /* ================= STATE ================= */

    let filteredProjects = [...projects];
    let activeIndex = 0;
    let resizeFrame = 0;
    let clickBlockFrame = 0;
    let suppressClick = false;
    let isDestroyed = false;

    let carouselController = null;
    let filterController = null;

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    /* ================= HELPERS ================= */

    const escapeHTML = (value) => {
        return String(value).replace(/[&<>"']/g, (char) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[char]);
    };

    const getDevice = () => {
        const width = window.innerWidth;

        if (width <= 600) return 'mobile';
        if (width <= 900) return 'tablet';
        if (width <= 1100) return 'small-desktop';

        return 'desktop';
    };

    const wrapIndex = (index, total) => {
        return ((index % total) + total) % total;
    };

    const getOffset = (index, current, total) => {
        let offset = index - current;

        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;

        return offset;
    };

    /* ================= PREVIEW ================= */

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
                        <i></i><i></i><i></i>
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

    /* ================= CARD ================= */

    const createCard = (project, index) => `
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
                            ${String(index + 1).padStart(2, '0')} /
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

    /* ================= CAROUSEL HTML ================= */

    const createCarousel = () => `
        <div class="portfolio-carousel">

            <div
                class="portfolio-stage"
                id="portfolio-stage"
                role="region"
                aria-label="Project showcase"
                aria-roledescription="carousel"
                tabindex="0"
            >
                ${filteredProjects.map(createCard).join('')}
            </div>

            <div class="portfolio-controls">

                <button
                    type="button"
                    class="portfolio-arrow"
                    id="portfolio-prev"
                    aria-label="Previous project"
                >&#8592;</button>

                <div
                    class="portfolio-pagination"
                    id="portfolio-pagination"
                    aria-label="Choose project"
                >
                    ${filteredProjects.map((_, index) => `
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
                >01 / ${String(filteredProjects.length).padStart(2, '0')}</span>

                <button
                    type="button"
                    class="portfolio-arrow"
                    id="portfolio-next"
                    aria-label="Next project"
                >&#8594;</button>

            </div>
        </div>
    `;

    /* ================= LAYOUT ================= */

    const getLayout = (stage, card) => {
        const device = getDevice();
        const stageWidth = stage.clientWidth;
        const cardWidth = card.offsetWidth;

        let distanceRatio = 0.34;
        let sideScale = 0.84;
        let farScale = 0.68;
        let rotation = 17;
        let sideDepth = -80;
        let farDepth = -190;

        if (device === 'small-desktop') {
            distanceRatio = 0.36;
            sideScale = 0.82;
            farScale = 0.65;
            rotation = 16;
            sideDepth = -75;
            farDepth = -175;
        }

        if (device === 'tablet') {
            distanceRatio = 0.39;
            sideScale = 0.80;
            farScale = 0.62;
            rotation = 13;
            sideDepth = -60;
            farDepth = -145;
        }

        if (device === 'mobile') {
            distanceRatio = 0.43;
            sideScale = 0.76;
            farScale = 0.60;
            rotation = 10;
            sideDepth = -45;
            farDepth = -110;
        }

        const sideDistance = Math.min(
            cardWidth * 1.05,
            stageWidth * distanceRatio
        );

        return {
            sideDistance,
            sideScale,
            farScale,
            rotation,
            sideDepth,
            farDepth
        };
    };

    /* ================= POSITION ENGINE ================= */

    const updateCarousel = () => {
        if (isDestroyed) return;

        const stage = grid.querySelector('#portfolio-stage');
        if (!stage) return;

        const cards = [...stage.querySelectorAll('.project-card')];
        const dots = grid.querySelectorAll('.portfolio-dot');
        const counter = grid.querySelector('#portfolio-counter');

        const total = cards.length;
        if (!total) return;

        activeIndex = wrapIndex(activeIndex, total);

        const layout = getLayout(stage, cards[activeIndex]);

        cards.forEach((card, index) => {
            const offset = getOffset(index, activeIndex, total);
            const distance = Math.abs(offset);

            const active = distance === 0;
            const side = distance === 1;
            const far = distance === 2;
            const visible = active || side || far;

            const scale = active
                ? 1
                : side
                    ? layout.sideScale
                    : layout.farScale;

            const depth = active
                ? 0
                : side
                    ? layout.sideDepth
                    : layout.farDepth;

            const vertical = active ? 0 : side ? 10 : 18;
            const rotation = offset * -layout.rotation;
            const translateX = offset * layout.sideDistance;

            card.style.setProperty('--translate-x', `${translateX}px`);
            card.style.setProperty('--translate-y', `${vertical}px`);
            card.style.setProperty('--translate-z', `${depth}px`);
            card.style.setProperty('--rotate-y', `${rotation}deg`);
            card.style.setProperty('--card-scale', String(scale));

            card.classList.toggle('is-active', active);
            card.classList.toggle('is-side', side);
            card.classList.toggle('is-far', far);
            card.classList.toggle('is-hidden', !visible);

            card.style.zIndex = active ? '10' : side ? '5' : far ? '2' : '0';

            card.setAttribute('aria-hidden', String(!active));

            card.querySelectorAll('a, button').forEach((element) => {
                element.tabIndex = active ? 0 : -1;
            });
        });

        dots.forEach((dot, index) => {
            const active = index === activeIndex;

            dot.classList.toggle('active', active);
            dot.setAttribute('aria-current', String(active));
        });

        if (counter) {
            counter.textContent =
                `${String(activeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
        }
    };

    /* ================= NAVIGATION ================= */

    const goToSlide = (index) => {
        if (!filteredProjects.length) return;

        activeIndex = wrapIndex(index, filteredProjects.length);
        updateCarousel();
    };

    const nextSlide = () => goToSlide(activeIndex + 1);
    const prevSlide = () => goToSlide(activeIndex - 1);

    /* ================= EVENTS ================= */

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

        /* Pointer swipe */

        let pointerDown = false;
        let dragging = false;
        let startX = 0;
        let startY = 0;
        let currentX = 0;
        let pointerId = null;

        stage.addEventListener('pointerdown', (event) => {
            if (event.button !== undefined && event.button !== 0) return;
            if (event.target.closest('a, button')) return;

            pointerDown = true;
            dragging = false;
            pointerId = event.pointerId;

            startX = event.clientX;
            startY = event.clientY;
            currentX = event.clientX;

            stage.classList.add('is-grabbing');

            try {
                stage.setPointerCapture(pointerId);
            } catch (_) {}
        }, { signal });

        stage.addEventListener('pointermove', (event) => {
            if (!pointerDown || event.pointerId !== pointerId) return;

            currentX = event.clientX;

            const dx = currentX - startX;
            const dy = event.clientY - startY;

            if (
                Math.abs(dx) > 10 &&
                Math.abs(dx) > Math.abs(dy) * 1.2
            ) {
                dragging = true;
            }

            if (dragging && event.cancelable) {
                event.preventDefault();
            }
        }, { signal, passive: false });

        const finishPointer = (event) => {
            if (!pointerDown) return;
            if (event && event.pointerId !== pointerId) return;

            const movement = currentX - startX;

            if (dragging && Math.abs(movement) > 45) {
                suppressClick = true;

                if (clickBlockFrame) {
                    cancelAnimationFrame(clickBlockFrame);
                }

                if (movement < 0) nextSlide();
                else prevSlide();

                clickBlockFrame = requestAnimationFrame(() => {
                    suppressClick = false;
                    clickBlockFrame = 0;
                });
            }

            pointerDown = false;
            dragging = false;
            pointerId = null;
            stage.classList.remove('is-grabbing');
        };

        stage.addEventListener('pointerup', finishPointer, { signal });
        stage.addEventListener('pointercancel', finishPointer, { signal });
        stage.addEventListener('lostpointercapture', finishPointer, { signal });

        /* Side card click */

        stage.addEventListener('click', (event) => {
            if (suppressClick) return;
            if (event.target.closest('a, button')) return;

            const card = event.target.closest('.project-card');
            if (!card || card.classList.contains('is-hidden')) return;

            const index = Number(card.dataset.index);
            if (Number.isInteger(index)) goToSlide(index);
        }, { signal });

        /* Keyboard */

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

    /* ================= FILTERS ================= */

    const attachFilterEvents = () => {
        if (!filterWrap) return;

        filterController = new AbortController();

        filterWrap.addEventListener('click', (event) => {
            const button = event.target.closest('.filter-btn');
            if (!button) return;

            filterWrap.querySelectorAll('.filter-btn').forEach((item) => {
                const active = item === button;

                item.classList.toggle('active', active);
                item.setAttribute('aria-pressed', String(active));
            });

            const category = button.dataset.cat || 'All';

            filteredProjects = category === 'All'
                ? [...projects]
                : projects.filter((project) => project.cat === category);

            renderCarousel();
        }, { signal: filterController.signal });
    };

    /* ================= RENDER ================= */

    const renderCarousel = () => {
        if (isDestroyed) return;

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

        grid.innerHTML = createCarousel();

        attachCarouselEvents(carouselController.signal);

        requestAnimationFrame(() => {
            if (!isDestroyed) updateCarousel();
        });
    };

    /* ================= RESIZE ================= */

    const handleResize = () => {
        if (resizeFrame) cancelAnimationFrame(resizeFrame);

        resizeFrame = requestAnimationFrame(() => {
            updateCarousel();
            resizeFrame = 0;
        });
    };

    window.addEventListener('resize', handleResize, { passive: true });

    /* ================= INITIALIZE ================= */

    attachFilterEvents();
    renderCarousel();

    /* ================= CLEANUP ================= */

    window.addEventListener('pagehide', () => {
        isDestroyed = true;

        carouselController?.abort();
        filterController?.abort();

        if (resizeFrame) cancelAnimationFrame(resizeFrame);
        if (clickBlockFrame) cancelAnimationFrame(clickBlockFrame);

        window.removeEventListener('resize', handleResize);
    }, { once: true });

})();