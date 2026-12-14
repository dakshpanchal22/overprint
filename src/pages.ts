import { PRODUCTS, SIZES, colorById, formatINR, productById, type Product } from './data';
import { printDataURL } from './prints';

const TEE_PATH =
  'M150 30 C150 30 170 18 200 18 C230 18 250 30 250 30 L320 52 L372 128 L318 172 L286 148 L292 430 C292 430 246 442 200 442 C154 442 108 430 108 430 L114 148 L82 172 L28 128 L80 52 Z';

export function teeCard(p: Product): string {
  const c = colorById(p.colors[0]);
  return `<a class="card reveal" data-side="${p.side}" href="#/product/${p.id}">
    ${p.badge ? `<span class="card__badge${p.badge === 'New' ? ' card__badge--red' : ''}">${p.badge}</span>` : ''}
    <div class="card__art">
      <svg viewBox="0 0 400 470" aria-hidden="true"><path d="${TEE_PATH}" fill="${c.hex}" stroke="rgba(17,17,16,.3)" stroke-width="2.5"/></svg>
      <img class="card__print" style="mix-blend-mode:${c.dark ? 'normal' : 'multiply'}" src="${printDataURL(p.design, c.dark)}" alt="${p.name} print" loading="lazy" />
    </div>
    <div class="card__meta"><h3>${p.name}</h3><span class="mono">${formatINR(p.price)}</span></div>
    <div class="card__sub mono">${p.side === 'front-back' ? 'Front + back print' : 'Front print'} · ${c.name}</div>
  </a>`;
}

const marquee = (): string => {
  const items = [
    '240 GSM combed cotton',
    'Printed one colour at a time',
    'Runs of 60, then the screen is reclaimed',
    'Water-based ink, no plastisol',
    'Made in India',
    'Free shipping over ₹1,500',
  ];
  const row = items.map((t) => `<span>${t}</span>`).join('');
  return `<div class="marquee"><div class="marquee__track">${row}${row}</div></div>`;
};

export const footer = (): string => `
<footer class="footer">
  <div class="footer__top">
    <div>
      <p class="eyebrow" style="color:rgba(237,231,218,.55);margin-bottom:12px">A print label · est. 2026</p>
      <p style="max-width:34ch;color:rgba(237,231,218,.78);margin:0">Heavyweight tees, printed one colour at a time in short runs. Made to be worn until the ink cracks.</p>
    </div>
    <div class="footer__cols">
      <div class="footer__col"><b>Shop</b><a href="#/shop">All prints</a><a href="#/product/halftone-sun">Halftone Sun</a><a href="#/product/press-proof">Press Proof</a></div>
      <div class="footer__col"><b>Label</b><a href="#/press">The press</a><a href="#/about">About</a><a href="#/press">Sizing</a></div>
      <div class="footer__col"><b>Elsewhere</b><span>Instagram</span><span>WhatsApp</span><span>Email</span></div>
    </div>
  </div>
  <div class="footer__word">Over<em>print</em></div>
  <div class="footer__base"><span>© 2026 Overprint · demo build</span><span>Printed, not generated</span></div>
</footer>`;

const signup = (): string => `
<section class="signup">
  <div class="signup__inner">
    <p class="eyebrow">The press list</p>
    <h2>First pull,<br>first look.</h2>
    <form id="signup-form" novalidate>
      <input type="email" name="email" placeholder="you@email.com" aria-label="Email address" required />
      <button class="btn" type="submit">Join the list</button>
    </form>
    <p class="signup__msg" id="signup-msg">One email per drop. Nothing else.</p>
  </div>
</section>`;

export function homePage(): string {
  const featured = PRODUCTS.slice(0, 3).map(teeCard).join('');
  return `
<section class="hero">
  <div class="hero__type" aria-hidden="true">Overprint</div>
  <div class="hero__copy">
    <p class="eyebrow">Print label · Drop 01 · six prints</p>
    <h1 class="display">Wear the<br><em>press.</em></h1>
    <p class="lede">Heavyweight cotton, printed one colour at a time and pulled by hand. Turn the shirt and read the ink from every side.</p>
    <div class="actions">
      <a class="btn" href="#/shop">Shop the drop</a>
      <a class="btn btn--line" href="#/product/halftone-sun">Open in 3D</a>
    </div>
  </div>
  <div class="hero__stage">
    <canvas id="hero-canvas" class="stage__canvas" aria-label="Rotatable 3D t-shirt, drag to turn"></canvas>
    <div class="stage__hud"><span id="hero-side">Front print</span><span><span id="hero-deg">000</span>°</span></div>
    <div class="stage__hint" id="hero-hint">Drag the shirt</div>
  </div>
</section>
${marquee()}
<section class="statement">
  <div class="statement__inner">
    <div class="statement__side reveal">
      <div><b>240</b>GSM cotton, heavy enough to hold a print</div>
      <div><b>06</b>prints in the first drop</div>
      <div><b>60</b>shirts a run, then the screen goes back</div>
    </div>
    <p class="reveal" data-d="1">Most print tees are a picture <span class="hl">stuck on top</span> of a thin shirt. We print into the fabric, one colour at a time, and we stop at sixty. The print should move with you, not sit on you.</p>
  </div>
</section>
<section class="page" style="padding-top:0">
  <div class="wrap">
    <div class="sec-head"><h2>Drop 01</h2><a class="mono" href="#/shop">All six →</a></div>
    <div class="grid-products">${featured}</div>
  </div>
</section>
<section class="lookbook">
  <div class="lookbook__head wrap">
    <p class="eyebrow">Lookbook</p>
    <h2 class="display display--sm">Worn, not rendered</h2>
  </div>
  <div class="lookbook__grid">
    <figure class="ph ph--tall reveal"><img src="photos/p4066288.jpg" alt="Model wearing a heavyweight cotton tee" loading="lazy" /><figcaption class="mono">Bone · Halftone Sun</figcaption></figure>
    <figure class="ph reveal" data-d="1"><img src="photos/p9558752.jpg" alt="Model in a plain crew neck tee" loading="lazy" /><figcaption class="mono">Bone · Press Proof</figcaption></figure>
    <figure class="ph reveal" data-d="2"><img src="photos/p4869794.jpg" alt="Model wearing a white crew neck tee" loading="lazy" /><figcaption class="mono">Ash · Misregister</figcaption></figure>
    <figure class="ph ph--wide reveal" data-d="3"><img src="photos/p6787008.jpg" alt="Three models in white tees against a pink wall" loading="lazy" /><figcaption class="mono">The drop, worn three ways</figcaption></figure>
  </div>
</section>
<section class="page">
  <div class="wrap">
    <div class="sec-head"><h2>How it's pulled</h2><span class="mono">Three steps, no shortcuts</span></div>
    <div class="process">
      <div class="process__row reveal"><div class="process__num">01</div><h3>Draw it flat</h3><p>Every print starts as a flat drawing on paper, then gets separated into one screen per colour. No gradients that a screen can't hold.</p></div>
      <div class="process__row reveal"><div class="process__num">02</div><h3>Burn the screen</h3><p>The art is exposed onto mesh, washed out, and taped up. Registration marks go on the platen so the second colour lands where the first one did.</p></div>
      <div class="process__row reveal"><div class="process__num">03</div><h3>Pull the ink</h3><p>Water-based ink, one firm pass, flash dried between colours. Sixty shirts, then the screen is reclaimed and that run is gone.</p></div>
    </div>
  </div>
</section>
${signup()}
${footer()}`;
}

export function shopPage(): string {
  const cards = PRODUCTS.map((p) => teeCard(p)).join('');
  return `
<section class="page">
  <div class="page-head">
    <p class="eyebrow">Drop 01 · six prints</p>
    <h1 class="display">Every print,<br><em>one press.</em></h1>
  </div>
  <div class="filters" id="shop-filters">
    <button class="chip is-on" data-filter="all">All six</button>
    <button class="chip" data-filter="front">Front print</button>
    <button class="chip" data-filter="front-back">Front + back</button>
  </div>
  <div class="grid-products" id="shop-grid" data-all='${JSON.stringify(PRODUCTS.map((p) => ({ id: p.id, side: p.side })))}'>${cards}</div>
</section>
${signup()}
${footer()}`;
}

export function productPage(id: string): string {
  const p = productById(id) ?? PRODUCTS[0];
  const c = colorById(p.colors[0]);
  const swatches = p.colors
    .map((cid, i) => {
      const col = colorById(cid);
      return `<button class="swatch${i === 0 ? ' is-on' : ''}" data-color="${col.id}" data-hex="${col.hex}" data-dark="${col.dark}" style="background:${col.hex}" aria-label="${col.name}" title="${col.name}"></button>`;
    })
    .join('');
  const sizes = SIZES.map(
    (s) => `<button class="size${s === 'M' ? ' is-on' : ''}" data-size="${s}">${s}</button>`
  ).join('');
  const thumbs = PRODUCTS.filter((x) => x.id !== p.id)
    .slice(0, 4)
    .map(
      (x) =>
        `<a class="thumb" href="#/product/${x.id}" title="${x.name}"><img src="${printDataURL(x.design, false)}" alt="${x.name}" loading="lazy" /></a>`
    )
    .join('');
  const related = PRODUCTS.filter((x) => x.id !== p.id)
    .slice(0, 3)
    .map(teeCard)
    .join('');

  return `
<section class="product">
  <div class="product__viewer">
    <div class="stage">
      <canvas id="p-canvas" class="stage__canvas" aria-label="Rotatable 3D t-shirt, drag to turn"></canvas>
      <div class="stage__hint" id="p-hint">Drag to rotate</div>
      <button class="stage__flip" id="p-flip">See back</button>
      <div class="stage__hud"><span id="p-side">${p.side === 'front-back' ? 'Front print · back mark' : 'Front print'}</span><span><span id="p-deg">000</span>°</span></div>
    </div>
    <div class="viewer__thumbs">${thumbs}</div>
  </div>
  <div class="product__info">
    <p class="eyebrow">Drop 01 · ${p.side === 'front-back' ? 'front + back print' : 'front print'}</p>
    <h1 class="display">${p.name}</h1>
    <p class="price">${formatINR(p.price)} <span class="mono" style="color:var(--ink-3)">incl. GST</span></p>
    <p class="lede">${p.blurb}</p>
    <div class="opt">
      <span class="opt__label mono">Colour — <span id="p-color-name">${c.name}</span></span>
      <div class="swatches" id="p-colors">${swatches}</div>
    </div>
    <div class="opt">
      <span class="opt__label mono">Size</span>
      <div class="sizes" id="p-sizes">${sizes}</div>
    </div>
    <div class="product__add">
      <button class="btn btn--block" id="p-add" data-product="${p.id}">Add to bag — ${formatINR(p.price)}</button>
    </div>
    <div class="stock"><i></i> In stock · ships in 3–5 days</div>
    <ul class="specs">
      <li>240 GSM combed cotton, boxy fit</li>
      <li>Water-based ink, screen printed by hand</li>
      <li>${p.side === 'front-back' ? 'Front print plus back yoke mark' : 'Single front print'}</li>
      <li>Run of 60 · unisex sizing S–XXL</li>
    </ul>
    <p class="prose" style="margin-top:26px">${p.story}</p>
  </div>
</section>
<section class="page" style="padding-top:0">
  <div class="wrap">
    <div class="sec-head"><h2>Also in the drop</h2><a class="mono" href="#/shop">All six →</a></div>
    <div class="grid-products">${related}</div>
  </div>
</section>
${footer()}`;
}

export function pressPage(): string {
  return `
<section class="page">
  <div class="wrap">
    <div class="page-head">
      <p class="eyebrow">The press</p>
      <h1 class="display">One colour<br>at a <em>time.</em></h1>
    </div>
    <div class="split">
      <div class="prose reveal">
        <p>Every shirt in the drop is printed on a manual carousel press in a two-room workshop. One person pulls the squeegee, one person flashes the shirt and stacks it. That is the whole factory.</p>
        <p>We use water-based ink because it sits in the cotton instead of on top of it. It goes in soft, it fades with the shirt, and after fifty washes it looks like it was always there.</p>
        <h2>Why sixty</h2>
        <p>A screen starts to break down after a few hundred pulls, and the registration drifts before that. We stop at sixty while the print is still sharp, reclaim the screen and move on. When a run sells out, it is gone.</p>
        <h2>Why 240 GSM</h2>
        <p>Thin cotton takes a print badly: the ink cracks at the fold and the shirt goes see-through at the shoulder. 240 GSM combed cotton holds the ink, keeps its shape and gets better after the first wash.</p>
      </div>
      <div class="reveal" data-d="1">
        <figure class="ph ph--tall"><img src="photos/p11344366.jpg" alt="Model wearing a heavyweight crew neck tee" loading="lazy" /><figcaption class="mono">Bone · Press Proof, worn</figcaption></figure>
        <div class="stat-grid">
          <div class="stat"><b>240</b><span>GSM cotton</span></div>
          <div class="stat"><b>60</b><span>per run</span></div>
          <div class="stat"><b>3</b><span>colours max</span></div>
        </div>
      </div>
    </div>
  </div>
</section>
${signup()}
${footer()}`;
}

export function aboutPage(): string {
  return `
<section class="page">
  <div class="wrap">
    <div class="page-head">
      <p class="eyebrow">About</p>
      <h1 class="display">A label for<br>people who<br>read <em>labels.</em></h1>
    </div>
    <div class="split">
      <div class="prose reveal">
        <p>Overprint started with a stack of misprinted proof sheets and a refusal to throw them away. Every design in the drop comes from something that went wrong on press first: a ring pulled off-register, a flood that bled, a sheet that tore.</p>
        <p>We print in short runs because short runs let us keep the mistakes. A long run irons them out; sixty shirts keeps them.</p>
        <h2>What we will not do</h2>
        <p>No dropshipping. No print-on-demand. No shirt printed after you order it in a different country. If it is on this site, a run of it already exists, in a box, in the workshop.</p>
        <h2>What this site is</h2>
        <p>This is a demo build: a placeholder name and a working shop front, with a real 3D shirt you can turn and a real catalogue behind it. Checkout is not connected yet.</p>
      </div>
      <div class="reveal" data-d="1">
        <figure class="ph ph--tall"><img src="photos/p9805731.jpg" alt="Model in a plain tee and denim" loading="lazy" /><figcaption class="mono">Ash · Ink Bleed</figcaption></figure>
        <figure class="ph" style="margin-top:14px"><img src="photos/p4869794.jpg" alt="Model in a white crew neck tee" loading="lazy" /><figcaption class="mono">Bone · Static Grid</figcaption></figure>
      </div>
    </div>
  </div>
</section>
${signup()}
${footer()}`;
}
