/* =====================================================
   MD SAGOR HOSSAIN
   CYBER NEON HEADER ENGINE
   Version 4.0
===================================================== */

(() => {
    'use strict';

    /* ================= ELEMENTS ================= */

    const header = document.getElementById('site-header');
    const nav = document.getElementById('main-nav');
    const menuBtn = document.getElementById('menu-toggle');
    const themeBtn = document.getElementById('theme-toggle');

    if (!header || !nav || !menuBtn) return;

    if (nav.dataset.initialized === 'true') return;

    nav.dataset.initialized = 'true';

    const links = [...nav.querySelectorAll('.nav-link')];
    const breakpoint = 992;

    const isMobile = () => window.innerWidth <= breakpoint;


    /* ================= MENU ICON ================= */

    function updateMenuIcon(open) {
        const icon = menuBtn.querySelector('i');

        if (!icon) return;

        icon.classList.toggle('fa-bars', !open);
        icon.classList.toggle('fa-xmark', open);
    }


    /* ================= OPEN MENU ================= */

    function openMenu() {
        nav.classList.add('open');

        menuBtn.setAttribute('aria-expanded', 'true');
        menuBtn.setAttribute('aria-label', 'Close navigation');

        document.body.classList.add('menu-open');

        updateMenuIcon(true);
    }


    /* ================= CLOSE MENU ================= */

    function closeMenu() {
        nav.classList.remove('open');

        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.setAttribute('aria-label', 'Open navigation');

        document.body.classList.remove('menu-open');

        updateMenuIcon(false);
    }


    /* ================= MENU TOGGLE ================= */

    menuBtn.addEventListener('click', (event) => {
        event.stopPropagation();

        nav.classList.contains('open')
            ? closeMenu()
            : openMenu();
    });


    /* ================= NAVIGATION CLICK ================= */

    links.forEach((link) => {
        link.addEventListener('click', () => {
            if (isMobile()) closeMenu();
        });
    });


    /* ================= OUTSIDE CLICK ================= */

    document.addEventListener('click', (event) => {
        if (
            nav.classList.contains('open') &&
            !nav.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {
            closeMenu();
        }
    });


    /* ================= ESCAPE KEY ================= */

    document.addEventListener('keydown', (event) => {
        if (
            event.key === 'Escape' &&
            nav.classList.contains('open')
        ) {
            closeMenu();
            menuBtn.focus();
        }
    });


    /* ================= RESIZE ================= */

    let resizeTimer;

    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(() => {
            if (!isMobile()) closeMenu();
        }, 120);
    }, { passive: true });


    /* ================= THEME SWITCH ================= */

    const root = document.documentElement;

    function applyTheme(theme) {
        root.setAttribute('data-theme', theme);

        if (themeBtn) {
            const icon = themeBtn.querySelector('i');

            if (icon) {
                icon.classList.toggle('fa-moon', theme === 'dark');
                icon.classList.toggle('fa-sun', theme === 'light');
            }

            themeBtn.setAttribute(
                'aria-label',
                theme === 'dark'
                    ? 'Switch to light theme'
                    : 'Switch to dark theme'
            );
        }
    }

    let savedTheme = 'dark';

    try {
        const storedTheme = localStorage.getItem('sagor-theme');

        if (storedTheme === 'light' || storedTheme === 'dark') {
            savedTheme = storedTheme;
        }
    } catch (error) {
        // Local storage may be unavailable.
    }

    applyTheme(savedTheme);

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const currentTheme =
                root.getAttribute('data-theme') || 'dark';

            const nextTheme =
                currentTheme === 'dark' ? 'light' : 'dark';

            applyTheme(nextTheme);

            try {
                localStorage.setItem('sagor-theme', nextTheme);
            } catch (error) {
                // Theme still works for the current page.
            }
        });
    }


    /* ================= ACTIVE SECTION ================= */

    const sectionMap = links
        .map((link) => {
            const selector = link.getAttribute('href');

            if (!selector || !selector.startsWith('#')) return null;

            const section = document.querySelector(selector);

            return section ? { link, section } : null;
        })
        .filter(Boolean);

    function setActiveLink(targetId) {
        links.forEach((link) => {
            const active =
                link.getAttribute('href') === `#${targetId}`;

            link.classList.toggle('active', active);

            if (active) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            const visibleSections = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

            if (visibleSections.length) {
                setActiveLink(visibleSections[0].target.id);
            }
        }, {
            root: null,
            rootMargin: '-20% 0px -60% 0px',
            threshold: [0, 0.15, 0.3, 0.5, 0.7]
        });

        sectionMap.forEach(({ section }) => {
            observer.observe(section);
        });
    }


    /* ================= INITIAL STATE ================= */

    closeMenu();

    const initialSection = location.hash.slice(1);

    if (initialSection && sectionMap.some(
        item => item.section.id === initialSection
    )) {
        setActiveLink(initialSection);
    } else {
        setActiveLink('home');
    }

})();
