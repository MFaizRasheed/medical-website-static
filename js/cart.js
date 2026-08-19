/* Cart store — the vanilla replacement for the old React CartContext.
   State lives in localStorage so it survives reloads and page navigation.
   Any part of the page can react to changes via document 'cart:change'. */

const STORAGE_KEY = 'medicareplus.cart';
const PROMO_KEY = 'medicareplus.promo';
const TAX_RATE = 0.085;

/* Demo promo codes. discount = fraction taken off the subtotal. */
const PROMO_CODES = {
  MEDICARE10: { discount: 0.1, label: '10% off your order' },
  HEALTH20: { discount: 0.2, label: '20% off your order' },
  FREESHIP: { discount: 0.05, label: '5% off — shipping on us' },
};

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    if (value === null || value === undefined) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or unavailable — the cart still works in memory */
  }
}

const Cart = {
  items: (() => {
    const stored = readStorage(STORAGE_KEY, []);
    return Array.isArray(stored) ? stored : [];
  })(),

  promo: readStorage(PROMO_KEY, null),

  /* Persist and notify every listener that the cart changed. */
  save() {
    writeStorage(STORAGE_KEY, this.items);
    writeStorage(PROMO_KEY, this.promo);
    document.dispatchEvent(new CustomEvent('cart:change', { detail: this.totals() }));
  },

  add(product, qty = 1) {
    const existing = this.items.find((item) => item.id === product.id);
    if (existing) existing.quantity += qty;
    else this.items.push({ ...product, quantity: qty });
    this.save();
  },

  remove(id) {
    this.items = this.items.filter((item) => item.id !== id);
    this.save();
  },

  updateQuantity(id, quantity) {
    if (quantity < 1) return this.remove(id);
    const item = this.items.find((i) => i.id === id);
    if (item) item.quantity = quantity;
    this.save();
  },

  clear() {
    this.items = [];
    this.promo = null;
    this.save();
  },

  applyPromo(code) {
    const key = String(code || '').trim().toUpperCase();
    const match = PROMO_CODES[key];
    if (!match) {
      return { ok: false, message: `"${key || 'Empty code'}" is not a valid promo code.` };
    }
    this.promo = { code: key, ...match };
    this.save();
    return { ok: true, message: `Code ${key} applied — ${match.label}!` };
  },

  clearPromo() {
    this.promo = null;
    this.save();
  },

  totals() {
    const subtotal = this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const discount = this.promo ? subtotal * this.promo.discount : 0;
    const tax = (subtotal - discount) * TAX_RATE;
    return {
      subtotal,
      discount,
      tax,
      total: subtotal - discount + tax,
      itemCount: this.items.reduce((sum, item) => sum + item.quantity, 0),
      taxRate: TAX_RATE,
    };
  },
};

/* Keep tabs in sync when the cart is changed in another window. */
window.addEventListener('storage', (e) => {
  if (e.key !== STORAGE_KEY && e.key !== PROMO_KEY) return;
  Cart.items = readStorage(STORAGE_KEY, []) || [];
  Cart.promo = readStorage(PROMO_KEY, null);
  document.dispatchEvent(new CustomEvent('cart:change', { detail: Cart.totals() }));
});

const money = (n) => `$${n.toFixed(2)}`;
