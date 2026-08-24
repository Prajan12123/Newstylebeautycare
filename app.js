/* ==========================================================
   NEW STYLE BEAUTY CARE — lightweight SPA
   ========================================================== */
'use strict';

/* ---------- shared business data ---------- */
const BIZ = {
  name: 'NEW STYLE BEAUTY CARE',
  phone: '+91 99942 55504',
  phoneRaw: '+919994255504',
  wa: '919994255504',
  email: 'newstylebeauty61@gmail.com',
  address: '1-56 West Car Street, Near Poovasami Kalyana Mandabam, Avinashi 641 654',
  hours: 'Mon – Sun · 9:00 AM – 8:00 PM'
};

const SERVICES = [
  { id: 'hair-care', cat: 'Hair', title: 'Hair Care & Treatments', img: 'svc-hair',
    desc: 'Nourishing hair spa, deep-conditioning, anti-dandruff and hair-fall care treatments tailored to your scalp type.',
    items: ['Hair Spa & Deep Conditioning', 'Anti-Dandruff Treatment', 'Hair Fall Care', 'Head Massage'] },
  { id: 'hair-styling', cat: 'Hair', title: 'Hair Cutting & Styling', img: 'svc-hairstyle',
    desc: 'Precision cuts, layered styling, blow-dry finishes and occasion hairstyles shaped around your face and hair texture.',
    items: ['Layer & Step Cut', 'Blow Dry & Ironing', 'Curls & Waves', 'Party Hairstyles'] },
  { id: 'facial', cat: 'Skin', title: 'Facial & Skin Care', img: 'svc-facial',
    desc: 'Gentle cleansing, exfoliation and hydration facials using quality products chosen for Indian skin tones.',
    items: ['Fruit & Gold Facial', 'De-Tan & Brightening', 'Clean-Up & Hydration', 'Bleach & D-Tan Pack'] },
  { id: 'waxing', cat: 'Grooming', title: 'Waxing', img: 'svc-waxing',
    desc: 'Hygienic full-body and partial waxing with soft, skin-friendly wax and single-use disposables every time.',
    items: ['Full Arms & Legs', 'Full Body Wax', 'Underarms', 'Rica / Chocolate Wax'] },
  { id: 'threading', cat: 'Grooming', title: 'Threading & Brow Shaping', img: 'svc-threading',
    desc: 'Neat eyebrow shaping, upper-lip and forehead threading with a steady, gentle touch that keeps redness minimal.',
    items: ['Eyebrow Shaping', 'Upper Lip & Chin', 'Forehead & Side Locks', 'Full Face Threading'] },
  { id: 'nails', cat: 'Nails', title: 'Manicure & Pedicure', img: 'svc-nails',
    desc: 'Relaxing hand and foot care with soak, scrub, cuticle grooming, massage and a flawless polish finish.',
    items: ['Classic Manicure', 'Spa Pedicure', 'Nail Polish & Nail Art', 'Hand & Foot De-Tan'] },
  { id: 'bridal', cat: 'Bridal', title: 'Bridal Beauty Packages', img: 'svc-bridal',
    desc: 'Complete bridal journeys — pre-bridal skin preparation, muhurtham makeup, draping and jasmine hair styling.',
    items: ['Pre-Bridal Packages', 'Muhurtham Makeup', 'Saree Draping', 'Reception Look'] },
  { id: 'makeup', cat: 'Makeup', title: 'Party & Event Makeup', img: 'svc-makeup',
    desc: 'HD and airbrush-style makeup for receptions, birthdays, baby showers and family functions — long-lasting in the heat.',
    items: ['HD Party Makeup', 'Engagement Look', 'Saree Function Makeup', 'Kids & Family Makeup'] }
];

const PRODUCTS = [
  { cat: 'Skin Care', title: 'Glow Serum & Cream Duo', img: 'prd-skincare',
    desc: 'Vitamin-C serum with a light day cream — brightens dull skin and keeps it hydrated through humid days.' },
  { cat: 'Hair Care', title: 'Gentle Shampoo & Conditioner', img: 'prd-haircare',
    desc: 'Sulphate-free cleansing pair for soft, frizz-controlled hair. Suits coloured and chemically treated hair.' },
  { cat: 'Makeup', title: 'Everyday Makeup Essentials', img: 'prd-makeup',
    desc: 'Nude lipstick, blush, mascara and a soft brush set — a compact kit for a polished daily look.' },
  { cat: 'Herbal', title: 'Herbal Face Pack & Oil', img: 'prd-herbal',
    desc: 'Turmeric, sandalwood and rose face pack with a cold-pressed oil blend for calm, naturally clear skin.' },
  { cat: 'Nail Care', title: 'Nail Care Collection', img: 'prd-nailcare',
    desc: 'Long-wear polishes in nude and blush shades with cuticle oil and a fine buffing file.' },
  { cat: 'Body Care', title: 'Rose Body Care Set', img: 'prd-bodycare',
    desc: 'Handmade rose soap with a nourishing body lotion for smooth, softly scented skin after every bath.' }
];

const REASONS = [
  { t: 'Professional Beauty Care', d: 'Trained beauticians who follow proper technique, timing and hygiene for every single service.', i: 'sparkle' },
  { t: 'Personalised Service', d: 'We study your skin type, hair texture and occasion before we recommend anything.', i: 'heart' },
  { t: 'Quality-Focused Products', d: 'Only trusted, skin-safe brands and fresh herbal preparations — never harsh shortcuts.', i: 'leaf' },
  { t: 'Welcoming Atmosphere', d: 'A calm, clean, women-only space where you can relax and take your time.', i: 'home' },
  { t: 'Attention to Detail', d: 'From brow symmetry to the last strand of a bridal braid, the small things get finished properly.', i: 'eye' },
  { t: 'Customer Satisfaction', d: 'Most of our clients come from word of mouth in and around Avinashi — that trust guides us.', i: 'star' },
  { t: 'Convenient Location', d: 'On West Car Street near Poovasami Kalyana Mandabam, easy to reach and easy to park near.', i: 'pin' },
  { t: 'Fair, Transparent Pricing', d: 'Clear rates shared before we begin, with packages that make regular care affordable.', i: 'tag' }
];

/* ---------- tiny icon set ---------- */
const ICONS = {
  sparkle: '<path d="M12 3.5l1.7 4.8L18.5 10l-4.8 1.7L12 16.5l-1.7-4.8L5.5 10l4.8-1.7L12 3.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>',
  heart: '<path d="M12 19.5c-4.6-3-7.5-5.8-7.5-9A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7.5 2.5c0 3.2-2.9 6-7.5 9Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
  leaf: '<path d="M5 19c0-7 4.5-12 14-12 0 9-5 13-11 13-1.2 0-2-.4-3-1Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 16c1.6-3.6 4.2-6.2 8-8" stroke="currentColor" stroke-width="1.3"/>',
  home: '<path d="M4 10.5 12 4l8 6.5V20H4v-9.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M10 20v-5h4v5" stroke="currentColor" stroke-width="1.3"/>',
  eye: '<path d="M2.8 12S6 6.5 12 6.5 21.2 12 21.2 12 18 17.5 12 17.5 2.8 12 2.8 12Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.6" stroke="currentColor" stroke-width="1.4"/>',
  star: '<path d="M12 4l2.4 5.2 5.6.7-4.1 3.9 1 5.7-4.9-2.8-4.9 2.8 1-5.7L4 9.9l5.6-.7L12 4Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>',
  pin: '<path d="M12 21c4-4.7 6-7.9 6-10.5A6 6 0 0 0 6 10.5C6 13.1 8 16.3 12 21Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="12" cy="10.3" r="2.3" stroke="currentColor" stroke-width="1.4"/>',
  tag: '<path d="M4 11.4V4.8h6.6L20 14.2 14.2 20 4 11.4Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="8" cy="8" r="1.2" fill="currentColor"/>',
  phone: '<path d="M6.5 3.5h3l1.5 4-2 1.4a11 11 0 0 0 5.1 5.1l1.4-2 4 1.5v3c0 1-.8 1.8-1.8 1.7C11 17.7 6.3 13 5 8.1 4.8 6.6 5.5 3.5 6.5 3.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  whatsapp: '<path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.4-1.2A8.5 8.5 0 1 0 12 3.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M8.8 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.6 1.4c.1.2.1.4-.1.6l-.5.6c.5 1 1.3 1.8 2.3 2.3l.6-.5c.2-.2.4-.2.6-.1l1.4.6c.3.1.4.3.4.5v.5c0 .3-.1.5-.4.7-.4.3-1 .4-1.5.3-2.8-.7-5.1-3-5.8-5.8-.1-.5 0-1.1.3-1.5Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="2.4" stroke="currentColor" stroke-width="1.5"/><path d="m4 7 8 6 8-6" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
  clock: '<circle cx="12" cy="12" r="8.2" stroke="currentColor" stroke-width="1.5"/><path d="M12 7.6V12l3.2 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'
};
const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13m-5-5 5 5-5 5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* ---------- reusable components ---------- */
const img = (name, alt, ratio) =>
  `<img src="./assets/${name}.webp" alt="${alt}" loading="lazy" decoding="async"${ratio ? ` style="aspect-ratio:${ratio}"` : ''}>`;

const more = (href, label) => `<a class="link-more" href="${href}">${label} ${arrow}</a>`;

/** Compact reusable About preview — used on every page. */
const aboutMini = (variant) => `
<section class="reveal">
  <div class="shell">
    <div class="card card-pad about-mini">
      <div class="media">${img('hero-salon', 'Interior of NEW STYLE BEAUTY CARE parlour in Avinashi')}</div>
      <div class="body">
        <span class="eyebrow">About Us</span>
        <h2>${variant === 'short' ? 'Beauty care made personal' : 'A quiet, professional beauty space in Avinashi'}</h2>
        <p class="muted">NEW STYLE BEAUTY CARE is a women's beauty parlour on West Car Street, Avinashi. We combine
        trained technique with genuinely warm service — hair, skin, nails, grooming and bridal beauty, always with
        clean tools, quality products and time taken to understand what suits you.</p>
        ${more('#/about', 'Read more about us')}
      </div>
    </div>
  </div>
</section>`;

const ctaBand = (title, text) => `
<section class="reveal">
  <div class="shell">
    <div class="card card-pad cta-band">
      <span class="eyebrow">Book Your Visit</span>
      <h2>${title}</h2>
      <p class="lead" style="text-align:center">${text}</p>
      <div class="btn-row" style="justify-content:center">
        <a class="btn btn-primary" href="tel:${BIZ.phoneRaw}">${icon('phone')} Call ${BIZ.phone}</a>
        <a class="btn btn-ghost" href="#/contact">Book an Appointment</a>
      </div>
      <p class="price">${BIZ.hours} · ${BIZ.address}</p>
    </div>
  </div>
</section>`;

const pageHead = (crumb, eyebrow, title, lead) => `
<section class="page-head">
  <div class="shell">
    <p class="crumb"><a href="#/home">Home</a> — ${crumb}</p>
    <span class="eyebrow">${eyebrow}</span>
    <h1 style="margin:var(--space-3) 0 var(--space-4)">${title}</h1>
    <p class="lead">${lead}</p>
  </div>
</section>`;

const serviceTile = (s) => `
<article class="card tile lift">
  <figure>${img(s.img, s.title + ' at NEW STYLE BEAUTY CARE')}</figure>
  <div class="tile-body">
    <span class="tag">${s.cat}</span>
    <h3>${s.title}</h3>
    <p>${s.desc}</p>
    <div class="chips">${s.items.map((i) => `<span class="chip">${i}</span>`).join('')}</div>
  </div>
  <div class="tile-foot">
    <a class="btn btn-primary btn-sm" href="#/contact">Book Now</a>
    ${more('#/services', 'Explore')}
  </div>
</article>`;

const productTile = (p) => `
<article class="card tile lift" data-cat="${p.cat}">
  <figure>${img(p.img, p.title)}</figure>
  <div class="tile-body">
    <span class="tag">${p.cat}</span>
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
  </div>
  <div class="tile-foot">
    <button class="btn btn-ghost btn-sm" data-details="${p.title}">View Details</button>
    <a class="btn btn-primary btn-sm" href="#/contact">Enquire</a>
  </div>
</article>`;

/* ---------- pages ---------- */
const PAGES = {
  home: () => `
<section class="hero">
  <div class="shell hero-grid">
    <div>
      <span class="eyebrow">Women's Beauty Parlour · Avinashi</span>
      <h1>Where everyday care feels like a <em>little celebration</em>.</h1>
      <p class="lead">Hair, skin, nails, grooming and bridal beauty — delivered by trained hands in a calm,
      women-only space on West Car Street. Quality products, hygienic tools and looks made to suit you.</p>
      <div class="btn-row" style="margin-top:var(--space-8)">
        <a class="btn btn-primary" href="#/contact">Book an Appointment</a>
        <a class="btn btn-ghost" href="#/services">Explore Services</a>
      </div>
      <div class="hero-stats">
        <div><b>8+</b><span>Service Categories</span></div>
        <div><b>Bridal</b><span>Packages Available</span></div>
        <div><b>Avinashi</b><span>West Car Street</span></div>
      </div>
    </div>
    <div class="hero-media">
      <img src="./assets/hero-salon.webp" alt="Elegant interior of NEW STYLE BEAUTY CARE beauty parlour" width="1536" height="1024" fetchpriority="high" decoding="async">
    </div>
  </div>
</section>

<section class="reveal home-characters">
  <div class="shell">
    <div class="character-panel">
      <div class="character-copy">
        <span class="eyebrow">A Warm Welcome</span>
        <h2>Beauty care feels better with the right people around you</h2>
        <p class="muted">From the first hello to the final touch, our team is here to make your visit comfortable, clear and completely your own.</p>
        <a class="link-more" href="#/about">Get to know our approach ${arrow}</a>
      </div>
      <div class="character-stage" aria-hidden="true">
        <div class="character character-rose">
          <span class="character-shadow"></span><span class="character-hair"></span><span class="character-head"><i></i><b></b></span><span class="character-body"></span><span class="character-arm character-arm-left"></span><span class="character-arm character-arm-right"></span>
        </div>
        <div class="character character-lilac">
          <span class="character-shadow"></span><span class="character-hair"></span><span class="character-head"><i></i><b></b></span><span class="character-body"></span><span class="character-arm character-arm-left"></span><span class="character-arm character-arm-right"></span>
        </div>
        <span class="character-spark spark-one">✦</span><span class="character-spark spark-two">✧</span>
      </div>
    </div>
  </div>
</section>

<section class="reveal home-marquee" aria-label="Beauty care highlights">
  <div class="shell">
    <div class="marquee-frame">
      <div class="marquee-label"><span class="eyebrow">A Little More Care</span></div>
      <div class="marquee-window">
        <div class="marquee-track">
          <span>Hair spa for tired strands</span><i></i><span>Skin care chosen for you</span><i></i><span>Bridal beauty planned calmly</span><i></i><span>Clean tools, thoughtful service</span><i></i>
          <span aria-hidden="true">Hair spa for tired strands</span><i aria-hidden="true"></i><span aria-hidden="true">Skin care chosen for you</span><i aria-hidden="true"></i><span aria-hidden="true">Bridal beauty planned calmly</span><i aria-hidden="true"></i><span aria-hidden="true">Clean tools, thoughtful service</span><i aria-hidden="true"></i>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="reveal home-ritual">
  <div class="shell">
    <div class="ritual-layout">
      <div class="ritual-copy">
        <span class="eyebrow">The Beauty Ritual</span>
        <h2>Small details make the whole visit feel special</h2>
        <p class="muted">A fresh towel, a calm consultation, the right finish and a few quiet minutes for yourself. Our beauty care is designed to feel considered from beginning to end.</p>
        <div class="ritual-list">
          <div><b>01</b><span>Understand what suits you</span></div>
          <div><b>02</b><span>Choose care that fits your day</span></div>
          <div><b>03</b><span>Finish with a look you can enjoy</span></div>
        </div>
        <a class="link-more" href="#/about">Meet the people behind the care ${arrow}</a>
      </div>
      <div class="ritual-gallery" aria-label="Beauty care at NEW STYLE BEAUTY CARE">
        <figure class="ritual-image ritual-image-main">${img('svc-facial', 'Facial care treatment at the parlour')}</figure>
        <figure class="ritual-image ritual-image-top">${img('svc-bridal', 'Bridal beauty styling')}</figure>
        <figure class="ritual-image ritual-image-bottom">${img('prd-skincare', 'Beauty skincare products')}</figure>
        <span class="ritual-stamp">Care<br><em>with intention</em></span>
      </div>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="shell">
    <div class="sec-head">
      <span class="eyebrow">Choose Your Pace</span>
      <h2>Care for five minutes, an afternoon or a whole occasion</h2>
      <p class="muted">There is no single way to visit us. Start with what your day needs, and we will help you find the right combination of services.</p>
    </div>
    <div class="grid g-3">
      <article class="card pace-card lift">
        <div class="pace-image">${img('svc-threading', 'Eyebrow threading and brow shaping')}</div>
        <div class="card-pad">
          <span class="tag">Quick refresh</span>
          <h3>Small changes, instant polish</h3>
          <p>Threading, brow shaping, upper-lip care or a simple nail finish for when you want to feel put together.</p>
          ${more('#/services', 'See grooming services')}
        </div>
      </article>
      <article class="card pace-card lift">
        <div class="pace-image">${img('svc-hair', 'Hair spa and nourishing hair care')}</div>
        <div class="card-pad">
          <span class="tag">Take your time</span>
          <h3>A slower kind of self-care</h3>
          <p>Set aside an afternoon for hair care, a facial, waxing or a manicure and pedicure that lets you properly unwind.</p>
          ${more('#/services', 'Explore care rituals')}
        </div>
      </article>
      <article class="card pace-card lift">
        <div class="pace-image">${img('svc-makeup', 'Party and event makeup')}</div>
        <div class="card-pad">
          <span class="tag">Make an entrance</span>
          <h3>Beauty for your big moment</h3>
          <p>Party makeup, bridal beauty, draping and hair styling planned around the event you are looking forward to.</p>
          ${more('#/contact', 'Start planning')}
        </div>
      </article>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="shell">
    <div class="card card-pad split">
      <div style="display:grid;gap:var(--space-4);align-content:center">
        <span class="eyebrow">Your Visit, Made Easy</span>
        <h2>Three small steps to feeling beautifully looked after</h2>
        <p class="muted">Whether you are here for a quick tidy-up or a full occasion look, we keep the experience calm from the first conversation to the final mirror check.</p>
        <div class="btn-row">
          <a class="btn btn-primary" href="#/contact">Plan your visit</a>
          <a class="btn btn-ghost" href="tel:${BIZ.phoneRaw}">${icon('phone')} Call us</a>
        </div>
      </div>
      <div style="display:grid;gap:var(--space-3);align-content:center">
        <div class="info-row"><span class="num">01</span><div><h3>Tell us your plan</h3><p class="muted">Share your occasion, timing and the look you have in mind.</p></div></div>
        <div class="info-row"><span class="num">02</span><div><h3>Settle into your care</h3><p class="muted">We recommend the right service for your skin, hair and routine.</p></div></div>
        <div class="info-row"><span class="num">03</span><div><h3>Leave feeling like you</h3><p class="muted">Finish with simple after-care advice you can keep up at home.</p></div></div>
      </div>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="shell">
    <div class="sec-head">
      <span class="eyebrow">Find Your Moment</span>
      <h2>What are you getting ready for?</h2>
      <p class="muted">Every visit can be a different kind of care. Choose the feeling you want to leave with, and we will help shape the service around it.</p>
    </div>
    <div class="grid g-4">
      <article class="card card-pad feat lift">
        <span class="num">01</span>
        <h3>A little reset</h3>
        <p>Slow down with a nourishing hair spa, facial or relaxing hand and foot care.</p>
        ${more('#/services', 'Plan a self-care visit')}
      </article>
      <article class="card card-pad feat lift">
        <span class="num">02</span>
        <h3>A fresh everyday look</h3>
        <p>Polished brows, a neat cut, soft waves or a simple glow that still feels like you.</p>
        ${more('#/services', 'Explore everyday care')}
      </article>
      <article class="card card-pad feat lift">
        <span class="num">03</span>
        <h3>A special celebration</h3>
        <p>Get ready for a birthday, reception, baby shower or family function with confidence.</p>
        ${more('#/services', 'See event beauty')}
      </article>
      <article class="card card-pad feat lift">
        <span class="num">04</span>
        <h3>Your bridal chapter</h3>
        <p>Start early with a calm plan for pre-bridal care, makeup, draping and hair styling.</p>
        ${more('#/contact', 'Talk through your date')}
      </article>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="shell">
    <div class="sec-head">
      <span class="eyebrow">Featured Services</span>
      <h2>Treatments our clients ask for again and again</h2>
      <p class="muted">A short look at what we do best. The full menu — including hair spa, waxing, threading and
      party makeup — lives on the Services page.</p>
    </div>
    <div class="grid g-3">${[SERVICES[2], SERVICES[1], SERVICES[6]].map(serviceTile).join('')}</div>
    <div class="btn-row" style="margin-top:var(--space-8)">
      <a class="btn btn-ghost" href="#/services">View all services ${arrow}</a>
    </div>
  </div>
</section>

${aboutMini('short')}

<section class="reveal">
  <div class="shell">
    <div class="sec-head">
      <span class="eyebrow">Featured Products</span>
      <h2>Beauty essentials we trust and use</h2>
      <p class="muted">Skin, hair and herbal care picked for our own treatment room — available at the parlour on enquiry.</p>
    </div>
    <div class="grid g-3">${[PRODUCTS[0], PRODUCTS[1], PRODUCTS[3]].map(productTile).join('')}</div>
    <div class="btn-row" style="margin-top:var(--space-8)">
      <a class="btn btn-ghost" href="#/products">Explore all products ${arrow}</a>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="shell">
    <div class="sec-head">
      <span class="eyebrow">Why Choose Us</span>
      <h2>Careful work, clean tools, honest advice</h2>
    </div>
    <div class="grid g-4">
      ${REASONS.slice(0, 4).map((r) => `
      <div class="card card-pad feat lift">
        <span class="ico">${icon(r.i)}</span>
        <h3>${r.t}</h3>
        <p>${r.d}</p>
      </div>`).join('')}
    </div>
    <div class="btn-row" style="margin-top:var(--space-8)">
      <a class="btn btn-ghost" href="#/why-choose-us">See all reasons ${arrow}</a>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="shell">
    <div class="card card-pad split">
      <div class="media">${img('svc-nails', 'Manicure treatment at the parlour')}</div>
      <div style="display:grid;gap:var(--space-4);justify-items:start">
        <span class="eyebrow">Contact Us</span>
        <h2>Come by, or call ahead for a slot</h2>
        <div style="width:100%">
          <div class="info-row"><span class="ico">${icon('phone')}</span><div><h3>Mobile</h3><a href="tel:${BIZ.phoneRaw}">${BIZ.phone}</a></div></div>
          <div class="info-row"><span class="ico">${icon('mail')}</span><div><h3>Email</h3><a href="mailto:${BIZ.email}">${BIZ.email}</a></div></div>
          <div class="info-row"><span class="ico">${icon('pin')}</span><div><h3>Address</h3><address>${BIZ.address}</address></div></div>
        </div>
        <div class="btn-row">
          <a class="btn btn-primary" href="#/contact">Contact page</a>
          <a class="btn btn-ghost" href="https://wa.me/${BIZ.wa}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')} WhatsApp us</a>
        </div>
      </div>
    </div>
  </div>
</section>

${ctaBand('Ready for your next appointment?', 'Tell us the date, the occasion and the look you have in mind — we will suggest the right service and reserve your time.')}
`,

  about: () => `
${pageHead('About', 'About Us', 'A women\'s beauty parlour built on care, not shortcuts',
  'NEW STYLE BEAUTY CARE has grown through the trust of women in and around Avinashi who wanted a place that treats beauty care seriously — clean, calm and genuinely personal.')}

<section style="padding-top:0">
  <div class="shell grid g-2">
    <div class="card card-pad" style="display:grid;gap:var(--space-4)">
      <span class="num">01</span>
      <h3>Who we are</h3>
      <p class="muted">We are a neighbourhood beauty parlour on West Car Street, near Poovasami Kalyana Mandabam.
      Our team works only with women and girls, offering hair care, facials, waxing, threading, nail care, party
      makeup and complete bridal packages. Every service is done in-house, start to finish, by the same hands you
      have come to know.</p>
    </div>
    <div class="card card-pad" style="display:grid;gap:var(--space-4)">
      <span class="num">02</span>
      <h3>Our beauty philosophy</h3>
      <p class="muted">Beauty care should work with your natural features, not cover them. We look at your skin type,
      hair texture, lifestyle and the occasion before recommending anything — and we will happily talk you out of a
      treatment that is not right for you.</p>
    </div>
  </div>
</section>

<section style="padding-top:0">
  <div class="shell">
    <div class="card card-pad split rev">
      <div class="media">${img('svc-facial', 'Facial treatment in progress')}</div>
      <div style="display:grid;gap:var(--space-4);justify-items:start">
        <span class="eyebrow">Our Commitment</span>
        <h2>Customer satisfaction is the only review that matters</h2>
        <p class="muted">We take time over consultations, explain what each step does, and check in during the
        treatment. If something is not right, we fix it before you leave. Most of our new clients arrive because a
        friend, sister or neighbour sent them — that is the standard we protect.</p>
        <ul style="display:grid;gap:var(--space-2)">
          <li class="muted">· Patch tests and product checks for sensitive skin</li>
          <li class="muted">· Fresh, sanitised tools and single-use disposables</li>
          <li class="muted">· Clear pricing shared before we begin</li>
          <li class="muted">· Follow-up care advice you can actually maintain at home</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section style="padding-top:0">
  <div class="shell grid g-3">
    <div class="card card-pad feat"><span class="ico">${icon('home')}</span><h3>Professional, welcoming environment</h3><p>Soft lighting, tidy stations, private treatment corners and a women-only setting so you can relax completely.</p></div>
    <div class="card card-pad feat"><span class="ico">${icon('sparkle')}</span><h3>Quality beauty services</h3><p>Proper technique, correct timings and trusted products — from a simple threading session to a full bridal look.</p></div>
    <div class="card card-pad feat"><span class="ico">${icon('heart')}</span><h3>Personalised care for women</h3><p>Bridal, post-partum, festival or everyday care — the plan is built around your skin, your hair and your calendar.</p></div>
  </div>
</section>

<section style="padding-top:0">
  <div class="shell">
    <div class="sec-head">
      <span class="eyebrow">Your Visit, Thoughtfully Done</span>
      <h2>Care that begins before the treatment</h2>
      <p class="lead">Every appointment is a chance to understand what you need, choose what suits you and leave with simple guidance for the days that follow.</p>
    </div>
    <div class="grid g-2">
      <div class="card card-pad" style="display:grid;gap:var(--space-3);align-content:start">
        <span class="num">01</span>
        <h3>Start with a consultation</h3>
        <p class="muted">Tell us about your routine, concerns and the occasion. We will explain the options clearly before any product or service begins.</p>
      </div>
      <div class="card card-pad" style="display:grid;gap:var(--space-3);align-content:start">
        <span class="num">02</span>
        <h3>Work with your natural features</h3>
        <p class="muted">Our recommendations respect your skin, hair texture, comfort and personal style, whether you want a subtle refresh or a complete event look.</p>
      </div>
      <div class="card card-pad" style="display:grid;gap:var(--space-3);align-content:start">
        <span class="num">03</span>
        <h3>Keep hygiene visible</h3>
        <p class="muted">Tools are sanitised between clients, disposables are used where needed and product choices are made with sensitive skin in mind.</p>
      </div>
      <div class="card card-pad" style="display:grid;gap:var(--space-3);align-content:start">
        <span class="num">04</span>
        <h3>Leave with care you can continue</h3>
        <p class="muted">We share realistic after-care suggestions so your hair, skin, nails or makeup finish continues to feel good at home.</p>
      </div>
    </div>
  </div>
</section>

<section style="padding-top:0">
  <div class="shell">
    <div class="card card-pad quote">
      <span class="eyebrow">Our Promise</span>
      <blockquote>You should leave feeling like yourself, only brighter.</blockquote>
      <p class="muted">— The team at NEW STYLE BEAUTY CARE</p>
    </div>
  </div>
</section>

<section style="padding-top:0">
  <div class="shell grid g-3">
    <div class="card card-pad lift" style="display:grid;gap:var(--space-3);align-content:start;justify-items:start"><span class="eyebrow">Next</span><h3>Our full service menu</h3><p class="muted">Hair, skin, grooming, nails, makeup and bridal.</p>${more('#/services', 'Go to Services')}</div>
    <div class="card card-pad lift" style="display:grid;gap:var(--space-3);align-content:start;justify-items:start"><span class="eyebrow">Next</span><h3>Why choose us</h3><p class="muted">Eight reasons clients keep coming back.</p>${more('#/why-choose-us', 'Read more')}</div>
    <div class="card card-pad lift" style="display:grid;gap:var(--space-3);align-content:start;justify-items:start"><span class="eyebrow">Back</span><h3>Return to home</h3><p class="muted">Highlights, featured services and products.</p>${more('#/home', 'Go to Home')}</div>
  </div>
</section>

${ctaBand('Let us plan your next look together', 'Call or send an enquiry and we will suggest the right service for the occasion.')}
`,

  services: () => `
${pageHead('Services', 'Our Services', 'Beauty and grooming services for every occasion',
  'From a fifteen-minute brow shaping to a full bridal package spread over weeks — here is everything we offer at NEW STYLE BEAUTY CARE.')}

<section style="padding-top:0">
  <div class="shell">
    <div class="filters" id="svcFilters" role="group" aria-label="Filter services">
      ${['All', 'Hair', 'Skin', 'Grooming', 'Nails', 'Makeup', 'Bridal'].map((c, i) =>
        `<button type="button" data-filter="${c}" aria-pressed="${i === 0}">${c}</button>`).join('')}
    </div>
    <div class="grid g-3" id="svcGrid">${SERVICES.map(serviceTile).join('')}</div>
  </div>
</section>

<section style="padding-top:0">
  <div class="shell">
    <div class="card card-pad split">
      <div class="media">${img('svc-bridal', 'Bridal makeup and jasmine hair styling')}</div>
      <div style="display:grid;gap:var(--space-4);justify-items:start">
        <span class="eyebrow">Bridal Highlight</span>
        <h2>Bridal packages, planned week by week</h2>
        <p class="muted">Pre-bridal skin and hair preparation, trial makeup, muhurtham look, saree draping, jasmine
        styling and a fresh reception look. We build a simple schedule around your wedding date so nothing is rushed
        in the final week.</p>
        <div class="btn-row">
          <a class="btn btn-primary" href="#/contact">Enquire about bridal</a>
          <a class="btn btn-ghost" href="tel:${BIZ.phoneRaw}">Call ${BIZ.phone}</a>
        </div>
      </div>
    </div>
  </div>
</section>

${aboutMini('short')}
${ctaBand('Found the service you need?', 'Slots fill quickly on weekends and during wedding season — call ahead to reserve your preferred time.')}
`,

  products: () => `
${pageHead('Products', 'Our Products', 'Beauty and personal-care products, carefully chosen',
  'A small, honest selection of skin, hair, nail and herbal care we use in our own treatment room — available at the parlour on enquiry.')}

<section style="padding-top:0">
  <div class="shell">
    <div class="filters" id="prdFilters" role="group" aria-label="Filter products">
      ${['All', 'Skin Care', 'Hair Care', 'Makeup', 'Herbal', 'Nail Care', 'Body Care'].map((c, i) =>
        `<button type="button" data-filter="${c}" aria-pressed="${i === 0}">${c}</button>`).join('')}
    </div>
    <div class="grid g-3" id="prdGrid">${PRODUCTS.map(productTile).join('')}</div>
    <div class="card card-pad" id="prdDetail" style="margin-top:var(--space-8);display:none">
      <span class="eyebrow">Product Details</span>
      <h3 id="prdDetailTitle" style="margin-top:var(--space-3)"></h3>
      <p class="muted" id="prdDetailText" style="margin-top:var(--space-2)"></p>
      <div class="btn-row" style="margin-top:var(--space-5)">
        <a class="btn btn-primary" href="#/contact">Enquire about this product</a>
        <a class="btn btn-ghost" href="tel:${BIZ.phoneRaw}">Call the parlour</a>
      </div>
    </div>
  </div>
</section>

${aboutMini('short')}
${ctaBand('Want to know availability or price?', 'Send us a quick enquiry with the product name and we will confirm stock the same day.')}
`,

  'why-choose-us': () => `
${pageHead('Why Choose Us', 'Why Choose Us', 'Eight reasons women in Avinashi keep coming back',
  'Good beauty care is mostly consistency — the same clean tools, the same careful technique and the same honest advice every single visit.')}

<section style="padding-top:0">
  <div class="shell grid g-3">
    ${REASONS.map((r, i) => `
    <div class="card card-pad feat lift">
      <span class="ico">${icon(r.i)}</span>
      <h3>${r.t}</h3>
      <p>${r.d}</p>
      <span class="price">0${i + 1}</span>
    </div>`).join('')}
  </div>
</section>

<section style="padding-top:0">
  <div class="shell">
    <div class="card card-pad split rev">
      <div class="media">${img('svc-threading', 'Precise eyebrow threading')}</div>
      <div style="display:grid;gap:var(--space-4);justify-items:start">
        <span class="eyebrow">Hygiene First</span>
        <h2>Clean practice is not an extra — it is the basic standard</h2>
        <p class="muted">Tools are sanitised between clients, waxing strips and threads are single-use, and linens
        are changed for every appointment. Products are stored properly and checked for expiry, because good skin
        care starts with what touches your skin.</p>
        ${more('#/about', 'More about how we work')}
      </div>
    </div>
  </div>
</section>

${aboutMini('short')}
${ctaBand('Try us once — that is all we ask', 'Book a facial, a threading session or a hair spa and see how the visit feels.')}
`,

  contact: () => `
${pageHead('Contact', 'Contact Us', 'Book an appointment or just ask us a question',
  'Call, WhatsApp, email or send the enquiry form below. We reply to enquiries the same day during working hours.')}

<section style="padding-top:0">
  <div class="shell contact-grid">
    <div class="card card-pad">
      <span class="eyebrow">Reach Us</span>
      <h2 style="margin:var(--space-3) 0 var(--space-4)">Parlour details</h2>
      <div class="info-row"><span class="ico">${icon('phone')}</span><div><h3>Mobile</h3><a href="tel:${BIZ.phoneRaw}">${BIZ.phone}</a></div></div>
      <div class="info-row"><span class="ico">${icon('mail')}</span><div><h3>Email</h3><a href="mailto:${BIZ.email}">${BIZ.email}</a></div></div>
      <div class="info-row"><span class="ico">${icon('pin')}</span><div><h3>Address</h3><address>1-56 West Car Street,<br>Near Poovasami Kalyana Mandabam,<br>Avinashi 641 654</address></div></div>
      <div class="info-row"><span class="ico">${icon('clock')}</span><div><h3>Working Hours</h3><address>${BIZ.hours}</address></div></div>
      <div class="btn-row" style="margin-top:var(--space-6)">
        <a class="btn btn-primary" href="tel:${BIZ.phoneRaw}">Call now</a>
        <a class="btn btn-ghost" href="https://wa.me/${BIZ.wa}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')} WhatsApp</a>
      </div>
    </div>

    <div class="card card-pad">
      <span class="eyebrow">Enquiry Form</span>
      <h2 style="margin:var(--space-3) 0 var(--space-5)">Request an appointment</h2>
      <form id="enquiryForm" novalidate>
        <div class="two-col">
          <div class="field"><label for="f-name">Your name</label><input id="f-name" name="name" type="text" placeholder="Full name" required autocomplete="name"></div>
          <div class="field"><label for="f-phone">Mobile number</label><input id="f-phone" name="phone" type="tel" placeholder="10-digit mobile" required autocomplete="tel"></div>
        </div>
        <div class="two-col">
          <div class="field"><label for="f-service">Service needed</label>
            <select id="f-service" name="service">
              ${SERVICES.map((s) => `<option>${s.title}</option>`).join('')}
              <option>Product enquiry</option><option>Something else</option>
            </select>
          </div>
          <div class="field"><label for="f-date">Preferred date</label><input id="f-date" name="date" type="date"></div>
        </div>
        <div class="field"><label for="f-msg">Message</label><textarea id="f-msg" name="message" placeholder="Tell us the occasion, timing or anything we should know"></textarea></div>
        <button class="btn btn-primary" type="submit" style="width:100%">Send enquiry</button>
        <p class="form-note">Prefer talking? Call ${BIZ.phone} — we can confirm your slot right away.</p>
        <div class="form-ok" id="formOk" role="status">${icon('sparkle')} <span>Thank you — your enquiry is noted. We will call you back on the number you shared.</span></div>
      </form>
    </div>
  </div>
</section>

<section style="padding-top:0">
  <div class="shell">
    <div class="map-wrap">
      <iframe title="Map showing NEW STYLE BEAUTY CARE, West Car Street, Avinashi" loading="lazy"
        src="https://www.openstreetmap.org/export/embed.html?bbox=77.2585%2C11.1885%2C77.2785%2C11.1995&amp;layer=mapnik&amp;marker=11.1940%2C77.2685"></iframe>
      <div class="map-foot">
        <p>1-56 West Car Street, Near Poovasami Kalyana Mandabam, Avinashi 641 654</p>
        <a class="btn btn-ghost btn-sm" href="https://www.google.com/maps/search/?api=1&query=West+Car+Street+Avinashi+641654" target="_blank" rel="noopener noreferrer">Open in Google Maps ${arrow}</a>
      </div>
    </div>
  </div>
</section>

${aboutMini('short')}
${ctaBand('We would love to see you at the parlour', 'Walk in during working hours, or reserve a slot so there is no waiting.')}
`
};

/* ---------- theme ---------- */
const store = {
  get(k) {
    try {
      var m = document.cookie.match(new RegExp('(?:^|; )' + k + '=([^;]*)'));
      return m ? decodeURIComponent(m[1]) : null;
    } catch (e) { return null; }
  },
  set(k, v) {
    try { document.cookie = k + '=' + encodeURIComponent(v) + ';path=/;max-age=31536000;SameSite=Lax'; } catch (e) { /* blocked */ }
  }
};
let theme = store.get('nsbc-theme');
if (theme !== 'light' && theme !== 'dark') {
  theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(t) {
  theme = t;
  document.documentElement.setAttribute('data-theme', t);
  const btn = document.getElementById('themeToggle');
  btn.setAttribute('aria-pressed', String(t === 'dark'));
  btn.querySelector('.tt-label').textContent = t === 'dark' ? 'Dark' : 'Light';
  btn.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t === 'dark' ? '#050208' : '#EEAECA');
  store.set('nsbc-theme', t);
}

/* ---------- router ---------- */
const main = document.getElementById('main');
let observer;

function reveal(scope) {
  if (observer) observer.disconnect();
  const nodes = scope.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { nodes.forEach((n) => n.classList.add('in')); return; }
  observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); observer.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  nodes.forEach((n) => observer.observe(n));
}

function wireFilters(barId, gridId, attr) {
  const bar = document.getElementById(barId);
  if (!bar) return;
  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-filter]');
    if (!btn) return;
    const val = btn.dataset.filter;
    bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    document.getElementById(gridId).querySelectorAll('article').forEach((card) => {
      const match = val === 'All' || card.querySelector('.tag').textContent.trim() === val;
      card.style.display = match ? '' : 'none';
    });
  });
}

function wirePage(route) {
  if (route === 'services') wireFilters('svcFilters', 'svcGrid');
  if (route === 'products') {
    wireFilters('prdFilters', 'prdGrid');
    const grid = document.getElementById('prdGrid');
    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-details]');
      if (!btn) return;
      const p = PRODUCTS.find((x) => x.title === btn.dataset.details);
      const box = document.getElementById('prdDetail');
      document.getElementById('prdDetailTitle').textContent = p.title + ' · ' + p.cat;
      document.getElementById('prdDetailText').textContent = p.desc +
        ' Ask us at the parlour for current stock, size options and the price that fits your routine.';
      box.style.display = 'block';
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
  if (route === 'contact') {
    const form = document.getElementById('enquiryForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameEl = form.elements.namedItem('name');
      const phoneEl = form.elements.namedItem('phone');
      if (nameEl.value.trim().length < 2) { nameEl.focus(); return; }
      if (phoneEl.value.replace(/\D/g, '').length < 10) { phoneEl.focus(); return; }
      document.getElementById('formOk').classList.add('show');
      form.querySelector('button[type=submit]').textContent = 'Enquiry sent';
    });
  }
}

function render() {
  const route = (location.hash.replace('#/', '') || 'home').toLowerCase();
  const page = PAGES[route] ? route : 'home';
  main.innerHTML = `<div class="view">${PAGES[page]()}</div>`;
  document.querySelectorAll('.nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === page);
  });
  document.title = (page === 'home' ? "NEW STYLE BEAUTY CARE — Women's Beauty Parlour in Avinashi"
    : page.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) + ' — NEW STYLE BEAUTY CARE');
  reveal(main);
  wirePage(page);
  document.getElementById('nav').classList.remove('open');
  document.getElementById('burger').setAttribute('aria-expanded', 'false');
  window.scrollTo({ top: 0, behavior: 'auto' });
}

/* ---------- init ---------- */
document.getElementById('themeToggle').addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));
document.getElementById('burger').addEventListener('click', (e) => {
  const nav = document.getElementById('nav');
  const open = nav.classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded', String(open));
});
window.addEventListener('scroll', () => {
  document.getElementById('siteHeader').classList.toggle('scrolled', window.scrollY > 8);
}, { passive: true });
window.addEventListener('hashchange', render);
document.getElementById('year').textContent = new Date().getFullYear();
applyTheme(theme);
// Show preview controls only when URL contains ?_v=theme-preview
(function(){
  const previewEl = document.getElementById('themePreview');
  try {
    const params = new URLSearchParams(location.search);
    if (params.get('_v') === 'theme-preview') {
      document.documentElement.classList.add('preview-mode');
      if (previewEl) { previewEl.style.display = 'flex'; previewEl.setAttribute('aria-hidden','false'); }
    } else {
      if (previewEl) { previewEl.style.display = 'none'; previewEl.setAttribute('aria-hidden','true'); }
    }
  } catch (e) {
    if (previewEl) previewEl.style.display = 'none';
  }
})();
if (!location.hash) location.replace('#/home');
render();
