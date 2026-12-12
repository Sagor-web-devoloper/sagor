/* =========================================================
   MD SAGOR HOSSAIN — PREMIUM ABOUT SECTION
   File: js/sections/about.js
========================================================= */

(() => {
    'use strict';

    /* =========================================
       01. ELEMENTS
    ========================================= */

    const aboutSection = document.getElementById('about');

    if (!aboutSection) return;

    const aboutCvBtn = document.getElementById('about-cv-btn');

    const aboutImage = aboutSection.querySelector('.about-image');

    const aboutImageElement = aboutSection.querySelector(
        '.about-image-frame img'
    );

    const revealElements = aboutSection.querySelectorAll(
        '.about-card, .why-item'
    );

    const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    /* =========================================
       02. CV BUTTON
    ========================================= */

    if (aboutCvBtn) {

        aboutCvBtn.addEventListener('click', (event) => {

            event.preventDefault();

            window.print();

        });

    }

    /* =========================================
       03. SCROLL REVEAL
    ========================================= */

    function showAllElements() {

        revealElements.forEach((element) => {

            element.classList.add('visible');

            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
            element.style.transitionDelay = '0ms';

        });

    }

    if (
        prefersReducedMotion ||
        !('IntersectionObserver' in window)
    ) {

        showAllElements();

    } else {

        const revealObserver = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach((entry) => {

                    if (!entry.isIntersecting) return;

                    entry.target.classList.add('visible');

                    observer.unobserve(entry.target);

                });

            },

            {
                threshold: 0.12,
                rootMargin: '0px 0px -45px 0px'
            }

        );

        revealElements.forEach((element, index) => {

            element.classList.add('reveal');

            element.style.transitionDelay =
                `${Math.min(index % 6, 5) * 100}ms`;

            revealObserver.observe(element);

        });

    }

    /* =========================================
       04. PROFILE IMAGE
       Always visible + optional reveal class
    ========================================= */

    if (aboutImageElement) {

        aboutImageElement.classList.add('about-image-visible');

        aboutImageElement.style.opacity = '1';
        aboutImageElement.style.visibility = 'visible';

        aboutImageElement.addEventListener('load', () => {

            aboutImageElement.classList.add('about-image-visible');

            console.info('About profile image loaded successfully.');

        });

        if (aboutImageElement.complete && aboutImageElement.naturalWidth > 0) {

            aboutImageElement.classList.add('about-image-visible');

        }

    }

    /* =========================================
       05. 3D MOUSE TILT EFFECT
    ========================================= */

    if (
        aboutImage &&
        !prefersReducedMotion &&
        window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {

        let animationFrame = null;

        let targetX = 0;
        let targetY = 0;

        function updateTilt() {

            aboutImage.style.transform = `
                rotateX(${targetY}deg)
                rotateY(${targetX}deg)
            `;

            animationFrame = null;

        }

        function handleMouseMove(event) {

            const rect = aboutImage.getBoundingClientRect();

            if (!rect.width || !rect.height) return;

            const mouseX =
                (event.clientX - rect.left) / rect.width;

            const mouseY =
                (event.clientY - rect.top) / rect.height;

            targetX = (mouseX - 0.5) * 9;

            targetY = (0.5 - mouseY) * 9;

            if (!animationFrame) {

                animationFrame = requestAnimationFrame(updateTilt);

            }

        }

        function resetTilt() {

            targetX = 0;
            targetY = 0;

            if (animationFrame) {

                cancelAnimationFrame(animationFrame);

                animationFrame = null;

            }

            aboutImage.style.transform =
                'rotateX(0deg) rotateY(0deg)';

        }

        aboutImage.addEventListener(
            'mousemove',
            handleMouseMove,
            { passive: true }
        );

        aboutImage.addEventListener(
            'mouseleave',
            resetTilt
        );

    }

    /* =========================================
       06. IMAGE ERROR HANDLING
    ========================================= */

    if (aboutImageElement) {

        aboutImageElement.addEventListener('error', () => {

            aboutImageElement.classList.add('image-load-error');

            console.error(
                'About image failed to load. Check: ./images/Sagor.jpeg'
            );

        });

    }

    /* =========================================
       07. CLEANUP TRANSITION DELAYS
    ========================================= */

    revealElements.forEach((element) => {

        element.addEventListener(

            'transitionend',

            (event) => {

                if (event.propertyName === 'opacity') {

                    element.style.transitionDelay = '';

                }

            },

            { once: true }

        );

    });

    /* =========================================
       08. REDUCED MOTION
    ========================================= */

    if (prefersReducedMotion) {

        if (aboutImage) {

            aboutImage.style.transform = 'none';

        }

        showAllElements();

    }

    /* =========================================
       09. DEBUG
    ========================================= */

    console.info(
        'MD Sagor Hossain — About Section initialized.'
    );

})();
