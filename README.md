# MediCarePlus — plain HTML / CSS / JS build

A dependency-free conversion of the React + Vite + Tailwind app in `../src`.
No build step, no npm install, no framework. Open `index.html` and it runs.

## Run it

Double-click `index.html`, or serve the folder for clean URLs:

```bash
npx serve .          # or: python -m http.server 8000
```

Nothing installed yet? **[SETUP.md](SETUP.md)** covers it from scratch —
installing Node.js/npx, Python or VS Code Live Server on Windows, macOS and
Linux, plus a verification checklist and troubleshooting.

## Files

```
static/
├── index.html          Home — hero, featured products, trust strip
├── products.html       Catalogue — search + category filter (?category=… in the URL)
├── about.html          Story, mission, stats, values
├── contact.html        Validated contact form + info cards
├── cart.html           Line items, promo codes, totals, checkout modal
├── css/styles.css      Whole design system (tokens, components, animations, responsive)
└── js/
    ├── icons.js        Inlined lucide SVG paths + icon()/renderIcons() helpers
    ├── products.js     Product catalogue, categories, badge classes
    ├── cart.js         Cart store — localStorage + 'cart:change' events
    ├── app.js          Navbar, footer, floating hero icons, product cards, scroll reveal
    └── page-*.js       Per-page logic (home, products, about, contact, cart)
```

## How the React concepts were mapped

| React version | This version |
| --- | --- |
| `CartContext` + `useState` | `Cart` object in `cart.js`, persisted to `localStorage` |
| Context re-render | `document` `cart:change` event; listeners re-render their own section |
| `react-router-dom` routes | Real pages; active nav link set from `window.location` |
| `useSearchParams` | `URLSearchParams` + `history.replaceState` |
| `lucide-react` components | `icon('name')` returning inline SVG from `icons.js` |
| Tailwind utility classes | Hand-written CSS classes and custom properties in `styles.css` |
| `useInView` hook | `observeReveals()` — one `IntersectionObserver` per render |
| JSX lists | Template literals rendered with `innerHTML` (values passed through `esc()`) |

## Behaviour kept identical

- Cart quantity, removal, clear, and the 8.5% tax rate.
- Promo codes `MEDICARE10` (10%), `HEALTH20` (20%), `FREESHIP` (5%).
- Product search across name, description and tags; category filter mirrored in the URL.
- Contact form validation: name required, valid email, message ≥ 10 characters.
- Image `onerror` fallbacks to generated gradient SVGs.
- All animations: float, fade-in-up, pulse, pop, plus a `prefers-reduced-motion` opt-out.

Demo storefront — no backend, no payments.
