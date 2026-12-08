/* Ladder product page: everything to decide on the first phone screen, one "step up" row, expert detail folded away.
   Gaming PCs, workstations and accessories share it. */
(function () {
  'use strict';
  var D = L.D, $ = L.$, $$ = L.$$, esc = L.esc, fmt = L.fmt;
  var box = $('#pd');
  var p = L.find(L.param('id') || 'talos-core');
  if (!p) { box.innerHTML = '<div class="miss"><h1>We couldn’t find that product</h1><a class="btn ln" href="gaming-pcs.html">See gaming PCs</a></div>'; return; }
  var pc = L.isPC(p), ws = p.type === 'w', gaming = pc && !ws;
  var sel = L.defaults(p), groups = L.groups(p), sh = L.ship(p);
  document.title = p.name + ' | Radium PCs';
  var here = gaming ? 'Gaming PCs' : ws ? 'Workstations' : 'Accessories';
  $$('.nav a').forEach(function (a) { if (a.textContent === here) a.setAttribute('aria-current', 'page'); });

  /* gallery: the product's own photos (or a workshop still), swipe on phones, thumbnails on desktop */
  var shots = p.ph && p.ph.length ? p.ph : [null];
  var g = '<div class="gal" role="region" aria-label="Photos"><div class="track" id="track" tabindex="0">' + shots.map(function (u, i) {
    return '<div class="slide">' + L.pic(p, 900, { i: i, eager: i === 0, alt: p.name + (shots.length > 1 ? ', photo ' + (i + 1) : '') }) + '</div>';
  }).join('') + '</div>';
  if (shots.length > 1) {
    g += '<div class="dots" aria-hidden="true">' + shots.map(function (u, i) { return '<i' + (i ? '' : ' class="on"') + '></i>'; }).join('') + '</div>' +
      '<div class="thumbs" role="group" aria-label="Choose a photo">' + shots.map(function (u, i) {
        return '<button type="button" data-th="' + i + '" aria-current="' + (i === 0) + '" aria-label="Photo ' + (i + 1) + '">' + L.pic(p, 160, { i: i, alt: '' }) + '</button>';
      }).join('') + '</div>';
  }
  g += '</div>';

  /* buy block: name, plain label and graphics card, price, delivery, rating, add to cart */
  var noun = pc ? 'PC' : 'item';
  var b = '<div class="buy" id="buy"><h1>' + esc(pc ? p.name : p.short) + '</h1>' +
    '<p class="lab">' + (pc ? L.mark(p) + '<span>' + esc(p.label) + '</span><span class="mut">' + esc(L.gpu(p)) + '</span>' : '<span>' + esc(p.spec) + '</span>') + '</p>' +
    '<p class="prc" data-total>' + fmt(p.price) + '</p>' +
    '<p class="dl">' + (pc ? '<b>Free shipping</b><br>' : '') + '<span' + (sh.rts ? ' class="rts"' : '') + '>' + sh.text + '</span></p>' +
    L.rating() +
    '<div class="cta"><button class="heart" type="button" id="save" aria-pressed="false">' + L.icon('heart') + '</button><button class="btn or big" type="button" id="add">Add to cart</button></div>';

  /* two choice groups at most, with live prices */
  if (groups.length) b += '<div class="opts">' + groups.map(function (gr) {
    return '<div class="og" role="group" aria-labelledby="og-' + gr.k + '"><p id="og-' + gr.k + '">' + gr.label + '</p><div class="og-b">' + gr.opts.map(function (o) {
      return '<button type="button" data-g="' + gr.k + '" data-v="' + o.v + '"><b>' + esc(o.label) + '</b>' + (o.add ? '<span>+' + fmt(o.add) + '</span>' : '') + '</button>';
    }).join('') + '</div></div>';
  }).join('') + '</div>';

  /* the one tier-aware aid: the next tier's cheapest PC and the difference */
  var nx = null, head = '', lv = 1;
  if (gaming) {
    var t = L.tier(p.tk), nt = L.TIERS[t.lv];
    if (nt) { nx = L.inTier(nt.k)[0]; lv = nt.lv; head = { '1440': 'smooth 1440p', '2160': '4K gaming' }[nt.k]; }
  } else if (ws) {
    var u = L.use(p.use), at = u.list.indexOf(p);
    nx = u.list[at + 1] || null; lv = u.lv; head = nx ? nx.name : '';
  }
  if (nx) {
    var diff = nx.price - p.price;
    var lead = diff > 0 ? 'For ' + fmt(diff) + ' more: ' : diff < 0 ? 'For ' + fmt(-diff) + ' less: ' : 'Same price: ';
    b += '<a class="step" href="' + L.url(nx) + '" style="--rw:' + (gaming ? [3, 5, 7][lv - 1] : 3) + 'px"><span class="step-ph">' + L.pic(nx, 200, { alt: '' }) + '</span>' +
      '<span><b>' + (gaming ? L.glyph(lv) : '') + lead + esc(head) + '</b><span class="mut">' + esc(gaming ? nx.name + ', ' + L.gpu(nx) : L.gpu(nx)) + '</span></span>' + L.icon('arrow') + '</a>';
  }
  b += '<div class="keep"><button class="tl" type="button" id="mailb" aria-expanded="false" aria-controls="mailf">Email me this ' + noun + '</button></div>' +
    '<form class="mailf" id="mailf" hidden novalidate><label for="mail">Your email</label><div class="row"><input id="mail" type="email" autocomplete="email" required><button class="btn ink" type="submit">Send</button></div><p class="done" role="status"></p></form>';
  b += '</div>';

  /* expert detail, folded */
  function acc(title, body) { return '<details class="acc"><summary>' + title + L.icon('chev') + '</summary><div class="acc-b">' + body + '</div></details>'; }
  var m = '<div class="more"><div class="accs">';
  if (gaming) {
    var ci = { '1080': 0, '1440': 1, '2160': 2 }[p.tk];
    m += acc('Estimated fps', '<table class="fps"><caption class="sr">Estimated frames per second at High settings</caption><thead><tr><th scope="col">Game</th>' +
      ['1080p', '1440p', '4K'].map(function (r, i) { return '<th scope="col"' + (i === ci ? ' class="on"' : '') + '>' + r + '</th>'; }).join('') + '</tr></thead><tbody>' +
      D.games.map(function (gm) { return '<tr><th scope="row">' + gm.name + '</th>' + p.fps[gm.k].map(function (f, i) { return '<td' + (i === ci ? ' class="on"' : '') + '>' + f + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody></table><p class="mut">Estimated by Radium at High settings.</p>');
  }
  if (pc) {
    m += acc('Full specs', '<dl class="specs" id="specs"></dl>');
    m += acc('In the box and warranty', '<p>Your ' + (ws ? 'workstation' : 'PC') + ', built and tested at our Yarraville workshop.</p>' +
      '<p>3 years, parts and labour, extendable to 4 or 5 years. Return to base, and we pay shipping both ways. Lifetime tech support.</p>');
    m += acc('Delivery and pick-up', '<p>Free shipping on PCs over $1,000. ' + (p.ship === 'rts' ? 'Ready to ship: usually out the next business day (12 pm Melbourne cut-off).' : 'Usually ships in 5 to 8 business days.') + '</p>' +
      '<p>Or pick it up from 207 Hyde St, Yarraville, Mon to Fri, 9:30 am to 5:30 pm. Order online first.</p>');
  } else {
    m += acc('Details', '<p>' + esc(p.name) + '</p>');
    m += acc('Delivery and pick-up', '<p>' + (p.ship === 'mon' ? 'Usually ships in 3 to 5 business days.' : 'Usually ships in 1 to 3 business days.') + '</p>' +
      '<p>Or pick it up from 207 Hyde St, Yarraville, Mon to Fri, 9:30 am to 5:30 pm. Order online first.</p>');
  }
  var G = D.google;
  m += acc('Google reviews', '<p>' + L.stars(G.rating).replace('class="stars"', 'class="stars" style="vertical-align:-2px;margin-right:8px"') + G.rating + ' for Radium PCs, ' + G.count + ' reviews, read ' + G.read + '.</p>' +
    G.reviews.map(function (r) { return '<div class="rv"><p>“' + esc(r.text) + '”</p><p class="mut">' + esc(r.name) + ', ' + r.month + '</p></div>'; }).join('') +
    '<a href="' + G.url + '" target="_blank" rel="noopener">Read them on Google</a>');
  m += '</div></div>';
  box.innerHTML = g + b + m;

  /* specs with plain hints, following the choices */
  var brand = function (c) { return /^Ryzen/.test(c) ? 'AMD ' + c : /^Core/.test(c) ? 'Intel ' + c : c; };
  function specs() {
    var el = $('#specs'); if (!el) return;
    var sto = L.opt(groups[1], sel.sto), win = L.opt(groups[0], sel.win), igpu = /built in/.test(p.gpu);
    var rows = [
      ['Graphics card', p.gpu, igpu ? 'Built into the processor. Plenty for office apps and video calls.' : ws ? 'Speeds up 3D, video and AI work.' : 'Draws your games. The part that matters most for fps.'],
      ['Processor', brand(p.cpu), ws ? 'Runs Windows and your work apps.' : 'Runs games and everyday apps.'],
      ['Memory', p.ram + ' GB ' + p.ramType, 'Lets you keep more open at once.'],
      ['Storage', sto.label + ' SSD', ws ? 'Holds Windows, apps and project files.' : 'Holds Windows, apps and games.'],
      ['Case', p.cs + (p.fans ? ', ' + p.fans + ' fans' : ''), 'Holds it all and keeps it cool.'],
      ['Windows', win.v === 'none' ? 'Not included' : win.full, win.v === 'none' ? 'Add it above if you need it.' : 'Installed and ready when it arrives.']
    ];
    el.innerHTML = rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '<span>' + r[2] + '</span></dd></div>'; }).join('');
  }

  /* sticky add to cart on phones, once the main button scrolls away */
  var dock = $('#dock');
  dock.innerHTML = '<div class="dock-in"><div class="dock-t"><span>' + esc(pc ? p.name : p.short) + '</span><b data-total></b></div><button class="btn or" type="button" data-add>Add to cart</button></div>';
  function update() {
    var tot = L.price(p, sel);
    $$('[data-total]').forEach(function (e) { e.textContent = fmt(tot); });
    $$('[data-g]').forEach(function (x) { x.setAttribute('aria-pressed', String(String(sel[x.getAttribute('data-g')]) === x.getAttribute('data-v'))); });
    specs();
  }
  function syncSave() {
    var on = L.saved.has(p.id), s = $('#save');
    s.setAttribute('aria-pressed', String(on));
    s.setAttribute('aria-label', on ? 'Saved. Remove from saved' : 'Save this ' + noun);
  }
  update(); syncSave();
  document.addEventListener('rd:saved', syncSave);

  function add() { L.cart.add(p.id, JSON.parse(JSON.stringify(sel))); L.open('cart'); }
  box.addEventListener('click', function (e) {
    var o = e.target.closest('[data-g]');
    if (o) { var k = o.getAttribute('data-g'), v = o.getAttribute('data-v'); sel[k] = k === 'sto' ? +v : v; update(); return; }
    if (e.target.closest('#add')) { add(); return; }
    if (e.target.closest('#save')) { L.saved.toggle(p.id); syncSave(); return; }
    var mb = e.target.closest('#mailb');
    if (mb) { var f = $('#mailf'), open = f.hidden; f.hidden = !open; mb.setAttribute('aria-expanded', String(open)); if (open) $('#mail').focus(); return; }
    var th = e.target.closest('[data-th]');
    if (th) { var tr = $('#track'); tr.scrollTo({ left: tr.clientWidth * +th.getAttribute('data-th') }); }
  });
  dock.addEventListener('click', function (e) { if (e.target.closest('[data-add]')) add(); });
  $('#mailf').addEventListener('submit', function (e) {
    e.preventDefault();
    var i = $('#mail');
    if (!i.checkValidity() || !i.value) { $('.done', this).textContent = 'Enter an email address, like name@example.com.'; i.focus(); return; }
    $('.done', this).textContent = 'Design preview: nothing was sent.';
  });

  /* gallery position */
  var track = $('#track');
  track.addEventListener('scroll', function () {
    var i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    $$('.dots i').forEach(function (d, j) { d.classList.toggle('on', i === j); });
    $$('[data-th]').forEach(function (t, j) { t.setAttribute('aria-current', String(i === j)); });
  }, { passive: true });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      var gone = !en[0].isIntersecting && en[0].boundingClientRect.top < 0;
      dock.hidden = !gone;
      document.body.classList.toggle('docked', gone);
    }).observe($('#add'));
  }
})();
