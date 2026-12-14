const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./shirt-v1pRFQ9g.js","./three-K38DV6p1.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))o(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function i(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(n){if(n.ep)return;n.ep=!0;const a=i(n);fetch(n.href,a)}})();const H="modulepreload",U=function(e,t){return new URL(e,t).href},O={},X=function(t,i,o){let n=Promise.resolve();if(i&&i.length>0){const l=document.getElementsByTagName("link"),r=document.querySelector("meta[property=csp-nonce]"),p=r?.nonce||r?.getAttribute("nonce");n=Promise.allSettled(i.map(d=>{if(d=U(d,o),d in O)return;O[d]=!0;const h=d.endsWith(".css"),g=h?'[rel="stylesheet"]':"";if(!!o)for(let m=l.length-1;m>=0;m--){const k=l[m];if(k.href===d&&(!h||k.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${g}`))return;const u=document.createElement("link");if(u.rel=h?"stylesheet":H,h||(u.as="script"),u.crossOrigin="",u.href=d,p&&u.setAttribute("nonce",p),document.head.appendChild(u),h)return new Promise((m,k)=>{u.addEventListener("load",m),u.addEventListener("error",()=>k(new Error(`Unable to preload CSS for ${d}`)))})}))}function a(l){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=l,window.dispatchEvent(r),!r.defaultPrevented)throw l}return n.then(l=>{for(const r of l||[])r.status==="rejected"&&a(r.reason);return t().catch(a)})},D=[{id:"bone",name:"Bone",hex:"#EDE7DA",dark:!1},{id:"ink",name:"Ink",hex:"#1A1A1B",dark:!0},{id:"ash",name:"Ash",hex:"#B4ADA0",dark:!1},{id:"signal",name:"Signal",hex:"#D8412A",dark:!0}],V=["S","M","L","XL","XXL"],v=[{id:"halftone-sun",name:"Halftone Sun",design:"halftone-sun",price:1499,side:"front",badge:"Drop 01",blurb:"A dot-built sun that breaks into paper at the edges. Two passes, one ink.",story:"Drawn as a 34 by 34 dot grid and pulled through a 110T screen, so the sun dissolves into the cotton instead of ending on a hard line. The bigger the shirt, the more of the grid you can count.",colors:["bone","ink","ash"]},{id:"misregister",name:"Misregister",design:"misregister",price:1499,side:"front-back",badge:"Back print",blurb:"Three rings, deliberately off-register. Red, blue, black, none of them aligned.",story:"The press was set up wrong on purpose: each ring is pulled a few millimetres off the last, the way a rushed two-colour job comes out. Small registration mark printed on the back yoke.",colors:["bone","ink","signal"]},{id:"static-grid",name:"Static Grid",design:"static-grid",price:1399,side:"front",blurb:"A grid that loses its nerve halfway down. Squares growing, then collapsing.",story:"Built from a single 16 by 16 grid where every cell was allowed to grow or shrink on its own. Printed in one pass, so the collapse is ink, not gradient.",colors:["bone","ash","ink"]},{id:"torn-proof",name:"Torn Proof",design:"tear-sheet",price:1599,side:"front",badge:"New",blurb:"A proof sheet torn out of the pad, printed exactly as it tore.",story:"We tore a proof sheet off the pad, taped it to the screen and exposed it as-is, ragged edge and all. The type is the note our printer wrote on it.",colors:["bone","ink"]},{id:"ink-bleed",name:"Ink Bleed",design:"ink-bleed",price:1499,side:"front",blurb:"What ink does when the squeegee hesitates. Soft edges, no clean up.",story:"A flood pull left to sit too long on the screen, then printed before it dried. Every shirt catches the bleed at a different point, so no two are identical.",colors:["bone","ash","signal"]},{id:"press-proof",name:"Press Proof",design:"press-proof",price:1699,side:"front-back",badge:"Limited 60",blurb:"The sheet we print before we print anything. Crop marks, colour bar, all of it.",story:"The proof sheet every run starts with: crop marks, a registration target and a four-up colour bar. Printed once, in a run of sixty, then the screen was reclaimed.",colors:["bone","ink"]}],w=e=>D.find(t=>t.id===e)??D[0],E=e=>v.find(t=>t.id===e),$=e=>"₹"+e.toLocaleString("en-IN"),s=1024,J=e=>e?{ink:"#EFE9DC",accent:"#FF6A3D",blue:"#7C8BFF",paper:"#1A1A1B"}:{ink:"#141413",accent:"#FF3D1F",blue:"#1B2BFF",paper:"#EDE7DA"},q=new Map;function Y(){const e=document.createElement("canvas");e.width=s,e.height=s;const t=e.getContext("2d");return t.clearRect(0,0,s,s),[e,t]}function T(e,t,i=700){e.font=`${i} ${t}px 'Space Mono', ui-monospace, monospace`}function _(e,t){e.font=`400 ${t}px 'Archivo Black', 'Arial Black', sans-serif`}function B(e,t){const o=s/34;e.fillStyle=t.accent,e.beginPath(),e.arc(s/2+26,s/2+26,s*.34,0,Math.PI*2),e.fill(),e.fillStyle=t.ink;for(let n=0;n<34;n++)for(let a=0;a<34;a++){const l=(a+.5)/34,r=(n+.5)/34,p=Math.hypot(l-.5,r-.5)*2,d=Math.pow(Math.max(0,1-p),1.35)*.96;d<.04||(e.beginPath(),e.arc(l*s,r*s,d*o*.66,0,Math.PI*2),e.fill())}e.fillStyle=t.paper,e.beginPath(),e.arc(s/2+26,s/2+26,s*.155,0,Math.PI*2),e.fill(),e.fillStyle=t.ink,e.textAlign="center",_(e,64),e.fillText("HALFTONE SUN",s/2,s*.955),T(e,26),e.fillText("OVERPRINT · 01",s/2,s*.04)}function K(e,t){const i=s/2,o=s*.44,n=s*.29,a=(l,r,p,d)=>{e.strokeStyle=p,e.lineWidth=d,e.beginPath(),e.arc(i+l,o+r,n,0,Math.PI*2),e.stroke()};a(14,12,t.accent,46),a(-11,-9,t.blue,40),a(0,0,t.ink,34),e.fillStyle=t.ink,e.beginPath(),e.arc(i,o,s*.085,0,Math.PI*2),e.fill(),e.fillStyle=t.paper,e.beginPath(),e.arc(i+8,o-6,s*.028,0,Math.PI*2),e.fill(),e.fillStyle=t.ink,e.textAlign="center",_(e,92),e.fillText("MISREGISTER",s/2,s*.87),T(e,24),e.fillText("OFF-REGISTER BY DESIGN",s/2,s*.925),e.strokeStyle=t.ink,e.lineWidth=6,e.beginPath(),e.moveTo(s*.1,s*.06),e.lineTo(s*.1,s*.13),e.moveTo(s*.065,s*.095),e.lineTo(s*.135,s*.095),e.stroke(),e.beginPath(),e.arc(s*.1,s*.095,22,0,Math.PI*2),e.stroke()}function Z(e,t){const o=s/16;let n=7;const a=()=>(n=(n*1103515245+12345)%2147483648,n/2147483648);e.fillStyle=t.accent,e.fillRect(0,s*.5-o*.16,s,o*.32),e.fillStyle=t.ink;for(let l=0;l<16;l++)for(let r=0;r<16;r++){const p=1-Math.abs(l/16-.34)*1.5,d=Math.max(.06,p*(.3+a()*.7)),h=o*d;e.fillRect(r*o+(o-h)/2,l*o+(o-h)/2,h,h)}e.fillStyle=t.ink,e.textAlign="left",T(e,26),e.fillText("STATIC GRID / 16×16",o*.6,s*.965)}function Q(e,t){e.save(),e.translate(s/2,s/2),e.rotate(-.045),e.translate(-s/2,-s/2),e.beginPath(),e.moveTo(s*.17,s*.12),e.lineTo(s*.83,s*.09),e.lineTo(s*.84,s*.83);let i=s*.84,o=s*.83;for(e.lineTo(i,o);i>s*.17;)i-=s*.035,o=s*.83+(Math.sin(i*.05)*.5+Math.random()*.5)*s*.035,e.lineTo(i,o);e.closePath(),e.fillStyle=t.paper,e.fill(),e.lineWidth=10,e.strokeStyle=t.ink,e.stroke(),e.fillStyle=t.ink,e.textAlign="center",_(e,150),e.fillText("TORN",s/2,s*.44),_(e,150),e.fillText("PROOF",s/2,s*.63),T(e,26),e.fillText("EXPOSED AS TORN",s/2,s*.72),e.restore()}function x(e,t){const i=[[.42,.4,.34,.95],[.6,.52,.26,.8],[.5,.62,.3,.7],[.36,.56,.2,.6],[.66,.36,.18,.5]];for(const[n,a,l,r]of i){const p=e.createRadialGradient(n*s,a*s,0,n*s,a*s,l*s);p.addColorStop(0,t.ink),p.addColorStop(.62,t.ink),p.addColorStop(1,"rgba(0,0,0,0)"),e.globalAlpha=r,e.fillStyle=p,e.beginPath(),e.arc(n*s,a*s,l*s,0,Math.PI*2),e.fill()}e.globalAlpha=1;const o=e.createRadialGradient(s*.58,s*.58,0,s*.58,s*.58,s*.2);o.addColorStop(0,t.accent),o.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=o,e.beginPath(),e.arc(s*.58,s*.58,s*.2,0,Math.PI*2),e.fill(),e.fillStyle=t.paper,e.textAlign="center",_(e,74),e.fillText("INK BLEED",s/2,s*.87),e.fillStyle=t.ink,T(e,22),e.fillText("NO TWO THE SAME",s/2,s*.925)}function ee(e,t){const i=s*.12;e.strokeStyle=t.ink,e.lineWidth=5;const o=(d,h,g,f)=>{e.beginPath(),e.moveTo(d+g*60,h),e.lineTo(d,h),e.lineTo(d,h+f*60),e.stroke()};o(i,i,1,1),o(s-i,i,-1,1),o(i,s-i,1,-1),o(s-i,s-i,-1,-1);const n=s/2,a=s*.42;e.lineWidth=8,e.beginPath(),e.arc(n,a,s*.15,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(n,a,s*.07,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(n-s*.21,a),e.lineTo(n+s*.21,a),e.moveTo(n,a-s*.21),e.lineTo(n,a+s*.21),e.stroke();const l=s*.5/4,r=s*.72,p=[t.ink,t.accent,t.blue,t.ink];for(let d=0;d<4;d++)e.fillStyle=p[d],e.globalAlpha=d===3?.55:1,e.fillRect(s*.25+d*l,r,l,s*.07);e.globalAlpha=1,e.fillStyle=t.ink,e.textAlign="center",_(e,86),e.fillText("PRESS PROOF",s/2,s*.9),T(e,24),e.fillText("CROP · REGISTER · PULL",s/2,s*.945)}const te={"halftone-sun":B,misregister:K,"static-grid":Z,"tear-sheet":Q,"ink-bleed":x,"press-proof":ee};function se(e,t=!1){const i=`${e}:${t?"d":"l"}`,o=q.get(i);if(o)return o;const[n,a]=Y();return(te[e]??B)(a,J(t)),q.set(i,n),n}function I(e,t=!1){return se(e,t).toDataURL("image/png")}const F="overprint.bag.v1";function P(){try{const e=localStorage.getItem(F);if(!e)return[];const t=JSON.parse(e);return Array.isArray(t)?t.filter(i=>i&&typeof i.productId=="string"):[]}catch{return[]}}function N(e){try{localStorage.setItem(F,JSON.stringify(e))}catch{}}function ie(e){const t=P(),i=t.find(o=>o.productId===e.productId&&o.color===e.color&&o.size===e.size&&o.design===e.design);return i?i.qty=Math.min(9,i.qty+e.qty):t.push(e),N(t),t}function oe(e,t){const i=P();return i[e]&&(t<=0?i.splice(e,1):i[e].qty=Math.min(9,t),N(i)),i}const ne=e=>e.reduce((t,i)=>t+i.qty,0),ae="M150 30 C150 30 170 18 200 18 C230 18 250 30 250 30 L320 52 L372 128 L318 172 L286 148 L292 430 C292 430 246 442 200 442 C154 442 108 430 108 430 L114 148 L82 172 L28 128 L80 52 Z";function C(e){const t=w(e.colors[0]);return`<a class="card reveal" data-side="${e.side}" href="#/product/${e.id}">
    ${e.badge?`<span class="card__badge${e.badge==="New"?" card__badge--red":""}">${e.badge}</span>`:""}
    <div class="card__art">
      <svg viewBox="0 0 400 470" aria-hidden="true"><path d="${ae}" fill="${t.hex}" stroke="rgba(17,17,16,.3)" stroke-width="2.5"/></svg>
      <img class="card__print" style="mix-blend-mode:${t.dark?"normal":"multiply"}" src="${I(e.design,t.dark)}" alt="${e.name} print" loading="lazy" />
    </div>
    <div class="card__meta"><h3>${e.name}</h3><span class="mono">${$(e.price)}</span></div>
    <div class="card__sub mono">${e.side==="front-back"?"Front + back print":"Front print"} · ${t.name}</div>
  </a>`}const re=()=>{const t=["240 GSM combed cotton","Printed one colour at a time","Runs of 60, then the screen is reclaimed","Water-based ink, no plastisol","Made in India","Free shipping over ₹1,500"].map(i=>`<span>${i}</span>`).join("");return`<div class="marquee"><div class="marquee__track">${t}${t}</div></div>`},L=()=>`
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
</footer>`,A=()=>`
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
</section>`;function le(){const e=v.slice(0,3).map(C).join("");return`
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
${re()}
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
    <div class="grid-products">${e}</div>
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
${A()}
${L()}`}function de(){const e=v.map(t=>C(t)).join("");return`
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
  <div class="grid-products" id="shop-grid" data-all='${JSON.stringify(v.map(t=>({id:t.id,side:t.side})))}'>${e}</div>
</section>
${A()}
${L()}`}function ce(e){const t=E(e)??v[0],i=w(t.colors[0]),o=t.colors.map((r,p)=>{const d=w(r);return`<button class="swatch${p===0?" is-on":""}" data-color="${d.id}" data-hex="${d.hex}" data-dark="${d.dark}" style="background:${d.hex}" aria-label="${d.name}" title="${d.name}"></button>`}).join(""),n=V.map(r=>`<button class="size${r==="M"?" is-on":""}" data-size="${r}">${r}</button>`).join(""),a=v.filter(r=>r.id!==t.id).slice(0,4).map(r=>`<a class="thumb" href="#/product/${r.id}" title="${r.name}"><img src="${I(r.design,!1)}" alt="${r.name}" loading="lazy" /></a>`).join(""),l=v.filter(r=>r.id!==t.id).slice(0,3).map(C).join("");return`
<section class="product">
  <div class="product__viewer">
    <div class="stage">
      <canvas id="p-canvas" class="stage__canvas" aria-label="Rotatable 3D t-shirt, drag to turn"></canvas>
      <div class="stage__hint" id="p-hint">Drag to rotate</div>
      <button class="stage__flip" id="p-flip">See back</button>
      <div class="stage__hud"><span id="p-side">${t.side==="front-back"?"Front print · back mark":"Front print"}</span><span><span id="p-deg">000</span>°</span></div>
    </div>
    <div class="viewer__thumbs">${a}</div>
  </div>
  <div class="product__info">
    <p class="eyebrow">Drop 01 · ${t.side==="front-back"?"front + back print":"front print"}</p>
    <h1 class="display">${t.name}</h1>
    <p class="price">${$(t.price)} <span class="mono" style="color:var(--ink-3)">incl. GST</span></p>
    <p class="lede">${t.blurb}</p>
    <div class="opt">
      <span class="opt__label mono">Colour — <span id="p-color-name">${i.name}</span></span>
      <div class="swatches" id="p-colors">${o}</div>
    </div>
    <div class="opt">
      <span class="opt__label mono">Size</span>
      <div class="sizes" id="p-sizes">${n}</div>
    </div>
    <div class="product__add">
      <button class="btn btn--block" id="p-add" data-product="${t.id}">Add to bag — ${$(t.price)}</button>
    </div>
    <div class="stock"><i></i> In stock · ships in 3–5 days</div>
    <ul class="specs">
      <li>240 GSM combed cotton, boxy fit</li>
      <li>Water-based ink, screen printed by hand</li>
      <li>${t.side==="front-back"?"Front print plus back yoke mark":"Single front print"}</li>
      <li>Run of 60 · unisex sizing S–XXL</li>
    </ul>
    <p class="prose" style="margin-top:26px">${t.story}</p>
  </div>
</section>
<section class="page" style="padding-top:0">
  <div class="wrap">
    <div class="sec-head"><h2>Also in the drop</h2><a class="mono" href="#/shop">All six →</a></div>
    <div class="grid-products">${l}</div>
  </div>
</section>
${L()}`}function pe(){return`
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
${A()}
${L()}`}function he(){return`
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
${A()}
${L()}`}let fe=null;const z=()=>fe??(fe=X(()=>import("./shirt-v1pRFQ9g.js"),__vite__mapDeps([0,1]),import.meta.url));let y=null,S=null;const b=document.getElementById("app"),c=e=>document.getElementById(e);function ue(){const e=location.hash.replace(/^#/,"");return!e||e==="/"?"/":e.replace(/\/+$/,"")||"/"}function ge(e){document.querySelectorAll(".nav__links a").forEach(t=>{t.classList.toggle("is-active",t.dataset.nav===e)})}function W(){const t=ue().split("/").filter(Boolean);y&&(y.dispose(),y=null),S&&(S.disconnect(),S=null),t[0]==="shop"?b.innerHTML=de():t[0]==="product"&&t[1]?b.innerHTML=ce(t[1]):t[0]==="press"?b.innerHTML=pe():t[0]==="about"?b.innerHTML=he():b.innerHTML=le(),window.scrollTo(0,0),ge(t[0]??"home"),b.classList.remove("is-in"),b.offsetWidth,b.classList.add("is-in"),ve(t)}function ve(e){me(),ke(),e[0]==="product"&&e[1]?ye(e[1]):(!e[0]||e[0]==="")&&be(),e[0]==="shop"&&we()}function me(){const e=Array.from(document.querySelectorAll(".reveal"));if(e.length){if(!("IntersectionObserver"in window)){e.forEach(t=>t.classList.add("in"));return}S=new IntersectionObserver(t=>{t.forEach(i=>{i.isIntersecting&&(i.target.classList.add("in"),S?.unobserve(i.target))})},{rootMargin:"0px 0px -8% 0px",threshold:.08}),e.forEach(t=>S.observe(t))}}async function j(e,t){const i=c(e);if(!i)return;const{ShirtViewer:o}=await z();y=new o(i,t)}function be(){const e=c("hero-deg"),t=c("hero-side"),i=c("hero-hint");let o=!1;j("hero-canvas",{color:w(v[0].colors[0]).hex,design:v[0].design,dark:!1,onRotate:(n,a)=>{e&&(e.textContent=String(n).padStart(3,"0")),t&&(t.textContent=a==="front"?"Front print":"Back"),!o&&n>6&&(o=!0,i?.classList.add("is-hidden"))}})}function ye(e){const t=E(e)??v[0],i=w(t.colors[0]),o=c("p-deg"),n=c("p-side"),a=c("p-hint"),l=c("p-color-name");let r={color:t.colors[0],size:"M",hex:i.hex,dark:i.dark},p=!1;j("p-canvas",{color:i.hex,design:t.design,dark:i.dark,back:t.side==="front-back",onRotate:(g,f)=>{o&&(o.textContent=String(g).padStart(3,"0")),n&&(n.textContent=f==="front"?t.side==="front-back"?"Front print · back mark":"Front print":"Back"),!p&&g>6&&(p=!0,a?.classList.add("is-hidden"))}});const d=c("p-colors");d?.addEventListener("click",g=>{const f=g.target.closest(".swatch");if(!f)return;d.querySelectorAll(".swatch").forEach(k=>k.classList.remove("is-on")),f.classList.add("is-on");const u=f.dataset.hex||i.hex,m=f.dataset.dark==="true";r={...r,color:f.dataset.color||t.colors[0],hex:u,dark:m},y?.setColor(u),y?.setDesign(t.design,m),l&&(l.textContent=w(r.color).name)});const h=c("p-sizes");h?.addEventListener("click",g=>{const f=g.target.closest(".size");f&&(h.querySelectorAll(".size").forEach(u=>u.classList.remove("is-on")),f.classList.add("is-on"),r.size=f.dataset.size||"M")}),c("p-flip")?.addEventListener("click",()=>y?.flip()),c("p-add")?.addEventListener("click",()=>{ie({productId:t.id,design:t.design,color:r.color,size:r.size,qty:1}),R(),G("Added to your bag")})}function we(){const e=c("shop-filters"),t=c("shop-grid");!e||!t||e.addEventListener("click",i=>{const o=i.target.closest(".chip");if(!o)return;e.querySelectorAll(".chip").forEach(a=>a.classList.remove("is-on")),o.classList.add("is-on");const n=o.dataset.filter||"all";t.querySelectorAll(".card").forEach(a=>{const l=a.dataset.side||"front";a.style.display=n==="all"||l===n?"":"none"})})}function ke(){const e=c("signup-form"),t=c("signup-msg");e?.addEventListener("submit",i=>{i.preventDefault();const n=(e.querySelector("input[type=email]")?.value||"").trim();if(!n||!n.includes("@")){t&&(t.textContent="That email does not look right.");return}t&&(t.textContent="Saved on this device. No mailing list is connected in this demo."),e.reset()})}function R(){const e=P(),t=c("cart-items"),i=c("cart-total"),o=c("cart-count");if(o&&(o.textContent=String(ne(e))),!t)return;e.length?t.innerHTML=e.map((a,l)=>{const r=E(a.productId);if(!r)return"";const p=w(a.color);return`<div class="cart-item">
          <div class="cart-item__art"><img src="${I(r.design,p.dark)}" alt="" /></div>
          <div>
            <h4>${r.name}</h4>
            <p>${p.name} · ${a.size}</p>
            <div class="cart-item__qty">
              <button data-qty="-1" data-i="${l}" aria-label="One fewer">−</button>
              <span>${a.qty}</span>
              <button data-qty="1" data-i="${l}" aria-label="One more">+</button>
            </div>
          </div>
          <div class="cart-item__price">${$(r.price*a.qty)}</div>
        </div>`}).join(""):t.innerHTML='<p class="cart__empty">Your bag is empty.<br>The drop is on the shop page.</p>';const n=e.reduce((a,l)=>{const r=E(l.productId);return a+(r?r.price*l.qty:0)},0);i&&(i.textContent=$(n))}function G(e){const t=c("cart"),i=c("scrim");t?.classList.add("is-open"),t?.setAttribute("aria-hidden","false"),i&&(i.hidden=!1,requestAnimationFrame(()=>i.classList.add("is-on"))),document.body.classList.add("is-locked");const o=c("cart-flash");o&&(o.textContent=e||"")}function M(){const e=c("cart"),t=c("scrim");e?.classList.remove("is-open"),e?.setAttribute("aria-hidden","true"),t?.classList.remove("is-on"),window.setTimeout(()=>{t&&(t.hidden=!0)},380),document.body.classList.remove("is-locked")}function Se(){c("cart-open")?.addEventListener("click",()=>G()),c("cart-close")?.addEventListener("click",M),c("scrim")?.addEventListener("click",M),document.addEventListener("keydown",e=>{e.key==="Escape"&&M()}),c("cart-items")?.addEventListener("click",e=>{const t=e.target.closest("button[data-qty]");if(!t)return;const i=Number(t.dataset.i),o=Number(t.dataset.qty),a=P()[i];a&&(oe(i,a.qty+o),R())}),c("checkout")?.addEventListener("click",()=>{const e=c("cart-flash");e&&(e.textContent="Checkout is not connected in this demo. Nothing was charged.")})}async function _e(){const e=c("loader"),t=c("loader-bar"),i=c("loader-pct");let o=0;const n=r=>{o=Math.max(o,Math.min(100,r)),t&&(t.style.width=`${o}%`),i&&(i.textContent=`${Math.round(o)}%`)},a=window.setInterval(()=>n(o+(90-o)*.14),90),l=new Promise(r=>setTimeout(r,1500));await Promise.all([document.fonts.ready.catch(()=>{}),z().catch(()=>{}),l]),window.clearInterval(a),n(100),await new Promise(r=>setTimeout(r,340)),e?.classList.add("is-done"),document.body.classList.add("is-ready"),window.setTimeout(()=>e?.classList.add("is-gone"),1200)}window.addEventListener("hashchange",W);W();Se();R();_e();export{se as p};
