/* =========================================================
   EXPERIENCE — PROFESSIONAL JOURNEY
   File: js/sections/experience.js
========================================================= */

(() => {
  'use strict';

  /* =========================================
     01. EXPERIENCE DATA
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
     02. RENDER EXPERIENCE TIMELINE
  ========================================= */

  const timeline = document.getElementById('experience-timeline');

  if (!timeline) return;

  timeline.innerHTML = areas.map((area) => `
    <article class="timeline-item glass-card">

      <div class="timeline-item-header">

        <span class="timeline-item-number">
          ${area.number}
        </span>

        <span class="timeline-item-icon">
          <i class="${area.icon}" aria-hidden="true"></i>
        </span>

      </div>

      <h3>${area.title}</h3>

      <p>${area.desc}</p>

    </article>
  `).join('');

})();
