/* Shared behaviour for every page: navbar, footer, floating hero icons,
   product cards, and the scroll-reveal animation. */

const NAV_ITEMS = [
  { href: 'index.html', label: 'Home', icon: 'home' },
  { href: 'products.html', label: 'Products', icon: 'pill' },
  { href: 'about.html', label: 'About', icon: 'info' },
  { href: 'contact.html', label: 'Contact', icon: 'contact' },
];

const SOCIALS = [
  { icon: 'facebook', label: 'Facebook' },
  { icon: 'twitter', label: 'Twitter' },
  { icon: 'instagram', label: 'Instagram' },
  { icon: 'message-circle', label: 'WhatsApp' },
];

const QUICK_LINKS = [
  { href: 'index.html', label: 'Home' },
  { href: 'products.html', label: 'Products' },
  { href: 'about.html', label: 'About Us' },
  { href: 'contact.html', label: 'Contact' },
  { href: 'cart.html', label: 'Your Cart' },
];

const FOOTER_CATEGORIES = ['Vitamins', 'Pain Relief', 'Allergy', 'Digestive'];

/* Escapes text before it goes into an innerHTML template. */
function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* The page's own file name, used to highlight the active nav link. */
function currentPage() {
  const file = window.location.pathname.split('/').pop();
  return file === '' ? 'index.html' : file;
}

const brandMarkup = (href = 'index.html') => `
  <a class="brand" href="${href}">
    <span class="brand__mark">${icon('heart-pulse', 'animate-pulse-soft')}</span>
    <span class="brand__text">MediCare<span>Plus</span></span>
  </a>`;

/* ---------------------------------------------------------------- navbar */
function renderNavbar() {
  const host = document.querySelector('[data-navbar]');
  if (!host) return;

  const page = currentPage();
  const links = (extraClass = '') =>
    NAV_ITEMS.map(
      (item) => `
      <a class="pill ${item.href === page ? 'pill--active' : ''} ${extraClass}" href="${item.href}">
        ${icon(item.icon)}${item.label}
      </a>`
    ).join('');

  host.className = 'navbar';
  host.innerHTML = `
    <nav class="navbar__inner">
      ${brandMarkup()}
      <div class="navbar__links">${links()}</div>
      <div class="navbar__actions">
        <a class="cart-link ${page === 'cart.html' ? 'cart-link--active' : ''}" href="cart.html">
          ${icon('shopping-cart')}
          <span class="cart-link__label">Cart</span>
          <span class="cart-badge" data-cart-badge hidden>0</span>
        </a>
        <button type="button" class="navbar__toggle" data-nav-toggle aria-label="Toggle menu"
                aria-expanded="false" aria-controls="mobile-menu">
          ${icon('menu', 'js-menu-icon')}
        </button>
      </div>
    </nav>
    <div class="navbar__mobile" id="mobile-menu" data-nav-mobile hidden>${links()}</div>`;

  const toggle = host.querySelector('[data-nav-toggle]');
  const mobile = host.querySelector('[data-nav-mobile]');
  toggle.addEventListener('click', () => {
    const open = mobile.hidden;
    mobile.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.innerHTML = icon(open ? 'x' : 'menu');
  });

  updateCartBadge();
}

function updateCartBadge() {
  const badge = document.querySelector('[data-cart-badge]');
  if (!badge) return;
  const { itemCount } = Cart.totals();
  badge.textContent = itemCount;
  badge.hidden = itemCount === 0;
  if (itemCount > 0) {
    badge.classList.remove('animate-pop');
    void badge.offsetWidth; // restart the pop animation
    badge.classList.add('animate-pop');
  }
}

/* ---------------------------------------------------------------- footer */
function renderFooter() {
  const host = document.querySelector('[data-footer]');
  if (!host) return;

  host.className = 'footer';
  host.innerHTML = `
    <div class="footer__grid">
      <div>
        ${brandMarkup()}
        <p>
          Your trusted online pharmacy for genuine medicines, vitamins and wellness essentials —
          delivered to your door with care.
        </p>
        <div class="footer__socials">
          ${SOCIALS.map(
            (s) => `<a href="#" aria-label="${s.label}">${icon(s.icon)}</a>`
          ).join('')}
        </div>
      </div>

      <div>
        <h4>Quick Links</h4>
        <ul class="footer__links">
          ${QUICK_LINKS.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join('')}
        </ul>
      </div>

      <div>
        <h4>Categories</h4>
        <ul class="footer__links">
          ${FOOTER_CATEGORIES.map(
            (c) => `<li><a href="products.html?category=${encodeURIComponent(c)}">${c}</a></li>`
          ).join('')}
        </ul>
      </div>

      <div>
        <h4>Contact Info</h4>
        <ul class="footer__contact">
          <li>${icon('map-pin')}<span>124 Wellness Avenue, Health District, NY 10021</span></li>
          <li>${icon('phone')}<span>+1 (555) 019-4432</span></li>
          <li>${icon('mail')}<span>support@medicareplus.com</span></li>
          <li>${icon('siren', 'icon--alert')}<span>24/7 Emergency: +1 (555) 911-0000</span></li>
        </ul>
      </div>
    </div>
    <div class="footer__bottom">
      © ${new Date().getFullYear()} MediCarePlus. All rights reserved. Demo storefront — not a real pharmacy.
    </div>`;
}

/* ------------------------------------------------- decorative hero icons */
const FLOATIES = [
  { name: 'pill', top: '12%', left: '6%', size: 64, delay: '0s', anim: 'animate-float' },
  { name: 'syringe', top: '68%', left: '10%', size: 52, delay: '0.8s', anim: 'animate-float-slow' },
  { name: 'stethoscope', top: '22%', left: '84%', size: 72, delay: '0.4s', anim: 'animate-float-slow' },
  { name: 'cross', top: '74%', left: '78%', size: 48, delay: '1.2s', anim: 'animate-float' },
  { name: 'heart-pulse', top: '46%', left: '92%', size: 44, delay: '1.6s', anim: 'animate-float' },
  { name: 'thermometer', top: '82%', left: '44%', size: 40, delay: '2s', anim: 'animate-float-slow' },
  { name: 'activity', top: '8%', left: '52%', size: 46, delay: '2.4s', anim: 'animate-float' },
  { name: 'pill', top: '38%', left: '22%', size: 36, delay: '3s', anim: 'animate-float-slow' },
];

function renderFloaties() {
  const host = document.querySelector('[data-floaties]');
  if (!host) return;
  host.className = 'floaties';
  host.setAttribute('aria-hidden', 'true');
  host.innerHTML =
    FLOATIES.map((f) => {
      const svg = icon(f.name, f.anim);
      const style = `top:${f.top};left:${f.left};width:${f.size}px;height:${f.size}px;animation-delay:${f.delay}`;
      return svg.replace('<svg ', `<svg style="${style}" `);
    }).join('') +
    '<div class="floaties__orb floaties__orb--teal animate-float-slow"></div>' +
    '<div class="floaties__orb floaties__orb--magenta animate-float"></div>';
}

/* ---------------------------------------------------------- product card */
const FALLBACK_IMAGE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#14b8a6"/><stop offset="100%" stop-color="#ec4899"/>' +
      '</linearGradient></defs><rect width="600" height="400" fill="url(#g)"/>' +
      '<text x="50%" y="52%" text-anchor="middle" font-family="sans-serif" font-size="52" ' +
      'fill="rgba(255,255,255,0.9)">MediCarePlus</text></svg>'
  );

function starsMarkup(rating) {
  const filled = Math.round(rating);
  const stars = [1, 2, 3, 4, 5]
    .map((i) => icon('star', i <= filled ? 'is-filled' : ''))
    .join('');
  return `<div class="stars">${stars}<span class="stars__value">${rating.toFixed(1)}</span></div>`;
}

function productCardMarkup(product, index = 0) {
  const badgeClass = BADGE_CLASSES[product.badge] || '';
  return `
    <article class="card card-hover product-card reveal" data-reveal
             style="animation-delay:${(index % 8) * 0.1}s">
      <div class="product-card__media">
        <span class="badge ${badgeClass}">${esc(product.badge)}</span>
        <img src="${esc(product.image)}" alt="${esc(product.name)}" loading="lazy"
             onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}'" />
      </div>
      <div class="product-card__body">
        <h3 class="product-card__name">${esc(product.name)}</h3>
        <p class="product-card__desc">${esc(product.description)}</p>
        <div class="tag-row">
          ${product.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}
        </div>
        <div class="product-card__meta">
          <span class="price gradient-text">${money(product.price)}</span>
          ${starsMarkup(product.rating)}
        </div>
        <button type="button" class="btn-gradient btn-gradient--block" data-add-to-cart="${product.id}">
          ${icon('shopping-cart')} Add to Cart
        </button>
      </div>
    </article>`;
}

/* One delegated listener handles every "Add to Cart" button on the page. */
function bindAddToCart() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-to-cart]');
    if (!btn) return;
    const product = PRODUCTS.find((p) => p.id === Number(btn.dataset.addToCart));
    if (!product) return;

    Cart.add(product);
    btn.innerHTML = `${icon('check')} Added!`;
    btn.classList.add('animate-pop');
    setTimeout(() => {
      btn.innerHTML = `${icon('shopping-cart')} Add to Cart`;
      btn.classList.remove('animate-pop');
    }, 1200);
  });
}

/* --------------------------------------------------------- scroll reveal */
function observeReveals(root = document) {
  const nodes = root.querySelectorAll('[data-reveal]:not(.is-visible)');
  if (typeof IntersectionObserver === 'undefined') {
    nodes.forEach((n) => n.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );
  nodes.forEach((n) => observer.observe(n));
}

/* ------------------------------------------------------------------ boot */
document.addEventListener('DOMContentLoaded', () => {
  renderNavbar();
  renderFooter();
  renderFloaties();
  renderIcons();          // swap any <i data-icon="..."> placeholders in static markup
  bindAddToCart();
  observeReveals();
  document.addEventListener('cart:change', updateCartBadge);
});
