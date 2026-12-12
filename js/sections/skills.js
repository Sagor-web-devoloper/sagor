/* =========================================================
   MD SAGOR HOSSAIN — SKILLS SECTION
   Design: Premium Tech Dashboard
   File: js/sections/skills.js
========================================================= */

(() => {
    'use strict';

    const skillCategories = [
        {
            title: 'Frontend Development',
            items: [
                'HTML5',
                'CSS3',
                'JavaScript',
                'Bootstrap',
                'Responsive Web Design'
            ]
        },
        {
            title: 'Backend Development',
            items: [
                'PHP',
                'MySQL',
                'Database Management',
                'API Integration'
            ]
        },
        {
            title: 'CMS & E-commerce',
            items: [
                'WordPress',
                'Elementor Pro',
                'WooCommerce',
                'Theme Customization',
                'Plugin Customization'
            ]
        },
        {
            title: 'Design',
            items: [
                'Adobe Photoshop',
                'Adobe Illustrator',
                'UI/UX Design',
                'Figma'
            ]
        },
        {
            title: 'Website Management',
            items: [
                'Domain & Hosting',
                'cPanel',
                'Website Migration',
                'SSL Setup',
                'Website Backup & Security',
                'SEO Optimization'
            ]
        },
        {
            title: 'Advanced Skills',
            items: [
                'Git & GitHub',
                'React.js',
                'Laravel',
                'Website Performance Optimization'
            ]
        }
    ];

    const skillsGrid = document.getElementById('skills-grid');

    if (!skillsGrid) return;

    /* CREATE SKILL CARDS */

    skillsGrid.innerHTML = skillCategories.map((category, index) => {
        const categoryNumber = String(index + 1).padStart(2, '0');

        const skillItems = category.items.map((skill) => `
            <div class="skill-entry">
                <div class="skill-item-top">
                    <span>${skill}</span>

                    <span class="skill-status">
                        <span class="skill-status-dot"></span>
                        SKILL
                    </span>
                </div>

                <div class="skill-bar" aria-hidden="true">
                    <span class="skill-bar-fill"></span>
                </div>
            </div>
        `).join('');

        return `
            <article
                class="skill-card glass-card reveal"
                data-category="${categoryNumber}"
            >
                <div class="skill-card-header">

                    <div class="skill-heading-group">

                        <span class="skill-category-number">
                            ${categoryNumber}
                        </span>

                        <h3>${category.title}</h3>

                    </div>

                    <span class="skill-count">
                        ${category.items.length} Skills
                    </span>

                </div>

                <div class="skill-tags">
                    ${skillItems}
                </div>

            </article>
        `;
    }).join('');

    /* SCROLL REVEAL + ANIMATED INDICATORS */

    const skillCards = skillsGrid.querySelectorAll('.skill-card');

    const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
        skillCards.forEach((card) => {
            card.classList.add('visible');
        });

        return;
    }

    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -35px 0px'
    });

    skillCards.forEach((card) => {
        skillObserver.observe(card);
    });

})();
