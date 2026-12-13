/* assets/js/sections/tools.js */
(() => {
  'use strict';

  const toolsGrid = document.getElementById('tools-grid');
  if (!toolsGrid || toolsGrid.dataset.initialized === 'true') {
    return;
  }

  const tools = [
    'WordPress',
    'Elementor',
    'WooCommerce',
    'HTML5',
    'CSS3',
    'JavaScript',
    'PHP',
    'MySQL',
    'Bootstrap',
    'React.js',
    'Laravel',
    'Figma',
    'Adobe Photoshop',
    'Adobe Illustrator',
    'Canva',
    'Git',
    'GitHub',
    'cPanel'
  ];

  toolsGrid.dataset.initialized = 'true';

  const fragment = document.createDocumentFragment();

  for (let i = 0; i < tools.length; i += 1) {
    const pill = document.createElement('div');
    pill.className = 'tool-pill glass-card';
    pill.textContent = tools[i];
    fragment.appendChild(pill);
  }

  toolsGrid.replaceChildren(fragment);
})();