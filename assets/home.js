/* Ladder home: the hero is the ladder. Four rungs (three gaming tiers and work); tapping one opens its PCs in place. */
(function () {
  'use strict';
  var D = L.D, esc = L.esc, fmt = L.fmt, $ = L.$, $$ = L.$$;
  /* the photo that stands for each rung: the tier's cheapest PC with a clean listing shot */
  /* calm photos only (no RGB glow): three workshop stills and a workstation's studio shot */
  var FACE = { '1080': { img: D.stills.hero }, '1440': { img: D.stills.frac }, '2160': { img: D.stills.wood }, work: 'focal-light-core' };
  var WELL = { '1080': 220, '1440': 290, '2160': 360, work: 220 };
  var RULE = { '1080': 2, '1440': 5, '2160': 8, work: 2 };
  var rungs = L.TIERS.map(function (t) {
    var list = L.inTier(t.k);
    return { k: t.k, name: t.name, line: t.line, mark: L.glyph(t.lv), list: list, show: list.slice(0, 4), all: 'gaming-pcs.html?tier=' + t.k, allTxt: 'See all ' + list.length + ' ' + t.name + ' PCs' };
  });
  rungs.push({ k: 'work', name: 'Work', line: 'Office, CAD, AI, video', mark: L.glyph('w'), list: L.ws, w: true,
    show: L.USES.map(function (u) { return u.list[0]; }), all: 'workstations.html', allTxt: 'See all ' + L.ws.length + ' workstations' });

  var h = '';
  rungs.forEach(function (r, i) {
    var face = typeof FACE[r.k] === 'string' ? L.find(FACE[r.k]) : FACE[r.k];
    h += '<div class="rung' + (r.w ? ' w' : '') + '" style="--rw:' + RULE[r.k] + 'px;--wh:' + WELL[r.k] + 'px">' +
      '<h2 class="rung-h"><button class="rung-b" type="button" aria-expanded="false" aria-controls="pn-' + r.k + '" data-rung="' + r.k + '" aria-label="' + r.name + ': ' + r.line + ', from ' + fmt(r.list[0].price) + '">' +
      '<span class="rung-ph">' + L.pic(face, 480, { alt: '', eager: i < 2, cover: true }) + '</span>' +
      '<span class="rung-tx"><span class="rung-n">' + r.mark + r.name + '</span><span class="rung-l">' + r.line + '</span><span class="rung-p">From ' + fmt(r.list[0].price) + '</span></span>' +
      '<span class="rung-go">' + L.icon('chev') + '</span></button></h2>' +
      '<div class="rung-pn" id="pn-' + r.k + '" role="region" aria-label="' + r.name + ' PCs" hidden></div></div>';
  });
  var lad = $('#ladder');
  lad.innerHTML = h;

  function fill(r) {
    var pn = $('#pn-' + r.k);
    if (pn.childElementCount) return;
    pn.innerHTML = '<div class="cards">' + r.show.map(function (p) { return L.card(p); }).join('') + '</div>' +
      '<a class="btn ln rung-all" href="' + r.all + '">' + r.allTxt + L.icon('arrow') + '</a>';
  }
  function setOpen(k, keep) {
    var btn = k && lad.querySelector('[data-rung="' + k + '"]'), before = btn ? btn.getBoundingClientRect().top : 0;
    rungs.forEach(function (r) {
      var on = r.k === k, b = lad.querySelector('[data-rung="' + r.k + '"]');
      if (on) fill(r);
      b.setAttribute('aria-expanded', String(on));
      $('#pn-' + r.k).hidden = !on;
    });
    /* keep the tapped rung under the thumb when a panel above it closes */
    if (keep && btn) window.scrollBy(0, btn.getBoundingClientRect().top - before);
    var u = new URL(location.href);
    if (k) u.searchParams.set('rung', k); else u.searchParams.delete('rung');
    history.replaceState(null, '', u.pathname + u.search + u.hash);
  }
  lad.addEventListener('click', function (e) {
    var b = e.target.closest('[data-rung]');
    if (!b) return;
    var k = b.getAttribute('data-rung');
    setOpen(b.getAttribute('aria-expanded') === 'true' ? null : k, true);
  });
  var start = L.param('rung');
  if (start && rungs.some(function (r) { return r.k === start; })) setOpen(start, false);

  /* accessories: one row of categories */
  var FACES = { mon: 'msi-mag-275qf-e20', kb: 'keychron-k10-ultra', mouse: 'keychron-g4', head: 'mchose-v9-pro' };
  $('#cats').innerHTML = L.CATS.map(function (c) {
    var f = L.find(FACES[c.k]) || c.list[0];
    return '<a class="cat" href="accessories.html?cat=' + c.k + '"><span class="cat-ph">' + L.pic(f, 400, { alt: '' }) + '</span><b>' + c.name + '</b><span>From ' + fmt(c.list[0].price) + '</span></a>';
  }).join('');

  /* trust: the real Google rating with its date, the warranty, the workshop */
  var G = D.google;
  $('#trust').innerHTML =
    '<div class="tr-ph">' + L.pic({ img: D.stills.gpuh }, 900) + '</div>' +
    '<div class="tr-f">' +
    '<div class="tr"><h3>Built in Yarraville</h3><p>207 Hyde St. Pick up Mon to Fri, 9:30 am to 5:30 pm.</p></div>' +
    '<div class="tr"><h3>3-year warranty</h3><p>Parts and labour. We pay shipping both ways on repairs.</p></div>' +
    '<div class="tr"><h3>' + G.rating + ' on Google</h3>' + '<a class="grt" href="' + G.url + '" target="_blank" rel="noopener">' + L.stars(G.rating) + '<span>' + G.count + ' reviews, read ' + G.read + '</span></a></div>' +
    '</div>';
})();
