/* Home page: featured product grid + trust strip. */

const TRUST = [
  { icon: 'shield-check', title: '100% Genuine', text: 'Every product sourced from licensed manufacturers.' },
  { icon: 'truck', title: 'Fast Delivery', text: 'Same-day dispatch, doorstep delivery in 24–48 hours.' },
  { icon: 'badge-check', title: 'Pharmacist Checked', text: 'Orders reviewed by our registered pharmacists.' },
  { icon: 'users', title: '50,000+ Customers', text: 'Trusted by families across the country.' },
];

document.addEventListener('DOMContentLoaded', () => {
  const featuredGrid = document.querySelector('[data-featured-grid]');
  if (featuredGrid) {
    const featured = PRODUCTS.filter((p) => p.featured).slice(0, 4);
    featuredGrid.innerHTML = featured.map((p, i) => productCardMarkup(p, i)).join('');
  }

  const trustGrid = document.querySelector('[data-trust-grid]');
  if (trustGrid) {
    trustGrid.innerHTML = TRUST.map(
      (t) => `
      <div class="card card-hover trust-card">
        <span class="icon-badge">${icon(t.icon)}</span>
        <h3>${t.title}</h3>
        <p>${t.text}</p>
      </div>`
    ).join('');
  }

  observeReveals();
});
