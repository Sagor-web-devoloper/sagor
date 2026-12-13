/* =========================================
   MD SAGOR HOSSAIN PORTFOLIO
   GLOBAL JAVASCRIPT (OPTIMIZED)
========================================= */

(() => {
    "use strict";

    const rootEl = document.documentElement;
    if (rootEl.dataset.globalJsReady === "true") {
        return;
    }
    rootEl.dataset.globalJsReady = "true";

    /* =====================================
       1. GLOBAL SETTINGS
    ===================================== */

    const controller = new AbortController();
    const { signal } = controller;

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const isFinePointer = window.matchMedia(
        "(pointer: fine) and (hover: hover)"
    ).matches;

    const isMobileViewport = () => window.innerWidth <= 767;

    /* =====================================
       2. SCROLL PROGRESS, ACTIVE NAV & BACK TO TOP
    ===================================== */

    const progressBar = document.getElementById("scroll-progress");
    const backToTop = document.querySelector(".back-to-top");

    const sections = [
        ...document.querySelectorAll("main section[id]")
    ];

    const navLinks = [
        ...document.querySelectorAll(".nav-link")
    ];

    const navTargets = new Set(
        navLinks.map((link) => link.getAttribute("href"))
    );

    let scrollTicking = false;
    let isDestroyed = false;

    function updateScrollUI() {
        if (isDestroyed) {
            scrollTicking = false;
            return;
        }

        const scrollTop = window.scrollY;
        const docHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        if (progressBar) {
            const progress = docHeight > 0
                ? (scrollTop / docHeight) * 100
                : 0;
            const clamped = Math.min(100, Math.max(0, progress));
            progressBar.style.width = `${clamped.toFixed(2)}%`;
        }

        if (backToTop) {
            backToTop.classList.toggle("show", scrollTop > 400);
        }

        if (navLinks.length) {
            let current = sections.length ? `#${sections[0].id}` : "";

            for (let i = 0; i < sections.length; i++) {
                const section = sections[i];
                const sectionId = `#${section.id}`;
                if (navTargets.has(sectionId) && scrollTop >= section.offsetTop - 160) {
                    current = sectionId;
                }
            }

            if (docHeight > 0 && scrollTop >= docHeight - 4) {
                current = navLinks[navLinks.length - 1]?.getAttribute("href") || current;
            }

            navLinks.forEach((link) => {
                const isActive = link.getAttribute("href") === current;
                link.classList.toggle("active", isActive);
                if (isActive) {
                    link.setAttribute("aria-current", "location");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        }

        scrollTicking = false;
    }

    function requestScrollUpdate() {
        if (isDestroyed || scrollTicking) return;
        scrollTicking = true;
        requestAnimationFrame(updateScrollUI);
    }

    window.addEventListener("scroll", requestScrollUpdate, { signal, passive: true });
    window.addEventListener("resize", requestScrollUpdate, { signal, passive: true });

    updateScrollUI();

    if (backToTop) {
        backToTop.addEventListener(
            "click",
            () => {
                window.scrollTo({
                    top: 0,
                    behavior: prefersReducedMotion ? "auto" : "smooth"
                });
            },
            { signal }
        );
    }

    /* =====================================
       3. SCROLL REVEAL ANIMATION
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
            (entries) => {
                entries.forEach((entry) => {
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
        const stepMs = isMobileViewport() ? 40 : 80;

        cards.forEach((card) => {
            if (card.dataset.revealReady === "true") return;

            card.dataset.revealReady = "true";
            card.classList.add("reveal");

            const siblings = card.parentElement
                ? [...card.parentElement.children]
                : [];
            const index = siblings.indexOf(card);

            card.style.transitionDelay = `${(index % 4) * stepMs}ms`;
        });

        root.querySelectorAll(".reveal:not(.visible)").forEach((element) => {
            if (prefersReducedMotion || !revealObserver) {
                element.classList.add("visible");
            } else {
                revealObserver.observe(element);
            }
        });
    }

    registerReveals();

    /* =====================================
       4. DYNAMIC CONTENT OBSERVER
    ===================================== */

    const main = document.querySelector("main");
    let contentObserver = null;

    if (main && "MutationObserver" in window) {
        let mutationPending = false;

        contentObserver = new MutationObserver(() => {
            if (isDestroyed || mutationPending) return;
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
       5. CUSTOM CURSOR (DESKTOP POINTER ONLY)
    ===================================== */

    if (isFinePointer && !prefersReducedMotion && !isMobileViewport()) {
        const cursor = document.createElement("div");
        cursor.className = "custom-cursor";
        cursor.setAttribute("aria-hidden", "true");
        document.body.appendChild(cursor);

        let mouseX = -100;
        let mouseY = -100;
        let cursorTicking = false;

        window.addEventListener(
            "mousemove",
            (event) => {
                if (isDestroyed || isMobileViewport()) return;
                mouseX = event.clientX;
                mouseY = event.clientY;

                if (!cursorTicking) {
                    cursorTicking = true;
                    requestAnimationFrame(() => {
                        cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
                        cursorTicking = false;
                    });
                }
            },
            { signal, passive: true }
        );

        document.addEventListener(
            "mouseover",
            (event) => {
                const target = event.target;
                if (!(target instanceof Element)) return;

                const interactive = target.closest(
                    "a, button, input, textarea, select, .glass-card"
                );
                cursor.classList.toggle("hovering", Boolean(interactive));
            },
            { signal, passive: true }
        );

        document.documentElement.addEventListener(
            "mouseleave",
            () => cursor.classList.add("is-hidden"),
            { signal }
        );

        document.documentElement.addEventListener(
            "mouseenter",
            () => cursor.classList.remove("is-hidden"),
            { signal }
        );
    }

    /* =====================================
       6. SMOOTH ANCHOR SCROLL
    ===================================== */

    document.addEventListener(
        "click",
        (event) => {
            const link = event.target.closest('a[href^="#"]');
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
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start"
            });

            if (history.replaceState) {
                history.replaceState(null, "", href);
            }
        },
        { signal }
    );

    /* =====================================
       7. ESCAPE KEY SUPPORT
    ===================================== */

    document.addEventListener(
        "keydown",
        (event) => {
            if (event.key !== "Escape") return;

            document.querySelectorAll(".modal.active, .modal.show").forEach((modal) => {
                modal.classList.remove("active", "show");
            });
        },
        { signal }
    );

    /* =====================================
       8. CURRENT YEAR
    ===================================== */

    const currentYear = String(new Date().getFullYear());
    document.querySelectorAll("[data-current-year]").forEach((element) => {
        element.textContent = currentYear;
    });

    /* =====================================
       9. PAGE READY & CLEANUP
    ===================================== */

    document.body.classList.add("page-ready");

    window.addEventListener(
        "pagehide",
        () => {
            isDestroyed = true;
            revealObserver?.disconnect();
            contentObserver?.disconnect();
            controller.abort();
        },
        { once: true }
    );
})();