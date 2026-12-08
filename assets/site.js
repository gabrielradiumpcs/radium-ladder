/* Ladder (R7 concept): shared helpers, tiers, header, footer, search, cart, saved list, theme and in-app prompt.
   Plain JS, no libraries. Ship dates and pricing follow Flagship's helpers (live lead times, live upgrade prices). */
(function () {
  'use strict';
  var D = window.RD_DATA, doc = document, root = doc.documentElement;
  var L = window.L = { D: D };
  var $ = L.$ = function (s, el) { return (el || doc).querySelector(s); };
  var $$ = L.$$ = function (s, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(s)); };
  var esc = L.esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fmt = L.fmt = function (n) { return '$' + Math.round(n).toLocaleString('en-AU'); };
  L.param = function (k) { return new URLSearchParams(location.search).get(k); };
  L.store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- icons (functional only) ---------- */
  var IC = {
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>',
    moon: '<path d="M19.5 14.6A7.8 7.8 0 0 1 9.4 4.5a7.8 7.8 0 1 0 10.1 10.1z"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
    bag: '<path d="M5 8.5h14l-1.1 11.5H6.1L5 8.5z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    chev: '<path d="M6 9.5l6 6 6-6"/>',
    arrow: '<path d="M5 12h13.5M13 6.5l5.5 5.5-5.5 5.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>'
  };
  var icon = L.icon = function (n, cls) { return '<svg class="' + (cls || 'ic') + '" viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + '</svg>'; };
  L.stars = function (n) {
    var h = '';
    for (var i = 0; i < 5; i++) h += '<path transform="translate(' + (i * 18) + ' 0)" d="M8 1l2.1 4.5 4.9.6-3.6 3.4.9 4.9L8 12 3.7 14.4l.9-4.9L1 6.1l4.9-.6z"' + (i < Math.round(n) ? '' : ' opacity=".3"') + '/>';
    return '<svg class="stars" viewBox="0 0 88 16" role="img" aria-label="' + n + ' out of 5 stars">' + h + '</svg>';
  };

  /* ---------- the ladder: tiers from the plain-label rule ---------- */
  L.TIERS = [
    { k: '1080', name: 'Starter', line: 'Smooth 1080p gaming', res: '1080p', lv: 1 },
    { k: '1440', name: 'Enthusiast', line: 'Smooth 1440p gaming', res: '1440p', lv: 2 },
    { k: '2160', name: 'Pro', line: '4K gaming', res: '4K', lv: 3 }
  ];
  L.tier = function (k) { return L.TIERS.filter(function (t) { return t.k === String(k); })[0] || null; };
  /* rising steps: lv bars filled out of `of`. 'w' = the work rung (level bars) */
  L.glyph = function (lv, of) {
    of = of || 3;
    var s = '', w = of * 7 - 3;
    for (var i = 0; i < of; i++) {
      var bh = lv === 'w' ? 12 : Math.round(6 + i * 12 / (of - 1));
      s += '<rect x="' + (i * 7) + '" y="' + (18 - bh) + '" width="4" height="' + bh + '"' + (lv === 'w' || i < lv ? '' : ' class="off"') + '/>';
    }
    return '<svg class="gl" viewBox="0 0 ' + w + ' 18" width="' + w + '" height="18" aria-hidden="true">' + s + '</svg>';
  };
  function med(a) { a = a.slice().sort(function (x, y) { return x - y; }); var n = a.length; return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2; }
  var USE_SHORT = { office: 'Office work', cad: 'CAD work', ai: 'AI and data', video: 'Video editing' };
  var USE_TAB = { office: 'Office', cad: 'CAD', ai: 'AI', video: 'Video' };
  var byPrice = function (a, b) { return a.price - b.price || (a.name < b.name ? -1 : 1); };
  D.products.forEach(function (p) {
    if (p.type === 'w') { p.label = USE_SHORT[p.use]; return; }
    var ks = Object.keys(p.fps), m = function (i) { return med(ks.map(function (k) { return p.fps[k][i]; })); };
    p.tk = m(2) >= 60 ? '2160' : m(1) >= 90 ? '1440' : '1080';
    p.label = L.tier(p.tk).line;
  });
  L.gaming = D.products.filter(function (p) { return p.type !== 'w'; }).sort(byPrice);
  L.ws = D.products.filter(function (p) { return p.type === 'w'; }).sort(byPrice);
  L.gear = D.gear.slice().sort(byPrice);
  L.inTier = function (k) { return L.gaming.filter(function (p) { return p.tk === String(k); }); };
  /* workstation uses, laddered by their starting price */
  L.USES = Object.keys(D.uses).map(function (k, i) {
    var list = L.ws.filter(function (p) { return p.use === k; });
    return { k: k, name: D.uses[k].name, apps: D.uses[k].apps, tab: USE_TAB[k], short: USE_SHORT[k], list: list, from: list[0].price };
  }).sort(function (a, b) { return a.from - b.from; });
  L.USES.forEach(function (u, i) { u.lv = i + 1; });
  L.use = function (k) { return L.USES.filter(function (u) { return u.k === k; })[0] || null; };
  L.CATS = D.gearCats.map(function (c) { return { k: c[0], name: c[1], list: L.gear.filter(function (x) { return x.cat === c[0]; }) }; });
  L.cat = function (k) { return L.CATS.filter(function (c) { return c.k === k; })[0] || null; };
  L.find = function (id) {
    for (var i = 0; i < D.products.length; i++) if (D.products[i].id === id) return D.products[i];
    for (var j = 0; j < D.gear.length; j++) if (D.gear[j].id === id) return D.gear[j];
    return null;
  };
  /* graphics card as shown on cards and titles (the generation name stays in Full specs) */
  L.gpu = function (p) { return String(p.gpu || '').replace(' Blackwell', ''); };
  L.url = function (p) { return 'product.html?id=' + encodeURIComponent(p.id); };
  L.mark = function (p) { return p.type === 'w' ? L.glyph(L.use(p.use).lv, 4) : L.glyph(L.tier(p.tk).lv); };

  /* ---------- photos: PC listing shots are square photos (fill the well); accessories are cut-outs (sit whole) ---------- */
  L.pic = function (p, w, o) {
    o = o || {};
    var alt = o.alt === undefined ? p.name : o.alt, load = o.eager ? ' fetchpriority="high"' : ' loading="lazy"';
    if (p.ph && p.ph.length) return '<img class="' + (o.cover || p.type !== 'g' ? 'cv' : 'ct') + '" src="' + p.ph[o.i || 0] + '?width=' + (w || 400) + '" alt="' + esc(alt) + '"' + load + ' decoding="async">';
    var s = p.img, st = 'object-position:' + (s.p || '50% 50%') + (s.z ? ';transform:scale(' + s.z + ');transform-origin:' + (s.o || '50% 50%') : '');
    return '<img class="cv" src="img/' + s.f + '" alt="' + esc(o.alt === undefined ? s.alt : o.alt) + '"' + load + ' decoding="async" style="' + st + '">';
  };

  /* ---------- dispatch dates (Radium's lead times, always "usually") ---------- */
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function addBiz(d, n) { d = new Date(d); while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) n--; } return d; }
  function ds(d) { return d.getDate() + ' ' + MON[d.getMonth()]; }
  L.ship = function (p) {
    var now = new Date(), hi = 8;
    if (p.ship === 'rts') return { rts: true, text: 'Ready to ship, usually out ' + ds(addBiz(now, now.getHours() < 12 && now.getDay() % 6 ? 1 : 2)) };
    if (p.ship === 'acc') hi = 3;
    if (p.ship === 'mon') hi = 5;
    return { rts: false, text: 'Usually ships by ' + ds(addBiz(now, hi)) };
  };
  L.isPC = function (p) { return p && p.type !== 'g'; };

  /* ---------- options: two groups at most, live prices from the store ---------- */
  L.groups = function (p) {
    if (!L.isPC(p)) return [];
    return [
      { k: 'win', label: 'Windows', opts: D.up.win.map(function (o) { return { v: o.v, label: o.v === 'none' ? 'Not included' : o.label.replace('Windows 11 ', ''), full: o.label, add: o.add }; }) },
      { k: 'sto', label: 'Storage', opts: D.up.sto.map(function (o) { return { v: o.v, label: o.label, full: o.label + ' SSD', add: o.add }; }) }
    ];
  };
  L.defaults = function (p) { return L.isPC(p) ? { win: 'none', sto: p.sto } : {}; };
  L.opt = function (g, v) { for (var i = 0; i < g.opts.length; i++) if (String(g.opts[i].v) === String(v)) return g.opts[i]; return g.opts[0]; };
  L.price = function (p, sel) { var t = p.price; L.groups(p).forEach(function (g) { t += L.opt(g, (sel || {})[g.k]).add; }); return t; };
  L.chosen = function (p, sel) { return L.groups(p).map(function (g) { var o = L.opt(g, (sel || {})[g.k]); return g.k === 'win' && o.v === 'none' ? 'No Windows' : o.full; }); };

  /* ---------- cards ---------- */
  L.card = function (p, o) {
    o = o || {};
    var pc = L.isPC(p), sh = L.ship(p);
    var body = '<span class="card-ph">' + L.pic(p, 400, { alt: '' }) + '</span><span class="card-tx">' +
      '<span class="card-n">' + esc(p.short || p.name) + '</span>' +
      (pc ? '<span class="card-l">' + esc(p.label) + '</span><span class="card-g">' + esc(L.gpu(p)) + '</span>' : '<span class="card-g">' + esc(p.spec) + '</span>') +
      '<span class="card-p">' + fmt(p.price) + '</span><span class="card-s' + (sh.rts ? ' rts' : '') + '">' + sh.text + '</span></span>';
    if (pc) return '<a class="card" href="' + L.url(p) + '">' + body + '</a>';
    return '<div class="card gear"><a class="card-a" href="' + L.url(p) + '">' + body + '</a><button class="btn ln sm" type="button" data-quick="' + p.id + '" aria-label="Add ' + esc(p.short) + ' to cart">' + icon('plus') + 'Add</button></div>';
  };

  /* ---------- trust facts (true, dated) ---------- */
  var G = D.google;
  L.rating = function (long) {
    return '<a class="grt" href="' + G.url + '" target="_blank" rel="noopener">' + L.stars(G.rating) + '<span><b>' + G.rating + '</b> on Google' + (long ? ', ' + G.count + ' reviews' : '') + '</span><span class="mut">' + G.read + '</span></a>';
  };

  /* ---------- cart and saved (this browser only) ---------- */
  var cart = L.store.get('rd-cart-ladder', []);
  cart = (Array.isArray(cart) ? cart : []).filter(function (l) { return l && L.find(l.pid); });
  function saveCart() { L.store.set('rd-cart-ladder', cart); renderCart(); }
  L.cart = {
    lines: function () { return cart; },
    add: function (pid, sel) { cart.push({ id: 'l' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), pid: pid, sel: sel || {} }); saveCart(); },
    remove: function (id) { cart = cart.filter(function (l) { return l.id !== id; }); saveCart(); },
    total: function () { return cart.reduce(function (s, l) { return s + L.price(L.find(l.pid), l.sel); }, 0); }
  };
  var saved = L.store.get('rd-saved-ladder', []);
  saved = (Array.isArray(saved) ? saved : []).filter(function (id) { return L.find(id); });
  L.saved = {
    has: function (id) { return saved.indexOf(id) > -1; },
    toggle: function (id) { if (L.saved.has(id)) saved = saved.filter(function (x) { return x !== id; }); else saved.unshift(id); L.store.set('rd-saved-ladder', saved); renderSaved(); return L.saved.has(id); },
    list: function () { return saved; }
  };

  /* ---------- header, sheets, footer ---------- */
  var page = doc.body.getAttribute('data-page') || '';
  var NAV = [['gaming', 'gaming-pcs.html', 'Gaming PCs'], ['ws', 'workstations.html', 'Workstations'], ['acc', 'accessories.html', 'Accessories']];
  function logo(t) { return 'logo/radium-lockup-' + (t === 'dark' ? 'light' : 'dark') + '-ink.png'; }
  var th = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  var top = '<a class="skip" href="#main">Skip to content</a>' +
    '<div class="inapp" id="inapp" hidden><div class="wrap inapp-in"><p>For a faster checkout, open this page in your browser</p><button class="btn ink sm" type="button" id="copylink">Copy link</button><button class="ib" type="button" id="inappx" aria-label="Dismiss">' + icon('close') + '</button></div></div>' +
    '<header class="hd"><div class="wrap hd-in">' +
    '<a class="logo" href="index.html"><img src="' + logo(th) + '" alt="Radium PCs home" width="84" height="32" data-logo></a>' +
    '<nav class="nav" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[1] + '"' + (page === n[0] ? ' aria-current="page"' : '') + '>' + n[2] + '</a>'; }).join('') + '</nav>' +
    '<button class="ib hd-s" type="button" data-open="search" aria-label="Search">' + icon('search') + '<span>Search PCs and accessories</span></button>' +
    '<button class="ib" type="button" data-mode-toggle>' + icon('moon', 'ic i-moon') + icon('sun', 'ic i-sun') + '</button>' +
    '<button class="ib" type="button" data-open="saved" aria-label="Saved">' + icon('heart') + '<span class="cnt" data-cnt="saved" hidden></span></button>' +
    '<button class="ib" type="button" data-open="cart" aria-label="Cart">' + icon('bag') + '<span class="cnt" data-cnt="cart" hidden></span></button>' +
    '</div></header>';
  var sheets =
    '<dialog class="sheet sr-sh" id="search" aria-label="Search"><div class="sh-in"><form class="sbox" role="search" id="sform"><label class="sr" for="q">Search</label>' + icon('search') +
    '<input id="q" type="search" autocomplete="off" placeholder="Try small, white or 5060" enterkeyhint="search"><button class="ib" type="button" data-close aria-label="Close search">' + icon('close') + '</button></form>' +
    '<div class="sres" id="sres" aria-live="polite"></div></div></dialog>' +
    '<dialog class="sheet dr" id="cart" aria-labelledby="cart-h"><div class="dr-h"><h2 id="cart-h">Cart</h2><button class="ib" type="button" data-close aria-label="Close cart">' + icon('close') + '</button></div><div class="dr-b" id="cartb"></div></dialog>' +
    '<dialog class="sheet dr" id="saved" aria-labelledby="sv-h"><div class="dr-h"><h2 id="sv-h">Saved</h2><button class="ib" type="button" data-close aria-label="Close saved list">' + icon('close') + '</button></div><div class="dr-b" id="savedb"></div></dialog>';
  var topEl = $('#top');
  if (topEl) topEl.outerHTML = top;
  doc.body.insertAdjacentHTML('beforeend', sheets);
  var foot = $('#foot');
  if (foot) foot.outerHTML = '<footer class="ft"><div class="wrap ft-in">' +
    '<div class="ft-a"><img src="' + logo(th) + '" alt="Radium PCs" width="84" height="32" data-logo><p>207 Hyde St, Yarraville VIC 3013</p><p><a href="tel:1300935884">1300 935 884</a></p><p><a href="mailto:sales@radiumpcs.com.au">sales@radiumpcs.com.au</a></p></div>' +
    '<nav class="ft-n" aria-label="Footer">' + NAV.map(function (n) { return '<a href="' + n[1] + '">' + n[2] + '</a>'; }).join('') + '<button type="button" data-open="saved">Saved</button></nav>' +
    '<p class="ft-p">Design preview, orders switched off</p></div></footer>';

  /* theme: set before paint in the head; here only the toggle and the logo */
  function syncTheme() {
    var dark = root.getAttribute('data-theme') === 'dark';
    $$('[data-mode-toggle]').forEach(function (b) { b.setAttribute('aria-pressed', String(dark)); b.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode'); });
    $$('[data-logo]').forEach(function (i) { i.src = logo(dark ? 'dark' : 'light'); });
  }
  syncTheme();
  doc.addEventListener('click', function (e) {
    var t = e.target.closest('[data-mode-toggle]');
    if (!t) return;
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('rd-theme', next); } catch (er) {}
    syncTheme();
  });

  /* in-app browsers: a slim prompt to open the real browser */
  (function () {
    var ua = navigator.userAgent || '', bar = $('#inapp');
    var inapp = /Instagram|FBAN|FBAV|; wv\)/.test(ua) || L.param('inapp') === '1';
    var gone = false; try { gone = sessionStorage.getItem('rd-inapp-x') === '1'; } catch (e) {}
    if (!bar || !inapp || gone) return;
    bar.hidden = false;
    $('#inappx').addEventListener('click', function () { bar.hidden = true; try { sessionStorage.setItem('rd-inapp-x', '1'); } catch (e) {} });
    $('#copylink').addEventListener('click', function () {
      var u = new URL(location.href); u.searchParams.delete('inapp');
      var b = this, done = function () { b.textContent = 'Copied'; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u.href).then(done, function () { prompt('Copy this link', u.href); });
      else { prompt('Copy this link', u.href); }
    });
  })();

  /* sheets: native dialogs (focus trap, Esc), closed by the backdrop or a close button */
  L.open = function (id) {
    var d = doc.getElementById(id); if (!d) return;
    $$('dialog[open]').forEach(function (x) { if (x !== d) x.close(); });
    if (id === 'cart') renderCart();
    if (id === 'saved') renderSaved();
    if (!d.open) d.showModal();
    if (id === 'search') { var q = $('#q'); q.focus(); q.select(); searchRender(); }
  };
  doc.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open]');
    if (o) { e.preventDefault(); L.open(o.getAttribute('data-open')); return; }
    var c = e.target.closest('[data-close]');
    if (c) { var d = c.closest('dialog'); d && d.close(); return; }
    if (e.target.tagName === 'DIALOG') e.target.close();
    var qa = e.target.closest('[data-quick]');
    if (qa) { L.cart.add(qa.getAttribute('data-quick'), {}); L.open('cart'); }
  });

  /* ---------- cart drawer ---------- */
  function lineHTML(p, extra, act) {
    return '<div class="ln-i"><a class="ln-ph" href="' + L.url(p) + '" tabindex="-1">' + L.pic(p, 200, { alt: '' }) + '</a><div class="ln-t"><a href="' + L.url(p) + '"><b>' + esc(p.short || p.name) + '</b></a>' + extra + '</div>' + act + '</div>';
  }
  function renderCart() {
    var n = cart.length;
    $$('[data-cnt="cart"]').forEach(function (c) { c.textContent = n; c.hidden = !n; });
    $$('[data-open="cart"]').forEach(function (b) { b.setAttribute('aria-label', 'Cart, ' + n + (n === 1 ? ' item' : ' items')); });
    var box = $('#cartb'); if (!box) return;
    if (!n) { box.innerHTML = '<div class="empty"><p>Your cart is empty.</p><a class="btn ln" href="gaming-pcs.html">Shop gaming PCs</a></div>'; return; }
    var pcs = cart.filter(function (l) { return L.isPC(L.find(l.pid)); }), tot = L.cart.total();
    box.innerHTML = '<div class="lines">' + cart.map(function (l) {
      var p = L.find(l.pid), ch = L.chosen(p, l.sel);
      return lineHTML(p, (ch.length ? '<span class="mut">' + esc(ch.join(', ')) + '</span>' : '') + '<span class="mut">' + L.ship(p).text + '</span>',
        '<div class="ln-r"><b>' + fmt(L.price(p, l.sel)) + '</b><button class="tl" type="button" data-rm="' + l.id + '">Remove</button></div>');
    }).join('') + '</div>' +
      '<dl class="sum"><div><dt>Subtotal</dt><dd>' + fmt(tot) + '</dd></div>' +
      '<div><dt>Shipping</dt><dd>' + (pcs.length ? 'Free' : 'Shipping cost shown before you pay') + '</dd></div>' +
      '<div class="tot"><dt>Total</dt><dd>' + fmt(tot) + '</dd></div></dl>' +
      '<div class="pay"><button class="btn or big" type="button" data-checkout>Checkout</button><button class="btn ink big" type="button" data-checkout>Express checkout</button></div>' +
      '<p class="note" id="conote" role="status"></p>';
  }
  $('#cart').addEventListener('click', function (e) {
    var r = e.target.closest('[data-rm]');
    if (r) { L.cart.remove(r.getAttribute('data-rm')); return; }
    if (e.target.closest('[data-checkout]')) $('#conote').textContent = 'Design preview, orders switched off.';
  });
  L.renderCart = renderCart;

  /* ---------- saved list ---------- */
  function renderSaved() {
    var n = saved.length;
    $$('[data-cnt="saved"]').forEach(function (c) { c.textContent = n; c.hidden = !n; });
    $$('.hd [data-open="saved"]').forEach(function (b) { b.setAttribute('aria-label', 'Saved, ' + n + (n === 1 ? ' item' : ' items')); });
    var box = $('#savedb'); if (!box) return;
    if (!n) { box.innerHTML = '<div class="empty"><p>Nothing saved yet. Tap the heart on a product.</p></div>'; return; }
    box.innerHTML = '<div class="lines">' + saved.map(function (id) {
      var p = L.find(id);
      return lineHTML(p, '<span class="mut">' + esc(p.label || p.spec) + '</span>', '<div class="ln-r"><b>' + fmt(p.price) + '</b><button class="tl" type="button" data-unsave="' + id + '">Remove</button></div>');
    }).join('') + '</div>';
  }
  $('#saved').addEventListener('click', function (e) {
    var r = e.target.closest('[data-unsave]');
    if (r) { L.saved.toggle(r.getAttribute('data-unsave')); doc.dispatchEvent(new CustomEvent('rd:saved')); }
  });

  /* ---------- search with plain-word synonyms ---------- */
  var SMALL = /NR200|Terra|ITX|DLM 22|AP202/i;
  var SYN = {
    small: function (p) { return L.isPC(p) && SMALL.test(p.cs || ''); },
    white: function (p) { return /white/i.test((p.cs || '') + ' ' + p.name + ' ' + (L.isPC(p) ? (p.ph[0] || '') : '')); },
    stream: function (p) { return p.tk === '1440' || p.tk === '2160'; },
    t1080: function (p) { return p.tk === '1080'; }, t1440: function (p) { return p.tk === '1440'; }, t2160: function (p) { return p.tk === '2160'; },
    cheap: function (p) { return L.isPC(p) && p.price < 1500; },
    pc: function (p) { return L.isPC(p); }, game: function (p) { return p.tk; }, work: function (p) { return p.type === 'w'; },
    office: function (p) { return p.use === 'office'; }, cad: function (p) { return p.use === 'cad'; }, ai: function (p) { return p.use === 'ai'; }, video: function (p) { return p.use === 'video'; },
    mon: function (p) { return p.cat === 'mon'; }, kb: function (p) { return p.cat === 'kb'; }, mouse: function (p) { return p.cat === 'mouse'; }, head: function (p) { return p.cat === 'head'; },
    acc: function (p) { return p.type === 'g'; }, rts: function (p) { return p.ship === 'rts'; }
  };
  var WORDS = {
    small: 'small mini itx sff compact tiny little', white: 'white', stream: 'stream streaming streamer streams twitch',
    t1080: '1080 1080p fhd starter', t1440: '1440 1440p qhd 2k enthusiast', t2160: '4k 2160 2160p uhd', cheap: 'cheap budget affordable entry',
    pc: 'pc pcs computer computers desktop tower', game: 'gaming gamer game games', work: 'workstation workstations work business',
    office: 'office everyday admin', cad: 'cad autocad solidworks revit engineering architecture', ai: 'ai ml data python pytorch matlab',
    video: 'video editing editor premiere davinci resolve blender 3d render rendering', mon: 'monitor monitors screen screens display',
    kb: 'keyboard keyboards', mouse: 'mouse mice', head: 'headset headsets headphones earbuds iem iems', acc: 'accessories accessory gear peripherals',
    rts: 'ready stock'
  };
  var W2K = {}; Object.keys(WORDS).forEach(function (k) { WORDS[k].split(' ').forEach(function (w) { W2K[w] = k; }); });
  var STOP = { a: 1, an: 1, the: 1, for: 1, with: 1, and: 1, to: 1, of: 1, in: 1, under: 1, ship: 1, shipping: 1 };
  function norm(s) { return String(s).toLowerCase().replace(/[^a-z0-9]/g, ''); }
  L.search = function (q) {
    var raw = String(q).toLowerCase().replace(/(\d),(?=\d{3})/g, '$1').split(/\s+/).filter(Boolean), preds = [], under = false;
    var hay = function (p) { return norm(p.name + ' ' + (p.gpu || '') + ' ' + (p.cpu || '') + ' ' + (p.cs || '') + ' ' + (p.spec || '') + ' ' + (p.label || '')); };
    var words = function (p) { return ' ' + (p.name + ' ' + (p.gpu || '') + ' ' + (p.spec || '')).toLowerCase().replace(/[^a-z0-9]+/g, ' ') + ' '; };
    raw.forEach(function (w) {
      if (/^(under|below|max|upto|less|than)$/.test(w)) { under = true; return; }
      var t = norm(w);
      if (!t || STOP[t]) return;
      var num = /^\d+k?$/.test(t) ? parseInt(t, 10) * (/k$/.test(t) ? 1000 : 1) : NaN;
      if (!isNaN(num) && (under || w.charAt(0) === '$')) { under = false; preds.push(function (p) { return p.price <= num && (num < 1000 || L.isPC(p)); }); return; }
      under = false;
      var k = W2K[t] || (t.length > 3 && W2K[t.replace(/s$/, '')]);
      if (k) { preds.push(SYN[k]); return; }
      if (t.length <= 2) preds.push(function (p) { return words(p).indexOf(' ' + t + ' ') > -1; });
      else preds.push(function (p) { return hay(p).indexOf(t) > -1; });
    });
    if (!preds.length) return null;
    return L.gaming.concat(L.ws, L.gear).filter(function (p) { return preds.every(function (f) { return f(p); }); });
  };
  function chip(label, href, q) { return q ? '<button class="chip" type="button" data-q="' + esc(q) + '">' + label + '</button>' : '<a class="chip" href="' + href + '">' + label + '</a>'; }
  function row(p) {
    return '<a class="srow" href="' + L.url(p) + '"><span class="srow-ph">' + L.pic(p, 160, { alt: '' }) + '</span><span><b>' + esc(p.short || p.name) + '</b><span class="mut">' + esc(L.isPC(p) ? p.label + ', ' + L.gpu(p) : p.spec) + '</span></span><em>' + fmt(p.price) + '</em></a>';
  }
  function searchRender() {
    var q = $('#q').value.trim(), box = $('#sres'), r = L.search(q);
    if (!r) {
      box.innerHTML = '<div class="chips">' + chip('Small PCs', '', 'small') + chip('White PCs', '', 'white') + chip('Ready to ship', 'gaming-pcs.html?ship=rts') +
        chip('Under $1,500', 'gaming-pcs.html?budget=lo') + chip('Workstations', 'workstations.html') + chip('Monitors', 'accessories.html?cat=mon') + '</div>';
      return;
    }
    if (!r.length) {
      box.innerHTML = '<p class="s-none">Nothing for “' + esc(q) + '”. Try:</p><div class="chips">' + chip('Small PCs', '', 'small') + chip('Under $1,500', 'gaming-pcs.html?budget=lo') + chip('Monitors', 'accessories.html?cat=mon') + '</div>';
      return;
    }
    var pcs = r.filter(L.isPC), acc = r.filter(function (p) { return !L.isPC(p); });
    box.innerHTML = '<p class="s-cnt">' + r.length + (r.length === 1 ? ' result' : ' results') + '</p>' +
      pcs.slice(0, 8).map(row).join('') + (pcs.length > 8 ? '<a class="s-more" href="gaming-pcs.html">See all gaming PCs</a>' : '') +
      acc.slice(0, 6).map(row).join('') + (acc.length > 6 ? '<a class="s-more" href="accessories.html' + (acc.every(function (x) { return x.cat === acc[0].cat; }) ? '?cat=' + acc[0].cat : '') + '">See all ' + acc.length + ' accessories</a>' : '');
  }
  $('#q').addEventListener('input', searchRender);
  $('#sform').addEventListener('submit', function (e) { e.preventDefault(); var a = $('#sres a.srow'); if (a) location.href = a.href; });
  $('#sres').addEventListener('click', function (e) { var c = e.target.closest('[data-q]'); if (c) { $('#q').value = c.getAttribute('data-q'); searchRender(); $('#q').focus(); } });

  renderCart(); renderSaved();
})();
