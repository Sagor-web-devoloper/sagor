/* =========================================
   HEADER SECTION
   RESPONSIVE NAVIGATION (OPTIMIZED)
========================================= */

(() => {
    'use strict';

    const toggleBtn = document.getElementById('menu-toggle');
    const nav = document.getElementById('main-nav');

    if (!toggleBtn || !nav || nav.dataset.initialized === 'true') {
        return;
    }

    nav.dataset.initialized = 'true';

    const links = nav.querySelectorAll('.nav-link');
    const DESKTOP_BREAKPOINT = 992;

    const isMobile = () => window.innerWidth <= DESKTOP_BREAKPOINT;

    function openMenu() {
        nav.classList.add('open');
        toggleBtn.setAttribute('aria-expanded', 'true');
        document.body.classList.add('menu-open');
    }

    function closeMenu() {
        nav.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
    }

    toggleBtn.addEventListener('click', (event) => {
        event.stopPropagation();

        if (nav.classList.contains('open')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    links.forEach((link) => {
        link.addEventListener('click', () => {
            if (isMobile()) {
                closeMenu();
            }
        });
    });

    document.addEventListener('click', (event) => {
        if (
            nav.classList.contains('open') &&
            event.target instanceof Node &&
            !nav.contains(event.target) &&
            !toggleBtn.contains(event.target)
        ) {
            closeMenu();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && nav.classList.contains('open')) {
            closeMenu();
            toggleBtn.focus();
        }
    });

    let resizeTimer = null;

    window.addEventListener(
        'resize',
        () => {
            clearTimeout(resizeTimer);

            resizeTimer = setTimeout(() => {
                if (!isMobile() && nav.classList.contains('open')) {
                    closeMenu();
                }
            }, 120);
        },
        { passive: true }
    );

    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-controls', 'main-nav');
})();