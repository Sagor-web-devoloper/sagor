/* assets/js/sections/education.js */
{
  const eduCategories = [
    'Education',
    'Professional Training',
    'Technical Courses',
    'Development Certifications',
    'Relevant Workshops'
  ];

  const eduGrid = document.getElementById('edu-grid');
  if (eduGrid) {
    eduGrid.innerHTML = eduCategories.map((cat) => `
      <div class="edu-card glass-card">
        <span class="edu-badge">QUALIFICATION SLOT</span>
        <h3>${cat}</h3>
        <div class="edu-editable" contenteditable="true">Click here to add your verified ${cat.toLowerCase()} details.</div>
      </div>
    `).join('');
  }
}