/* =========================================================
   MD SAGOR HOSSAIN — ABOUT SECTION V2.1 (MOBILE OPTIMIZED)
   File: js/sections/about.js
========================================================= */

(() => {
    'use strict';

    /* =========================================
       1. ELEMENTS & ENVIRONMENT
    ========================================= */

    const aboutSection = document.getElementById('about');

    if (!aboutSection || aboutSection.dataset.aboutReady === 'true') {
        return;
    }

    aboutSection.dataset.aboutReady = 'true';

    const cvButton = aboutSection.querySelector('#about-cv-btn');
    const profileFrame = aboutSection.querySelector('.about-profile-frame');
    const profileImage = aboutSection.querySelector('.about-image-frame img');
    const revealElements = aboutSection.querySelectorAll(
        '.about-heading, .about-visual, .about-dashboard, .about-bottom-stats'
    );
    const skillCards = aboutSection.querySelectorAll('.about-skill-card');

    const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    const canHover = window.matchMedia(
        '(hover: hover) and (pointer: fine)'
    ).matches;

    const isMobileView = () => window.innerWidth <= 767;

    /* =========================================
       2. CV BUTTON
    ========================================= */

    if (cvButton) {
        cvButton.addEventListener('click', (event) => {
            event.preventDefault();
            window.print();
        });
    }

    /* =========================================
       3. SCROLL REVEAL
    ========================================= */

    function showElementsImmediately(elements) {
        elements.forEach((element) => {
            element.classList.add('visible');
            element.style.transitionDelay = '0ms';
        });
    }

    if (
        prefersReducedMotion ||
        isMobileView() ||
        !('IntersectionObserver' in window)
    ) {
        showElementsImmediately(revealElements);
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
                rootMargin: '0px 0px -40px 0px'
            }
        );

        revealElements.forEach((element, index) => {
            element.style.transitionDelay = `${index * 110}ms`;
            revealObserver.observe(element);
        });
    }

    /* =========================================
       4. SKILL CARD REVEAL
    ========================================= */

    function showSkillCardsImmediately() {
        skillCards.forEach((card) => {
            card.classList.add('skill-visible');
            card.style.opacity = '1';
            card.style.transform = 'translate3d(0, 0, 0)';
            card.style.transition = 'none';
        });
    }

    if (
        prefersReducedMotion ||
        isMobileView() ||
        !('IntersectionObserver' in window)
    ) {
        showSkillCardsImmediately();
    } else {
        const skillObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;

                    entry.target.classList.add('skill-visible');
                    observer.unobserve(entry.target);
                });
            },
            {
                threshold: 0.15
            }
        );

        skillCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translate3d(0, 15px, 0)';
            card.style.transition =
                `opacity .55s ease ${index * 65}ms,
                 transform .55s ease ${index * 65}ms,
                 border-color .3s ease,
                 background .3s ease,
                 box-shadow .3s ease`;

            skillObserver.observe(card);
        });

        skillCards.forEach((card) => {
            card.addEventListener('transitionend', (event) => {
                if (
                    (event.propertyName === 'opacity' ||
                        event.propertyName === 'transform') &&
                    card.classList.contains('skill-visible')
                ) {
                    card.style.opacity = '';
                    card.style.transform = '';
                    card.style.transition = '';
                }
            });
        });
    }

    /* =========================================
       5. PROFILE IMAGE
    ========================================= */

    if (profileImage) {
        profileImage.style.opacity = '1';
        profileImage.style.visibility = 'visible';

        const markImageLoaded = () => {
            profileImage.classList.add('about-image-visible');
        };

        profileImage.addEventListener('load', markImageLoaded, { once: true });

        profileImage.addEventListener(
            'error',
            () => {
                profileImage.classList.add('image-load-error');
                console.error(
                    'About profile image failed. Check: ./images/Sagor.jpeg'
                );
            },
            { once: true }
        );

        if (profileImage.complete && profileImage.naturalWidth > 0) {
            markImageLoaded();
        }
    }

    /* =========================================
       6. SMOOTH 3D PROFILE TILT (DESKTOP ONLY)
    ========================================= */

    if (profileFrame && !prefersReducedMotion && canHover) {
        let frameId = null;
        let currentX = 0;
        let currentY = 0;
        let targetX = 0;
        let targetY = 0;

        function animateTilt() {
            if (isMobileView()) {
                profileFrame.style.transform = '';
                frameId = null;
                return;
            }

            currentX += (targetX - currentX) * 0.12;
            currentY += (targetY - currentY) * 0.12;

            profileFrame.style.transform =
                `perspective(900px) rotateX(${currentY.toFixed(2)}deg) rotateY(${currentX.toFixed(2)}deg)`;

            const difference =
                Math.abs(targetX - currentX) + Math.abs(targetY - currentY);

            if (difference > 0.02) {
                frameId = requestAnimationFrame(animateTilt);
            } else {
                frameId = null;
            }
        }

        function handleMouseMove(event) {
            if (isMobileView()) return;

            const rect = profileFrame.getBoundingClientRect();
            if (!rect.width || !rect.height) return;

            const mouseX = (event.clientX - rect.left) / rect.width;
            const mouseY = (event.clientY - rect.top) / rect.height;

            targetX = (mouseX - 0.5) * 8;
            targetY = (0.5 - mouseY) * 8;

            if (!frameId) {
                frameId = requestAnimationFrame(animateTilt);
            }
        }

        function resetTilt() {
            targetX = 0;
            targetY = 0;

            if (!frameId) {
                frameId = requestAnimationFrame(animateTilt);
            }
        }

        profileFrame.addEventListener('mousemove', handleMouseMove, {
            passive: true
        });
        profileFrame.addEventListener('mouseleave', resetTilt);
    }
})();