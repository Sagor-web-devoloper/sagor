/* =========================================================
   MD SAGOR HOSSAIN — PREMIUM FAQ
   File: js/sections/faq.js
   Version 3.0 — Accessible Single Accordion
========================================================= */

(() => {
  'use strict';

  const faqList = document.getElementById('faq-list');

  if (!faqList || faqList.dataset.initialized === 'true') {
    return;
  }

  faqList.dataset.initialized = 'true';

  /* ================= FAQ DATA ================= */

  const faqs = [
    {
      icon: 'fa-globe',
      q: 'What types of websites do you develop?',
      a: 'I develop business websites, WooCommerce e-commerce stores, personal portfolios, landing pages, news portals, and custom web interfaces.'
    },
    {
      icon: 'fa-wordpress',
      q: 'Do you work with WordPress and Elementor Pro?',
      a: 'Yes, WordPress and Elementor Pro are among my core specialties with 5 years of hands-on experience.'
    },
    {
      icon: 'fa-cart-shopping',
      q: 'Can you develop WooCommerce stores?',
      a: 'Yes, including product variations, custom grids, wishlist/filter features, and mobile-friendly checkout flows.'
    },
    {
      icon: 'fa-mobile-screen',
      q: 'Do you create responsive websites?',
      a: 'Every website is built mobile-first and tested on desktop, tablet, and smartphone screens.'
    },
    {
      icon: 'fa-screwdriver-wrench',
      q: 'Do you provide website maintenance?',
      a: 'Yes, I handle updates, backups, security checks, and minor content or layout edits.'
    },
    {
      icon: 'fa-rotate',
      q: 'Can you redesign an existing website?',
      a: 'Yes, I can refresh your existing site with a modern UI/UX layout while preserving your core content.'
    },
    {
      icon: 'fa-gauge-high',
      q: 'Do you provide website speed optimization?',
      a: 'Yes, I optimize images, caching, CSS/JS delivery, and server settings to improve loading speed.'
    },
    {
      icon: 'fa-paper-plane',
      q: 'How can I start a project with you?',
      a: 'Use the Contact section below to share your project details, or connect through Fiverr, Freelancer.com, Upwork, or PeoplePerHour.'
    }
  ];

  /* ================= GENERATE FAQ ================= */

  faqList.innerHTML = faqs.map((item, index) => `
    <article class="faq-item">

      <button
        type="button"
        class="faq-question"
        id="faq-question-${index}"
        aria-expanded="false"
        aria-controls="faq-answer-${index}"
      >

        <span class="faq-icon" aria-hidden="true">
          <i class="fa-brands ${item.icon === 'fa-wordpress' ? item.icon : ''}"></i>
          ${item.icon !== 'fa-wordpress'
            ? `<i class="fa-solid ${item.icon}"></i>`
            : ''}
        </span>

        <span class="faq-question-text">${item.q}</span>

        <span class="faq-plus" aria-hidden="true">+</span>

      </button>

      <div
        class="faq-answer"
        id="faq-answer-${index}"
        role="region"
        aria-labelledby="faq-question-${index}"
        aria-hidden="true"
      >
        <div class="faq-answer-inner">
          <p>${item.a}</p>
        </div>
      </div>

    </article>
  `).join('');

  /* ================= ACCORDION FUNCTION ================= */

  const items = faqList.querySelectorAll('.faq-item');

  function closeItem(item) {
    const button = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    item.classList.remove('open');

    button.setAttribute('aria-expanded', 'false');
    answer.setAttribute('aria-hidden', 'true');
  }

  function openItem(item) {
    const button = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    item.classList.add('open');

    button.setAttribute('aria-expanded', 'true');
    answer.setAttribute('aria-hidden', 'false');
  }

  /* ================= CLICK EVENT ================= */

  faqList.addEventListener('click', (event) => {

    const button = event.target.closest('.faq-question');

    if (!button || !faqList.contains(button)) {
      return;
    }

    const currentItem = button.closest('.faq-item');
    const isAlreadyOpen = currentItem.classList.contains('open');

    // Close all FAQ items first.
    items.forEach(closeItem);

    // Open the selected item if it was previously closed.
    if (!isAlreadyOpen) {
      openItem(currentItem);
    }

  });

  /* ================= KEYBOARD SUPPORT ================= */

  faqList.addEventListener('keydown', (event) => {

    const buttons = [...faqList.querySelectorAll('.faq-question')];
    const currentIndex = buttons.indexOf(document.activeElement);

    if (currentIndex === -1) return;

    let nextIndex = currentIndex;

    switch (event.key) {

      case 'ArrowDown':
        nextIndex = (currentIndex + 1) % buttons.length;
        break;

      case 'ArrowUp':
        nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
        break;

      case 'Home':
        nextIndex = 0;
        break;

      case 'End':
        nextIndex = buttons.length - 1;
        break;

      default:
        return;
    }

    event.preventDefault();
    buttons[nextIndex].focus();

  });

})();
