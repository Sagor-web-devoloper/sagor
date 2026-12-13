/* assets/js/sections/testimonials.js */
{
  const markets = ['Fiverr', 'Freelancer.com', 'Upwork', 'PeoplePerHour'];
  const wrap = document.getElementById('marketplace-pills');
  if (wrap) {
    wrap.innerHTML = markets.map((m) => `<span class="market-pill">${m}</span>`).join('');
  }
}