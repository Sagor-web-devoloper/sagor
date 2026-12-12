/* =========================================
   HEADER SECTION
   RESPONSIVE NAVIGATION
========================================= */

(() => {
    'use strict';

    const toggleBtn = document.getElementById('menu-toggle');
    const nav = document.getElementById('main-nav');

    if (!toggleBtn || !nav) return;

    const links = nav.querySelectorAll('.nav-link');

    // Check if mobile navigation is active
    const isMobile = () => window.innerWidth <= 992;

    // Open Navigation
    function openMenu() {
        nav.classList.add('open');
        toggleBtn.setAttribute('aria-expanded', 'true');
        document.body.classList.add('menu-open');
    }

    // Close Navigation
    function closeMenu() {
        nav.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
    }

    // Toggle Navigation
    toggleBtn.addEventListener('click', (event) => {
        event.stopPropagation();

        if (nav.classList.contains('open')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Close menu after clicking a navigation link
    links.forEach((link) => {
        link.addEventListener('click', () => {
            if (isMobile()) {
                closeMenu();
            }
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (event) => {
        if (
            nav.classList.contains('open') &&
            !nav.contains(event.target) &&
            !toggleBtn.contains(event.target)
        ) {
            closeMenu();
        }
    });

    // Close menu with Escape key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && nav.classList.contains('open')) {
            closeMenu();
            toggleBtn.focus();
        }
    });

    // Close menu when switching to desktop
    window.addEventListener('resize', () => {
        if (!isMobile()) {
            closeMenu();
        }
    });

    // Initial accessibility state
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-controls', 'main-nav');

})();
