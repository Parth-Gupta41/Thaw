/* THAW — shared app shell + every page controller.
   No build step, no backend: state lives in localStorage (falls back to memory). */
(() => {
  const D = window.THAW_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const IMG = n => (n && n.startsWith('data:')) ? n : `assets/img/${n}.webp`;
  const money = n => '$' + (Math.round(n * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
  const money2 = n => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const page = document.body.dataset.page;
  const hash = () => decodeURIComponent(location.hash.slice(1));

  /* ---------- storage ---------- */
  const mem = {};
  const store = {
    get(k, d) {
      try { const v = localStorage.getItem('thaw:' + k); if (v != null) return JSON.parse(v); } catch (e) {}
      return k in mem ? mem[k] : d;
    },
    set(k, v) { mem[k] = v; try { localStorage.setItem('thaw:' + k, JSON.stringify(v)); } catch (e) {} },
    del(k) { delete mem[k]; try { localStorage.removeItem('thaw:' + k); } catch (e) {} }
  };
  function seed() {
    if (store.get('seeded')) return;
    const now = Date.now(), day = 864e5;
    store.set('orders', [{
      id: 'o-sample', sample: true, kind: 'remake', artisan: 'a-juno', title: 'Red ski jacket → vest', img: 'vest-red', before: 'ski-red',
      source: 'parka', outcome: 'vest', notes: 'Keep the zip and the chest logo, please.', price: 65, created: now - 9 * day,
      history: [now - 9 * day, now - 8.5 * day, now - 6 * day, now - 3 * day], status: 3,
      lines: [['Artisan: sleeve chop', 65], ['Prepaid label to studio', 9], ['Return shipping (standard)', 9], ['THAW service fee (8%)', 5.2]], total: 88.2,
      tracking: { in: 'TW4821 0093 1177', out: 'TW4821 0093 2281' }, ship: { name: 'You', addr: '22 Example St', city: 'New York, NY', zip: '10001', speed: 'standard' }
    }]);
    store.set('threads', {
      'a-juno': { unread: true, msgs: [
        { me: true, t: now - 8.6 * day, text: 'Hi Juno! Can you keep the zip and the chest logo on the vest?' },
        { me: false, t: now - 8.5 * day, text: 'Absolutely — the zip is in great shape. Label is on its way to you.' },
        { me: false, t: now - 3 * day, text: 'It\'s in the studio! Sleeves are off. Want them back as a little pouch?' }
      ] }
    });
    store.set('requests', D.studioSeed);
    store.set('seeded', 1);
  }
  seed();

  /* ---------- small UI kit ---------- */
  const ICON = {
    winter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M12 5l-2-2M12 5l2-2M12 19l-2 2M12 19l2 2"/></svg>',
    spring: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="6" r="4"/><circle cx="18" cy="11" r="4"/><circle cx="15.5" cy="18" r="4"/><circle cx="8.5" cy="18" r="4"/><circle cx="6" cy="11" r="4"/><circle cx="12" cy="12.5" r="3" fill="#fff"/></svg>',
    summer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/></svg>',
    fall: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 3C9 3 4 8.5 4 15c0 1.6.4 3 1 4.2L3 21.5l1.2 1L6.3 20.3C7.6 21.3 9.3 22 11 22c6.5 0 10-6 9-19Z"/><path d="M6 20 15 9" stroke="#fff" stroke-width="1.6"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 4h16v12H9l-5 4z"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9"/></svg>',
    scissors: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.2 8.2 20 20M8.2 15.8 20 4"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.4-6.5 8-6.5s7 2 8 6.5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-8.5-5.2-8.5-11.2C3.5 6.6 5.8 4.5 8.4 4.5c1.6 0 2.9.8 3.6 2 .7-1.2 2-2 3.6-2 2.6 0 4.9 2.1 4.9 5.3C20.5 15.8 12 21 12 21z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    arrow: '<svg viewBox="0 0 60 30" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18c12-12 30-12 48-4M42 5l10 9-12 5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M2 6h12v10H2zM14 10h4l4 4v2h-8z"/><circle cx="6.5" cy="18" r="2" fill="currentColor"/><circle cx="17.5" cy="18" r="2" fill="currentColor"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M3 12V3h9l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.6" fill="currentColor"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M3 11 21 3l-8 18-2-8z"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1c.8 5.2 2.8 7.2 8 8-5.2.8-7.2 2.8-8 8-.8-5.2-2.8-7.2-8-8 5.2-.8 7.2-2.8 8-8z"/></svg>'
  };

  function toast(msg) {
    let t = $('.toasts');
    if (!t) { t = document.createElement('div'); t.className = 'toasts'; t.setAttribute('role', 'status'); document.body.append(t); }
    const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg; t.append(el);
    setTimeout(() => el.remove(), 3200);
  }
  function modal(html, onMount) {
    const m = document.createElement('div'); m.className = 'modal';
    m.innerHTML = `<div role="dialog" aria-modal="true"><button class="btn sm ghost x" data-close aria-label="Close">Close</button>${html}</div>`;
    const close = () => { m.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = e => { if (e.key === 'Escape') close(); };
    m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) close(); });
    document.addEventListener('keydown', onKey);
    document.body.append(m);
    onMount && onMount(m.firstElementChild, close);
    (m.querySelector('input,button:not(.x)') || m.querySelector('button')).focus();
    return close;
  }
  function confirmBox(text, yes, cb) {
    modal(`<h2 style="font-size:28px">Are you sure?</h2><p>${esc(text)}</p><div class="oact"><button class="btn pop" data-yes>${esc(yes)}</button><button class="btn" data-close>Keep it</button></div>`,
      (el, close) => $('[data-yes]', el).onclick = () => { close(); cb(); });
  }

  /* ---------- lookups ---------- */
  const artisanById = id => id === 'me' ? myStudio() : D.artisans.find(a => a.id === id);
  const outcomeById = id => D.outcomes.find(o => o.id === id);
  const sourceById = id => D.sources.find(s => s.id === id);
  function myStudio() {
    const s = store.get('studio', null) || {};
    const u = store.get('user', null);
    return { id: 'me', name: s.owner || (u && u.name) || 'You', studio: s.name || 'Your Studio', city: s.city || 'Your city', takes: s.takes || ['puffer', 'denim'], offers: ['vest', 'tote'], mod: 1, rating: 5, jobs: 0, days: s.days || '7–10', colors: ['#ff6a1a', '#c9b8ff', '#111326'], pics: [], bio: s.bio || 'Your studio bio goes here.' };
  }
  const allListings = () => [...D.listings, ...store.get('myListings', []).map(l => ({ ...l, artisan: 'me', mine: true }))];
  const listingById = id => allListings().find(l => l.id === id);
  function quote(artisan, outcomeId) {
    const svc = D.listings.find(l => l.kind === 'service' && l.artisan === artisan.id && l.outcome === outcomeId);
    if (svc) return svc.price;
    const o = outcomeById(outcomeId); return Math.round(o.base * artisan.mod / 5) * 5;
  }

  /* ---------- avatars (patchwork initials, no photos of people) ---------- */
  function avatar(a, cls = '') {
    const [c1, c2, c3] = a.colors; const ini = a.name.split(' ').map(w => w[0]).join('').slice(0, 2);
    return `<svg class="av ${cls}" viewBox="0 0 40 40" role="img" aria-label="${esc(a.name)}"><clipPath id="c${a.id}${cls}"><circle cx="20" cy="20" r="20"/></clipPath><g clip-path="url(#c${a.id}${cls})"><rect width="40" height="40" fill="${c1}"/><path d="M0 22 22 0h18v14L14 40H0z" fill="${c2}"/><path d="M26 40 40 26v14z" fill="${c3}"/></g><text x="20" y="25.5" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="900" font-size="14" fill="#fff" stroke="#111326" stroke-width="3" paint-order="stroke">${esc(ini)}</text></svg>`;
  }

  /* ---------- season engine ---------- */
  const SEASONS = ['winter', 'spring', 'summer', 'fall'];
  const getSeason = () => document.documentElement.dataset.season || 'winter';
  function setSeason(s) {
    document.documentElement.dataset.season = s; store.set('season', s);
    $$('.seasons button').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === s));
    const bar = $('.seasonbar span'); if (bar) bar.textContent = seasonBarText(s);
    particles.restart();
    document.dispatchEvent(new CustomEvent('season', { detail: s }));
  }
  const seasonBarText = s => `${D.seasons[s].name} mode · ${D.seasons[s].line}`;

  const particles = (() => {
    let cv, ctx, parts = [], raf, on = store.get('fx', true);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function make() {
      const W = document.documentElement.clientWidth, H = innerHeight, n = Math.min(36, Math.round(W / 40));
      parts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 4 + Math.random() * 7, vy: .3 + Math.random() * .8, vx: -.3 + Math.random() * .6, a: Math.random() * 6.28, va: -.02 + Math.random() * .04, k: Math.random() }));
    }
    function draw() {
      const W = cv.width = document.documentElement.clientWidth, H = cv.height = innerHeight, s = getSeason();
      const cs = getComputedStyle(document.documentElement);
      const cols = [cs.getPropertyValue('--c5'), cs.getPropertyValue('--c4'), cs.getPropertyValue('--c3')].map(c => c.trim());
      ctx.clearRect(0, 0, W, H); ctx.lineWidth = 1.6; ctx.strokeStyle = '#111326';
      for (const p of parts) {
        p.y += p.vy; p.x += p.vx + Math.sin(p.y / 60) * .3; p.a += p.va;
        if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = cols[Math.floor(p.k * 3)];
        ctx.beginPath();
        if (s === 'winter') { for (let i = 0; i < 6; i++) { ctx.moveTo(0, 0); ctx.lineTo(0, -p.r * 1.3); ctx.rotate(Math.PI / 3); } ctx.strokeStyle = cols[0]; ctx.lineWidth = 2.4; ctx.stroke(); ctx.lineWidth = 1; ctx.strokeStyle = '#111326'; ctx.stroke(); }
        else if (s === 'spring') { ctx.ellipse(0, 0, p.r, p.r * .55, 0, 0, 6.28); ctx.fill(); ctx.stroke(); }
        else if (s === 'summer') { ctx.arc(0, 0, p.r * .7, 0, 6.28); ctx.fill(); ctx.stroke(); }
        else { ctx.moveTo(0, -p.r * 1.3); ctx.quadraticCurveTo(p.r, 0, 0, p.r * 1.3); ctx.quadraticCurveTo(-p.r, 0, 0, -p.r * 1.3); ctx.fill(); ctx.stroke(); }
        ctx.restore();
      }
      raf = requestAnimationFrame(draw);
    }
    return {
      start() { if (reduce || !on) return; if (!cv) { cv = document.createElement('canvas'); cv.id = 'flakes'; cv.setAttribute('aria-hidden', 'true'); document.body.append(cv); ctx = cv.getContext('2d'); } make(); cancelAnimationFrame(raf); draw(); },
      restart() { if (cv) this.start(); },
      toggle() { on = !on; store.set('fx', on); if (on) this.start(); else { cancelAnimationFrame(raf); cv && cv.remove(); cv = null; } return on; },
      get on() { return on; }
    };
  })();

  /* ---------- header / footer ---------- */
  function counts() {
    const orders = store.get('orders', []);
    const active = orders.filter(o => o.status < (o.kind === 'buy' ? D.statusBuy.length - 1 : D.statusRemake.length - 1)).length;
    const unread = Object.values(store.get('threads', {})).filter(t => t.unread).length;
    return { active, unread };
  }
  function header() {
    const el = $('#site-header'); if (!el) return;
    const u = store.get('user', null), c = counts(), s = getSeason();
    const nav = [['explore.html', 'Explore'], ['artisans.html', 'Artisans'], ['seasons.html', 'Seasons'], ['about.html', 'How it works']];
    const cur = location.pathname.split('/').pop() || 'index.html';
    el.outerHTML = `<div class="seasonbar"><span>${esc(seasonBarText(s))}</span></div>
    <header class="top"><div class="wrap">
      <a class="logo" href="index.html" aria-label="THAW home"><b>THAW</b><i>second seasons for winter clothes</i></a>
      <nav class="nav" id="nav" aria-label="Main">${nav.map(([h, t]) => `<a href="${h}"${cur === h ? ' aria-current="page"' : ''}>${t}</a>`).join('')}
        <a href="remake.html" class="btn pop sm" style="margin-left:6px">Remake my piece</a></nav>
      <div class="icons">
        <div class="seasons" role="group" aria-label="Season theme">${SEASONS.map(x => `<button data-s="${x}" aria-pressed="${x === s}" title="${D.seasons[x].name}" aria-label="${D.seasons[x].name} theme">${ICON[x]}</button>`).join('')}</div>
        <a class="ico hide-sm" href="messages.html" aria-label="Messages${c.unread ? `, ${c.unread} unread` : ''}">${ICON.chat}${c.unread ? `<span class="dot">${c.unread}</span>` : ''}</a>
        <a class="ico hide-sm" href="orders.html" aria-label="My remakes and orders">${ICON.box}${c.active ? `<span class="dot">${c.active}</span>` : ''}</a>
        <a class="ico hide-sm" href="studio.html" aria-label="Artisan studio">${ICON.scissors}</a>
        <a class="ico acct" href="login.html" aria-label="${u ? 'Account: ' + esc(u.name) : 'Sign in'}">${u ? `<b style="font-size:14px">${esc(u.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase())}</b>` : ICON.user}</a>
        <button class="ico burger" aria-label="Menu" aria-expanded="false" aria-controls="nav">${ICON.menu}</button>
      </div></div></header>`;
    $$('.seasons button').forEach(b => b.onclick = () => setSeason(b.dataset.s));
    const burger = $('.burger');
    burger.onclick = () => { const n = $('#nav'); const o = n.classList.toggle('open'); burger.setAttribute('aria-expanded', o); };
    // add icon links into mobile nav
    const n = $('#nav');
    n.insertAdjacentHTML('beforeend', `<a class="mob" href="messages.html">Messages</a><a class="mob" href="orders.html">My remakes</a><a class="mob" href="studio.html">Artisan studio</a><a class="mob" href="login.html">${u ? 'Account' : 'Sign in'}</a>`);
    const mq = matchMedia('(min-width:1081px)'); const sync = () => $$('.mob', n).forEach(a => a.hidden = mq.matches); sync(); mq.addEventListener('change', sync);
  }
  function footer() {
    const el = $('#site-footer'); if (!el) return;
    el.outerHTML = `<footer class="foot"><div class="wrap">
      <div class="big" aria-hidden="true">THAW</div>
      <div class="cols">
        <div><h4>Owners</h4><ul><li><a href="remake.html">Remake my piece</a></li><li><a href="explore.html">Shop remade pieces</a></li><li><a href="orders.html">Track my remakes</a></li><li><a href="messages.html">Messages</a></li></ul></div>
        <div><h4>Artisans</h4><ul><li><a href="studio.html">Artisan studio</a></li><li><a href="studio.html#new">List a piece</a></li><li><a href="artisans.html">Artisan directory</a></li><li><a href="login.html">Sign in</a></li></ul></div>
        <div><h4>THAW</h4><ul><li><a href="about.html">How it works</a></li><li><a href="seasons.html">Seasons</a></li><li><a href="about.html#faq">FAQ</a></li><li><a href="404.html">Lost page</a></li></ul></div>
        <div><h4>Concept files</h4><ul><li><a href="mockups/landscape.html">Similar platforms + mockups</a></li><li><a href="mockups/thaw-mobile.html">THAW mobile app mockups</a></li></ul></div>
      </div>
      <div class="fine"><span>Class project demo. Artisans, listings, reviews and orders are sample data; no real payments or shipping. Garment photos: Clothing Dataset by Alexey Grigorev (CC0).</span>
      <span style="display:flex;gap:8px;flex-wrap:wrap"><button id="fx">Weather effects: ${particles.on ? 'on' : 'off'}</button><button id="reset">Reset demo data</button></span></div>
    </div></footer>`;
    $('#fx').onclick = e => { e.target.textContent = 'Weather effects: ' + (particles.toggle() ? 'on' : 'off'); };
    $('#reset').onclick = () => confirmBox('This clears your demo orders, messages, saved items and studio listings.', 'Reset everything', () => {
      try { Object.keys(localStorage).filter(k => k.startsWith('thaw:')).forEach(k => localStorage.removeItem(k)); } catch (e) {}
      Object.keys(mem).forEach(k => delete mem[k]); location.reload();
    });
  }

  /* ---------- cards ---------- */
  const tint = s => 't' + (1 + [...s].reduce((a, c) => a + c.charCodeAt(0), 0) % 4);
  function heartBtn(id) {
    const saved = store.get('saved', []).includes(id);
    return `<button class="heart" data-heart="${esc(id)}" aria-pressed="${saved}" aria-label="Save">${ICON.heart}</button>`;
  }
  function bindHearts(root = document) {
    $$('[data-heart]', root).forEach(b => b.onclick = e => {
      e.preventDefault(); e.stopPropagation();
      const id = b.dataset.heart; let s = store.get('saved', []);
      s = s.includes(id) ? s.filter(x => x !== id) : [...s, id]; store.set('saved', s);
      b.setAttribute('aria-pressed', s.includes(id)); toast(s.includes(id) ? 'Saved to your list' : 'Removed from saved');
    });
  }
  function card(l) {
    const a = artisanById(l.artisan), href = `item.html#${esc(l.id)}`;
    return `<div class="card">${heartBtn(l.id)}
      <a class="tile ${tint(l.id)}" href="${href}" aria-label="${esc(l.title)}">${l.kind === 'service' ? '<span class="badge svc">Remake service</span>' : (l.mine ? '<span class="badge">Your listing</span>' : '')}
        <img src="${IMG(l.img)}" alt="${esc(l.title)}" loading="lazy">
        ${l.before ? `<span class="was"><img src="${IMG(l.before)}" alt="" loading="lazy"><span>was this</span></span>` : ''}</a>
      <div class="meta"><div><h3><a href="${href}">${esc(l.title)}</a></h3><div class="by">${avatar(a)}<span>${esc(a.studio)} · ${esc(a.city)}</span></div></div>
      <div class="price">${l.kind === 'service' ? '<small style="font:600 12px var(--body)">from </small>' : ''}${money(l.price)}</div></div></div>`;
  }
  function acard(a) {
    return `<a class="acard" href="artisan.html#${a.id}">
      <div class="banner" style="background:${a.colors[1]}">${a.pics.map(p => `<img src="${IMG(p)}" alt="" loading="lazy">`).join('')}</div>
      <div class="body">${avatar(a)}<h3 style="margin:10px 0 2px">${esc(a.studio)}</h3><div class="muted small">${esc(a.name)} · ${esc(a.city)}</div>
      <div style="margin-top:8px;font-size:14px"><span class="stars">★ ${a.rating.toFixed(1)}</span> · ${a.jobs} remakes · ${esc(a.days)} days</div>
      <div class="tags">${a.takes.map(t => `<span class="tag">${esc(sourceById(t).name)}</span>`).join('')}</div></div></a>`;
  }

  /* ---------- image upload (downscaled to keep localStorage small) ---------- */
  function readPhoto(file, max = 420) {
    return new Promise((res, rej) => {
      if (!file || !file.type.startsWith('image/')) return rej(new Error('Not an image'));
      const r = new FileReader();
      r.onload = () => { const im = new Image(); im.onload = () => {
        const k = Math.min(1, max / Math.max(im.width, im.height)); const c = document.createElement('canvas');
        c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        res(c.toDataURL('image/jpeg', .8)); }; im.onerror = rej; im.src = r.result; };
      r.onerror = rej; r.readAsDataURL(file);
    });
  }

  /* =====================================================================
     PAGES
     ===================================================================== */
  const P = {};

  P.home = () => {
    // melting headline: font YEAR axis 1979 -> 2050
    const h = $('.hero h1'), out = $('#yr'); let y = 1979, t0;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const set = v => { h.style.setProperty('--year', v); out.textContent = Math.round(v); $('#yr-range').value = v; };
    if (reduce) set(2026); else {
      $('#yr-range').value = 1979;
      const run = ts => { t0 = t0 || ts; const k = Math.min(1, (ts - t0) / 4200); set(1979 + (2026 - 1979) * (1 - Math.pow(1 - k, 2))); if (k < 1) requestAnimationFrame(run); };
      setTimeout(() => requestAnimationFrame(run), 500);
    }
    $('#yr-range').oninput = e => set(+e.target.value);

    // before/after row
    const pairs = D.listings.filter(l => l.before && l.kind === 'piece').slice(0, 9);
    $('#ba').innerHTML = pairs.map(l => { const a = artisanById(l.artisan); return `<figure class="pair" style="margin:0">
      <div class="tile t1"><img src="${IMG(l.before)}" alt="Before: ${esc(l.fromLabel)}" loading="lazy"></div>
      <div class="arr"><span class="hand">becomes</span>${ICON.arrow}</div>
      <div class="tile ${tint(l.id)}"><img src="${IMG(l.img)}" alt="After: ${esc(l.title)}" loading="lazy"></div>
      <figcaption><span><b>${esc(l.fromLabel)} → ${esc(l.title)}</b><br><span class="muted small">${esc(a.studio)}</span></span><a class="btn sm" href="item.html#${l.id}">${money(l.price)}</a></figcaption></figure>`; }).join('');
    const ba = $('#ba');
    $('#ba-prev').onclick = () => ba.scrollBy({ left: -ba.clientWidth * .8, behavior: 'smooth' });
    $('#ba-next').onclick = () => ba.scrollBy({ left: ba.clientWidth * .8, behavior: 'smooth' });
    ba.tabIndex = 0; ba.onkeydown = e => { if (e.key === 'ArrowRight') $('#ba-next').click(); if (e.key === 'ArrowLeft') $('#ba-prev').click(); };

    // how-it-works tabs
    $$('.tabs button').forEach(b => b.onclick = () => {
      $$('.tabs button').forEach(x => x.setAttribute('aria-selected', x === b));
      $$('[data-panel]').forEach(p => p.hidden = p.dataset.panel !== b.dataset.tab);
    });

    // seasonal drop
    const drawSeason = () => {
      const s = getSeason(), S = D.seasons[s];
      $('#s-title').textContent = S.drop; $('#s-line').textContent = S.line; $('#s-name').textContent = S.name + ' · ' + S.months;
      $('#s-link').href = 'explore.html#' + s;
      $('#s-grid').innerHTML = allListings().filter(l => l.seasons.includes(s) && l.kind === 'piece').slice(0, 3).map(card).join('');
      bindHearts($('#s-grid'));
    };
    drawSeason(); document.addEventListener('season', drawSeason);

    $('#featured').innerHTML = D.artisans.slice(0, 4).map(acard).join('');
  };

  P.explore = () => {
    const st = { q: '', kind: 'all', cat: [], from: [], season: '', max: 300, sort: 'fresh', saved: false };
    const h = hash();
    if (SEASONS.includes(h)) st.season = h;
    if (h === 'services') st.kind = 'service';
    if (h === 'pieces') st.kind = 'piece';
    if (h === 'saved') st.saved = true;
    if (['apparel', 'accessories', 'home', 'art'].includes(h)) st.cat = [h[0].toUpperCase() + h.slice(1)];
    const F = $('#filters');
    const chipset = (key, items, multi = true) => items.map(([v, t]) => `<button class="chip" data-k="${key}" data-v="${v}" aria-pressed="${multi ? st[key].includes(v) : st[key] === v}">${t}</button>`).join('');
    function drawFilters() {
      F.querySelector('.fbody').innerHTML = `
        <h3>Show</h3><div class="chips">${chipset('kind', [['all', 'Everything'], ['piece', 'Ready-made'], ['service', 'Remake services']], false)}</div>
        <h3>Category</h3><div class="chips">${chipset('cat', ['Apparel', 'Accessories', 'Home', 'Art'].map(c => [c, c]))}</div>
        <h3>Made from</h3><div class="chips">${chipset('from', D.sources.map(s => [s.id, s.name.split(' / ')[0]]))}</div>
        <h3>Season</h3><div class="chips">${chipset('season', [['', 'Any'], ...SEASONS.map(s => [s, D.seasons[s].name])], false)}</div>
        <h3><label for="max">Max price: <output id="maxo">${money(st.max)}</output></label></h3><input type="range" id="max" min="30" max="300" step="5" value="${st.max}">
        <h3>Saved</h3><div class="chips"><button class="chip" data-saved aria-pressed="${st.saved}">${ICON.heart.replace('<svg', '<svg width="14" height="14"')} Only saved</button></div>
        <p style="margin-top:18px"><button class="btn sm" id="clear">Clear filters</button></p>`;
      $$('.chip[data-k]', F).forEach(b => b.onclick = () => {
        const k = b.dataset.k, v = b.dataset.v;
        if (Array.isArray(st[k])) st[k] = st[k].includes(v) ? st[k].filter(x => x !== v) : [...st[k], v]; else st[k] = v;
        drawFilters(); draw();
      });
      $('[data-saved]', F).onclick = () => { st.saved = !st.saved; drawFilters(); draw(); };
      $('#max').oninput = e => { st.max = +e.target.value; $('#maxo').textContent = money(st.max); draw(); };
      $('#clear').onclick = () => { Object.assign(st, { q: '', kind: 'all', cat: [], from: [], season: '', max: 300, saved: false }); $('#q').value = ''; drawFilters(); draw(); };
    }
    function draw() {
      const q = st.q.toLowerCase(), saved = store.get('saved', []);
      let L = allListings().filter(l =>
        (st.kind === 'all' || l.kind === st.kind) && (!st.cat.length || st.cat.includes(l.cat)) && (!st.from.length || st.from.includes(l.from)) &&
        (!st.season || l.seasons.includes(st.season)) && l.price <= st.max && (!st.saved || saved.includes(l.id)) &&
        (!q || [l.title, l.fromLabel, l.desc, artisanById(l.artisan).studio, artisanById(l.artisan).name, l.cat].join(' ').toLowerCase().includes(q)));
      const cur = getSeason();
      if (st.sort === 'low') L.sort((a, b) => a.price - b.price);
      if (st.sort === 'high') L.sort((a, b) => b.price - a.price);
      if (st.sort === 'season') L.sort((a, b) => b.seasons.includes(cur) - a.seasons.includes(cur));
      if (st.sort === 'fresh') L.sort((a, b) => (b.mine ? 1 : 0) - (a.mine ? 1 : 0));
      $('#count').textContent = `${L.length} ${L.length === 1 ? 'result' : 'results'}`;
      $('#results').innerHTML = L.length ? L.map(card).join('') : `<div class="empty" style="grid-column:1/-1"><h3>Nothing here yet</h3><p style="margin:0 auto 14px">Try clearing a filter — or be the first to commission it.</p><a class="btn pop" href="remake.html">Start a remake</a></div>`;
      bindHearts($('#results'));
    }
    $('#q').oninput = e => { st.q = e.target.value; draw(); };
    $('#sort').onchange = e => { st.sort = e.target.value; draw(); };
    drawFilters(); draw();
    if (matchMedia('(max-width:900px)').matches) F.querySelector('details').open = false;
    window.addEventListener('hashchange', () => location.reload());
  };

  P.item = () => {
    const l = listingById(hash());
    const root = $('#item');
    if (!l) { root.innerHTML = `<div class="empty"><h2>That piece has moved on</h2><p style="margin:0 auto 14px">It may have sold or been unlisted.</p><a class="btn pop" href="explore.html">Back to Explore</a></div>`; return; }
    document.title = l.title + ' · THAW';
    const a = artisanById(l.artisan), svc = l.kind === 'service';
    $('#crumb').innerHTML = `<a href="explore.html">Explore</a> / <a href="explore.html#${l.cat.toLowerCase()}">${esc(l.cat)}</a> / ${esc(l.title)}`;
    root.innerHTML = `<div class="item">
      <div><div class="stage">${l.before ? `<div><div class="tile t1"><img src="${IMG(l.before)}" alt="Before: ${esc(l.fromLabel)}"></div><p class="hand" style="text-align:center;margin:8px 0 0">${svc ? 'yours, for example' : 'was: ' + esc(l.fromLabel.toLowerCase())}</p></div>
        <div class="arr" style="color:var(--c3);width:56px">${ICON.arrow}</div>` : ''}
        <div class="${l.before ? '' : 'one'}"><div class="tile ${tint(l.id)}" style="aspect-ratio:${l.before ? '3/4' : '4/3'}">${heartBtn(l.id)}<img src="${IMG(l.img)}" alt="${esc(l.title)}"></div><p class="hand" style="text-align:center;margin:8px 0 0">${svc ? 'what comes back' : 'now'}</p></div></div>
        <div class="box flat" style="margin-top:26px"><h3>The story</h3><p>${esc(l.desc)}</p>
        <dl class="kv"><dt>Made from</dt><dd>${esc(l.fromLabel)}</dd><dt>Category</dt><dd>${esc(l.cat)}</dd>${l.size ? `<dt>Size</dt><dd>${esc(l.size)}</dd>` : ''}<dt>Best in</dt><dd>${l.seasons.map(s => D.seasons[s].name).join(', ')}</dd><dt>Turnaround</dt><dd>${esc(a.days)} days ${svc ? 'in the studio' : 'to ship'}</dd></dl></div></div>
      <aside class="buybox"><div class="box">
        ${svc ? '<span class="badge svc" style="position:static;display:inline-block;margin-bottom:12px">Remake service · send your own piece</span>' : '<span class="badge" style="position:static;display:inline-block;margin-bottom:12px">One of one · ready to ship</span>'}
        <h1 style="font-size:clamp(30px,4vw,44px)">${esc(l.title)}</h1>
        <a class="by" href="${l.mine ? 'studio.html' : 'artisan.html#' + a.id}" style="text-decoration:none">${avatar(a, 'md')}<span><b style="color:var(--ink)">${esc(a.studio)}</b><br>${esc(a.name)} · ${esc(a.city)} · <span class="stars">★ ${a.rating.toFixed(1)}</span></span></a>
        <p class="price" style="font-size:40px;margin:18px 0 6px">${svc ? '<small style="font:700 16px var(--body)">from </small>' : ''}${money(l.price)}</p>
        <p class="muted small">${svc ? 'Final quote confirmed by the artisan after they see your piece. You only pay the difference if you approve it.' : 'Free returns within 14 days. Shipping calculated at checkout.'}</p>
        <div style="display:grid;gap:12px;margin-top:18px">
          ${svc ? `<a class="btn pop" href="remake.html#${l.id}">Send my piece</a>` : (l.mine ? `<a class="btn" href="studio.html#listings">Manage in studio</a>` : `<a class="btn pop" href="checkout.html#${l.id}">Buy it — ${money(l.price)}</a>`)}
          ${l.mine ? '' : `<a class="btn" href="messages.html#${a.id}">Message ${esc(a.name.split(' ')[0])}</a>`}
          ${svc ? '' : `<a class="btn ghost" href="remake.html#${l.outcomeHint || a.id}">Want one made from <i>your</i> coat?</a>`}
        </div>
        <div class="trust">
          <div>${ICON.shield}<span><b>Held in escrow.</b> The artisan is paid only after you approve the finished piece.</span></div>
          <div>${ICON.truck}<span><b>Insured both ways.</b> Prepaid label to the studio, tracked return to you.</span></div>
          <div>${ICON.clock}<span><b>${esc(a.days)} day turnaround.</b> Progress photos in your messages.</span></div>
        </div></div></aside></div>`;
    bindHearts(root);
    const more = allListings().filter(x => x.artisan === l.artisan && x.id !== l.id).slice(0, 4);
    $('#more-h').textContent = more.length ? `More from ${a.studio}` : 'You might also like';
    $('#more').innerHTML = (more.length ? more : allListings().filter(x => x.id !== l.id).slice(0, 4)).map(card).join('');
    bindHearts($('#more'));
    window.addEventListener('hashchange', () => location.reload());
  };

  P.artisans = () => {
    let f = '', q = '';
    $('#mat').innerHTML = [['', 'All materials'], ...D.sources.map(s => [s.id, s.name.split(' / ')[0]])].map(([v, t]) => `<button class="chip" data-v="${v}" aria-pressed="${v === f}">${t}</button>`).join('');
    const draw = () => {
      const L = D.artisans.filter(a => (!f || a.takes.includes(f)) && (!q || (a.name + a.studio + a.city + a.bio).toLowerCase().includes(q)));
      $('#alist').innerHTML = L.length ? L.map(acard).join('') : '<div class="empty" style="grid-column:1/-1"><h3>No artisans match</h3><p style="margin:0 auto">Try another material or city.</p></div>';
    };
    $$('#mat .chip').forEach(b => b.onclick = () => { f = b.dataset.v; $$('#mat .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
    $('#aq').oninput = e => { q = e.target.value.toLowerCase(); draw(); };
    draw();
  };

  P.artisan = () => {
    const a = D.artisans.find(x => x.id === hash());
    if (!a) { $('#prof').innerHTML = `<div class="wrap band"><h1>Artisan not found</h1><a class="btn pop" href="artisans.html">See all artisans</a></div>`; $('#pbody').hidden = true; return; }
    document.title = a.studio + ' · THAW';
    $('#prof').innerHTML = `<img class="floaty" src="${IMG(a.pics[0])}" alt="">
      <div class="wrap">${avatar(a, 'lg')}<div><p class="crumbs"><a href="artisans.html" style="color:inherit">Artisans</a> / ${esc(a.studio)}</p><h1 style="font-size:clamp(36px,6vw,68px)">${esc(a.studio)}</h1>
      <p style="font-size:18px;margin:0">${esc(a.name)} · ${esc(a.city)} · <b>★ ${a.rating.toFixed(1)}</b> · ${a.jobs} remakes · ${esc(a.days)} day turnaround</p></div>
      <div class="actions"><a class="btn pop" href="remake.html#${a.id}">Request a remake</a><a class="btn" href="messages.html#${a.id}">Message</a></div></div>`;
    $('#bio').textContent = a.bio;
    $('#takes').innerHTML = a.takes.map(t => `<span class="tag">${esc(sourceById(t).name)}</span>`).join('');
    const svcs = D.listings.filter(l => l.kind === 'service' && l.artisan === a.id);
    const extra = a.offers.filter(o => !svcs.some(s => s.outcome === o)).map(o => outcomeById(o));
    $('#svcs').innerHTML = svcs.map(s => `<div class="svc"><img src="${IMG(s.img)}" alt=""><div><b>${esc(s.title)}</b><div class="muted small">${esc(s.desc)}</div></div><a class="btn sm pop" href="remake.html#${s.id}">From ${money(s.price)}</a></div>`).join('') +
      extra.map(o => `<div class="svc"><img src="${IMG(o.img)}" alt=""><div><b>${esc(o.name)}</b><div class="muted small">Made from ${o.from.filter(x => a.takes.includes(x)).map(x => sourceById(x).name.toLowerCase()).join(', ') || 'most winter pieces'}.</div></div><a class="btn sm" href="remake.html#${a.id}--${o.id}">From ${money(quote(a, o.id))}</a></div>`).join('');
    $('#port').innerHTML = D.listings.filter(l => l.kind === 'piece' && l.artisan === a.id).map(card).join('') || '<p class="muted">No ready-made pieces right now — commission one above.</p>';
    bindHearts($('#port'));
    $('#revs').innerHTML = (D.reviews[a.id] || []).map(([n, s, t]) => `<div class="review"><div class="stars">${'★'.repeat(s)}${'☆'.repeat(5 - s)}</div><p style="margin:4px 0">${esc(t)}</p><span class="muted small">${esc(n)}</span></div>`).join('');
    window.addEventListener('hashchange', () => location.reload());
  };

  /* ---------- remake wizard ---------- */
  P.remake = () => {
    const st = store.get('wizard', null) || { step: 0, source: '', photo: '', size: 'M', story: '', outcome: '', artisan: '', notes: '', speed: 'standard', extras: [] };
    const h = hash();
    const svc = D.listings.find(l => l.id === h && l.kind === 'service');
    if (svc) Object.assign(st, { artisan: svc.artisan, outcome: svc.outcome, source: svc.from, step: 0 });
    else if (h.startsWith('a-')) { const [aid, oid] = h.split('--'); if (D.artisans.some(a => a.id === aid)) Object.assign(st, { artisan: aid, step: 0 }); if (oid && outcomeById(oid)) st.outcome = oid; }
    const save = () => store.set('wizard', st);
    const steps = ['Your piece', 'Make it into', 'Pick an artisan', 'Shipping'];
    const A = () => st.artisan ? artisanById(st.artisan) : null;
    const price = () => (A() && st.outcome) ? quote(A(), st.outcome) : 0;

    function summary() {
      const a = A(), o = outcomeById(st.outcome), s = sourceById(st.source);
      const p = price(), ret = st.speed === 'express' ? 18 : 9, fee = Math.round(p * .08 * 100) / 100;
      $('#sum').innerHTML = `<div class="box"><h3>Your remake</h3>
        <div style="display:grid;grid-template-columns:1fr auto 1fr;gap:6px;align-items:center;margin:10px 0 16px">
          <div class="tile t1" style="aspect-ratio:1;padding:8px;${st.photo ? `background:url(${st.photo}) center/cover` : ''}">${!st.photo && s ? `<img src="${IMG(s.img)}" alt="">` : ''}</div>
          <div style="width:40px;color:var(--c3)">${ICON.arrow}</div>
          <div class="tile t2" style="aspect-ratio:1;padding:8px">${o ? `<img src="${IMG(o.img)}" alt="">` : '<span class="hand" style="color:#111326">?</span>'}</div></div>
        <div class="line"><span>Piece</span><b>${s ? esc(s.name) : '—'}</b></div>
        <div class="line"><span>Becomes</span><b>${o ? esc(o.name) : '—'}</b></div>
        <div class="line"><span>Artisan</span><b>${a ? esc(a.studio) : '—'}</b></div>
        ${p ? `<div class="line"><span>Artisan quote</span><b>${money(p)}</b></div><div class="line"><span>Label + return</span><b>${money(9 + ret)}</b></div><div class="line"><span>Service fee</span><b>${money2(fee)}</b></div><div class="line total"><span>Est. total</span><span>${money2(p + 9 + ret + fee)}</span></div>` : '<p class="muted small" style="margin-top:12px">Pick a piece, a result and an artisan to see your quote.</p>'}
        <p class="small muted" style="margin:10px 0 0">Nothing is charged until checkout, and payment stays in escrow until you approve.</p></div>`;
    }
    function render() {
      $('#prog').innerHTML = steps.map((t, i) => `<span class="${i < st.step ? 'done' : i === st.step ? 'on' : ''}">${i + 1}. ${t}</span>`).join('');
      const body = $('#wbody');
      if (st.step === 0) {
        body.innerHTML = `<h2>What are you retiring?</h2><p class="muted">Pick the closest match. Mixed bundles welcome — mention them in the notes.</p>
          <div class="picks" role="radiogroup" aria-label="Your piece">${D.sources.map(s => `<button class="pick" role="radio" aria-checked="${st.source === s.id}" data-src="${s.id}"><div class="tile ${tint(s.id)}"><img src="${IMG(s.img)}" alt=""></div><b>${esc(s.name)}</b></button>`).join('')}</div>
          <h3 style="margin-top:30px">Add a photo (optional)</h3>
          <div class="drop"><div class="prev" id="prev" style="${st.photo ? `background-image:url(${st.photo})` : ''}">${st.photo ? '' : 'no photo yet'}</div>
            <div><p style="margin:0 0 10px">A quick phone photo helps the artisan quote accurately.</p><label class="btn sm" style="cursor:pointer">${ICON.camera.replace('<svg', '<svg width="18"')} Choose photo<input type="file" accept="image/*" id="photo" class="sr"></label>
            ${st.photo ? '<button class="btn sm ghost" id="rmphoto" style="margin-left:6px">Remove</button>' : ''}<p class="hint" style="margin:8px 0 0">Tip: drag and drop works too.</p></div></div>
          <div class="two" style="margin-top:22px"><div class="field"><label for="size">Your size</label><select id="size">${['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Not for wearing'].map(z => `<option ${st.size === z ? 'selected' : ''}>${z}</option>`).join('')}</select></div>
          <div class="field"><label for="story">Its story (optional)</label><input type="text" id="story" maxlength="140" placeholder="My first ski jacket, worn 9 winters" value="${esc(st.story)}"></div></div>`;
        $$('[data-src]', body).forEach(b => b.onclick = () => { st.source = b.dataset.src; if (st.outcome && !outcomeById(st.outcome).from.includes(st.source)) st.outcome = ''; save(); render(); });
        const take = async f => { try { st.photo = await readPhoto(f); save(); render(); toast('Photo added'); } catch (e) { toast('That file isn\'t an image we can read'); } };
        $('#photo').onchange = e => take(e.target.files[0]);
        const dz = $('.drop', body); dz.ondragover = e => { e.preventDefault(); }; dz.ondrop = e => { e.preventDefault(); take(e.dataTransfer.files[0]); };
        $('#rmphoto') && ($('#rmphoto').onclick = () => { st.photo = ''; save(); render(); });
        $('#size').onchange = e => { st.size = e.target.value; save(); };
        $('#story').oninput = e => { st.story = e.target.value; save(); };
      }
      if (st.step === 1) {
        const opts = D.outcomes.filter(o => o.from.includes(st.source));
        body.innerHTML = `<h2>Make it into…</h2><p class="muted">Ideas that work for a ${esc(sourceById(st.source).name.toLowerCase())}. Price ranges are typical across artisans.</p>
          <div class="picks" role="radiogroup" aria-label="Result">${opts.map(o => { const qs = D.artisans.filter(a => a.offers.includes(o.id)).map(a => quote(a, o.id)); return `<button class="pick" role="radio" aria-checked="${st.outcome === o.id}" data-out="${o.id}"><div class="tile ${tint(o.id)}"><img src="${IMG(o.img)}" alt=""></div><b>${esc(o.name)}</b><small>${qs.length ? money(Math.min(...qs)) + '–' + money(Math.max(...qs)) : 'Ask an artisan'} · best for ${o.seasons.length === 4 ? 'any season' : o.seasons.map(s => D.seasons[s].name.toLowerCase()).join(' & ')}</small></button>`; }).join('')}</div>
          <div class="field" style="margin-top:24px"><label for="notes">Notes for the artisan</label><textarea id="notes" placeholder="Keep the zip, add a chest pocket, make it boxy…">${esc(st.notes)}</textarea></div>`;
        $$('[data-out]', body).forEach(b => b.onclick = () => { st.outcome = b.dataset.out; if (st.artisan && !artisanById(st.artisan).offers.includes(st.outcome)) st.artisan = ''; save(); render(); });
        $('#notes').oninput = e => { st.notes = e.target.value; save(); };
      }
      if (st.step === 2) {
        const L = D.artisans.filter(a => a.offers.includes(st.outcome)).sort((x, y) => (y.takes.includes(st.source) - x.takes.includes(st.source)) || (quote(x, st.outcome) - quote(y, st.outcome)));
        body.innerHTML = `<h2>Pick your artisan</h2><p class="muted">Sorted by best match for your ${esc(sourceById(st.source).name.toLowerCase())}. Every artisan is reviewed and insured.</p>
          <div role="radiogroup" aria-label="Artisan">${L.map(a => `<button class="arow" role="radio" aria-checked="${st.artisan === a.id}" data-a="${a.id}">${avatar(a, 'md')}
            <span><b>${esc(a.studio)}</b> <span class="muted small">${esc(a.name)} · ${esc(a.city)}</span><br><span class="small"><span class="stars">★ ${a.rating.toFixed(1)}</span> · ${a.jobs} remakes · ${esc(a.days)} days ${a.takes.includes(st.source) ? '· <b>specialist</b>' : ''}</span></span>
            <span class="price">${money(quote(a, st.outcome))}</span></button>`).join('') || '<div class="empty">No artisan offers this yet. Try another result.</div>'}</div>`;
        $$('[data-a]', body).forEach(b => b.onclick = () => { st.artisan = b.dataset.a; save(); render(); });
      }
      if (st.step === 3) {
        body.innerHTML = `<h2>How it travels</h2><p class="muted">You get a prepaid, insured label as soon as ${esc(A().name.split(' ')[0])} accepts. Drop it at any carrier point.</p>
          <div class="radio" role="radiogroup" aria-label="Return shipping">
            <label><input type="radio" name="spd" value="standard" ${st.speed === 'standard' ? 'checked' : ''}> <span><b>Standard return</b> · 3–5 days · $9</span></label>
            <label><input type="radio" name="spd" value="express" ${st.speed === 'express' ? 'checked' : ''}> <span><b>Express return</b> · 1–2 days · $18</span></label></div>
          <h3 style="margin-top:26px">Add-ons</h3>
          <div class="radio">${[['pouch', 'Return the leftover fabric as a pouch', 0], ['photos', 'Daily progress photos', 0]].map(([v, t]) => `<label><input type="checkbox" value="${v}" ${st.extras.includes(v) ? 'checked' : ''} data-x> <span>${t} · free</span></label>`).join('')}</div>`;
        $$('[name=spd]', body).forEach(r => r.onchange = () => { st.speed = r.value; save(); summary(); });
        $$('[data-x]', body).forEach(c => c.onchange = () => { st.extras = $$('[data-x]:checked', body).map(x => x.value); save(); });
      }
      const ok = [st.source, st.outcome, st.artisan, true][st.step];
      $('#wnav').innerHTML = `${st.step ? '<button class="btn" id="back">Back</button>' : '<span></span>'}
        <button class="btn pop" id="next" ${ok ? '' : 'disabled'}>${st.step === 3 ? 'Continue to payment' : 'Next'}</button>`;
      $('#back') && ($('#back').onclick = () => { st.step--; save(); render(); scrollTo({ top: 0, behavior: 'smooth' }); });
      $('#next').onclick = () => {
        if (st.step < 3) { if (st.step === 1 && st.artisan && !artisanById(st.artisan).offers.includes(st.outcome)) st.artisan = ''; st.step++; save(); render(); scrollTo({ top: 0, behavior: 'smooth' }); return; }
        const a = A(), o = outcomeById(st.outcome), s = sourceById(st.source), p = price(), ret = st.speed === 'express' ? 18 : 9, fee = Math.round(p * .08 * 100) / 100;
        store.set('draft', { kind: 'remake', artisan: a.id, title: `${s.name} → ${o.name}`, img: o.img, before: s.img, photo: st.photo, source: s.id, outcome: o.id, size: st.size, story: st.story, notes: st.notes, extras: st.extras, speed: st.speed, price: p,
          lines: [[`Artisan: ${o.name.toLowerCase()}`, p], ['Prepaid label to studio', 9], [`Return shipping (${st.speed})`, ret], ['THAW service fee (8%)', fee]], total: Math.round((p + 9 + ret + fee) * 100) / 100 });
        location.href = 'checkout.html#remake';
      };
      summary();
    }
    // if preselected service, jump ahead sensibly
    if (svc && st.source) st.step = 0;
    render();
    $('#restart').onclick = () => { store.del('wizard'); location.href = 'remake.html'; };
  };

  /* ---------- checkout ---------- */
  P.checkout = () => {
    const h = hash();
    let d;
    const l = listingById(h);
    if (l && l.kind === 'piece') d = { kind: 'buy', artisan: l.artisan, listing: l.id, title: l.title, img: l.img, before: l.before, price: l.price, speed: 'standard' };
    else if (l && l.kind === 'service') { location.replace('remake.html#' + l.id); return; }
    else d = store.get('draft', null);
    const root = $('#co');
    if (!d) { root.innerHTML = `<div class="empty"><h2>Nothing to check out</h2><p style="margin:0 auto 14px">Start a remake or pick a ready-made piece first.</p><a class="btn pop" href="remake.html">Remake my piece</a> <a class="btn" href="explore.html">Explore</a></div>`; return; }
    const a = artisanById(d.artisan), u = store.get('user', null), addr = store.get('addr', {});
    const lines = () => d.kind === 'buy' ? [['Item', d.price], [`Shipping (${d.speed})`, d.speed === 'express' ? 16 : 8]] : d.lines;
    const total = () => Math.round(lines().reduce((s, x) => s + x[1], 0) * 100) / 100;
    root.innerHTML = `<form class="wiz" id="cof" novalidate>
      <div>
        <div class="box flat"><h2 style="font-size:30px">Where should it come back to?</h2>
          <div class="two"><div class="field"><label for="n">Full name</label><input id="n" type="text" autocomplete="name" required value="${esc(addr.name || (u && u.name) || '')}"></div>
          <div class="field"><label for="em">Email</label><input id="em" type="email" autocomplete="email" required value="${esc(addr.email || (u && u.email) || '')}"></div></div>
          <div class="field"><label for="ad">Street address</label><input id="ad" type="text" autocomplete="street-address" required value="${esc(addr.addr || '')}"></div>
          <div class="two"><div class="field"><label for="ci">City, state</label><input id="ci" type="text" required value="${esc(addr.city || '')}"></div><div class="field"><label for="zi">ZIP</label><input id="zi" type="text" inputmode="numeric" required pattern="[0-9]{5}" value="${esc(addr.zip || '')}"></div></div>
          ${d.kind === 'buy' ? `<div class="radio" role="radiogroup" aria-label="Shipping"><label><input type="radio" name="spd" value="standard" checked> <span><b>Standard</b> · 3–5 days · $8</span></label><label><input type="radio" name="spd" value="express"> <span><b>Express</b> · 1–2 days · $16</span></label></div>` : ''}
        </div>
        <div class="box flat" style="margin-top:22px"><h2 style="font-size:30px">Payment</h2>
          <p class="sample">Demo checkout — use any test number. Card details are checked for format only and never saved.</p>
          <div class="radio" style="margin-bottom:16px"><label><input type="radio" name="pm" value="card" checked> <span><b>Card</b></span></label><label><input type="radio" name="pm" value="later"> <span><b>Pay after approval</b> · pay nothing until you see the finished piece</span></label></div>
          <div id="cardf"><div class="field"><label for="cn">Card number</label><input id="cn" type="text" inputmode="numeric" autocomplete="off" placeholder="4242 4242 4242 4242"></div>
          <div class="two"><div class="field"><label for="ex">Expiry</label><input id="ex" type="text" inputmode="numeric" autocomplete="off" placeholder="MM/YY"></div><div class="field"><label for="cv">CVC</label><input id="cv" type="text" inputmode="numeric" autocomplete="off" placeholder="123"></div></div></div>
          <p class="err" id="coerr" role="alert"></p>
          <button class="btn pop" style="width:100%;margin-top:8px" type="submit">Place ${d.kind === 'buy' ? 'order' : 'remake request'} · <span id="tot2"></span></button>
          <div class="trust">${'<div>' + ICON.shield + '<span>Payment is held in escrow and released to ' + esc(a.name.split(' ')[0]) + ' only after you approve.</span></div>'}</div>
        </div>
      </div>
      <aside class="summary"><div class="box"><h3>${d.kind === 'buy' ? 'Your order' : 'Your remake'}</h3>
        <div style="display:grid;grid-template-columns:${d.before ? '1fr auto 1fr' : '1fr'};gap:6px;align-items:center;margin:10px 0 14px">
          ${d.before ? `<div class="tile t1" style="aspect-ratio:1;padding:8px;${d.photo ? `background:url(${d.photo}) center/cover` : ''}">${d.photo ? '' : `<img src="${IMG(d.before)}" alt="">`}</div><div style="width:40px;color:var(--c3)">${ICON.arrow}</div>` : ''}
          <div class="tile t2" style="aspect-ratio:1;padding:8px"><img src="${IMG(d.img)}" alt=""></div></div>
        <p style="margin:0 0 6px"><b>${esc(d.title)}</b></p><div class="by">${avatar(a)}<span>${esc(a.studio)}</span></div>
        <div id="colines" style="margin-top:12px"></div>
        ${d.kind === 'remake' ? '<p class="small muted" style="margin-top:10px">Artisan confirms the final quote after seeing your piece. If it changes, you approve the difference first.</p><p><a href="remake.html" class="small">Edit remake</a></p>' : ''}</div></aside></form>`;
    const drawLines = () => {
      $('#colines').innerHTML = lines().map(([t, v]) => `<div class="line"><span>${esc(t)}</span><b>${money2(v)}</b></div>`).join('') + `<div class="line total"><span>Total</span><span>${money2(total())}</span></div>`;
      $('#tot2').textContent = money2(total());
    };
    drawLines();
    $$('[name=spd]').forEach(r => r.onchange = () => { d.speed = r.value; drawLines(); });
    $$('[name=pm]').forEach(r => r.onchange = () => { $('#cardf').hidden = r.value !== 'card' || !r.checked; if (r.value === 'later' && r.checked) $('#cardf').hidden = true; if (r.value === 'card' && r.checked) $('#cardf').hidden = false; });
    $('#cn').oninput = e => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 '); };
    $('#ex').oninput = e => { let v = e.target.value.replace(/\D/g, '').slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2); e.target.value = v; };
    $('#cv').oninput = e => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4); };
    $('#cof').onsubmit = e => {
      e.preventDefault();
      const v = id => $(id).value.trim(), err = $('#coerr'); err.textContent = '';
      if (!v('#n') || !/^\S+@\S+\.\S+$/.test(v('#em')) || !v('#ad') || !v('#ci') || !/^\d{5}$/.test(v('#zi'))) { err.textContent = 'Please fill in your name, a valid email, address, city and a 5-digit ZIP.'; return; }
      const pm = $('[name=pm]:checked').value;
      if (pm === 'card') {
        const cn = v('#cn').replace(/\s/g, ''), ex = v('#ex');
        const [mm, yy] = ex.split('/').map(Number);
        if (cn.length < 15 || !/^\d{2}\/\d{2}$/.test(ex) || mm < 1 || mm > 12 || v('#cv').length < 3) { err.textContent = 'Card details look incomplete. Any test number works, e.g. 4242 4242 4242 4242, 12/29, 123.'; return; }
        // card fields are intentionally discarded — nothing about the card is stored
        $('#cn').value = ''; $('#ex').value = ''; $('#cv').value = '';
      }
      const ship = { name: v('#n'), email: v('#em'), addr: v('#ad'), city: v('#ci'), zip: v('#zi'), speed: d.speed };
      store.set('addr', ship);
      const now = Date.now(), rnd = () => String(Math.floor(1000 + Math.random() * 8999));
      const o = { ...d, id: 'o-' + now.toString(36), created: now, history: [now], status: 0, lines: lines(), total: total(), ship, pay: pm === 'card' ? 'Card (demo)' : 'Pay after approval', tracking: { in: `TW${rnd()} ${rnd()} ${rnd()}`, out: `TW${rnd()} ${rnd()} ${rnd()}` } };
      const orders = store.get('orders', []); orders.unshift(o); store.set('orders', orders);
      const th = store.get('threads', {}); th[d.artisan] = th[d.artisan] || { msgs: [] };
      th[d.artisan].msgs.push({ me: true, t: now, text: d.kind === 'buy' ? `Hi! I just ordered "${d.title}".` : `Hi! I just sent a remake request: ${d.title}.${d.notes ? ' Notes: ' + d.notes : ''}`, img: d.photo || undefined });
      store.set('threads', th);
      if (d.kind === 'remake') { store.del('draft'); store.del('wizard'); }
      location.href = 'orders.html#' + o.id;
    };
  };

  /* ---------- orders ---------- */
  P.orders = () => {
    const root = $('#olist');
    function label(o) {
      const a = artisanById(o.artisan); const toStudio = o.kind === 'remake' && o.status <= 2;
      const bars = Array.from({ length: 46 }, (_, i) => `<i style="width:${1 + ((i * 7 + o.id.length * 3) % 4)}px"></i>`).join('');
      modal(`<h2 style="font-size:28px">${toStudio ? 'Prepaid label' : 'Tracking'}</h2><p class="muted small">Demo label — print it or copy the tracking number.</p>
        <div class="label-sheet" id="lbl"><div class="big">THAW ${toStudio ? 'INBOUND' : 'RETURN'}</div>
        <div class="grid2"><div><b>FROM</b><br>${toStudio ? esc(o.ship.name) + '<br>' + esc(o.ship.addr) + '<br>' + esc(o.ship.city) + ' ' + esc(o.ship.zip) : esc(a.studio) + '<br>c/o THAW Studios<br>' + esc(a.city)}</div>
        <div><b>TO</b><br>${toStudio ? esc(a.studio) + '<br>c/o THAW Studios<br>' + esc(a.city) : esc(o.ship.name) + '<br>' + esc(o.ship.addr) + '<br>' + esc(o.ship.city) + ' ' + esc(o.ship.zip)}</div></div>
        <div class="bar">${bars}</div><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px"><b>${esc(toStudio ? o.tracking.in : o.tracking.out)}</b><span>Insured · ${esc(o.id.toUpperCase())}</span></div></div>
        <div class="oact"><button class="btn pop" data-print>Print</button><button class="btn" data-copy>Copy tracking number</button></div>`, (el) => {
        $('[data-print]', el).onclick = () => { try { window.print(); } catch (e) { toast('Printing is blocked in this preview — it works on the live site.'); } };
        $('[data-copy]', el).onclick = () => { const t = toStudio ? o.tracking.in : o.tracking.out; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('Tracking number copied'), () => toast(t)); };
      });
    }
    function draw() {
      const orders = store.get('orders', []), H = hash();
      if (!orders.length) { root.innerHTML = `<div class="empty"><h2>No remakes yet</h2><p style="margin:0 auto 14px">Your first coat is waiting in the closet.</p><a class="btn pop" href="remake.html">Remake my piece</a> <a class="btn" href="explore.html">Shop remade</a></div>`; return; }
      root.innerHTML = orders.map(o => {
        const a = artisanById(o.artisan), S = o.kind === 'buy' ? D.statusBuy : D.statusRemake, n = S.length, done = o.status >= n - 1;
        const fmt = t => new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        return `<article class="order ${H === o.id ? 'hl' : ''}" id="${esc(o.id)}">
          ${o.sample ? '<span class="sample">Sample order to show the flow</span>' : ''}
          <div class="ohead"><div class="tile ${tint(o.id)}">${o.photo && o.status < 4 ? `<img src="${o.photo}" alt="Your piece" style="border-radius:8px">` : `<img src="${IMG(o.status >= 4 || o.kind === 'buy' ? o.img : (o.before || o.img))}" alt="">`}</div>
            <div><h3 style="margin:0">${esc(o.title)}</h3><div class="by" style="margin-top:4px">${avatar(a)}<span>${esc(a.studio)} · ${o.kind === 'buy' ? 'Purchase' : 'Remake'} · ${esc(o.id.toUpperCase())} · ${money2(o.total)}</span></div></div>
            <span class="st">${done && o.approved ? 'Complete' : esc(S[o.status])}</span></div>
          <div class="track" style="--n:${n}"><div class="fill" style="width:calc(${(o.status / (n - 1)) * 100}% - ${(o.status / (n - 1)) * 100 / n}%)"></div>
            ${S.map((s, i) => `<div class="s ${i < o.status ? 'done' : i === o.status ? 'now' : ''}"><i>${i < o.status ? '✓' : i + 1}</i><span>${s}</span><small>${o.history[i] ? fmt(o.history[i]) : ''}</small></div>`).join('')}</div>
          ${o.kind === 'remake' && o.status === 0 ? `<p class="hand" style="font-size:18px">Waiting for ${esc(a.name.split(' ')[0])} to accept — usually within a day.</p>` : ''}
          ${o.kind === 'remake' && o.status === 1 ? `<p><b>Next:</b> print your prepaid label, pack your piece and drop it at any carrier point.</p>` : ''}
          ${o.kind === 'remake' && o.status === 3 ? `<p><b>${esc(a.name.split(' ')[0])} is working on it.</b> Progress photos arrive in your messages.</p>` : ''}
          ${done && !o.approved ? `<div class="box flat" style="margin-top:12px;background:var(--c2);color:#111326"><b>It's home!</b> Happy with it? Approving releases payment to ${esc(a.name.split(' ')[0])}.
            <div class="chips" style="margin:12px 0" role="radiogroup" aria-label="Rating">${[1, 2, 3, 4, 5].map(i => `<button class="chip" data-rate="${i}" data-o="${o.id}" aria-pressed="${(o.rating || 0) >= i}">★ ${i}</button>`).join('')}</div>
            <button class="btn pop sm" data-act="approve" data-o="${o.id}">Approve & release payment</button> <a class="btn sm" href="messages.html#${a.id}">Report a problem</a></div>` : ''}
          ${o.approved ? `<p><b>Approved</b> · you rated it ${'★'.repeat(o.rating || 5)}. Payment released. Thanks for giving it a second season.</p>` : ''}
          <div class="oact">
            ${o.kind === 'remake' && o.status >= 1 && o.status <= 2 ? `<button class="btn sm pop" data-act="label" data-o="${o.id}">${ICON.tag.replace('<svg', '<svg width="18"')} Shipping label</button>` : ''}
            ${o.kind === 'remake' && o.status === 1 ? `<button class="btn sm" data-act="shipped" data-o="${o.id}">I've dropped it off</button>` : ''}
            ${(o.kind === 'remake' ? o.status === 4 : o.status === 2) ? `<button class="btn sm pop" data-act="track" data-o="${o.id}">Track return</button>` : ''}
            <a class="btn sm" href="messages.html#${a.id}">${ICON.chat.replace('<svg', '<svg width="18"')} Message ${esc(a.name.split(' ')[0])}</a>
            ${o.status <= 1 ? `<button class="btn sm ghost" data-act="cancel" data-o="${o.id}">Cancel</button>` : ''}
            ${!done ? `<button class="btn sm ghost" data-act="next" data-o="${o.id}" title="Demo control">Advance status (demo)</button>` : ''}
          </div>
          <details style="margin-top:12px"><summary class="small" style="cursor:pointer;font-weight:700">Receipt & details</summary><div class="lines">${o.lines.map(([t, v]) => `<div><span>${esc(t)}</span><span>${money2(v)}</span></div>`).join('')}<div><b>Total</b><b>${money2(o.total)}</b></div>
            ${o.notes ? `<div><span>Notes: ${esc(o.notes)}</span></div>` : ''}<div><span>Return to: ${esc(o.ship.name)}, ${esc(o.ship.city)}</span></div>${o.pay ? `<div><span>Payment: ${esc(o.pay)} · held in escrow</span></div>` : ''}</div></details>
        </article>`;
      }).join('');
      $$('[data-act]', root).forEach(b => b.onclick = () => act(b.dataset.act, b.dataset.o));
      $$('[data-rate]', root).forEach(b => b.onclick = () => { update(b.dataset.o, o => o.rating = +b.dataset.rate); });
    }
    function update(id, fn) { const os = store.get('orders', []); const o = os.find(x => x.id === id); if (!o) return; fn(o); store.set('orders', os); draw(); return o; }
    function advance(o) { const n = (o.kind === 'buy' ? D.statusBuy : D.statusRemake).length; if (o.status < n - 1) { o.status++; o.history[o.status] = Date.now(); } }
    function act(k, id) {
      const os = store.get('orders', []), o = os.find(x => x.id === id), a = artisanById(o.artisan);
      if (k === 'label') return label(o);
      if (k === 'track') return label(o);
      if (k === 'shipped') { update(id, advance); toast('Nice. Tracking is live.'); }
      if (k === 'next') { update(id, advance); }
      if (k === 'approve') { update(id, x => { x.approved = true; x.rating = x.rating || 5; }); toast(`Payment released to ${a.name.split(' ')[0]}`); }
      if (k === 'cancel') confirmBox('Cancel this request? Nothing has been charged yet.', 'Cancel request', () => { store.set('orders', store.get('orders', []).filter(x => x.id !== id)); draw(); toast('Request cancelled'); header2(); });
      header2();
    }
    function header2() { const old = $('.top'); if (!old) return; $('.seasonbar').remove(); old.insertAdjacentHTML('beforebegin', '<div id="site-header"></div>'); old.remove(); header(); }
    draw();
    const H = hash(); if (H) { const el = document.getElementById(H); el && setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 200); }
    // simulate the artisan accepting a fresh request
    const fresh = store.get('orders', []).find(o => o.kind === 'remake' && o.status === 0);
    if (fresh) setTimeout(() => { const o = update(fresh.id, advance); if (o) { toast(`${artisanById(o.artisan).name.split(' ')[0]} accepted your request — label ready`); header2(); } }, 3500);
    const fb = store.get('orders', []).find(o => o.kind === 'buy' && o.status === 0);
    if (fb) setTimeout(() => { update(fb.id, advance); toast('Your piece is being packed'); }, 3500);
  };

  /* ---------- messages ---------- */
  P.messages = () => {
    let th = store.get('threads', {});
    let cur = hash();
    if (cur && D.artisans.some(a => a.id === cur) && !th[cur]) { th[cur] = { msgs: [] }; store.set('threads', th); }
    if (!th[cur]) cur = Object.keys(th)[0] || '';
    function list() {
      th = store.get('threads', {});
      const ids = Object.keys(th).sort((x, y) => (th[y].msgs.at(-1)?.t || 0) - (th[x].msgs.at(-1)?.t || 0));
      $('#threads').innerHTML = ids.map(id => { const a = artisanById(id), m = th[id].msgs.at(-1); return `<button data-t="${id}" aria-current="${id === cur}">${avatar(a, 'md')}<span><b>${esc(a.studio)}</b>${th[id].unread ? ' <span class="tag" style="background:var(--c3);color:#111326">new</span>' : ''}<small>${m ? esc((m.me ? 'You: ' : '') + (m.text || 'Photo')) : 'Say hello'}</small></span></button>`; }).join('') +
        `<div style="padding:14px"><label class="lab small" for="newt" style="font-weight:800">Start a chat</label><select id="newt" style="margin-top:6px"><option value="">Choose an artisan…</option>${D.artisans.filter(a => !th[a.id]).map(a => `<option value="${a.id}">${esc(a.studio)}</option>`).join('')}</select></div>`;
      $$('[data-t]').forEach(b => b.onclick = () => { cur = b.dataset.t; history.replaceState(null, '', '#' + cur); open(); });
      $('#newt').onchange = e => { if (!e.target.value) return; cur = e.target.value; th[cur] = { msgs: [] }; store.set('threads', th); history.replaceState(null, '', '#' + cur); open(); };
    }
    function open() {
      if (!cur) { $('#convo').innerHTML = '<div class="empty" style="margin:20px">Pick an artisan to start chatting.</div>'; list(); return; }
      th = store.get('threads', {}); th[cur].unread = false; store.set('threads', th);
      const a = artisanById(cur);
      $('#convo').innerHTML = `<header><div class="by" style="color:var(--ink)">${avatar(a, 'md')}<span><b>${esc(a.studio)}</b><br><span class="muted small">${esc(a.name)} · usually replies within a few hours</span></span></div><a class="btn sm" href="remake.html#${a.id}">Request a remake</a></header>
        <div class="msgs" id="msgs" aria-live="polite"></div>
        <form class="compose" id="cf"><label class="ico" title="Attach photo" aria-label="Attach photo">${ICON.camera}<input type="file" accept="image/*" class="sr" id="att"></label><input type="text" id="mt" placeholder="Write a message…" aria-label="Message" autocomplete="off"><button class="btn sm pop" type="submit" aria-label="Send">${ICON.send.replace('<svg', '<svg width="18"')}</button></form>`;
      paint(); list();
      $('#cf').onsubmit = e => { e.preventDefault(); const t = $('#mt').value.trim(); if (!t) return; send({ text: t }); $('#mt').value = ''; };
      $('#att').onchange = async e => { try { send({ text: '', img: await readPhoto(e.target.files[0], 360) }); } catch (er) { toast('Could not read that image'); } };
    }
    function paint() {
      const m = store.get('threads', {})[cur].msgs, box = $('#msgs');
      const fmt = t => new Date(t).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
      box.innerHTML = m.length ? m.map(x => `<div class="msg ${x.me ? 'me' : ''}">${esc(x.text)}${x.img ? `<img src="${x.img}" alt="Attached photo">` : ''}<time>${fmt(x.t)}</time></div>`).join('') : `<p class="hand" style="text-align:center;margin:auto">Say hi — ask about materials, timing or ideas.</p>`;
      box.scrollTop = box.scrollHeight;
    }
    function send(msg) {
      th = store.get('threads', {}); th[cur].msgs.push({ me: true, t: Date.now(), ...msg }); store.set('threads', th); paint(); list();
      const who = cur, box = $('#msgs');
      const typing = document.createElement('p'); typing.className = 'typing'; typing.textContent = artisanById(who).name.split(' ')[0] + ' is typing…'; box.append(typing); box.scrollTop = box.scrollHeight;
      setTimeout(() => {
        typing.remove();
        const t2 = store.get('threads', {}); const r = D.autoReplies[(t2[who].msgs.length) % D.autoReplies.length];
        t2[who].msgs.push({ me: false, t: Date.now(), text: r }); store.set('threads', t2);
        if (cur === who) paint(); list();
      }, 1600);
    }
    open();
  };

  /* ---------- artisan studio ---------- */
  P.studio = () => {
    const u = store.get('user', null);
    if (!u || u.role !== 'artisan') $('#who').innerHTML = `<div class="box flat" style="background:var(--c4);color:#111326;margin-bottom:24px"><b>You're previewing the artisan side.</b> <a href="login.html#artisan">Sign in as an artisan</a> to put your name on it — everything here works either way.</div>`;
    const tabs = ['overview', 'requests', 'listings', 'new', 'profile'];
    let tab = tabs.includes(hash()) ? hash() : 'overview';
    const T = { overview: 'Overview', requests: 'Requests', listings: 'My listings', new: 'New listing', profile: 'Studio profile' };
    const nav = () => { $('#stabs').innerHTML = tabs.map(t => `<button role="tab" aria-selected="${t === tab}" data-tab="${t}">${T[t]}${t === 'requests' ? ` (${store.get('requests', []).filter(r => r.status === 'new').length})` : ''}</button>`).join(''); $$('#stabs button').forEach(b => b.onclick = () => { tab = b.dataset.tab; history.replaceState(null, '', '#' + tab); draw(); }); };
    let editing = null;
    function draw() {
      nav();
      const me = myStudio(), reqs = store.get('requests', []), mine = store.get('myListings', []), B = $('#sbody');
      $('#stitle').textContent = me.studio;
      if (tab === 'overview') {
        const active = reqs.filter(r => r.status === 'active'), earned = reqs.filter(r => r.status === 'done').reduce((s, r) => s + (r.quote || r.budget), 0);
        B.innerHTML = `<div class="stats"><div class="stat"><span class="muted small">New requests</span><b>${reqs.filter(r => r.status === 'new').length}</b></div><div class="stat"><span class="muted small">In the studio</span><b>${active.length}</b></div><div class="stat"><span class="muted small">Live listings</span><b>${mine.length}</b></div><div class="stat"><span class="muted small">Paid out (demo)</span><b>${money(earned)}</b></div></div>
          <div class="split" style="align-items:start"><div class="box flat"><h3>What's next</h3>${reqs.filter(r => r.status !== 'done' && r.status !== 'declined').map(r => `<p style="margin:0 0 10px"><b>${esc(r.from)}</b> · ${esc(r.item)} → ${esc(r.want)} <span class="tag">${r.status === 'new' ? 'needs reply' : r.status}</span></p>`).join('') || '<p class="muted">All caught up.</p>'}<button class="btn sm pop" data-go="requests">Open requests</button></div>
          <div class="box flat"><h3>Grow your studio</h3><p>Ready-made pieces sell between commissions. List the offcut tote you made last week.</p><button class="btn sm pop" data-go="new">List a piece</button></div></div>`;
      }
      if (tab === 'requests') {
        B.innerHTML = `<p class="sample">Sample requests from fictional owners</p>` + (reqs.length ? reqs.map(r => `<div class="req"><div class="tile ${tint(r.id)}"><img src="${IMG(r.img)}" alt=""></div>
          <div><b>${esc(r.item)} → ${esc(r.want)}</b><div class="muted small">${esc(r.from)} · budget ${money(r.budget)}${r.quote ? ` · your quote ${money(r.quote)}` : ''}</div><p class="small" style="margin:6px 0 0">"${esc(r.note)}"</p></div>
          <div class="acts">${r.status === 'new' ? `<button class="btn sm pop" data-acc="${r.id}">Accept & quote</button><button class="btn sm ghost" data-dec="${r.id}">Decline</button>` : r.status === 'active' ? `<button class="btn sm pop" data-done="${r.id}">Mark shipped back</button>` : `<span class="st">${r.status === 'done' ? 'Shipped back · paid' : 'Declined'}</span>`}</div></div>`).join('') : '<div class="empty">No requests yet.</div>');
        $$('[data-acc]', B).forEach(b => b.onclick = () => { const r = reqs.find(x => x.id === b.dataset.acc);
          modal(`<h2 style="font-size:28px">Quote for ${esc(r.from)}</h2><p>${esc(r.item)} → ${esc(r.want)}. Their budget is ${money(r.budget)}.</p><div class="field"><label for="qv">Your price (USD)</label><input id="qv" type="number" min="10" step="5" value="${r.budget}"></div><div class="field"><label for="qd">Turnaround (days)</label><input id="qd" type="number" min="1" value="10"></div><button class="btn pop" data-ok>Send quote & accept</button>`,
            (el, close) => $('[data-ok]', el).onclick = () => { const q = +$('#qv', el).value; if (!(q >= 10)) { toast('Enter a price of at least $10'); return; } r.quote = q; r.status = 'active'; store.set('requests', reqs); close(); draw(); toast(`Accepted — ${r.from} gets a prepaid label`); }); });
        $$('[data-dec]', B).forEach(b => b.onclick = () => confirmBox('Decline this request? The owner will be matched with another artisan.', 'Decline', () => { reqs.find(x => x.id === b.dataset.dec).status = 'declined'; store.set('requests', reqs); draw(); }));
        $$('[data-done]', B).forEach(b => b.onclick = () => { reqs.find(x => x.id === b.dataset.done).status = 'done'; store.set('requests', reqs); draw(); toast('Marked shipped — payout releases when they approve'); });
      }
      if (tab === 'listings') {
        B.innerHTML = mine.length ? `<div class="grid">${mine.map(l => `<div class="card"><a href="item.html#${l.id}" class="tile ${tint(l.id)}" style="text-decoration:none"><img src="${IMG(l.img)}" alt="${esc(l.title)}"></a><div class="meta"><div><h3>${esc(l.title)}</h3><span class="muted small">${l.kind === 'service' ? 'Remake service' : 'Ready-made'} · ${esc(l.cat)}</span></div><div class="price">${money(l.price)}</div></div><div class="oact" style="margin:0"><button class="btn sm" data-edit="${l.id}">Edit</button><button class="btn sm ghost" data-del="${l.id}">Delete</button></div></div>`).join('')}</div>`
          : `<div class="empty"><h3>No listings yet</h3><p style="margin:0 auto 14px">Your pieces show up in Explore the moment you publish.</p><button class="btn pop" data-go="new">List your first piece</button></div>`;
        $$('[data-edit]', B).forEach(b => b.onclick = () => { editing = b.dataset.edit; tab = 'new'; draw(); });
        $$('[data-del]', B).forEach(b => b.onclick = () => confirmBox('Delete this listing? It disappears from Explore.', 'Delete listing', () => { store.set('myListings', mine.filter(x => x.id !== b.dataset.del)); draw(); toast('Listing deleted'); }));
      }
      if (tab === 'new') {
        const e = mine.find(x => x.id === editing) || { kind: 'piece', title: '', cat: 'Apparel', from: 'puffer', seasons: [getSeason()], price: 60, desc: '', img: '', size: '', fromLabel: '' };
        B.innerHTML = `<form class="wiz" id="lf" novalidate><div class="box flat">
          <h2 style="font-size:30px">${editing ? 'Edit listing' : 'List a piece'}</h2>
          <div class="field"><span class="lab">Type</span><div class="radio" style="grid-template-columns:1fr 1fr"><label><input type="radio" name="k" value="piece" ${e.kind === 'piece' ? 'checked' : ''}> Ready-made piece</label><label><input type="radio" name="k" value="service" ${e.kind === 'service' ? 'checked' : ''}> Remake service</label></div></div>
          <div class="field"><label for="lt">Title</label><input id="lt" type="text" maxlength="60" required value="${esc(e.title)}" placeholder="Puffer-sleeve mittens"></div>
          <div class="two"><div class="field"><label for="lc">Category</label><select id="lc">${['Apparel', 'Accessories', 'Home', 'Art'].map(c => `<option ${e.cat === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
          <div class="field"><label for="lfr">Made from</label><select id="lfr">${D.sources.map(s => `<option value="${s.id}" ${e.from === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select></div></div>
          <div class="two"><div class="field"><label for="lp">Price (USD)</label><input id="lp" type="number" min="5" step="1" value="${e.price}"></div><div class="field"><label for="ls">Size / dimensions</label><input id="ls" type="text" value="${esc(e.size || '')}" placeholder="M, or 16 × 18 in"></div></div>
          <div class="field"><span class="lab">Best in</span><div class="chips">${SEASONS.map(s => `<label class="chip"><input type="checkbox" value="${s}" ${e.seasons.includes(s) ? 'checked' : ''} data-se style="accent-color:var(--c3)"> ${D.seasons[s].name}</label>`).join('')}</div></div>
          <div class="field"><label for="ld">Description</label><textarea id="ld" placeholder="What was it, what did you do, how should it be cared for?">${esc(e.desc)}</textarea></div>
          <p class="err" id="lerr" role="alert"></p>
          <div class="oact"><button class="btn pop" type="submit">${editing ? 'Save changes' : 'Publish to Explore'}</button>${editing ? '<button class="btn ghost" type="button" id="cancelEdit">Cancel</button>' : ''}</div></div>
          <aside class="summary"><div class="box"><h3>Photo</h3><div class="tile t2" id="lprev" style="aspect-ratio:1">${e.img ? `<img src="${IMG(e.img)}" alt="">` : '<span class="hand" style="color:#111326">your photo here</span>'}</div>
          <label class="btn sm" style="margin-top:14px;cursor:pointer">${ICON.camera.replace('<svg', '<svg width="18"')} Upload photo<input type="file" accept="image/*" id="lph" class="sr"></label>
          <p class="hint" style="margin-top:10px">No photo handy? Pick a sample: </p><div class="chips">${['remade-pink-tote', 'remade-mustard-pillow', 'vest-plum', 'hat-pompom'].map(s => `<button type="button" class="chip" data-sm="${s}"><img src="${IMG(s)}" alt="" style="width:26px;height:26px;object-fit:contain"></button>`).join('')}</div></div></aside></form>`;
        let img = e.img;
        const setImg = v => { img = v; $('#lprev').innerHTML = `<img src="${IMG(v)}" alt="">`; };
        $('#lph').onchange = async ev => { try { setImg(await readPhoto(ev.target.files[0], 520)); } catch (er) { toast('Could not read that image'); } };
        $$('[data-sm]', B).forEach(b => b.onclick = () => setImg(b.dataset.sm));
        $('#cancelEdit') && ($('#cancelEdit').onclick = () => { editing = null; tab = 'listings'; draw(); });
        $('#lf').onsubmit = ev => {
          ev.preventDefault();
          const t = $('#lt').value.trim(), p = +$('#lp').value, se = $$('[data-se]:checked').map(x => x.value);
          if (!t || !(p >= 5) || !img || !se.length) { $('#lerr').textContent = 'Add a title, a price of at least $5, a photo and at least one season.'; return; }
          const kind = $('[name=k]:checked').value, from = $('#lfr').value;
          const rec = { id: editing || 'm-' + Date.now().toString(36), kind, outcome: kind === 'service' ? 'surprise' : undefined, title: t, cat: $('#lc').value, from, fromLabel: sourceById(from).name, seasons: se, price: p, size: $('#ls').value.trim(), desc: $('#ld').value.trim() || 'Remade by hand.', img, before: null };
          const list = store.get('myListings', []); const i = list.findIndex(x => x.id === rec.id);
          if (i >= 0) list[i] = rec; else list.unshift(rec);
          store.set('myListings', list); toast(editing ? 'Listing updated' : 'Published — it\'s live in Explore'); editing = null; tab = 'listings'; draw();
        };
      }
      if (tab === 'profile') {
        const s = store.get('studio', {}) || {};
        B.innerHTML = `<form class="box flat" id="pf" style="max-width:720px"><h2 style="font-size:30px">Studio profile</h2>
          <div class="two"><div class="field"><label for="pn">Studio name</label><input id="pn" type="text" value="${esc(s.name || '')}" placeholder="Your Studio"></div><div class="field"><label for="po">Your name</label><input id="po" type="text" value="${esc(s.owner || (u && u.name) || '')}"></div></div>
          <div class="two"><div class="field"><label for="pc">City</label><input id="pc" type="text" value="${esc(s.city || '')}" placeholder="Queens, NY"></div><div class="field"><label for="pd">Typical turnaround</label><input id="pd" type="text" value="${esc(s.days || '7–10')}"></div></div>
          <div class="field"><span class="lab">Materials you take</span><div class="chips">${D.sources.map(x => `<label class="chip"><input type="checkbox" value="${x.id}" data-tk ${(s.takes || ['puffer', 'denim']).includes(x.id) ? 'checked' : ''} style="accent-color:var(--c3)"> ${esc(x.name)}</label>`).join('')}</div></div>
          <div class="field"><label for="pb">Bio</label><textarea id="pb">${esc(s.bio || '')}</textarea></div><button class="btn pop" type="submit">Save profile</button></form>`;
        $('#pf').onsubmit = ev => { ev.preventDefault(); store.set('studio', { name: $('#pn').value.trim(), owner: $('#po').value.trim(), city: $('#pc').value.trim(), days: $('#pd').value.trim(), bio: $('#pb').value.trim(), takes: $$('[data-tk]:checked').map(x => x.value) }); toast('Profile saved'); draw(); };
      }
      $$('[data-go]', B).forEach(b => b.onclick = () => { tab = b.dataset.go; history.replaceState(null, '', '#' + tab); draw(); });
    }
    draw();
    window.addEventListener('hashchange', () => { if (tabs.includes(hash())) { tab = hash(); draw(); } });
  };

  /* ---------- seasons ---------- */
  P.seasons = () => {
    const wheel = () => {
      const cur = getSeason();
      $('#wheel').innerHTML = SEASONS.map(s => { const S = D.seasons[s]; return `<div style="background:${s === cur ? 'var(--c3)' : 'var(--c2)'}"><span class="mo">${S.months}</span><h3>${S.verb}</h3><img src="${IMG(S.img)}" alt=""><p style="margin:0">${esc(S.line)}</p><button class="btn sm" data-ss="${s}">${s === cur ? 'Current theme' : 'Switch to ' + S.name.toLowerCase()}</button></div>`; }).join('');
      $$('[data-ss]').forEach(b => b.onclick = () => setSeason(b.dataset.ss));
      const S = D.seasons[cur];
      $('#drop-h').textContent = S.drop; $('#drop-p').textContent = S.line;
      $('#drop').innerHTML = allListings().filter(l => l.seasons.includes(cur)).slice(0, 8).map(card).join(''); bindHearts($('#drop'));
      $('#maps').innerHTML = D.outcomes.filter(o => o.seasons.includes(cur) && o.id !== 'surprise').map(o => `<div class="svc"><img src="${IMG(o.img)}" alt=""><div><b>${esc(o.name)}</b><div class="muted small">From ${o.from.map(f => sourceById(f).name.toLowerCase()).slice(0, 4).join(', ')}</div></div><a class="btn sm pop" href="remake.html">Start</a></div>`).join('');
    };
    wheel(); document.addEventListener('season', wheel);
    const r = store.get('reminder', null);
    if (r) $('#remind-out').textContent = `Reminder set for ${r.month}. We'll nudge you to send your ${r.item.toLowerCase()} in.`;
    $('#remind').onsubmit = e => { e.preventDefault(); const v = { month: $('#rm').value, item: $('#ri').value }; store.set('reminder', v); $('#remind-out').textContent = `Reminder set for ${v.month}. We'll nudge you to send your ${v.item.toLowerCase()} in. (Demo — no emails are sent.)`; toast('Thaw reminder saved'); };
  };

  /* ---------- login ---------- */
  P.login = () => {
    const u = store.get('user', null);
    let role = hash() === 'artisan' ? 'artisan' : 'owner';
    const F = $('#auth');
    if (u) {
      F.innerHTML = `<h1 style="font-size:44px">Hi, ${esc(u.name.split(' ')[0])}</h1><p>Signed in as ${u.role === 'artisan' ? 'an artisan' : 'a closet owner'} · ${esc(u.email)}</p>
        <div style="display:grid;gap:12px;margin-top:20px"><a class="btn pop" href="${u.role === 'artisan' ? 'studio.html' : 'orders.html'}">${u.role === 'artisan' ? 'Go to my studio' : 'My remakes'}</a>
        <button class="btn" id="swap">Switch to ${u.role === 'artisan' ? 'owner' : 'artisan'} view</button><button class="btn ghost" id="out">Sign out</button></div>`;
      $('#swap').onclick = () => { u.role = u.role === 'artisan' ? 'owner' : 'artisan'; store.set('user', u); toast('Switched'); location.href = u.role === 'artisan' ? 'studio.html' : 'orders.html'; };
      $('#out').onclick = () => { store.del('user'); toast('Signed out'); location.reload(); };
      return;
    }
    const draw = () => {
      F.innerHTML = `<h1 style="font-size:44px">Join THAW</h1><p class="muted">Demo sign-in: nothing leaves your browser, and the password isn't stored.</p>
      <div class="role" role="group" aria-label="I am"><button type="button" data-r="owner" aria-pressed="${role === 'owner'}"><b>I have clothes</b><br><span class="small">Send pieces, buy remade</span></button><button type="button" data-r="artisan" aria-pressed="${role === 'artisan'}"><b>I'm an artisan</b><br><span class="small">Take commissions, list work</span></button></div>
      <form id="lf" novalidate><div class="field"><label for="ln">Name</label><input id="ln" type="text" autocomplete="name" required></div><div class="field"><label for="le">Email</label><input id="le" type="email" autocomplete="email" required></div>
      <div class="field"><label for="lpw">Password</label><input id="lpw" type="password" autocomplete="new-password" minlength="6" required></div><p class="err" id="lerr" role="alert"></p>
      <button class="btn pop" style="width:100%" type="submit">${role === 'artisan' ? 'Open my studio' : 'Start remaking'}</button></form>`;
      $$('[data-r]').forEach(b => b.onclick = () => { role = b.dataset.r; draw(); });
      $('#lf').onsubmit = e => { e.preventDefault(); const n = $('#ln').value.trim(), em = $('#le').value.trim();
        if (!n || !/^\S+@\S+\.\S+$/.test(em) || $('#lpw').value.length < 6) { $('#lerr').textContent = 'Add your name, a valid email and a password of 6+ characters.'; return; }
        store.set('user', { name: n, email: em, role }); if (role === 'artisan' && !store.get('studio', null)) store.set('studio', { owner: n, name: n.split(' ')[0] + "'s Studio", takes: ['puffer', 'denim'] });
        location.href = role === 'artisan' ? 'studio.html' : 'remake.html'; };
    };
    draw();
  };

  P.about = () => {
    if (hash() === 'faq') { const f = $('#faq'); f && f.scrollIntoView(); }
  };

  /* ---------- boot ---------- */
  header(); footer();
  try { (P[page] || (() => {}))(); } catch (e) { console.error(e); }
  if (['remake', 'orders', 'checkout', 'messages', 'login'].includes(page)) window.addEventListener('hashchange', () => location.reload());
  particles.start();
  addEventListener('resize', () => particles.restart());
  window.THAW = { store, setSeason };
})();
