/* About page: stats, values, and the hero image fallback. */

const STATS = [
  { icon: 'clock', value: '15+', label: 'Years of Service' },
  { icon: 'users', value: '50,000+', label: 'Customers Served' },
  { icon: 'package', value: '1,200+', label: 'Products Available' },
  { icon: 'award', value: '100%', label: 'Licensed & Certified' },
];

const VALUES = [
  {
    icon: 'shield-check',
    title: 'Safety First',
    text: 'Every batch is temperature-controlled, traceable and verified against manufacturer records.',
  },
  {
    icon: 'heart-handshake',
    title: 'Care Beyond the Counter',
    text: 'Free pharmacist consultations with every order, seven days a week.',
  },
  {
    icon: 'leaf',
    title: 'Responsible Sourcing',
    text: 'Recyclable packaging and partnerships with ethical, audited suppliers.',
  },
];

const ABOUT_FALLBACK =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#a855f7"/><stop offset="100%" stop-color="#14b8a6"/>' +
      '</linearGradient></defs><rect width="1200" height="600" fill="url(#g)"/>' +
      '<text x="50%" y="52%" text-anchor="middle" font-family="sans-serif" font-size="72" ' +
      'fill="rgba(255,255,255,.9)">Our Care Team</text></svg>'
  );

document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('[data-about-hero]');
  if (hero) {
    hero.addEventListener('error', function handleError() {
      this.removeEventListener('error', handleError);
      this.src = ABOUT_FALLBACK;
    });
  }

  const statsGrid = document.querySelector('[data-stats-grid]');
  if (statsGrid) {
    statsGrid.innerHTML = STATS.map(
      (s) => `
      <div class="card card-hover stat-card">
        <span class="icon-badge">${icon(s.icon)}</span>
        <p class="stat-card__value gradient-text">${s.value}</p>
        <p class="stat-card__label">${s.label}</p>
      </div>`
    ).join('');
  }

  const valuesGrid = document.querySelector('[data-values-grid]');
  if (valuesGrid) {
    valuesGrid.innerHTML = VALUES.map(
      (v) => `
      <div class="card card-hover value-card">
        ${icon(v.icon)}
        <h3>${v.title}</h3>
        <p>${v.text}</p>
      </div>`
    ).join('');
  }
});
