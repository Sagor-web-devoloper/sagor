/* =========================================================
   TOOLS & TECHNOLOGIES
   PREMIUM DYNAMIC TOOL CARDS
   Version 3.0
========================================================= */

(() => {
  'use strict';

  const toolsGrid = document.getElementById('tools-grid');

  if (!toolsGrid || toolsGrid.dataset.initialized === 'true') {
    return;
  }

  toolsGrid.dataset.initialized = 'true';

  const tools = [
    {
      name: 'WordPress',
      logo: 'W',
      color: '#38BDF8',
      glow: 'rgba(56,189,248,.15)'
    },
    {
      name: 'Elementor',
      logo: 'E',
      color: '#F0529C',
      glow: 'rgba(240,82,156,.15)'
    },
    {
      name: 'WooCommerce',
      logo: 'Woo',
      color: '#96588A',
      glow: 'rgba(150,88,138,.17)'
    },
    {
      name: 'HTML5',
      logo: '5',
      color: '#F06529',
      glow: 'rgba(240,101,41,.15)'
    },
    {
      name: 'CSS3',
      logo: '3',
      color: '#38BDF8',
      glow: 'rgba(56,189,248,.15)'
    },
    {
      name: 'JavaScript',
      logo: 'JS',
      color: '#F7DF1E',
      glow: 'rgba(247,223,30,.13)'
    },
    {
      name: 'PHP',
      logo: 'php',
      color: '#8993BE',
      glow: 'rgba(137,147,190,.15)'
    },
    {
      name: 'MySQL',
      logo: 'SQL',
      color: '#00A6D6',
      glow: 'rgba(0,166,214,.15)'
    },
    {
      name: 'Bootstrap',
      logo: 'B',
      color: '#7952B3',
      glow: 'rgba(121,82,179,.17)'
    },
    {
      name: 'React.js',
      logo: '⚛',
      color: '#61DAFB',
      glow: 'rgba(97,218,251,.15)'
    },
    {
      name: 'Laravel',
      logo: 'L',
      color: '#FF514A',
      glow: 'rgba(255,81,74,.15)'
    },
    {
      name: 'Figma',
      logo: 'F',
      color: '#F24E1E',
      glow: 'rgba(242,78,30,.15)'
    },
    {
      name: 'Adobe Photoshop',
      logo: 'Ps',
      color: '#31A8FF',
      glow: 'rgba(49,168,255,.15)'
    },
    {
      name: 'Adobe Illustrator',
      logo: 'Ai',
      color: '#FF9A00',
      glow: 'rgba(255,154,0,.15)'
    },
    {
      name: 'Canva',
      logo: 'C',
      color: '#20C4CB',
      glow: 'rgba(32,196,203,.15)'
    },
    {
      name: 'Git',
      logo: 'git',
      color: '#F05032',
      glow: 'rgba(240,80,50,.15)'
    },
    {
      name: 'GitHub',
      logo: 'GH',
      color: '#E6EDF3',
      glow: 'rgba(230,237,243,.13)'
    },
    {
      name: 'cPanel',
      logo: 'cP',
      color: '#FF6C2C',
      glow: 'rgba(255,108,44,.15)'
    }
  ];

  const fragment = document.createDocumentFragment();

  tools.forEach((tool, index) => {
    const card = document.createElement('div');

    card.className = 'tool-pill glass-card';

    card.style.setProperty('--tool-color', tool.color);
    card.style.setProperty('--tool-glow', tool.glow);

    card.setAttribute('aria-label', tool.name);

    const logo = document.createElement('div');
    logo.className = 'tool-logo';
    logo.setAttribute('aria-hidden', 'true');
    logo.textContent = tool.logo;

    const name = document.createElement('span');
    name.className = 'tool-name';
    name.textContent = tool.name;

    const arrow = document.createElement('span');
    arrow.className = 'tool-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.innerHTML = '<i class="fa-solid fa-arrow-right"></i>';

    card.append(logo, name, arrow);

    card.style.animationDelay = `${index * 35}ms`;

    fragment.appendChild(card);
  });

  toolsGrid.replaceChildren(fragment);

})();
