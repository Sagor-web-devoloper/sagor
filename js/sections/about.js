/* =========================================================
   MD SAGOR HOSSAIN — ABOUT SECTION V2
   File: js/sections/about.js
========================================================= */

(() => {
    'use strict';

    /* =========================================
       01. ELEMENTS
    ========================================= */

    const aboutSection = document.getElementById('about');

    if (!aboutSection) return;

    if (aboutSection.dataset.aboutReady === 'true') return;

    aboutSection.dataset.aboutReady = 'true';

    const cvButton = aboutSection.querySelector('#about-cv-btn');

    const profileFrame = aboutSection.querySelector(
        '.about-profile-frame'
    );

    const profileImage = aboutSection.querySelector(
        '.about-image-frame img'
    );

    const revealElements = aboutSection.querySelectorAll(
        '.about-heading, .about-visual, .about-dashboard, .about-bottom-stats'
    );

    const skillCards = aboutSection.querySelectorAll(
        '.about-skill-card'
    );

    const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    const canHover = window.matchMedia(
        '(hover: hover) and (pointer: fine)'
    ).matches;

    /* =========================================
       02. CV BUTTON
    ========================================= */

    if (cvButton) {

        cvButton.addEventListener('click', (event) => {

            event.preventDefault();

            window.print();

        });

    }

    /* =========================================
       03. SCROLL REVEAL
    ========================================= */

    function revealEverything() {

        revealElements.forEach((element) => {

            element.classList.add('visible');

        });

    }

    if (
        prefersReducedMotion ||
        !('IntersectionObserver' in window)
    ) {

        revealEverything();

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

            element.style.transitionDelay = `${index * 120}ms`;

            revealObserver.observe(element);

        });

    }

    /* =========================================
       04. SKILL CARD REVEAL
    ========================================= */

    if (
        !prefersReducedMotion &&
        'IntersectionObserver' in window
    ) {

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
            card.style.translate = '0 15px';

            card.style.transition =
                `opacity .6s ease ${index * 70}ms,
                 translate .6s ease ${index * 70}ms,
                 transform .35s ease,
                 border-color .35s ease,
                 background .35s ease,
                 box-shadow .35s ease`;

            skillObserver.observe(card);

        });

    } else {

        skillCards.forEach((card) => {

            card.style.opacity = '1';
            card.style.translate = 'none';

        });

    }

    skillCards.forEach((card) => {

        card.addEventListener('transitionend', (event) => {

            if (
                event.propertyName === 'opacity' ||
                event.propertyName === 'translate'
            ) {

                if (card.classList.contains('skill-visible')) {

                    card.style.opacity = '';
                    card.style.translate = '';
                    card.style.transition = '';

                }

            }

        });

    });

    /* =========================================
       05. PROFILE IMAGE
    ========================================= */

    if (profileImage) {

        profileImage.style.opacity = '1';
        profileImage.style.visibility = 'visible';

        profileImage.addEventListener('load', () => {

            profileImage.classList.add('about-image-visible');

        });

        profileImage.addEventListener('error', () => {

            profileImage.classList.add('image-load-error');

            console.error(
                'About profile image failed. Check: ./images/Sagor.jpeg'
            );

        });

        if (
            profileImage.complete &&
            profileImage.naturalWidth > 0
        ) {

            profileImage.classList.add('about-image-visible');

        }

    }

    /* =========================================
       06. SMOOTH 3D PROFILE TILT
    ========================================= */

    if (
        profileFrame &&
        !prefersReducedMotion &&
        canHover
    ) {

        let frameId = null;

        let currentX = 0;
        let currentY = 0;

        let targetX = 0;
        let targetY = 0;

        function animateTilt() {

            currentX += (targetX - currentX) * 0.12;
            currentY += (targetY - currentY) * 0.12;

            profileFrame.style.transform = `
                rotateX(${currentY}deg)
                rotateY(${currentX}deg)
            `;

            const difference =
                Math.abs(targetX - currentX) +
                Math.abs(targetY - currentY);

            if (difference > 0.02) {

                frameId = requestAnimationFrame(animateTilt);

            } else {

                frameId = null;

            }

        }

        function handleMouseMove(event) {

            const rect = profileFrame.getBoundingClientRect();

            if (!rect.width || !rect.height) return;

            const mouseX =
                (event.clientX - rect.left) / rect.width;

            const mouseY =
                (event.clientY - rect.top) / rect.height;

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

        profileFrame.addEventListener(
            'mousemove',
            handleMouseMove,
            { passive: true }
        );

        profileFrame.addEventListener(
            'mouseleave',
            resetTilt
        );

    }

    /* =========================================
       07. DEBUG
    ========================================= */

    console.info(
        'MD Sagor Hossain — About Section V2 initialized.'
    );

})();
