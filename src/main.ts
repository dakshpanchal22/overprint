import './styles.css';
import { PRODUCTS, colorById, productById, formatINR } from './data';
import { printDataURL } from './prints';
import { addLine, cartCount, loadCart, setQty } from './cart';
import { aboutPage, footer, homePage, pressPage, productPage, shopPage } from './pages';
import type { ShirtViewer } from './shirt';

type ShirtMod = typeof import('./shirt');
let shirtModPromise: Promise<ShirtMod> | null = null;
const loadShirt = (): Promise<ShirtMod> => (shirtModPromise ??= import('./shirt'));

let viewer: ShirtViewer | null = null;
let revealObs: IntersectionObserver | null = null;

const app = document.getElementById('app') as HTMLElement;
const $ = <T extends HTMLElement = HTMLElement>(id: string): T | null => document.getElementById(id) as T | null;

/* ---------------- router ---------------- */
function currentPath(): string {
  const raw = location.hash.replace(/^#/, '');
  if (!raw || raw === '/') return '/';
  return raw.replace(/\/+$/, '') || '/';
}

function setActiveNav(section: string): void {
  document.querySelectorAll<HTMLAnchorElement>('.nav__links a').forEach((a) => {
    a.classList.toggle('is-active', a.dataset.nav === section);
  });
}

function render(): void {
  const path = currentPath();
  const parts = path.split('/').filter(Boolean);
  if (viewer) {
    viewer.dispose();
    viewer = null;
  }
  if (revealObs) {
    revealObs.disconnect();
    revealObs = null;
  }

  if (parts[0] === 'shop') app.innerHTML = shopPage();
  else if (parts[0] === 'product' && parts[1]) app.innerHTML = productPage(parts[1]);
  else if (parts[0] === 'press') app.innerHTML = pressPage();
  else if (parts[0] === 'about') app.innerHTML = aboutPage();
  else app.innerHTML = homePage();

  window.scrollTo(0, 0);
  setActiveNav(parts[0] ?? 'home');
  app.classList.remove('is-in');
  void app.offsetWidth;
  app.classList.add('is-in');
  initPage(parts);
}

function initPage(parts: string[]): void {
  setupReveals();
  setupSignup();
  if (parts[0] === 'product' && parts[1]) initProduct(parts[1]);
  else if (!parts[0] || parts[0] === '') initHero();
  if (parts[0] === 'shop') initShopFilters();
}

/* ---------------- reveals ---------------- */
function setupReveals(): void {
  const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in'));
    return;
  }
  revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          revealObs?.unobserve(e.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );
  items.forEach((el) => revealObs!.observe(el));
}

/* ---------------- 3d ---------------- */
async function mountViewer(canvasId: string, opts: ConstructorParameters<ShirtMod['ShirtViewer']>[1]): Promise<void> {
  const canvas = $(canvasId) as HTMLCanvasElement | null;
  if (!canvas) return;
  const { ShirtViewer: V } = await loadShirt();
  viewer = new V(canvas, opts);
}

function initHero(): void {
  const degEl = $('hero-deg');
  const sideEl = $('hero-side');
  const hint = $('hero-hint');
  let hinted = false;
  void mountViewer('hero-canvas', {
    color: colorById(PRODUCTS[0].colors[0]).hex,
    design: PRODUCTS[0].design,
    dark: false,
    onRotate: (deg, facing) => {
      if (degEl) degEl.textContent = String(deg).padStart(3, '0');
      if (sideEl) sideEl.textContent = facing === 'front' ? 'Front print' : 'Back';
      if (!hinted && deg > 6) {
        hinted = true;
        hint?.classList.add('is-hidden');
      }
    },
  });
}

function initProduct(id: string): void {
  const p = productById(id) ?? PRODUCTS[0];
  const first = colorById(p.colors[0]);
  const degEl = $('p-deg');
  const sideEl = $('p-side');
  const hint = $('p-hint');
  const colorName = $('p-color-name');

  let state = { color: p.colors[0], size: 'M', hex: first.hex, dark: first.dark };
  let hinted = false;

  void mountViewer('p-canvas', {
    color: first.hex,
    design: p.design,
    dark: first.dark,
    back: p.side === 'front-back',
    onRotate: (deg, facing) => {
      if (degEl) degEl.textContent = String(deg).padStart(3, '0');
      if (sideEl)
        sideEl.textContent =
          facing === 'front'
            ? p.side === 'front-back'
              ? 'Front print · back mark'
              : 'Front print'
            : 'Back';
      if (!hinted && deg > 6) {
        hinted = true;
        hint?.classList.add('is-hidden');
      }
    },
  });

  const colors = $('p-colors');
  colors?.addEventListener('click', (ev) => {
    const btn = (ev.target as HTMLElement).closest<HTMLButtonElement>('.swatch');
    if (!btn) return;
    colors.querySelectorAll('.swatch').forEach((s) => s.classList.remove('is-on'));
    btn.classList.add('is-on');
    const hex = btn.dataset.hex || first.hex;
    const dark = btn.dataset.dark === 'true';
    state = { ...state, color: btn.dataset.color || p.colors[0], hex, dark };
    viewer?.setColor(hex);
    viewer?.setDesign(p.design, dark);
    if (colorName) colorName.textContent = colorById(state.color).name;
  });

  const sizes = $('p-sizes');
  sizes?.addEventListener('click', (ev) => {
    const btn = (ev.target as HTMLElement).closest<HTMLButtonElement>('.size');
    if (!btn) return;
    sizes.querySelectorAll('.size').forEach((s) => s.classList.remove('is-on'));
    btn.classList.add('is-on');
    state.size = btn.dataset.size || 'M';
  });

  $('p-flip')?.addEventListener('click', () => viewer?.flip());

  $('p-add')?.addEventListener('click', () => {
    addLine({ productId: p.id, design: p.design, color: state.color, size: state.size, qty: 1 });
    renderCart();
    openCart('Added to your bag');
  });
}

function initShopFilters(): void {
  const bar = $('shop-filters');
  const grid = $('shop-grid');
  if (!bar || !grid) return;
  bar.addEventListener('click', (ev) => {
    const btn = (ev.target as HTMLElement).closest<HTMLButtonElement>('.chip');
    if (!btn) return;
    bar.querySelectorAll('.chip').forEach((c) => c.classList.remove('is-on'));
    btn.classList.add('is-on');
    const f = btn.dataset.filter || 'all';
    grid.querySelectorAll<HTMLElement>('.card').forEach((card) => {
      const side = card.dataset.side || 'front';
      card.style.display = f === 'all' || side === f ? '' : 'none';
    });
  });
}

/* ---------------- signup ---------------- */
function setupSignup(): void {
  const form = $('signup-form') as HTMLFormElement | null;
  const msg = $('signup-msg');
  form?.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const input = form.querySelector<HTMLInputElement>('input[type=email]');
    const val = (input?.value || '').trim();
    if (!val || !val.includes('@')) {
      if (msg) msg.textContent = 'That email does not look right.';
      return;
    }
    if (msg) msg.textContent = 'Saved on this device. No mailing list is connected in this demo.';
    form.reset();
  });
}

/* ---------------- cart ---------------- */
function renderCart(): void {
  const lines = loadCart();
  const items = $('cart-items');
  const total = $('cart-total');
  const count = $('cart-count');
  if (count) count.textContent = String(cartCount(lines));
  if (!items) return;
  if (!lines.length) {
    items.innerHTML = '<p class="cart__empty">Your bag is empty.<br>The drop is on the shop page.</p>';
  } else {
    items.innerHTML = lines
      .map((l, i) => {
        const p = productById(l.productId);
        if (!p) return '';
        const c = colorById(l.color);
        return `<div class="cart-item">
          <div class="cart-item__art"><img src="${printDataURL(p.design, c.dark)}" alt="" /></div>
          <div>
            <h4>${p.name}</h4>
            <p>${c.name} · ${l.size}</p>
            <div class="cart-item__qty">
              <button data-qty="-1" data-i="${i}" aria-label="One fewer">−</button>
              <span>${l.qty}</span>
              <button data-qty="1" data-i="${i}" aria-label="One more">+</button>
            </div>
          </div>
          <div class="cart-item__price">${formatINR(p.price * l.qty)}</div>
        </div>`;
      })
      .join('');
  }
  const sum = lines.reduce((n, l) => {
    const p = productById(l.productId);
    return n + (p ? p.price * l.qty : 0);
  }, 0);
  if (total) total.textContent = formatINR(sum);
}

function openCart(flash?: string): void {
  const cart = $('cart');
  const scrim = $('scrim');
  cart?.classList.add('is-open');
  cart?.setAttribute('aria-hidden', 'false');
  if (scrim) {
    scrim.hidden = false;
    requestAnimationFrame(() => scrim.classList.add('is-on'));
  }
  document.body.classList.add('is-locked');
  const f = $('cart-flash');
  if (f) f.textContent = flash || '';
}

function closeCart(): void {
  const cart = $('cart');
  const scrim = $('scrim');
  cart?.classList.remove('is-open');
  cart?.setAttribute('aria-hidden', 'true');
  scrim?.classList.remove('is-on');
  window.setTimeout(() => {
    if (scrim) scrim.hidden = true;
  }, 380);
  document.body.classList.remove('is-locked');
}

function setupCart(): void {
  $('cart-open')?.addEventListener('click', () => openCart());
  $('cart-close')?.addEventListener('click', closeCart);
  $('scrim')?.addEventListener('click', closeCart);
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') closeCart();
  });
  $('cart-items')?.addEventListener('click', (ev) => {
    const btn = (ev.target as HTMLElement).closest<HTMLButtonElement>('button[data-qty]');
    if (!btn) return;
    const i = Number(btn.dataset.i);
    const delta = Number(btn.dataset.qty);
    const lines = loadCart();
    const line = lines[i];
    if (!line) return;
    setQty(i, line.qty + delta);
    renderCart();
  });
  $('checkout')?.addEventListener('click', () => {
    const f = $('cart-flash');
    if (f) f.textContent = 'Checkout is not connected in this demo. Nothing was charged.';
  });
}

/* ---------------- loader + boot ---------------- */
async function boot(): Promise<void> {
  const loader = $('loader');
  const bar = $('loader-bar');
  const pctEl = $('loader-pct');
  let p = 0;
  const setP = (v: number) => {
    p = Math.max(p, Math.min(100, v));
    if (bar) bar.style.width = `${p}%`;
    if (pctEl) pctEl.textContent = `${Math.round(p)}%`;
  };
  const ticker = window.setInterval(() => setP(p + (90 - p) * 0.14), 90);
  const minWait = new Promise((r) => setTimeout(r, 1500));
  await Promise.all([document.fonts.ready.catch(() => undefined), loadShirt().catch(() => undefined), minWait]);
  window.clearInterval(ticker);
  setP(100);
  await new Promise((r) => setTimeout(r, 340));
  loader?.classList.add('is-done');
  document.body.classList.add('is-ready');
  window.setTimeout(() => loader?.classList.add('is-gone'), 1200);
}

window.addEventListener('hashchange', render);

render();
setupCart();
renderCart();
void boot();
