/* =========================================================
   MD SAGOR HOSSAIN — WORK PROCESS
   Design: Creative Timeline
   File: js/sections/process.js
========================================================= */

(() => {
    'use strict';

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

    const grid = document.getElementById('process-grid');

    if (!grid) return;

    /* GENERATE TIMELINE */

    grid.innerHTML = steps.map((step, index) => `
        <article
            class="process-card"
            data-step="${step.num}"
            style="--step-delay: ${index * 120}ms"
        >

            <div class="process-step">
                ${step.num}
            </div>

            <h3>${step.title}</h3>

            <p>${step.desc}</p>

        </article>
    `).join('');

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

    const processObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add('process-visible');
            observer.unobserve(entry.target);
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -30px 0px'
    });

    processCards.forEach((card) => {
        processObserver.observe(card);
    });

})();
