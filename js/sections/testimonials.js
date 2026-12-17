/* =========================================================
   TESTIMONIALS & FREELANCE PLATFORMS
   DYNAMIC MARKETPLACE CARDS
   Version 3.0
========================================================= */

(() => {
  'use strict';

  const wrap = document.getElementById('marketplace-pills');

  if (!wrap || wrap.dataset.initialized === 'true') {
    return;
  }

  wrap.dataset.initialized = 'true';

  const markets = [
    {
      name: 'Fiverr',
      logo: 'fi',
      color: '#1DBF73'
    },
    {
      name: 'Freelancer.com',
      logo: 'F',
      color: '#29B2FE'
    },
    {
      name: 'Upwork',
      logo: 'up',
      color: '#14A800'
    },
    {
      name: 'PeoplePerHour',
      logo: 'P',
      color: '#FF6B35'
    }
  ];

  const fragment = document.createDocumentFragment();

  markets.forEach((market) => {
    const card = document.createElement('div');
    card.className = 'market-pill';

    card.style.setProperty('--market-color', market.color);

    const icon = document.createElement('span');
    icon.className = 'market-pill-icon';
    icon.textContent = market.logo;
    icon.setAttribute('aria-hidden', 'true');

    const name = document.createElement('span');
    name.className = 'market-pill-name';
    name.textContent = market.name;

    card.append(icon, name);
    fragment.appendChild(card);
  });

  wrap.replaceChildren(fragment);

})();
