/* Contact page: info cards + client-side form validation (demo only, no backend). */

const CONTACT_INFO = [
  { icon: 'map-pin', title: 'Visit Us', lines: ['124 Wellness Avenue', 'Health District, NY 10021'] },
  { icon: 'phone', title: 'Call Us', lines: ['+1 (555) 019-4432', 'Mon–Sat, 8am – 9pm'] },
  { icon: 'mail', title: 'Email Us', lines: ['support@medicareplus.com', 'Replies within 4 hours'] },
  { icon: 'clock', title: 'Opening Hours', lines: ['Mon–Sat: 8:00 – 21:00', 'Sunday: 10:00 – 18:00'] },
];

document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelector('[data-info-cards]');
  if (cards) {
    cards.innerHTML = CONTACT_INFO.map(
      (c) => `
      <div class="card card-hover info-card">
        <span class="info-card__icon">${icon(c.icon)}</span>
        <div>
          <h3>${c.title}</h3>
          ${c.lines.map((l) => `<p>${l}</p>`).join('')}
        </div>
      </div>`
    ).join('');
  }

  const form = document.getElementById('contact-form');
  if (!form) return;

  const success = document.querySelector('[data-form-success]');
  const errorFor = (field) => form.querySelector(`[data-error-for="${field}"]`);
  let successTimer = null;

  const clearError = (field) => {
    errorFor(field).textContent = '';
  };

  ['name', 'email', 'message'].forEach((field) => {
    form.elements[field].addEventListener('input', () => clearError(field));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.elements.name.value;
    const email = form.elements.email.value;
    const message = form.elements.message.value;

    const errors = {};
    if (!name.trim()) errors.name = 'Please tell us your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address.';
    if (message.trim().length < 10) errors.message = 'Message must be at least 10 characters.';

    ['name', 'email', 'message'].forEach((field) => {
      errorFor(field).textContent = errors[field] || '';
    });
    if (Object.keys(errors).length > 0) return;

    // Demo only — no backend. Show a confirmation and reset.
    form.reset();
    success.hidden = false;
    clearTimeout(successTimer);
    successTimer = setTimeout(() => {
      success.hidden = true;
    }, 5000);
  });
});
