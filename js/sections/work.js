(() => {
  const section = document.getElementById('how-i-work');
  if (!section) return;

  const pipeline = document.getElementById('shGitPipeline');
  const svg = document.getElementById('shGitSvg');
  const nodesWrap = document.getElementById('shGitNodes');
  const inspector = document.getElementById('shWorkInspector');

  if (!pipeline || !svg || !nodesWrap || !inspector) return;

  const stages = [
    {
      num: '01',
      branch: 'main',
      hash: 'a9f3c1e',
      title: 'Discovery & Scope Blueprint',
      shortDesc: 'Understand goals, audience, reference sites, and exact feature requirements.',
      timeline: 'Day 1',
      color: '#00f5a0',
      branchOffset: false,
      summary: 'Every project starts by clarifying business goals, page structure, hosting needs, and timeline so there are zero surprises later.',
      points: [
        'Audit existing site or collect brand & content assets',
        'Define sitemap, key user flows, and functional scope',
        'Agree on milestones, revisions, and delivery schedule'
      ],
      deliverable: 'Clear Project Roadmap & Feature Checklist'
    },
    {
      num: '02',
      branch: 'feat/ui-wireframe',
      hash: '4d82b0a',
      title: 'Layout & Visual Architecture',
      shortDesc: 'Structure clean sections, typography hierarchy, and responsive UI flow.',
      timeline: 'Step 02',
      color: '#00d9f5',
      branchOffset: true,
      summary: 'I map out visual hierarchy, spacing, and mobile-first responsiveness so the interface looks sharp across desktop and mobile screens.',
      points: [
        'Establish color palette, font pairing, and section rhythm',
        'Design reusable components, CTAs, and clean navigation',
        'Ensure accessible contrast and clear visual focus'
      ],
      deliverable: 'Approved Section Layout & Responsive Structure'
    },
    {
      num: '03',
      branch: 'feat/build-core',
      hash: '7e19d4f',
      title: 'WordPress & Custom Code Build',
      shortDesc: 'Build modular HTML/CSS/JS or WordPress/Elementor/WooCommerce pages.',
      timeline: 'Step 03',
      color: '#a855f7',
      branchOffset: false,
      summary: 'I turn the approved layout into a clean, maintainable build—using modular front-end code or free/lightweight WordPress & WooCommerce setups.',
      points: [
        'Write clean, well-structured HTML5, CSS3, and ES6+ JS',
        'Configure WordPress, Elementor, or WooCommerce cleanly',
        'Keep plugin/script bloat low for steady performance'
      ],
      deliverable: 'Working Staging Build with Core Features'
    },
    {
      num: '04',
      branch: 'perf/seo-speed',
      hash: '2c64f8b',
      title: 'Speed, SEO & QA Polish',
      shortDesc: 'Optimize load speed, image compression, mobile layout, and forms.',
      timeline: 'Step 04',
      color: '#38bdf8',
      branchOffset: true,
      summary: 'Before handover, I test across screen sizes and browsers, fix visual quirks, tune loading speed, and set up on-page SEO basics.',
      points: [
        'Compress media, clean assets, and optimize render flow',
        'Verify mobile, tablet, and desktop alignment & interactions',
        'Check meta tags, headings, SSL, and contact/checkout flows'
      ],
      deliverable: 'Speed-Tuned, Bug-Checked & SEO-Ready Site'
    },
    {
      num: '05',
      branch: 'release/launch',
      hash: '9b05e2c',
      title: 'Launch, Migration & Handover',
      shortDesc: 'Deploy live on hosting/cPanel with backup and clear walkthrough.',
      timeline: 'Final Step',
      color: '#00f5a0',
      branchOffset: false,
      summary: 'I handle domain/cPanel deployment or migration smoothly and provide a clear handover so you can manage content confidently.',
      points: [
        'Push to live domain with SSL and clean configuration',
        'Create an initial backup and verify live functionality',
        'Share quick guidance for edits, updates, and support'
      ],
      deliverable: 'Live Production Website + Handover Support'
    }
  ];

  let activeIndex = 0;

  nodesWrap.innerHTML = stages
    .map(
      (st, idx) => `
      <button
        type="button"
        role="listitem"
        class="sh-git-step ${st.branchOffset ? 'is-branch' : ''} ${idx === activeIndex ? 'is-active' : ''}"
        data-stage-index="${idx}"
        style="--step-color: ${st.color};"
      >
        <div class="sh-git-dot">${st.num}</div>
        <div>
          <div class="sh-git-step-top">
            <h3 class="sh-git-step-title">${st.title}</h3>
            <span class="sh-git-branch-pill">${st.branch}</span>
            <span class="sh-git-hash">#${st.hash}</span>
          </div>
          <p class="sh-git-step-desc">${st.shortDesc}</p>
        </div>
      </button>
    `
    )
    .join('');

  const stepButtons = Array.from(nodesWrap.querySelectorAll('.sh-git-step'));

  function renderInspector(idx) {
    const st = stages[idx];
    inspector.innerHTML = `
      <div class="sh-w-ins-kicker">COMMIT STAGE ${st.num} / ${st.timeline}</div>
      <h3 class="sh-w-ins-title">${st.title}</h3>
      <div class="sh-w-ins-meta">
        <i class="fas fa-code-branch"></i>
        <span>Branch: <strong>${st.branch}</strong> · #${st.hash}</span>
      </div>
      <p class="sh-w-ins-summary">${st.summary}</p>
      <ul class="sh-w-ins-list">
        ${st.points.map((pt) => `<li><i class="fas fa-check-circle"></i><span>${pt}</span></li>`).join('')}
      </ul>
      <div class="sh-w-ins-deliverable">
        <strong>Deliverable:</strong> ${st.deliverable}
      </div>
    `;
  }

  function drawConnector() {
    const pRect = pipeline.getBoundingClientRect();
    if (!pRect.width || !pRect.height || stepButtons.length < 2) return;

    const centers = stepButtons.map((btn) => {
      const dot = btn.querySelector('.sh-git-dot');
      const dRect = dot.getBoundingClientRect();
      return {
        x: dRect.left - pRect.left + dRect.width / 2,
        y: dRect.top - pRect.top + dRect.height / 2
      };
    });

    let d = `M ${centers[0].x.toFixed(1)} ${centers[0].y.toFixed(1)}`;
    for (let i = 1; i < centers.length; i++) {
      const prev = centers[i - 1];
      const curr = centers[i];
      const midY = ((prev.y + curr.y) / 2).toFixed(1);
      d += ` C ${prev.x.toFixed(1)} ${midY}, ${curr.x.toFixed(1)} ${midY}, ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
    }

    svg.setAttribute('viewBox', `0 0 ${pRect.width} ${pRect.height}`);
    svg.innerHTML = `
      <defs>
        <linearGradient id="shGitGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#00f5a0" />
          <stop offset="50%" stop-color="#00d9f5" />
          <stop offset="100%" stop-color="#a855f7" />
        </linearGradient>
      </defs>
      <path class="sh-git-track-line" d="${d}" />
      <path class="sh-git-active-line" id="shGitActivePath" d="${d}" />
    `;

    updateActiveProgress();
  }

  function updateActiveProgress() {
    const activePath = document.getElementById('shGitActivePath');
    if (!activePath || typeof activePath.getTotalLength !== 'function') return;

    const totalLen = activePath.getTotalLength();
    const ratio = stepButtons.length > 1 ? activeIndex / (stepButtons.length - 1) : 1;
    activePath.style.strokeDasharray = `${totalLen}`;
    activePath.style.strokeDashoffset = `${(totalLen * (1 - ratio)).toFixed(1)}`;
  }

  function setActiveStage(idx, shouldScrollInspect = false) {
    activeIndex = Math.max(0, Math.min(stages.length - 1, idx));
    stepButtons.forEach((btn, i) => btn.classList.toggle('is-active', i === activeIndex));
    renderInspector(activeIndex);
    updateActiveProgress();

    if (shouldScrollInspect && window.innerWidth <= 1024) {
      inspector.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  stepButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => setActiveStage(idx, true));
    btn.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') setActiveStage(idx, false);
    });
  });

  // Update active commit as user scrolls through steps
  const stepObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = Number(entry.target.dataset.stageIndex);
          if (!Number.isNaN(idx)) setActiveStage(idx, false);
        }
      });
    },
    { rootMargin: '-35% 0px -35% 0px', threshold: 0.1 }
  );

  stepButtons.forEach((btn) => stepObserver.observe(btn));

  renderInspector(activeIndex);
  requestAnimationFrame(drawConnector);
  window.addEventListener('resize', drawConnector, { passive: true });
})();