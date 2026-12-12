/* assets/js/sections/faq.js */
{
  const faqs = [
    { q: 'What types of websites do you develop?', a: 'I develop business websites, WooCommerce e-commerce stores, personal portfolios, landing pages, news portals, and custom web interfaces.' },
    { q: 'Do you work with WordPress and Elementor Pro?', a: 'Yes, WordPress and Elementor Pro are among my core specialties with 5 years of hands-on experience.' },
    { q: 'Can you develop WooCommerce stores?', a: 'Yes, including product variations, custom grids, wishlist/filter features, and mobile-friendly checkout flows.' },
    { q: 'Do you create responsive websites?', a: 'Every website is built mobile-first and tested on desktop, tablet, and smartphone screens.' },
    { q: 'Do you provide website maintenance?', a: 'Yes, I handle updates, backups, security checks, and minor content or layout edits.' },
    { q: 'Can you redesign an existing website?', a: 'Yes, I can refresh your existing site with a modern UI/UX layout while preserving your core content.' },
    { q: 'Do you provide website speed optimization?', a: 'Yes, I optimize images, caching, CSS/JS delivery, and server settings to improve loading speed.' },
    { q: 'How can I start a project with you?', a: 'Use the Contact section below to share your project details, or connect through Fiverr, Freelancer.com, Upwork, or PeoplePerHour.' }
  ];

  const faqList = document.getElementById('faq-list');
  if (faqList) {
    faqList.innerHTML = faqs.map((item) => `
      <div class="faq-item glass-card">
        <button type="button" class="faq-question">
          <span>${item.q}</span>
          <span class="faq-plus">+</span>
        </button>
        <div class="faq-answer"><p>${item.a}</p></div>
      </div>
    `).join('');

    faqList.addEventListener('click', (e) => {
      const btn = e.target.closest('.faq-question');
      if (!btn) return;
      btn.parentElement.classList.toggle('open');
    });
  }
}