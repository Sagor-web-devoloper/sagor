/* =========================================================
   MD SAGOR HOSSAIN — WORK PROCESS
   Design: Creative Timeline
   File: js/sections/process.js (Mobile Optimized)
========================================================= */

(() => {
    'use strict';

    const grid = document.getElementById('process-grid');

    if (!grid || grid.dataset.initialized === 'true') {
        return;
    }

    grid.dataset.initialized = 'true';

    /* PROCESS DATA */

    const steps = [
        {
            num: '01',
            title: 'Discover',
            desc: "Understand the client's requirements, business goals and project expectations."
        },
        {
            num: '02',
            title: 'Planning',
            desc: 'Prepare the website structure, design direction and development plan.'
        },
        {
            num: '03',
            title: 'Development',
            desc: 'Build the website with responsive layouts, clean code and required functionality.'
        },
        {
            num: '04',
            title: 'Delivery',
            desc: 'Test, optimize and deliver the completed website.'
        }
    ];

    const isMobileView = () => window.innerWidth <= 767;
    const stepDelayInterval = isMobileView() ? 50 : 120;

    /* GENERATE TIMELINE */

    const fragment = document.createDocumentFragment();

    steps.forEach((step, index) => {
        const card = document.createElement('article');
        card.className = 'process-card';
        card.dataset.step = step.num;
        card.style.setProperty('--step-delay', `${index * stepDelayInterval}ms`);

        const stepBadge = document.createElement('div');
        stepBadge.className = 'process-step';
        stepBadge.textContent = step.num;

        const heading = document.createElement('h3');
        heading.textContent = step.title;

        const description = document.createElement('p');
        description.textContent = step.desc;

        card.append(stepBadge, heading, description);
        fragment.appendChild(card);
    });

    grid.replaceChildren(fragment);

    /* SCROLL REVEAL */

    const processCards = grid.querySelectorAll('.process-card');

    const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
        processCards.forEach((card) => {
            card.classList.add('process-visible');
        });
        return;
    }

    const processObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                entry.target.classList.add('process-visible');
                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.12,
            rootMargin: '0px 0px -24px 0px'
        }
    );

    processCards.forEach((card) => {
        processObserver.observe(card);
    });

    window.addEventListener(
        'pagehide',
        () => {
            processObserver.disconnect();
        },
        { once: true }
    );
})();