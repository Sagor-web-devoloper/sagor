/* assets/js/sections/tools.js */
{
  const tools = [
    'WordPress', 'Elementor Pro', 'WooCommerce', 'HTML5', 'CSS3', 'JavaScript',
    'PHP', 'MySQL', 'Bootstrap', 'React.js', 'Laravel', 'Figma',
    'Adobe Photoshop', 'Adobe Illustrator', 'Git', 'GitHub', 'cPanel'
  ];

  const toolsGrid = document.getElementById('tools-grid');
  if (toolsGrid) {
    toolsGrid.innerHTML = tools.map((t) => `
      <div class="tool-pill glass-card">${t}</div>
    `).join('');
  }
}