/* =========================================================
   EDUCATION & QUALIFICATIONS
   PREMIUM DYNAMIC CONTENT
   Version 2.0
========================================================= */

(() => {
  'use strict';

  const eduGrid = document.getElementById('edu-grid');

  if (!eduGrid || eduGrid.dataset.initialized === 'true') {
    return;
  }

  eduGrid.dataset.initialized = 'true';

  const educationData = [
    {
      type: 'academic',
      title: 'Academic Education',
      icon: 'fa-graduation-cap',
      entries: [
        {
          year: '2024',
          title: 'Bachelor of Business Studies (Honours)',
          institution: 'Bongpara College, Natore',
          detail: 'Major: Accounting',
          result: 'CGPA: 2.65 / 4.00'
        },
        {
          year: '2020',
          title: 'Higher Secondary Certificate (HSC)',
          institution: 'Bangabandhu Sheikh Mujib College, Chandrakala',
          detail: 'Group: Business Studies',
          result: 'GPA: 3.08 / 5.00'
        },
        {
          year: '2018',
          title: 'Secondary School Certificate (SSC)',
          institution: 'Chandrakala S. I. High School',
          detail: 'Group: Humanities',
          result: 'GPA: 3.17 / 5.00'
        }
      ]
    }
  ];

  const academicCard = educationData.map((category) => `
    <article class="edu-card edu-academic-card">

      <div class="edu-card-head">
        <div class="edu-card-icon">
          <i class="fa-solid ${category.icon}"></i>
        </div>

        <div>
          <span class="edu-card-label">01 / ACADEMIC JOURNEY</span>
          <h3>${category.title}</h3>
        </div>
      </div>

      <div class="edu-timeline">
        ${category.entries.map((item) => `
          <div class="edu-timeline-item">

            <span class="edu-year">${item.year}</span>

            <h4>${item.title}</h4>

            <p>${item.institution}</p>
            <p>${item.detail}</p>

            <span class="edu-result">
              <i class="fa-solid fa-award"></i>
              ${item.result}
            </span>

          </div>
        `).join('')}
      </div>

    </article>
  `).join('');

  const trainingCard = `
    <article class="edu-card edu-training-card">

      <div class="edu-card-head">
        <div class="edu-card-icon">
          <i class="fa-solid fa-laptop-file"></i>
        </div>

        <div>
          <span class="edu-card-label">02 / PROFESSIONAL TRAINING</span>
          <h3>Digital Skills & IT</h3>
        </div>
      </div>

      <div class="edu-detail">

        <div class="edu-detail-row">
          <div class="edu-detail-icon">
            <i class="fa-solid fa-building-columns"></i>
          </div>

          <div class="edu-detail-content">
            <span>Training Authority</span>
            <strong>Department of Youth Development</strong>
          </div>
        </div>

        <div class="edu-detail-row">
          <div class="edu-detail-icon">
            <i class="fa-solid fa-school"></i>
          </div>

          <div class="edu-detail-content">
            <span>Training Organization</span>
            <strong>e-Learning & Earning Ltd., Natore</strong>
          </div>
        </div>

        <div class="edu-detail-row">
          <div class="edu-detail-icon">
            <i class="fa-solid fa-clock"></i>
          </div>

          <div class="edu-detail-content">
            <span>Duration</span>
            <strong>3 Months (600 Hours)</strong>
          </div>
        </div>

        <div class="edu-detail-row">
          <div class="edu-detail-icon">
            <i class="fa-solid fa-calendar-days"></i>
          </div>

          <div class="edu-detail-content">
            <span>Training Session</span>
            <strong>July – September 2026</strong>
          </div>
        </div>

        <div class="edu-training-note">
          <i class="fa-solid fa-circle-info"></i>
          Training in digital skills, IT and freelancing-related knowledge.
        </div>

      </div>

    </article>
  `;

  const certificationCard = `
    <article class="edu-card edu-cert-card">

      <div class="edu-card-head">
        <div class="edu-card-icon">
          <i class="fa-solid fa-certificate"></i>
        </div>

        <div>
          <span class="edu-card-label">03 / TECHNICAL CERTIFICATION</span>
          <h3>Computer Office Application</h3>
        </div>
      </div>

      <div class="edu-cert-layout">

        <div>
          <p class="edu-cert-description">
            National Skill Standard Basic Course in
            Computer Office Application, certified by
            the Bangladesh Technical Education Board.
          </p>

          <div class="edu-detail">

            <div class="edu-detail-row">
              <div class="edu-detail-icon">
                <i class="fa-solid fa-building-columns"></i>
              </div>

              <div class="edu-detail-content">
                <span>Certification Authority</span>
                <strong>Bangladesh Technical Education Board (BTEB), Dhaka</strong>
              </div>
            </div>

            <div class="edu-detail-row">
              <div class="edu-detail-icon">
                <i class="fa-solid fa-school"></i>
              </div>

              <div class="edu-detail-content">
                <span>Training Center</span>
                <strong>Java Computer Training Center, Rajshahi</strong>
              </div>
            </div>

            <div class="edu-detail-row">
              <div class="edu-detail-icon">
                <i class="fa-solid fa-calendar-check"></i>
              </div>

              <div class="edu-detail-content">
                <span>Session & Duration</span>
                <strong>January 2021 · 6 Months · 360 Hours</strong>
              </div>
            </div>

          </div>

          <div class="edu-cert-meta">
            <span>Computer Fundamentals</span>
            <span>Office Applications</span>
            <span>Digital Productivity</span>
          </div>
        </div>

        <div class="edu-grade">
          <strong>A+</strong>
          <span>GRADE</span>
        </div>

      </div>

    </article>
  `;

  eduGrid.innerHTML =
    academicCard +
    trainingCard +
    certificationCard;

})();
