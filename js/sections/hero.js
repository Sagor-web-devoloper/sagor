/* =========================================================
   MD SAGOR HOSSAIN — PREMIUM HERO INTERACTIONS
   Version: 6.0
   Design: Coding Background + Organic Floating Tech Bubbles
   File: js/sections/hero.js
========================================================= */

(() => {
    "use strict";

    /* =========================================
       01. ELEMENTS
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

    let typingTimer = null;
    let tiltFrame = null;
    let isDestroyed = false;

    /* =========================================
       02. TYPING ANIMATION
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

        typedRole.textContent = currentRole.substring(
            0,
            characterIndex
        );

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
        typedRole.textContent = "";
        typeRole();
    }

    /* =========================================
       03. PORTRAIT BLUR LAYER
    ========================================= */

    function createPortraitBlur() {
        if (!heroImage) return;

        const existingBlur = heroVisual.querySelector(".hero-img-blur");

        if (existingBlur) {
            existingBlur.remove();
        }

        const blurImage = heroImage.cloneNode(false);

        blurImage.removeAttribute("id");
        blurImage.removeAttribute("fetchpriority");
        blurImage.removeAttribute("alt");

        blurImage.className = "hero-img-blur";
        blurImage.setAttribute("aria-hidden", "true");
        blurImage.setAttribute("draggable", "false");

        heroImage.insertAdjacentElement("afterend", blurImage);
    }

    createPortraitBlur();

    /* =========================================
       04. CODING BACKGROUND
    ========================================= */

    function createCodingBackground() {
        const existing = heroVisual.querySelector(".hero-code-background");

        if (existing) existing.remove();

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
       05. TECHNOLOGY DATA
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
       06. CREATE FRONT / BACK LAYERS
    ========================================= */

    const oldContainers = heroVisual.querySelectorAll(
        ".hero-tech-badges, .hero-tech-badges-back, .hero-tech-badges-front"
    );

    oldContainers.forEach(container => container.remove());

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
       07. CREATE FLOATING TECHNOLOGY BUBBLES
    ========================================= */

    technologies.forEach(technology => {
        const badge = document.createElement("div");

        badge.className = "hero-tech-badge";

        badge.style.left = `${technology.left}%`;
        badge.style.top = `${technology.top}%`;

        badge.style.width = `${technology.size}px`;
        badge.style.height = `${technology.size}px`;

        badge.style.setProperty(
            "--float-duration",
            `${technology.duration}s`
        );

        badge.style.setProperty(
            "--float-delay",
            `${technology.delay}s`
        );

        badge.style.setProperty(
            "--drift-x",
            technology.driftX
        );

        badge.style.setProperty(
            "--drift-y",
            technology.driftY
        );

        const image = document.createElement("img");

        image.src = technology.url ||
            `https://cdn.simpleicons.org/${technology.icon}`;

        image.alt = "";
        image.loading = "lazy";
        image.decoding = "async";

        const fallback = document.createElement("span");

        fallback.textContent = technology.name
            .substring(0, 2)
            .toUpperCase();

        fallback.hidden = true;

        image.addEventListener("error", () => {
            image.hidden = true;
            fallback.hidden = false;
        }, { signal });

        badge.append(image, fallback);

        const target = technology.layer === "back"
            ? backContainer
            : frontContainer;

        target.appendChild(badge);
    });

    /* =========================================
       08. MOUSE TILT EFFECT
    ========================================= */

    const blurImage = heroVisual.querySelector(".hero-img-blur");

    let mouseX = 0;
    let mouseY = 0;

    let currentX = 0;
    let currentY = 0;

    function updateTilt() {
        if (isDestroyed) return;

        currentX += (mouseX - currentX) * 0.08;
        currentY += (mouseY - currentY) * 0.08;

        const rotateX = currentY * -5;
        const rotateY = currentX * 6;

        if (heroImage) {
            heroImage.style.transform =
                `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        }

        if (blurImage) {
            blurImage.style.transform =
                `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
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
        const rect = heroVisual.getBoundingClientRect();

        mouseX = (
            (event.clientX - rect.left) / rect.width - 0.5
        ) * 2;

        mouseY = (
            (event.clientY - rect.top) / rect.height - 0.5
        ) * 2;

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

    const supportsHover = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (supportsHover) {
        heroVisual.addEventListener(
            "mousemove",
            handleMouseMove,
            { signal }
        );

        heroVisual.addEventListener(
            "mouseleave",
            resetTilt,
            { signal }
        );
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
       09. DOWNLOAD CV BUTTON
    ========================================= */

    if (cvButton) {
        cvButton.addEventListener("click", () => {
            window.print();
        }, { signal });
    }

    /* =========================================
       10. CLEANUP
    ========================================= */

    function destroyHero() {
        if (isDestroyed) return;

        isDestroyed = true;

        controller.abort();

        window.clearTimeout(typingTimer);

        if (tiltFrame) {
            cancelAnimationFrame(tiltFrame);
        }

        if (heroImage) {
            heroImage.style.transform = "";
        }

        if (blurImage) {
            blurImage.style.transform = "";
        }
    }

    window.addEventListener(
        "pagehide",
        destroyHero,
        { once: true }
    );

})();
