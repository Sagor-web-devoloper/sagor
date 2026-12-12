/* =========================================
   MD SAGOR HOSSAIN PORTFOLIO
   GLOBAL JAVASCRIPT
========================================= */

(() => {
    "use strict";

    /* =====================================
       01. GLOBAL SETTINGS
    ===================================== */

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const isDesktop = window.matchMedia(
        "(pointer: fine)"
    ).matches;


    /* =====================================
       02. SCROLL PROGRESS + ACTIVE NAV
    ===================================== */

    const progressBar = document.getElementById(
        "scroll-progress"
    );

    const sections = [
        ...document.querySelectorAll("main section[id]")
    ];

    const navLinks = [
        ...document.querySelectorAll(".nav-link")
    ];

    const navTargets = new Set(
        navLinks.map(link => link.getAttribute("href"))
    );

    let scrollTicking = false;

    function updateScrollUI() {

        const scrollTop = window.scrollY;

        const docHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        /* Scroll Progress */

        if (progressBar) {

            const progress = docHeight > 0
                ? (scrollTop / docHeight) * 100
                : 0;

            progressBar.style.width =
                `${Math.min(100, Math.max(0, progress))}%`;

        }

        /* Active Navigation */

        let current = sections.length
            ? `#${sections[0].id}`
            : "";

        sections.forEach(section => {

            const sectionId = `#${section.id}`;

            if (
                navTargets.has(sectionId) &&
                scrollTop >= section.offsetTop - 160
            ) {
                current = sectionId;
            }

        });

        /* Bottom of Page */

        if (
            docHeight > 0 &&
            scrollTop >= docHeight - 4
        ) {

            current =
                navLinks[navLinks.length - 1]
                    ?.getAttribute("href") || current;

        }

        navLinks.forEach(link => {

            const isActive =
                link.getAttribute("href") === current;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }

        });

        scrollTicking = false;

    }

    function requestScrollUpdate() {

        if (!scrollTicking) {

            scrollTicking = true;

            requestAnimationFrame(updateScrollUI);

        }

    }

    window.addEventListener(
        "scroll",
        requestScrollUpdate,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        requestScrollUpdate,
        { passive: true }
    );

    updateScrollUI();


    /* =====================================
       03. SCROLL REVEAL ANIMATION
    ===================================== */

    const CARD_SELECTOR = [
        ".service-card",
        ".skill-card",
        ".process-card",
        ".project-card",
        ".timeline-item",
        ".edu-card",
        ".tool-pill",
        ".faq-item"
    ].join(",");

    let revealObserver = null;

    if ("IntersectionObserver" in window) {

        revealObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        revealObserver.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.1,
                rootMargin: "0px 0px -30px 0px"
            }
        );

    }

    function registerReveals(root = document) {

        const cards = root.querySelectorAll(CARD_SELECTOR);

        cards.forEach(card => {

            if (card.dataset.revealReady) return;

            card.dataset.revealReady = "true";

            card.classList.add("reveal");

            const siblings = card.parentElement
                ? [...card.parentElement.children]
                : [];

            const index = siblings.indexOf(card);

            card.style.transitionDelay =
                `${(index % 4) * 80}ms`;

        });

        root.querySelectorAll(".reveal:not(.visible)")
            .forEach(element => {

                if (
                    prefersReducedMotion ||
                    !revealObserver
                ) {

                    element.classList.add("visible");

                } else {

                    revealObserver.observe(element);

                }

            });

    }

    registerReveals();


    /* =====================================
       04. DYNAMIC CONTENT OBSERVER
    ===================================== */

    const main = document.querySelector("main");

    if (main && "MutationObserver" in window) {

        let mutationPending = false;

        const contentObserver = new MutationObserver(() => {

            if (mutationPending) return;

            mutationPending = true;

            requestAnimationFrame(() => {

                registerReveals(main);

                mutationPending = false;

            });

        });

        contentObserver.observe(main, {
            childList: true,
            subtree: true
        });

    }


    /* =====================================
       05. CUSTOM CURSOR
    ===================================== */

    if (isDesktop && !prefersReducedMotion) {

        const cursor = document.createElement("div");

        cursor.className = "custom-cursor";

        cursor.setAttribute("aria-hidden", "true");

        document.body.appendChild(cursor);

        let mouseX = 0;
        let mouseY = 0;
        let cursorTicking = false;

        window.addEventListener(
            "mousemove",
            event => {

                mouseX = event.clientX;
                mouseY = event.clientY;

                if (!cursorTicking) {

                    cursorTicking = true;

                    requestAnimationFrame(() => {

                        cursor.style.left = `${mouseX}px`;
                        cursor.style.top = `${mouseY}px`;

                        cursorTicking = false;

                    });

                }

            },
            { passive: true }
        );

        /* Hover Detection */

        document.addEventListener("mouseover", event => {

            const target = event.target;

            if (!(target instanceof Element)) return;

            const interactive = target.closest(
                "a, button, input, textarea, select, .glass-card"
            );

            cursor.classList.toggle(
                "hovering",
                Boolean(interactive)
            );

        });

        /* Hide Cursor Outside Window */

        document.documentElement.addEventListener(
            "mouseleave",
            () => cursor.classList.add("is-hidden")
        );

        document.documentElement.addEventListener(
            "mouseenter",
            () => cursor.classList.remove("is-hidden")
        );

    }


    /* =====================================
       06. BACK TO TOP
    ===================================== */

    const backToTop = document.querySelector(
        ".back-to-top"
    );

    if (backToTop) {

        function updateBackToTop() {

            backToTop.classList.toggle(
                "show",
                window.scrollY > 400
            );

        }

        window.addEventListener(
            "scroll",
            updateBackToTop,
            { passive: true }
        );

        updateBackToTop();

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion
                    ? "auto"
                    : "smooth"
            });

        });

    }


    /* =====================================
       07. SMOOTH ANCHOR SCROLL
    ===================================== */

    document.addEventListener("click", event => {

        const link = event.target.closest(
            'a[href^="#"]'
        );

        if (!link) return;

        const href = link.getAttribute("href");

        if (!href || href === "#") return;

        let target;

        try {
            target = document.querySelector(href);
        } catch {
            return;
        }

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
            behavior: prefersReducedMotion
                ? "auto"
                : "smooth",
            block: "start"
        });

        if (history.replaceState) {
            history.replaceState(null, "", href);
        }

    });


    /* =====================================
       08. ESCAPE KEY SUPPORT
    ===================================== */

    document.addEventListener("keydown", event => {

        if (event.key !== "Escape") return;

        document.querySelectorAll(
            ".modal.active, .modal.show"
        ).forEach(modal => {

            modal.classList.remove("active", "show");

        });

    });


    /* =====================================
       09. CURRENT YEAR
    ===================================== */

    document.querySelectorAll(
        "[data-current-year]"
    ).forEach(element => {

        element.textContent = new Date().getFullYear();

    });


    /* =====================================
       10. PAGE READY
    ===================================== */

    document.body.classList.add("page-ready");


    /* =====================================
       11. CONSOLE BRANDING
    ===================================== */

    console.log(
        "%c MD SAGOR HOSSAIN ",
        "background:#35D69A;color:#080B12;padding:10px 16px;font-weight:bold;border-radius:5px;"
    );

    console.log(
        "%c Portfolio Loaded Successfully ",
        "color:#35D69A;font-size:13px;font-weight:bold;"
    );

})();
