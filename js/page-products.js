/* Products page: search box + category rail, with the active category mirrored
   into the URL (?category=…) so footer links and shares stay meaningful. */

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('[data-product-grid]');
  const filtersHost = document.querySelector('[data-filters]');
  const searchInput = document.getElementById('product-search');
  const resultCount = document.querySelector('[data-result-count]');
  const emptyState = document.querySelector('[data-empty-state]');
  const emptyText = document.querySelector('[data-empty-text]');
  const countLine = document.querySelector('[data-catalogue-count]');
  if (!grid) return;

  const urlCategory = new URLSearchParams(window.location.search).get('category');
  let category = CATEGORIES.includes(urlCategory) ? urlCategory : 'All Products';
  let query = '';

  countLine.textContent =
    `Browse ${PRODUCTS.length} pharmacist-approved medicines, vitamins and wellness essentials.`;

  function renderFilters() {
    filtersHost.innerHTML = CATEGORIES.map(
      (c) => `
      <button type="button" class="pill ${c === category ? 'pill--active' : 'pill--light'}"
              data-category="${c}" aria-pressed="${c === category}">${c}</button>`
    ).join('');
  }

  function filteredProducts() {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesCategory = category === 'All Products' || p.category === category;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }

  function syncUrl() {
    const url = new URL(window.location.href);
    if (category === 'All Products') url.searchParams.delete('category');
    else url.searchParams.set('category', category);
    window.history.replaceState({}, '', url);
  }

  function render() {
    const list = filteredProducts();

    resultCount.textContent = `Showing ${list.length} of ${PRODUCTS.length} products`;
    grid.innerHTML = list.map((p, i) => productCardMarkup(p, i)).join('');
    grid.hidden = list.length === 0;
    emptyState.hidden = list.length > 0;

    if (list.length === 0) {
      emptyText.textContent = `Nothing matches "${query}" in ${category}. Try a different search or category.`;
    }

    renderFilters();
    observeReveals(grid);
  }

  filtersHost.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    category = btn.dataset.category;
    syncUrl();
    render();
  });

  searchInput.addEventListener('input', (e) => {
    query = e.target.value;
    render();
  });

  document.querySelector('[data-reset-filters]').addEventListener('click', () => {
    query = '';
    searchInput.value = '';
    category = 'All Products';
    syncUrl();
    render();
  });

  render();
});
