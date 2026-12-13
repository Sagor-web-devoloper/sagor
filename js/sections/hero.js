/* =========================================================
   MD SAGOR HOSSAIN — PREMIUM HERO INTERACTIONS
   Version: 6.1 (Mobile & Motion Optimized)
   Design: Coding Background + Organic Floating Tech Bubbles
   File: js/sections/hero.js
========================================================= */

(() => {
    "use strict";

    /* =========================================
       1. ELEMENTS & ENVIRONMENT
    ========================================= */

    const hero = document.querySelector(".hero-section");
    const heroVisual = document.querySelector(".hero-visual");
    const heroImage = document.querySelector(".hero-img");
    const typedRole = document.getElementById("typed-role");
    const cvButton = document.getElementById("download-cv-btn");

    if (!hero || !heroVisual || hero.dataset.heroReady === "true") {
        return;
    }

    hero.dataset.heroReady = "true";

    const controller = new AbortController();
    const signal = controller.signal;

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const supportsHover = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    const isMobileView = () => window.innerWidth <= 767;

    let typingTimer = null;
    let tiltFrame = null;
    let isDestroyed = false;

    /* =========================================
       2. TYPING ANIMATION
    ========================================= */

    const roles = [
        "WordPress Developer",
        "Frontend Developer",
        "WooCommerce Expert",
        "UI/UX Designer",
        "Web Developer"
    ];

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeRole() {
        if (!typedRole || isDestroyed) return;

        const currentRole = roles[roleIndex];
        characterIndex += deleting ? -1 : 1;
        typedRole.textContent = currentRole.substring(0, characterIndex);

        let delay = deleting ? 42 : 85;

        if (!deleting && characterIndex === currentRole.length) {
            delay = 1600;
            deleting = true;
        } else if (deleting && characterIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            delay = 350;
        }

        typingTimer = window.setTimeout(typeRole, delay);
    }

    if (typedRole) {
        if (prefersReducedMotion) {
            typedRole.textContent = roles[0];
        } else {
            typedRole.textContent = "";
            typeRole();
        }
    }

    /* =========================================
       3. PORTRAIT BLUR LAYER
    ========================================= */

    let blurImage = null;

    function createPortraitBlur() {
        if (!heroImage) return;

        const existingBlur = heroVisual.querySelector(".hero-img-blur");
        if (existingBlur) {
            existingBlur.remove();
        }

        const cloned = heroImage.cloneNode(false);
        cloned.removeAttribute("id");
        cloned.removeAttribute("fetchpriority");
        cloned.removeAttribute("alt");
        cloned.className = "hero-img-blur";
        cloned.setAttribute("aria-hidden", "true");
        cloned.setAttribute("draggable", "false");

        heroImage.insertAdjacentElement("afterend", cloned);
        blurImage = cloned;
    }

    createPortraitBlur();

    /* =========================================
       4. CODING BACKGROUND
    ========================================= */

    function createCodingBackground() {
        const existing = heroVisual.querySelector(".hero-code-background");
        if (existing) {
            existing.remove();
        }

        const background = document.createElement("div");
        background.className = "hero-code-background";
        background.setAttribute("aria-hidden", "true");

        const codeLeft = document.createElement("pre");
        codeLeft.className = "hero-code-panel hero-code-left";
        codeLeft.textContent = [
            "01  <!DOCTYPE html>",
            "02  <html lang=\"en\">",
            "03  <head>",
            "04    <meta charset=\"UTF-8\">",
            "05    <meta name=\"viewport\">",
            "06    <title>My Portfolio</title>",
            "07    <link rel=\"stylesheet\">",
            "08  </head>",
            "09  <body>",
            "10    <main class=\"hero\">",
            "11      <h1>Creative Developer</h1>",
            "12      <p>Building digital ideas</p>",
            "13      <button>Explore Work</button>",
            "14    </main>",
            "15  </body>",
            "16  </html>"
        ].join("\n");

        const codeRight = document.createElement("pre");
        codeRight.className = "hero-code-panel hero-code-right";
        codeRight.textContent = [
            "const developer = {",
            "  name: 'Sagor Hossain',",
            "  role: 'Web Developer',",
            "  skills: [",
            "    'HTML5',",
            "    'CSS3',",
            "    'JavaScript',",
            "    'WordPress'",
            "  ],",
            "  create: function() {",
            "    return 'Amazing Web';",
            "  }",
            "};",
            "",
            "function buildWebsite() {",
            "  return developer.create();",
            "}"
        ].join("\n");

        const codeTop = document.createElement("div");
        codeTop.className = "hero-code-symbol";
        codeTop.textContent = "</>";

        background.append(codeLeft, codeRight, codeTop);
        heroVisual.prepend(background);
    }

    createCodingBackground();

    /* =========================================
       5. TECHNOLOGY DATA
    ========================================= */

    const technologies = [
        {
            name: "React",
            icon: "react",
            layer: "back",
            left: 10,
            top: 25,
            size: 46,
            duration: 8.5,
            delay: -2,
            driftX: "13px",
            driftY: "-19px"
        },
        {
            name: "JavaScript",
            icon: "javascript",
            layer: "front",
            left: 83,
            top: 35,
            size: 49,
            duration: 10,
            delay: -5,
            driftX: "-17px",
            driftY: "-14px"
        },
        {
            name: "TypeScript",
            icon: "typescript",
            layer: "back",
            left: 17,
            top: 68,
            size: 43,
            duration: 9.5,
            delay: -3,
            driftX: "16px",
            driftY: "-12px"
        },
        {
            name: "HTML5",
            icon: "html5",
            layer: "front",
            left: 88,
            top: 65,
            size: 47,
            duration: 11,
            delay: -7,
            driftX: "-13px",
            driftY: "-20px"
        },
        {
            name: "CSS3",
            icon: "css3",
            url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
            layer: "back",
            left: 76,
            top: 12,
            size: 43,
            duration: 9,
            delay: -4,
            driftX: "-14px",
            driftY: "17px"
        },
        {
            name: "Elementor",
            icon: "elementor",
            layer: "front",
            left: 8,
            top: 48,
            size: 42,
            duration: 10.5,
            delay: -6,
            driftX: "15px",
            driftY: "-16px"
        },
        {
            name: "WooCommerce",
            icon: "woocommerce",
            layer: "back",
            left: 91,
            top: 83,
            size: 43,
            duration: 12,
            delay: -8,
            driftX: "-18px",
            driftY: "-12px"
        },
        {
            name: "WordPress",
            icon: "wordpress",
            layer: "front",
            left: 24,
            top: 87,
            size: 48,
            duration: 9.8,
            delay: -1,
            driftX: "12px",
            driftY: "-17px"
        },
        {
            name: "GitHub",
            icon: "github",
            layer: "back",
            left: 71,
            top: 82,
            size: 42,
            duration: 11.5,
            delay: -9,
            driftX: "-12px",
            driftY: "-18px"
        },
        {
            name: "Figma",
            icon: "figma",
            layer: "front",
            left: 90,
            top: 18,
            size: 42,
            duration: 8.8,
            delay: -3.5,
            driftX: "-15px",
            driftY: "-13px"
        }
    ];

    /* =========================================
       6. CREATE FRONT / BACK LAYERS
    ========================================= */

    const oldContainers = heroVisual.querySelectorAll(
        ".hero-tech-badges, .hero-tech-badges-back, .hero-tech-badges-front"
    );
    oldContainers.forEach((container) => container.remove());

    const backContainer = document.createElement("div");
    backContainer.className = "hero-tech-badges hero-tech-badges-back";
    backContainer.setAttribute("aria-hidden", "true");

    const frontContainer = document.createElement("div");
    frontContainer.className = "hero-tech-badges hero-tech-badges-front";
    frontContainer.setAttribute("aria-hidden", "true");

    const ring = heroVisual.querySelector(".hero-ring");
    if (ring) {
        ring.insertAdjacentElement("beforebegin", backContainer);
        ring.insertAdjacentElement("afterend", frontContainer);
    } else {
        heroVisual.append(backContainer, frontContainer);
    }

    /* =========================================
       7. CREATE FLOATING TECHNOLOGY BUBBLES
    ========================================= */

    const backFragment = document.createDocumentFragment();
    const frontFragment = document.createDocumentFragment();

    technologies.forEach((technology) => {
        const badge = document.createElement("div");
        badge.className = "hero-tech-badge";

        badge.style.left = `${technology.left}%`;
        badge.style.top = `${technology.top}%`;
        badge.style.width = `${technology.size}px`;
        badge.style.height = `${technology.size}px`;

        badge.style.setProperty("--float-duration", `${technology.duration}s`);
        badge.style.setProperty("--float-delay", `${technology.delay}s`);
        badge.style.setProperty("--drift-x", technology.driftX);
        badge.style.setProperty("--drift-y", technology.driftY);

        const image = document.createElement("img");
        image.src =
            technology.url || `https://cdn.simpleicons.org/${technology.icon}`;
        image.alt = "";
        image.loading = "lazy";
        image.decoding = "async";

        const fallback = document.createElement("span");
        fallback.textContent = technology.name.substring(0, 2).toUpperCase();
        fallback.hidden = true;

        image.addEventListener(
            "error",
            () => {
                image.hidden = true;
                fallback.hidden = false;
            },
            { signal, once: true }
        );

        badge.append(image, fallback);

        if (technology.layer === "back") {
            backFragment.appendChild(badge);
        } else {
            frontFragment.appendChild(badge);
        }
    });

    backContainer.appendChild(backFragment);
    frontContainer.appendChild(frontFragment);

    /* =========================================
       8. MOUSE TILT EFFECT (DESKTOP ONLY)
    ========================================= */

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    function clearTiltStyles() {
        if (heroImage) {
            heroImage.style.transform = "";
        }
        if (blurImage) {
            blurImage.style.transform = "";
        }
    }

    function updateTilt() {
        if (isDestroyed) return;

        if (isMobileView() || prefersReducedMotion) {
            mouseX = 0;
            mouseY = 0;
            currentX = 0;
            currentY = 0;
            clearTiltStyles();
            tiltFrame = null;
            return;
        }

        currentX += (mouseX - currentX) * 0.08;
        currentY += (mouseY - currentY) * 0.08;

        const rotateX = (currentY * -5).toFixed(2);
        const rotateY = (currentX * 6).toFixed(2);
        const transformValue = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        if (heroImage) {
            heroImage.style.transform = transformValue;
        }

        if (blurImage) {
            blurImage.style.transform = transformValue;
        }

        if (
            Math.abs(mouseX - currentX) > 0.01 ||
            Math.abs(mouseY - currentY) > 0.01
        ) {
            tiltFrame = requestAnimationFrame(updateTilt);
        } else {
            tiltFrame = null;
        }
    }

    function handleMouseMove(event) {
        if (isMobileView() || prefersReducedMotion) return;

        const rect = heroVisual.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        mouseX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        mouseY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

        if (!tiltFrame) {
            tiltFrame = requestAnimationFrame(updateTilt);
        }
    }

    function resetTilt() {
        mouseX = 0;
        mouseY = 0;

        if (!tiltFrame) {
            tiltFrame = requestAnimationFrame(updateTilt);
        }
    }

    if (supportsHover && !prefersReducedMotion) {
        heroVisual.addEventListener("mousemove", handleMouseMove, {
            signal,
            passive: true
        });
        heroVisual.addEventListener("mouseleave", resetTilt, { signal });
    }

    window.addEventListener("blur", resetTilt, { signal });

    document.addEventListener(
        "visibilitychange",
        () => {
            if (document.hidden) resetTilt();
        },
        { signal }
    );

    /* =========================================
       9. DOWNLOAD CV BUTTON
    ========================================= */

    if (cvButton) {
        cvButton.addEventListener(
            "click",
            () => {
                window.print();
            },
            { signal }
        );
    }

    /* =========================================
       10. CLEANUP
    ========================================= */

    function destroyHero() {
        if (isDestroyed) return;

        isDestroyed = true;
        controller.abort();

        if (typingTimer !== null) {
            window.clearTimeout(typingTimer);
            typingTimer = null;
        }

        if (tiltFrame !== null) {
            cancelAnimationFrame(tiltFrame);
            tiltFrame = null;
        }

        clearTiltStyles();
    }

    window.addEventListener("pagehide", destroyHero, { once: true });
})();