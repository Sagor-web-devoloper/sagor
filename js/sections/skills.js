(() => {
  const section = document.getElementById('skills');
  if (!section) return;

  const tabsContainer = document.getElementById('skills-filter-tabs');
  const universe = document.getElementById('shOrbUniverse');
  const inspector = document.getElementById('shOrbInspector');

  if (!tabsContainer || !universe || !inspector) return;

  // Hide or remove inner/stray ring lines around the central core photo
  universe.querySelectorAll('.sh-orb-ring-deco, .sh-orb-empty-ring, .sh-orb-ring-1').forEach((el) => el.remove());
  universe.querySelectorAll('svg circle, svg ellipse').forEach((shape, index) => {
    const r = Number(shape.getAttribute('r') || shape.getAttribute('rx') || 0);
    if (index === 0 || (r > 0 && r < 140)) {
      shape.style.display = 'none';
    }
  });
  const firstRing = universe.querySelector('.sh-orb-ring');
  if (firstRing) firstRing.style.display = 'none';

  const categories = [
    {
      id: 'frontend',
      num: '01',
      title: 'Frontend Development',
      icon: 'fas fa-laptop-code',
      color: '#00f5a0',
      skills: [
        { name: 'HTML5 & Semantic Markup', short: 'HTML5', level: 98, status: 'Expert', icon: 'fab fa-html5', tags: ['HTML5', 'Accessibility', 'SEO Structure', 'Cross-Browser'] },
        { name: 'CSS3 & Modern Animations', short: 'CSS3', level: 96, status: 'Expert', icon: 'fab fa-css3-alt', tags: ['Flexbox & Grid', '60fps Keyframes', 'Glassmorphism', 'Bootstrap'] },
        { name: 'JavaScript (ES6+)', short: 'JS', level: 90, status: 'Master', icon: 'fab fa-js', tags: ['DOM Manipulation', 'Async/Await', 'REST APIs', 'Interactive UI'] }
      ]
    },
    {
      id: 'backend',
      num: '02',
      title: 'Backend Development',
      icon: 'fas fa-server',
      color: '#38bdf8',
      skills: [
        { name: 'PHP & Server Logic', short: 'PHP', level: 88, status: 'Advanced', icon: 'fab fa-php', tags: ['Custom Hooks', 'Form Handlers', 'REST Endpoints', 'Security'] },
        { name: 'MySQL & Database Design', short: 'MySQL', level: 86, status: 'Advanced', icon: 'fas fa-database', tags: ['Query Optimization', 'Schema Design', 'Data Migration', 'Backups'] }
      ]
    },
    {
      id: 'cms',
      num: '03',
      title: 'CMS & E-commerce',
      icon: 'fab fa-wordpress',
      color: '#00f5a0',
      skills: [
        { name: 'WordPress Website Development', short: 'WordPress', level: 98, status: 'Expert', icon: 'fab fa-wordpress', tags: ['Theme Customization', 'Plugin Development', 'WooCommerce Store', 'Core Web Vitals', 'Speed Optimized'] },
        { name: 'Elementor Pro Architecture', short: 'Elementor Pro', level: 97, status: 'Expert', icon: 'fas fa-layer-group', tags: ['Custom Containers', 'Dynamic Templates', 'Custom CSS', 'Landing Pages'] },
        { name: 'WooCommerce E-commerce', short: 'WooCommerce', level: 95, status: 'Master', icon: 'fas fa-shopping-cart', tags: ['Custom Checkout', 'Payment Gateways', 'Product Filters', 'Conversion UX'] }
      ]
    },
    {
      id: 'design',
      num: '04',
      title: 'Design & Branding',
      icon: 'fas fa-pen-nib',
      color: '#a855f7',
      skills: [
        { name: 'UI/UX & Figma Prototyping', short: 'UI/UX Design', level: 91, status: 'Master', icon: 'fab fa-figma', tags: ['Wireframing', 'Design Systems', 'Responsive UI', 'Interactive Prototypes'] },
        { name: 'Adobe Illustrator & Photoshop', short: 'Adobe Suite', level: 95, status: 'Expert', icon: 'fas fa-vector-square', tags: ['Brand Identity', 'Logo Design', 'Web Graphics', 'Social Creatives'] }
      ]
    },
    {
      id: 'management',
      num: '05',
      title: 'Website Management',
      icon: 'fas fa-cogs',
      color: '#00d9f5',
      skills: [
        { name: 'cPanel, Hosting & SSL Security', short: 'cPanel & SSL', level: 97, status: 'Expert', icon: 'fas fa-shield-alt', tags: ['Domain & DNS', 'Zero-Downtime Migration', 'Malware Protection', 'Auto Backups'] },
        { name: 'Technical & On-Page SEO', short: 'SEO', level: 93, status: 'Master', icon: 'fas fa-chart-line', tags: ['Schema Markup', 'Speed Tuning', 'Search Console', 'Meta Architecture'] }
      ]
    },
    {
      id: 'advanced',
      num: '06',
      title: 'Advanced Stack',
      icon: 'fas fa-rocket',
      color: '#c084fc',
      skills: [
        { name: 'React.js Component UI', short: 'React.js', level: 82, status: 'Intermediate', icon: 'fab fa-react', tags: ['SPA Architecture', 'Hooks & State', 'Modern UI', 'API Sync'] },
        { name: 'Git & GitHub Workflow', short: 'Git & GitHub', level: 88, status: 'Advanced', icon: 'fab fa-git-alt', tags: ['Version Control', 'Branching', 'CI/CD Ready', 'Clean Commits'] }
      ]
    }
  ];

  const totalSkills = 30;
  tabsContainer.innerHTML = `
    <button type="button" class="sh-orb-tab is-active" data-filter="all">All (${totalSkills})</button>
    ${categories.map((c) => `<button type="button" class="sh-orb-tab" data-filter="${c.id}">${c.title.split(' ')[0]}</button>`).join('')}
  `;

  // Enlarged core avatar without duplicate text overlay
  const coreEl = universe.querySelector('.sh-orb-core');
  if (coreEl) {
    coreEl.innerHTML = `
      <img src="images/core-avatar.png" alt="Md. Sagor Hossain" class="sh-orb-core-img" />
    `;
  }

  // Spread nodes evenly across 2 balanced rings
  const orbitalNodes = [];
  let flatIdx = 0;
  categories.forEach((cat) => {
    cat.skills.forEach((sk) => {
      orbitalNodes.push({
        ...sk,
        catId: cat.id,
        catNum: cat.num,
        catTitle: cat.title,
        catIcon: cat.icon,
        color: cat.color,
        ring: flatIdx % 2 === 0 ? 1 : 2,
        baseAngle: 0
      });
      flatIdx++;
    });
  });

  [1, 2].forEach((ringNum) => {
    const ringItems = orbitalNodes.filter((n) => n.ring === ringNum);
    ringItems.forEach((item, i) => {
      item.baseAngle = (i / ringItems.length) * Math.PI * 2 + (ringNum === 2 ? 0.45 : 0);
    });
  });

  let selectedIndex = orbitalNodes.findIndex((n) => n.short === 'WordPress');
  if (selectedIndex < 0) selectedIndex = 0;

  function renderInspector(node) {
    const cat = categories.find((c) => c.id === node.catId);
    inspector.innerHTML = `
      <div class="sh-ins-kicker">SKILL INSPECTOR</div>
      <div class="sh-ins-cat-row">
        <h3 class="sh-ins-cat-title"><span>${node.catNum} /</span> ${node.catTitle}</h3>
        <span class="sh-ins-cat-icon"><i class="${node.catIcon}"></i></span>
      </div>

      <div class="sh-ins-skill-head">
        <h4 class="sh-ins-skill-name">${node.name}</h4>
        <span class="sh-ins-skill-level">— ${node.level}% ${node.status}</span>
      </div>

      <div class="sh-ins-bar-track">
        <div class="sh-ins-bar-fill" style="transform: scaleX(${(node.level / 100).toFixed(2)});"></div>
      </div>

      <div class="sh-ins-pills">
        ${node.tags.map((t) => `<span class="sh-ins-pill">${t}</span>`).join('')}
      </div>

      <div class="sh-ins-pills" style="margin-bottom:16px;">
        ${cat.skills
          .map(
            (s) => `
          <button type="button" class="sh-ins-pill ${s.name === node.name ? 'is-active' : ''}" data-skill-name="${s.name}">
            ${s.short} (${s.level}%)
          </button>`
          )
          .join('')}
      </div>

      <div class="sh-ins-footer">
        <i class="fas fa-info-circle"></i>
        <span><strong>Interactive Mode:</strong> Click or hover any orbital node to inspect tech stack details.</span>
      </div>
    `;

    inspector.querySelectorAll('[data-skill-name]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = orbitalNodes.findIndex((n) => n.name === btn.dataset.skillName);
        if (idx >= 0) selectNode(idx);
      });
    });
  }

  const nodeElements = orbitalNodes.map((node, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sh-orb-node' + (idx === selectedIndex ? ' is-selected' : '');
    btn.style.setProperty('--node-color', node.color);
    btn.setAttribute('aria-label', `${node.short} - ${node.level}%`);

    btn.innerHTML = `
      <span class="sh-orb-node-icon"><i class="${node.icon}"></i></span>
      <span class="sh-orb-node-tag">${node.short} - ${node.level}%</span>
    `;

    btn.addEventListener('click', () => selectNode(idx));
    btn.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') {
        isPaused = true;
        selectNode(idx);
      }
    });
    btn.addEventListener('pointerleave', () => {
      isPaused = false;
    });

    universe.appendChild(btn);
    return btn;
  });

  function selectNode(idx) {
    selectedIndex = idx;
    nodeElements.forEach((el, i) => el.classList.toggle('is-selected', i === idx));
    renderInspector(orbitalNodes[idx]);
  }

  renderInspector(orbitalNodes[selectedIndex]);

  const tabs = tabsContainer.querySelectorAll('.sh-orb-tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      const filter = tab.dataset.filter;

      let firstMatch = -1;
      orbitalNodes.forEach((node, i) => {
        const match = filter === 'all' || node.catId === filter;
        nodeElements[i].classList.toggle('is-dimmed', !match);
        if (match && firstMatch === -1) firstMatch = i;
      });

      if (filter !== 'all' && firstMatch !== -1) {
        selectNode(firstMatch);
      }
    });
  });

  let isPaused = false;
  let isVisible = false;
  let orbitOffset = 0;
  let lastTime = performance.now();
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function positionNodes() {
    const w = universe.clientWidth;
    const h = universe.clientHeight;

    const radii = {
      1: { rx: w * 0.30, ry: h * 0.28, speed: 0.22 },
      2: { rx: w * 0.42, ry: h * 0.38, speed: -0.15 }
    };

    orbitalNodes.forEach((node, i) => {
      const r = radii[node.ring];
      const angle = node.baseAngle + orbitOffset * r.speed;
      const x = Math.cos(angle) * r.rx;
      const y = Math.sin(angle) * r.ry;
      nodeElements[i].style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-20px, -50%)`;
    });
  }

  function animate(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (isVisible && !isPaused && !prefersReduced) {
      orbitOffset += dt;
      positionNodes();
    }
    requestAnimationFrame(animate);
  }

  const visObserver = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0].isIntersecting;
      if (isVisible) positionNodes();
    },
    { threshold: 0.05 }
  );
  visObserver.observe(section);

  window.addEventListener('resize', positionNodes, { passive: true });
  positionNodes();
  requestAnimationFrame(animate);
})();