/* =========================================================
   EXPERIENCE — PROFESSIONAL JOURNEY
   File: js/sections/experience.js (Optimized)
========================================================= */

(() => {
  'use strict';

  const timeline = document.getElementById('experience-timeline');

  if (!timeline || timeline.dataset.initialized === 'true') {
    return;
  }

  timeline.dataset.initialized = 'true';

  /* =========================================
     1. EXPERIENCE DATA
  ========================================= */

  const areas = [
    {
      number: '01',
      icon: 'fa-brands fa-wordpress',
      title: 'WordPress Website Development',
      desc: 'Building custom, scalable, and user-friendly WordPress websites tailored to business goals and client requirements.'
    },
    {
      number: '02',
      icon: 'fa-solid fa-pen-ruler',
      title: 'Elementor Pro Design',
      desc: 'Creating responsive, pixel-accurate website layouts using Elementor Pro, custom CSS, and modern design principles.'
    },
    {
      number: '03',
      icon: 'fa-solid fa-cart-shopping',
      title: 'WooCommerce Projects',
      desc: 'Developing online stores with organized product catalogs, custom shop layouts, and smooth shopping experiences.'
    },
    {
      number: '04',
      icon: 'fa-solid fa-code',
      title: 'Frontend Development',
      desc: 'Crafting clean and responsive interfaces using HTML5, CSS3, and JavaScript with cross-browser compatibility.'
    },
    {
      number: '05',
      icon: 'fa-solid fa-gauge-high',
      title: 'Website Customization & Maintenance',
      desc: 'Handling theme and plugin customization, website performance optimization, security improvements, and ongoing maintenance.'
    },
    {
      number: '06',
      icon: 'fa-solid fa-handshake',
      title: 'Freelance Client Projects',
      desc: 'Collaborating with local and international clients through Fiverr, Freelancer.com, Upwork, and PeoplePerHour.'
    }
  ];

  /* =========================================
     2. RENDER EXPERIENCE TIMELINE
  ========================================= */

  const fragment = document.createDocumentFragment();

  areas.forEach((area) => {
    const article = document.createElement('article');
    article.className = 'timeline-item glass-card';

    const header = document.createElement('div');
    header.className = 'timeline-item-header';

    const numberSpan = document.createElement('span');
    numberSpan.className = 'timeline-item-number';
    numberSpan.textContent = area.number;

    const iconSpan = document.createElement('span');
    iconSpan.className = 'timeline-item-icon';

    const iconEl = document.createElement('i');
    iconEl.className = area.icon;
    iconEl.setAttribute('aria-hidden', 'true');
    iconSpan.appendChild(iconEl);

    header.append(numberSpan, iconSpan);

    const heading = document.createElement('h3');
    heading.textContent = area.title;

    const description = document.createElement('p');
    description.textContent = area.desc;

    article.append(header, heading, description);
    fragment.appendChild(article);
  });

  timeline.replaceChildren(fragment);
})();