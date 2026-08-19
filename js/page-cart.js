/* Cart page: line items, quantity controls, promo codes and the checkout modal. */

document.addEventListener('DOMContentLoaded', () => {
  const emptyView = document.querySelector('[data-cart-empty]');
  const filledView = document.querySelector('[data-cart-filled]');
  if (!emptyView || !filledView) return;

  const itemsHost = document.querySelector('[data-cart-items]');
  const itemCountEl = document.querySelector('[data-item-count]');
  const subtotalEl = document.querySelector('[data-subtotal]');
  const promoRow = document.querySelector('[data-promo-row]');
  const promoCodeEl = document.querySelector('[data-promo-code]');
  const discountEl = document.querySelector('[data-discount]');
  const taxLabel = document.querySelector('[data-tax-label]');
  const taxEl = document.querySelector('[data-tax]');
  const totalEl = document.querySelector('[data-total]');
  const promoForm = document.querySelector('[data-promo-form]');
  const promoInput = document.getElementById('promo');
  const promoFeedback = document.querySelector('[data-promo-feedback]');
  const modal = document.querySelector('[data-modal]');
  const orderTotalEl = document.querySelector('[data-order-total]');

  function itemMarkup(item, index) {
    return `
      <div class="card cart-item reveal" data-reveal data-cart-row="${item.id}"
           style="animation-delay:${index * 0.06}s">
        <img class="cart-item__img" src="${esc(item.image)}" alt="${esc(item.name)}" />

        <div class="cart-item__info">
          <h3>${esc(item.name)}</h3>
          <p>${esc(item.description)}</p>
          <div class="cart-item__facts">
            <span class="cart-item__unit">${money(item.price)} each</span>
            <span class="cart-item__expiry">
              ${icon('calendar-clock')} Expiry: ${esc(item.expiry || '12/2027')}
            </span>
          </div>
        </div>

        <div class="qty">
          <button type="button" class="qty__btn" data-qty-dec
                  aria-label="Decrease quantity of ${esc(item.name)}">${icon('minus')}</button>
          <span class="qty__value">${item.quantity}</span>
          <button type="button" class="qty__btn" data-qty-inc
                  aria-label="Increase quantity of ${esc(item.name)}">${icon('plus')}</button>
        </div>

        <div class="cart-item__end">
          <span class="cart-item__total gradient-text">${money(item.price * item.quantity)}</span>
          <button type="button" class="icon-btn-danger" data-remove-item
                  aria-label="Remove ${esc(item.name)}">${icon('trash-2')}</button>
        </div>
      </div>`;
  }

  function render() {
    const t = Cart.totals();
    const isEmpty = Cart.items.length === 0;

    emptyView.hidden = !isEmpty;
    filledView.hidden = isEmpty;
    if (isEmpty) return;

    itemsHost.innerHTML = Cart.items.map(itemMarkup).join('');
    itemCountEl.textContent = `${t.itemCount} item${t.itemCount !== 1 ? 's' : ''} in your cart`;

    subtotalEl.textContent = money(t.subtotal);
    taxLabel.textContent = `Tax (${(t.taxRate * 100).toFixed(1)}%)`;
    taxEl.textContent = money(t.tax);
    totalEl.textContent = money(t.total);

    promoRow.hidden = !Cart.promo;
    if (Cart.promo) {
      promoCodeEl.textContent = Cart.promo.code;
      discountEl.textContent = `−${money(t.discount)}`;
    }

    observeReveals(itemsHost);
  }

  /* Quantity, removal and per-row actions are delegated from the list. */
  itemsHost.addEventListener('click', (e) => {
    const row = e.target.closest('[data-cart-row]');
    if (!row) return;
    const id = Number(row.dataset.cartRow);
    const item = Cart.items.find((i) => i.id === id);
    if (!item) return;

    if (e.target.closest('[data-qty-dec]')) Cart.updateQuantity(id, item.quantity - 1);
    else if (e.target.closest('[data-qty-inc]')) Cart.updateQuantity(id, item.quantity + 1);
    else if (e.target.closest('[data-remove-item]')) Cart.remove(id);
  });

  document.querySelector('[data-clear-cart]').addEventListener('click', () => {
    Cart.clear();
    promoFeedback.textContent = '';
  });

  document.querySelector('[data-remove-promo]').addEventListener('click', () => {
    Cart.clearPromo();
    promoFeedback.textContent = '';
    promoFeedback.className = 'promo-feedback';
  });

  promoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const result = Cart.applyPromo(promoInput.value);
    promoFeedback.textContent = result.message;
    promoFeedback.className = `promo-feedback ${result.ok ? 'is-ok' : 'is-error'}`;
    if (result.ok) promoInput.value = '';
  });

  document.querySelector('[data-checkout]').addEventListener('click', () => {
    orderTotalEl.textContent = money(Cart.totals().total);
    modal.hidden = false;
  });

  document.querySelector('[data-modal-done]').addEventListener('click', () => {
    modal.hidden = true;
    promoFeedback.textContent = '';
    Cart.clear();
  });

  document.addEventListener('cart:change', render);
  render();
});
