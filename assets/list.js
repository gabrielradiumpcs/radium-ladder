/* Ladder collections: gaming PCs (tier first), workstations (by use) and accessories (category, then budget).
   Instant filters on the same page, state kept in the URL, a result count, clear-all, no animation. */
(function () {
  'use strict';
  var $ = L.$, esc = L.esc, fmt = L.fmt;
  var kind = document.body.getAttribute('data-kind');
  var RW = [3, 5, 7, 9];
  var CFG = {
    gaming: {
      items: L.gaming, noun: ['PC', 'PCs'], home: 'gaming-pcs.html',
      seg: { k: 'tier', label: 'Screen', opts: [{ v: '', s1: 'All', s2: L.gaming.length + ' PCs' }].concat(L.TIERS.map(function (t) { return { v: t.k, s1: t.res, s2: t.name, mark: L.glyph(t.lv) }; })) },
      chips: [{ k: 'budget', label: 'Budget', opts: [['lo', 'Under $1,500'], ['mid', '$1,500 to $2,500'], ['hi', '$2,500 and up']] }, { k: 'ship', label: 'Delivery', opts: [['rts', 'Ready to ship']] }],
      budget: [1500, 2500],
      groups: L.TIERS.map(function (t) { return { v: t.k, h: t.name, mark: L.glyph(t.lv), rw: RW[t.lv - 1] }; }),
      of: function (p) { return p.tk; }
    },
    ws: {
      items: L.ws, noun: ['workstation', 'workstations'], home: 'workstations.html',
      seg: { k: 'use', label: 'Use', opts: [{ v: '', s1: 'All', s2: L.ws.length + ' PCs' }].concat(L.USES.map(function (u) { return { v: u.k, s1: u.tab, s2: L.glyph(u.lv, 4) }; })) },
      chips: [],
      groups: L.USES.map(function (u) { return { v: u.k, h: u.name, mark: L.glyph(u.lv, 4), sub: u.apps, rw: RW[u.lv - 1] }; }),
      of: function (p) { return p.use; }
    },
    acc: {
      items: L.gear, noun: ['item', 'items'], home: 'accessories.html',
      tabs: { k: 'cat', label: 'Category', opts: [['', 'All']].concat(L.CATS.map(function (c) { return [c.k, c.name]; })) },
      chips: [{ k: 'budget', label: 'Budget', opts: [['lo', 'Under $100'], ['mid', '$100 to $250'], ['hi', '$250 and up']] }],
      budget: [100, 250],
      groups: L.CATS.map(function (c) { return { v: c.k, h: c.name }; }),
      of: function (p) { return p.cat; }
    }
  }[kind];
  if (!CFG) return;

  /* state from the URL */
  var keys = [CFG.seg && CFG.seg.k, CFG.tabs && CFG.tabs.k].concat(CFG.chips.map(function (c) { return c.k; })).filter(Boolean);
  var st = {};
  keys.forEach(function (k) { st[k] = L.param(k) || ''; });
  function valid(k, v) {
    if (CFG.seg && CFG.seg.k === k) return CFG.seg.opts.some(function (o) { return o.v === v; });
    if (CFG.tabs && CFG.tabs.k === k) return CFG.tabs.opts.some(function (o) { return o[0] === v; });
    return CFG.chips.some(function (c) { return c.k === k && c.opts.some(function (o) { return o[0] === v; }); });
  }
  keys.forEach(function (k) { if (!valid(k, st[k])) st[k] = ''; });

  /* controls */
  var h = '';
  if (CFG.seg) h += '<div class="seg" role="group" aria-label="' + CFG.seg.label + '">' + CFG.seg.opts.map(function (o) {
    return '<button type="button" data-k="' + CFG.seg.k + '" data-v="' + o.v + '"><span class="s1">' + (o.mark || '') + o.s1 + '</span>' + (o.s2 ? '<span class="s2">' + o.s2 + '</span>' : '') + '</button>';
  }).join('') + '</div>';
  if (CFG.tabs) h += '<div class="tabs" role="group" aria-label="' + CFG.tabs.label + '">' + CFG.tabs.opts.map(function (o) {
    return '<button class="chip" type="button" data-k="' + CFG.tabs.k + '" data-v="' + o[0] + '">' + o[1] + '</button>';
  }).join('') + '</div>';
  if (CFG.chips.length) h += '<div class="f2">' + CFG.chips.map(function (c) {
    return '<div class="chips" role="group" aria-label="' + c.label + '">' + c.opts.map(function (o) { return '<button class="chip" type="button" data-k="' + c.k + '" data-v="' + o[0] + '" data-toggle>' + o[1] + '</button>'; }).join('') + '</div>';
  }).join('') + '</div>';
  var bar = $('#fbar'), out = $('#results');
  bar.innerHTML = h;

  function inBudget(p) {
    var b = st.budget, r = CFG.budget;
    if (!b) return true;
    return b === 'lo' ? p.price < r[0] : b === 'mid' ? p.price >= r[0] && p.price < r[1] : p.price >= r[1];
  }
  function match(p) {
    if (CFG.seg && st[CFG.seg.k] && CFG.of(p) !== st[CFG.seg.k]) return false;
    if (CFG.tabs && st[CFG.tabs.k] && CFG.of(p) !== st[CFG.tabs.k]) return false;
    if (st.ship === 'rts' && p.ship !== 'rts') return false;
    return inBudget(p);
  }
  function any() { return keys.some(function (k) { return st[k]; }); }
  function sync() {
    bar.querySelectorAll('[data-k]').forEach(function (b) { b.setAttribute('aria-pressed', String(st[b.getAttribute('data-k')] === b.getAttribute('data-v'))); });
    var u = new URL(location.href);
    keys.forEach(function (k) { if (st[k]) u.searchParams.set(k, st[k]); else u.searchParams.delete(k); });
    history.replaceState(null, '', u.pathname + u.search);
  }
  function render() {
    sync();
    var list = CFG.items.filter(match), n = list.length;
    var top = '<div class="rbar"><p aria-live="polite">' + n + ' ' + CFG.noun[n === 1 ? 0 : 1] + '</p>' + (any() && n ? '<button class="tl" type="button" data-clear>Clear all</button>' : '') + '</div>';
    if (!n) { out.innerHTML = top + '<div class="res-empty"><p>Nothing matches all of those.</p><button class="btn ln" type="button" data-clear>Clear all</button></div>'; return; }
    var grouped = !(CFG.seg ? st[CFG.seg.k] : st[CFG.tabs.k]);
    if (!grouped) { out.innerHTML = top + '<div class="cards res">' + list.map(function (p) { return L.card(p); }).join('') + '</div>'; return; }
    out.innerHTML = top + CFG.groups.map(function (g) {
      var gl = list.filter(function (p) { return CFG.of(p) === g.v; });
      if (!gl.length) return '';
      return '<section class="grp" aria-labelledby="g-' + g.v + '"><div class="grp-h" style="--rw:' + (g.rw || 3) + 'px"><h2 id="g-' + g.v + '">' + (g.mark || '') + esc(g.h) + '</h2>' + (g.sub ? '<p>' + esc(g.sub) + '</p>' : '') + '</div>' +
        '<div class="cards">' + gl.map(function (p) { return L.card(p); }).join('') + '</div></section>';
    }).join('');
  }
  bar.addEventListener('click', function (e) {
    var b = e.target.closest('[data-k]');
    if (!b) return;
    var k = b.getAttribute('data-k'), v = b.getAttribute('data-v');
    st[k] = b.hasAttribute('data-toggle') && st[k] === v ? '' : v;
    render();
  });
  out.addEventListener('click', function (e) {
    if (!e.target.closest('[data-clear]')) return;
    keys.forEach(function (k) { st[k] = ''; });
    render();
  });
  render();
})();
