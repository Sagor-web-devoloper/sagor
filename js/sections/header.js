/* =====================================================
   MD SAGOR HOSSAIN — PREMIUM PORTFOLIO
   FLOATING PILL NAVIGATION ENGINE
   VERSION 5.0

   FEATURES:
   - Sliding Active Pill
   - Sticky Header
   - Mobile Dropdown
   - Active Section Detection
   - Outside Click
   - Escape Key
   - Responsive Navigation
   - Existing ID Compatibility
===================================================== */

(() => {
  "use strict";

  /* =========================================
     ELEMENTS
  ========================================= */

  const header = document.getElementById("site-header");
  const nav = document.getElementById("main-nav");
  const toggle = document.getElementById("menu-toggle");

  if (!header || !nav || !toggle) return;

  if (header.dataset.initialized === "true") return;

  header.dataset.initialized = "true";

  const links = [...nav.querySelectorAll(".nav-link")];
  const slider = nav.querySelector(".active-slider");

  const desktopMedia = window.matchMedia("(min-width: 1101px)");

  let menuOpen = false;
  let scrollTicking = false;
  let resizeTimer;


  /* =========================================
     ACTIVE LINK
  ========================================= */

  function setActiveLink(targetId) {

    let activeLink = null;

    links.forEach((link) => {

      const isActive =
        link.getAttribute("href") === `#${targetId}`;

      link.classList.toggle("active", isActive);

      if (isActive) {
        activeLink = link;
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }

    });

    updateSlider(activeLink);

  }


  /* =========================================
     SLIDING ACTIVE INDICATOR
  ========================================= */

  function updateSlider(link) {

    if (!slider || !link || !desktopMedia.matches) return;

    const linkLeft = link.offsetLeft;
    const linkWidth = link.offsetWidth;

    slider.style.width = `${linkWidth}px`;
    slider.style.transform =
      `translateX(${linkLeft - 5}px)`;

  }


  function initializeSlider() {

    const activeLink =
      nav.querySelector(".nav-link.active") || links[0];

    updateSlider(activeLink);

  }


  /* =========================================
     MOBILE MENU OPEN
  ========================================= */

  function openMenu() {

    if (desktopMedia.matches) return;

    menuOpen = true;

    nav.classList.add("open");
    toggle.classList.add("active");

    document.body.classList.add("menu-open");

    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close navigation menu");

  }


  /* =========================================
     MOBILE MENU CLOSE
  ========================================= */

  function closeMenu() {

    menuOpen = false;

    nav.classList.remove("open");
    toggle.classList.remove("active");

    document.body.classList.remove("menu-open");

    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation menu");

  }


  /* =========================================
     TOGGLE MENU
  ========================================= */

  toggle.addEventListener("click", (event) => {

    event.stopPropagation();

    menuOpen ? closeMenu() : openMenu();

  });


  /* =========================================
     NAVIGATION CLICK
  ========================================= */

  links.forEach((link) => {

    link.addEventListener("click", () => {

      const href = link.getAttribute("href");

      if (!href || !href.startsWith("#")) return;

      const targetId = href.substring(1);

      setActiveLink(targetId);

      closeMenu();

    });

  });


  /* =========================================
     OUTSIDE CLICK
  ========================================= */

  document.addEventListener("click", (event) => {

    if (!menuOpen) return;

    if (
      !nav.contains(event.target) &&
      !toggle.contains(event.target)
    ) {
      closeMenu();
    }

  });


  /* =========================================
     ESCAPE KEY
  ========================================= */

  document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && menuOpen) {

      closeMenu();

      toggle.focus();

    }

  });


  /* =========================================
     RESPONSIVE BREAKPOINT
  ========================================= */

  function handleBreakpoint(event) {

    if (event.matches) {
      closeMenu();
      initializeSlider();
    }

  }

  if (desktopMedia.addEventListener) {
    desktopMedia.addEventListener("change", handleBreakpoint);
  } else {
    desktopMedia.addListener(handleBreakpoint);
  }


  /* =========================================
     STICKY SCROLL EFFECT
  ========================================= */

  function updateHeaderScroll() {

    header.classList.toggle(
      "scrolled",
      window.scrollY > 40
    );

    scrollTicking = false;

  }


  window.addEventListener("scroll", () => {

    if (!scrollTicking) {

      window.requestAnimationFrame(updateHeaderScroll);

      scrollTicking = true;

    }

  }, { passive: true });


  /* =========================================
     SECTION OBSERVER
  ========================================= */

  const sections = links
    .map((link) => {

      const href = link.getAttribute("href");

      if (!href || !href.startsWith("#")) return null;

      return document.getElementById(href.substring(1));

    })
    .filter(Boolean);


  if ("IntersectionObserver" in window && sections.length) {

    const observer = new IntersectionObserver(

      (entries) => {

        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (!visibleSections.length) return;

        setActiveLink(visibleSections[0].target.id);

      },

      {
        root: null,
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0, 0.15, 0.3, 0.5]
      }

    );

    sections.forEach((section) => {
      observer.observe(section);
    });

  }


  /* =========================================
     RESIZE HANDLING
  ========================================= */

  window.addEventListener("resize", () => {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {

      if (desktopMedia.matches) {
        closeMenu();
        initializeSlider();
      }

    }, 120);

  }, { passive: true });


  /* =========================================
     INITIALIZATION
  ========================================= */

  updateHeaderScroll();

  initializeSlider();

  window.addEventListener("load", initializeSlider, {
    once: true
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(initializeSlider);
  }

})();
