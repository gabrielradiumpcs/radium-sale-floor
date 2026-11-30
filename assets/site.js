/* Radium demo, Sale Floor site: shared header, footer, menu, search, cart drawer, sales mode, tiles, sets.
   Cart persists in localStorage ("rdsf-cart"). Sales mode in localStorage ("rdsf-sale": 1 or 0). Nothing is sent anywhere. */
(function () {
  var D = window.RD_DATA, RD = window.RD = { D: D };
  var doc = document, root = doc.documentElement;

  /* ---------- helpers ---------- */
  RD.$ = function (s, el) { return (el || doc).querySelector(s); };
  RD.$$ = function (s, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(s)); };
  RD.esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  RD.fmt = function (n) { return '$' + Math.round(n).toLocaleString('en-AU'); };
  RD.S = ''; /* owner rule 30 Nov 2026: no demo labels on prices, dates or counts */
  RD.icon = function (n, cls) { return '<svg class="' + (cls || 'ic') + '" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; };
  RD.param = function (k) { return new URLSearchParams(location.search).get(k); };
  RD.store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var KC = 'rdsf-cart', KS = 'rdsf-sale';

  /* ---------- catalogue ---------- */
  RD.products = D.products;
  RD.gaming = D.products.filter(function (p) { return p.type !== 'w'; });
  RD.workstations = D.products.filter(function (p) { return p.type === 'w'; });
  RD.gear = D.gear;
  RD.find = function (id) { for (var i = 0; i < D.products.length; i++) if (D.products[i].id === id) return D.products[i]; return null; };
  RD.item = function (id) { return RD.find(id) || D.gear.filter(function (x) { return x.id === id; })[0] || null; };
  RD.isGear = function (p) { return p.type === 'a'; };
  RD.url = function (p) { return p.type === 'b' ? p.url : (RD.isGear(p) ? 'item.html?id=' : 'pc.html?id=') + encodeURIComponent(p.id); };
  RD.title = function (p) { return RD.isGear(p) ? p.short : p.name; };
  /* a cart line's product: custom builds carry everything in the line itself */
  RD.lineItem = function (l) { return l.sel && l.sel.build ? { type: 'b', id: l.pid, name: l.sel.name, short: l.sel.name, price: l.sel.total, pics: [l.sel.img], ship: 'bld', url: l.sel.url } : RD.item(l.pid); };
  RD.gpu = function (p) { return p.gpu.replace(/ \d+GB$/, ''); };
  RD.specs = function (p) { return RD.isGear(p) ? p.spec : RD.gpu(p) + ', ' + p.cpu + ', ' + p.ram + ' GB'; };
  RD.resIdx = { 1080: 0, 1440: 1, 2160: 2 };
  RD.resName = { 1080: '1080p', 1440: '1440p', 2160: '4K' };

  /* photos: a workshop still (img/) or a real listing photo (Radium CDN) */
  RD.img = function (st, o) {
    o = o || {};
    var style = 'object-position:' + (st.p || '50% 50%') + (st.z ? ';transform:scale(' + st.z + ');transform-origin:' + (st.o || '50% 50%') : '');
    return '<img src="img/' + st.f + '" alt="' + RD.esc(o.alt === undefined ? st.alt : o.alt) + '"' + (o.eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async" style="' + style + '">';
  };
  RD.src = function (u, w) { return u + '?width=' + (w || 600); };
  RD.pic = function (p, o) {
    o = o || {};
    var i = o.i || 0;
    if (!p.pics || !p.pics.length) return RD.img(p.img, o);
    var alt = o.alt === undefined ? RD.title(p) + (RD.isGear(p) ? '' : p.type === 'w' ? ' workstation' : ' gaming PC') + (i ? ', photo ' + (i + 1) : '') : o.alt;
    return '<img src="' + RD.src(p.pics[i], o.w) + '" alt="' + RD.esc(alt) + '"' + (o.eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
  };
  RD.fit = function (p) { return RD.isGear(p) || p.studio || p.type === 'b' ? ' fit' : ''; };

  /* ---------- dispatch dates (like the live dispatch-dates snippet) ---------- */
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function addBiz(d, n) { d = new Date(d); while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) n--; } return d; }
  function dstr(d, withMonth) { return DAYS[d.getDay()] + ' ' + d.getDate() + (withMonth === false ? '' : ' ' + MON[d.getMonth()]); }
  RD.ship = function (p) {
    var now = new Date(), a, b, lo = 5, hi = 8;
    if (p.ship === 'rts') { a = addBiz(now, now.getHours() < 12 && now.getDay() % 6 ? 1 : 2); return { rts: true, date: a, short: 'Usually out ' + dstr(a), range: 'Ready to ship, usually out ' + dstr(a) }; }
    if (p.ship === 'acc') { lo = 1; hi = 3; } else if (p.ship === 'mon') { lo = 3; hi = 5; } else if (p.ship === 'bld') { lo = 10; hi = 15; }
    a = addBiz(now, lo); b = addBiz(now, hi);
    return { rts: false, date: b, short: 'Usually ships by ' + dstr(b), range: 'Usually ships ' + dstr(a, a.getMonth() !== b.getMonth()) + ' to ' + dstr(b) };
  };

  /* ---------- sales mode ---------- */
  RD.sale = function () { var v = RD.store.get(KS, null); return v === null ? D.campaign.on : v === 1; };
  RD.setSale = function (on) { RD.store.set(KS, on ? 1 : 0); root.classList.toggle('sale', on); doc.dispatchEvent(new CustomEvent('rd:sale', { detail: on })); RD.renderCart(); syncSaleSwitch(); };

  /* ---------- pricing ---------- */
  RD.defaults = function (p) {
    if (RD.isGear(p)) return { qty: 1 };
    var sel = { mem: p.ram, sto: p.sto, sto2: 0, cool: 'stock', win: 'none', war: 3, theme: null, grill: null };
    if (p.type !== 'w' && RD.sale()) sel.grill = { d: 'logo', c: 'black', n: 3 };
    return sel;
  };
  RD.groups = function (p) {
    return [
      { k: 'mem', label: 'Memory', opts: D.memOpts(p) },
      { k: 'sto', label: 'Storage', opts: D.up.sto },
      { k: 'sto2', label: 'Second drive', opts: D.up.sto2 },
      { k: 'cool', label: 'Cooler', opts: D.up.cool },
      { k: 'win', label: 'Windows', opts: D.up.win },
      { k: 'war', label: 'Warranty', opts: D.up.war }
    ];
  };
  function optOf(g, val) { for (var i = 0; i < g.opts.length; i++) if (String(g.opts[i].v) === String(val)) return g.opts[i]; return g.opts[0]; }
  RD.grillPrice = function (g, p) {
    if (!g) return 0;
    var pk = D.grills.packs.filter(function (x) { return x.v === g.n; })[0] || D.grills.packs[0];
    if (p && p.type !== 'w' && RD.sale() && g.n === 3) return 0;
    return g.c === 'colour' ? pk.multi : pk.price;
  };
  RD.theme = function (id) { return D.themes.filter(function (t) { return t.id === id; })[0] || null; };
  RD.grillDesign = function (id) { return D.grills.designs.filter(function (d) { return d.id === id; })[0] || D.grills.designs[0]; };
  /* full breakdown for a product + selection */
  RD.price = function (p, sel) {
    if (p.type === 'b') return { total: sel.total, ups: [], adds: [] };
    if (RD.isGear(p)) return { total: p.price * (sel.qty || 1), ups: [], adds: [] };
    var total = p.price, ups = [], adds = [];
    RD.groups(p).forEach(function (g) { var o = optOf(g, sel[g.k]); total += o.add; if (o.add) ups.push({ label: g.k === 'war' ? o.label + ' warranty' : g.k === 'sto' ? o.label + ' SSD' : g.k === 'sto2' ? o.label + ' second SSD' : g.k === 'mem' ? o.label + ' memory' : o.label, add: o.add }); });
    var t = sel.theme && RD.theme(sel.theme);
    if (t) { total += t.price; adds.push({ label: t.name + ' theme pack', add: t.price }); }
    if (sel.grill) {
      var gp = RD.grillPrice(sel.grill, p), gd = RD.grillDesign(sel.grill.d), col = gd.only || sel.grill.c;
      total += gp; adds.push({ label: 'Fan grills, ' + gd.name + ', ' + (col === 'colour' ? 'multicolour' : col) + ', ' + sel.grill.n + '-pack', add: gp, free: gp === 0 });
    }
    return { total: total, ups: ups, adds: adds };
  };
  RD.setTotal = function (s) { return RD.find(s.pc).price + s.gear.reduce(function (t, id) { return t + RD.item(id).price; }, 0); };

  /* ---------- cart ---------- */
  var cart = RD.store.get(KC, []);
  if (!Array.isArray(cart)) cart = [];
  function valid(l) { return l && l.sel && (l.sel.build ? l.sel.total > 0 && l.sel.parts : RD.item(l.pid)); }
  cart = cart.filter(valid);
  function save() { RD.store.set(KC, cart); RD.renderCart(); }
  RD.cart = {
    lines: function () { return cart; },
    get: function (id) { return cart.filter(function (l) { return l.id === id; })[0] || null; },
    add: function (pid, sel) {
      var p = sel && sel.build ? null : RD.item(pid);
      if (p && RD.isGear(p)) { var ex = cart.filter(function (l) { return l.pid === pid; })[0]; if (ex) { ex.sel.qty = Math.min(9, (ex.sel.qty || 1) + (sel.qty || 1)); save(); return ex; } }
      var l = { id: 'l' + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36), pid: pid, sel: sel }; cart.push(l); save(); return l;
    },
    update: function (id, sel) { cart.forEach(function (l) { if (l.id === id) l.sel = sel; }); save(); },
    remove: function (id) { cart = cart.filter(function (l) { return l.id !== id; }); save(); },
    count: function () { return cart.reduce(function (n, l) { return n + (RD.isGear(RD.lineItem(l)) ? l.sel.qty || 1 : 1); }, 0); },
    total: function () { return cart.reduce(function (s, l) { return s + RD.price(RD.lineItem(l), l.sel).total; }, 0); }
  };
  RD.addSet = function (id) {
    var s = D.sets.filter(function (x) { return x.id === id; })[0]; if (!s) return;
    RD.cart.add(s.pc, RD.defaults(RD.find(s.pc)));
    s.gear.forEach(function (g) { RD.cart.add(g, { qty: 1 }); });
    RD.openCart();
  };

  /* ---------- markup ---------- */
  var SPRITE = '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' +
    '<symbol id="i-search" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 20 20"/></symbol>' +
    '<symbol id="i-bag" viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></symbol>' +
    '<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 8h16M4 16h16"/></symbol>' +
    '<symbol id="i-play" viewBox="0 0 12 12"><path d="M2 1.2v9.6L10.4 6Z"/></symbol>' +
    '<symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>' +
    '<symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></symbol>' +
    '<symbol id="i-chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></symbol>' +
    '<symbol id="i-down" viewBox="0 0 24 24"><path d="m6 9.5 6 6 6-6"/></symbol>' +
    '<symbol id="i-filter" viewBox="0 0 24 24"><path d="M4 7.5h9M19 7.5h1M4 16.5h3M13 16.5h7"/><circle cx="16" cy="7.5" r="2.3"/><circle cx="10" cy="16.5" r="2.3"/></symbol>' +
    '<symbol id="i-truck" viewBox="0 0 24 24"><path d="M14 16.5V6.5H3v10h2.2M14 9.5h3.6l3.4 3.6v3.4h-2M9 16.5h5.2"/><circle cx="7.1" cy="17" r="1.9"/><circle cx="16.6" cy="17" r="1.9"/></symbol>' +
    '<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3.5 5 6.2v5.3c0 4.3 2.9 7.6 7 9 4.1-1.4 7-4.7 7-9V6.2l-7-2.7Z"/><path d="m9 12 2.2 2.2L15.2 10"/></symbol>' +
    '<symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-6.5-5.9-6.5-11a6.5 6.5 0 0 1 13 0c0 5.1-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/></symbol>' +
    '<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>' +
    '<symbol id="i-minus" viewBox="0 0 24 24"><path d="M5 12h14"/></symbol>' +
    '<symbol id="i-star" viewBox="0 0 24 24"><path d="m12 3.2 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 17l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8L12 3.2Z"/></symbol>' +
    '<symbol id="i-phone" viewBox="0 0 24 24"><path d="M6.5 3.5h3l1.5 4-2 1.3a10 10 0 0 0 5.2 5.2l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z"/></symbol>' +
    '<symbol id="i-mail" viewBox="0 0 24 24"><rect x="3.5" y="5.5" width="17" height="13" rx="1.5"/><path d="m4 6.5 8 6 8-6"/></symbol>' +
    '<symbol id="i-chat" viewBox="0 0 24 24"><path d="M4.5 5.5h15v10h-9l-4 3.5v-3.5h-2v-10Z"/></symbol>' +
    '<symbol id="i-swap" viewBox="0 0 24 24"><path d="M4 8.5h13l-3-3M20 15.5H7l3 3"/></symbol>' +
    '<symbol id="i-card" viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12.5" rx="1.5"/><path d="M3 10h18M7 15h4"/></symbol>' +
    '<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"/></symbol>' +
    '</svg>';
  var NAV = [
    ['gaming', 'gaming-pcs.html', 'Gaming PCs'],
    ['ws', 'workstations.html', 'Workstations'],
    ['monitors', 'gear.html?cat=monitors', 'Monitors'],
    ['keyboards', 'gear.html?cat=keyboards', 'Keyboards'],
    ['mice', 'gear.html?cat=mice', 'Mice'],
    ['headsets', 'gear.html?cat=headsets', 'Headsets'],
    ['build', 'builder.html', 'Build your own'],
    ['deals', 'deals.html', 'Deals']
  ];
  var here = doc.body.getAttribute('data-nav') || '';
  if (here === 'gear') here = D.gcat[RD.param('cat')] ? RD.param('cat') : 'monitors';
  function gfirst(c) { return D.gear.filter(function (x) { return x.cat === c; })[0]; }
  var MENU_IMG = {
    gaming: RD.src(RD.find('talos-prime').pics[0], 200), ws: RD.src(RD.find('focal-light-core').pics[0], 200),
    monitors: RD.src(gfirst('monitors').pics[0], 200), keyboards: RD.src(gfirst('keyboards').pics[0], 200), mice: RD.src(gfirst('mice').pics[0], 200), headsets: RD.src(gfirst('headsets').pics[0], 200),
    build: 'img/gpu-hands.webp', deals: D.cdn + '6_Radium_Logo_black.png?width=160'
  };
  var MENU_N = { gaming: RD.gaming.length, ws: RD.workstations.length };
  Object.keys(D.gcat).forEach(function (c) { MENU_N[c] = D.gear.filter(function (x) { return x.cat === c; }).length; });
  function cur(k) { return k === here ? ' aria-current="page"' : ''; }
  function navLinks() { return NAV.map(function (n) { return '<a href="' + n[1] + '"' + cur(n[0]) + (n[0] === 'deals' ? ' class="dl"' : '') + '>' + n[2] + '</a>'; }).join(''); }
  function menuLinks() {
    return NAV.map(function (n) {
      var lt = /monitors|keyboards|mice|headsets|deals|ws/.test(n[0]);
      return '<a href="' + n[1] + '"' + cur(n[0]) + ' class="m"><span class="mi' + (lt ? ' lt' : '') + '"><img src="' + MENU_IMG[n[0]] + '" alt="" loading="lazy"></span><span class="ml">' + n[2] + '</span>' + (MENU_N[n[0]] ? '<span class="mn">' + MENU_N[n[0]] + '</span>' : '') + RD.icon('chev') + '</a>';
    }).join('');
  }
  var LOGO = '<img src="logo/radium-lockup-dark-ink.png" alt="Radium" width="73" height="28">';
  var MARK = '<a class="mark" href="index.html" aria-label="Radium, home">' + LOGO + '</a>';
  var HEADER = '<a class="skip" href="#main">Skip to content</a>' +
    '<a class="sbar" href="deals.html" data-sale><span class="in"><span>' + RD.esc(D.campaign.bar) + '</span><span class="cta">Shop the sale</span>' + RD.icon('chev') + '</span></a>' +
    '<a class="sbar calm" href="help.html#shipping" data-nosale><span class="in"><span>Free shipping on PCs over $1,000</span><span class="cta">Delivery</span>' + RD.icon('chev') + '</span></a>' +
    '<header class="hdr" id="top"><div class="in">' +
    '<button class="ib menu-btn" type="button" data-open="menu" aria-label="Menu">' + RD.icon('menu') + '</button>' + MARK +
    '<button class="sfield" type="button" data-open="search">' + RD.icon('search') + '<span>Search PCs, monitors, keyboards and more</span></button>' +
    '<div class="icons"><button class="ib sbtn" type="button" data-open="search" aria-label="Search">' + RD.icon('search') + '</button>' +
    '<a class="ut" href="track-order.html">' + RD.icon('truck') + 'Track order</a><a class="ut" href="account.html">' + RD.icon('user') + 'Account</a>' +
    '<button class="ib cbtn" type="button" data-open="cart" aria-label="Cart">' + RD.icon('bag') + '<span class="lbl">Cart</span><span class="cnt" hidden>0</span></button></div>' +
    '</div></header>' +
    '<nav class="cats" aria-label="Categories"><div class="in">' + navLinks() + '<span class="fs">' + RD.icon('truck') + 'Free shipping on PCs over $1,000</span></div></nav>';
  var FOOTER = '<footer class="ftr"><div class="wrap"><div class="cols">' +
    '<div>' + MARK + '<p class="addr">207 Hyde St, Yarraville VIC 3013<br>Pick-up Mon to Fri, 9:30 am to 5:30 pm<br><a href="tel:1300935884">1300 935 884</a></p></div>' +
    '<nav aria-label="Shop"><a href="gaming-pcs.html">Gaming PCs</a><a href="workstations.html">Workstations</a><a href="gear.html">Gear</a><a href="builder.html">Build your own</a><a href="quiz.html">Help me choose</a><a href="deals.html">Deals</a></nav>' +
    '<nav class="support" aria-label="Support"><a href="help.html">Help</a><a href="help.html#shipping">Shipping</a><a href="warranty.html">Warranty</a><a href="warranty.html#returns">Returns</a><a href="track-order.html">Track order</a><a href="contact.html">Contact</a><a href="about.html">About</a><a href="account.html">Account</a><a href="blog.html">Blog</a></nav>' +
    '<form class="news" id="news" novalidate><label for="nl">Newsletter</label><div class="nrow"><input class="inp" id="nl" type="email" autocomplete="email" placeholder="Your email" aria-describedby="nl-e"><button class="btn" type="submit">Sign up</button></div><p class="err" id="nl-e" hidden></p><p class="nok" role="status" hidden>Thanks. This is a demo, so nothing was sent.</p></form>' +
    '</div><ul class="paym" aria-label="Payment methods"><li>Visa</li><li>Mastercard</li><li>Amex</li><li>PayPal</li><li>Apple Pay</li><li>Google Pay</li><li>Afterpay</li></ul><div class="demo"><span>Concept demo. Not a live store.</span><button class="sw" type="button" role="switch" aria-checked="false" data-sale-switch>Black Friday mode<i></i></button></div></div></footer>';
  var SHEETS = '<div class="scrim" data-close></div>' +
    '<div class="sheet menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu"><div class="sheet-h">' + MARK + '<button class="ib" type="button" data-close aria-label="Close menu">' + RD.icon('close') + '</button></div>' +
    '<div class="mscroll"><nav aria-label="Menu">' + menuLinks() + '</nav>' +
    '<div class="sub"><a href="quiz.html">Help me choose</a><a href="help.html">Help</a><a href="track-order.html">Track order</a><a href="account.html">Account</a><a href="warranty.html">Warranty</a><a href="about.html">About the workshop</a><a href="contact.html">Contact</a><a href="blog.html">Blog</a><p>207 Hyde St, Yarraville</p></div></div></div>' +
    '<div class="sheet search" id="search" role="dialog" aria-modal="true" aria-label="Search">' +
    '<form role="search" action="gaming-pcs.html"><label class="sr" for="q">Search</label><input class="inp" id="q" name="q" type="search" placeholder="Search PCs and gear" autocomplete="off">' +
    '<button class="ib" type="button" data-close aria-label="Close search">' + RD.icon('close') + '</button></form><div class="sres" aria-live="polite"></div></div>' +
    '<aside class="sheet drawer" id="cart" role="dialog" aria-modal="true" aria-label="Cart"><div class="sheet-h"><h2>Cart</h2><button class="ib" type="button" data-close aria-label="Close cart">' + RD.icon('close') + '</button></div>' +
    '<div class="dlines"></div><div class="dfoot"></div></aside><div class="toast" role="status" aria-live="polite"></div>';

  function mount(id, html) { var el = doc.getElementById(id); if (el) el.outerHTML = html; }
  doc.body.insertAdjacentHTML('afterbegin', SPRITE);
  mount('hdr', HEADER);
  mount('ftr', FOOTER);
  doc.body.insertAdjacentHTML('beforeend', SHEETS);

  /* ---------- sheets ---------- */
  var scrim = RD.$('.scrim'), openSheet = null, lastFocus = null;
  RD.open = function (id) {
    if (openSheet) RD.close(true);
    var el = doc.getElementById(id); if (!el) return;
    lastFocus = doc.activeElement; openSheet = el;
    el.classList.add('on'); scrim.classList.add('on'); doc.body.style.overflow = 'hidden';
    if (id === 'search') { searchRender(); setTimeout(function () { RD.$('#q').focus(); }, 60); }
    else setTimeout(function () { var f = el.querySelector('button,a,input'); f && f.focus(); }, 60);
  };
  RD.close = function (quiet) {
    if (!openSheet) return;
    openSheet.classList.remove('on'); scrim.classList.remove('on'); doc.body.style.overflow = '';
    openSheet = null; if (!quiet && lastFocus) lastFocus.focus();
  };
  RD.openCart = function () { RD.renderCart(); RD.open('cart'); };
  doc.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); o.getAttribute('data-open') === 'cart' ? RD.openCart() : RD.open(o.getAttribute('data-open')); return; }
    if (e.target.closest('[data-close]')) { e.preventDefault(); RD.close(); return; }
    if (e.target.closest('[data-sale-switch]')) { RD.setSale(!RD.sale()); RD.toast(RD.sale() ? 'Black Friday mode on' : 'Black Friday mode off'); return; }
    var s = e.target.closest('[data-addset]'); if (s) { e.preventDefault(); RD.addSet(s.getAttribute('data-addset')); return; }
    var a = e.target.closest('[data-addgear]');
    if (a) { e.preventDefault(); var it = RD.item(a.getAttribute('data-addgear')); if (it) { RD.cart.add(it.id, { qty: 1 }); RD.toast(it.short + ' added to cart'); } }
  });
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') RD.close();
    if (e.key === 'Tab' && openSheet) { /* keep focus inside the open sheet */
      var f = RD.$$('a[href],button:not([disabled]),input,select,textarea', openSheet).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return; var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && doc.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && doc.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  var hdr = RD.$('.hdr');
  window.addEventListener('scroll', function () { hdr.classList.toggle('scrolled', window.scrollY > 48); }, { passive: true });

  var toastT;
  RD.toast = function (msg, undo) {
    var t = RD.$('.toast'); t.innerHTML = '<span>' + RD.esc(msg) + '</span>' + (undo ? '<button type="button" class="undo">Undo</button>' : '');
    t.classList.toggle('top', !!openSheet); t.classList.add('on'); clearTimeout(toastT);
    if (undo) t.querySelector('.undo').onclick = function () { undo(); t.classList.remove('on'); };
    toastT = setTimeout(function () { t.classList.remove('on'); }, undo ? 5000 : 2600);
  };

  function syncSaleSwitch() {
    var on = RD.sale(); root.classList.toggle('sale', on);
    RD.$$('[data-sale-switch]').forEach(function (b) { b.setAttribute('aria-checked', on ? 'true' : 'false'); });
  }
  syncSaleSwitch();

  /* ---------- search ---------- */
  var PAGES = [
    { t: 'Deals', u: 'deals.html', k: 'deals sale black friday offer bundle set fan grill theme pack ready to ship' },
    { t: 'Build your own', u: 'builder.html', k: 'build your own custom pc builder configurator parts' },
    { t: 'Help me choose', u: 'quiz.html', k: 'help me choose quiz find my pc recommend' },
    { t: 'Workstations', u: 'workstations.html', k: 'workstation cad ai data video 3d quote business office' },
    { t: 'Gear', u: 'gear.html', k: 'gear peripherals accessories monitor keyboard mouse mice headset' },
    { t: 'How much fps do you need for 144 Hz?', u: 'help-fps-144hz.html', k: 'fps 144hz hz monitor refresh help guide' },
    { t: 'Help', u: 'help.html', k: 'help warranty shipping support faq knowledge' },
    { t: 'Track order', u: 'track-order.html', k: 'track order status delivery' },
    { t: 'Contact', u: 'contact.html', k: 'contact phone email address yarraville pickup' },
    { t: 'Blog', u: 'blog.html', k: 'blog build story theme packs' }
  ];
  function norm(s) { return String(s).toLowerCase().replace(/[^a-z0-9]/g, ''); }
  RD.search = function (q) {
    var toks = String(q).toLowerCase().split(/\s+/).map(norm).filter(Boolean);
    if (!toks.length) return { products: [], gear: [], pages: [] };
    var hit = function (h) { h = norm(h); return toks.every(function (t) { var t2 = t.replace(/^(rtx|rx|ryzen|core)/, ''); return h.indexOf(t) > -1 || (t2.length > 1 && h.indexOf(t2) > -1); }); };
    return {
      products: D.products.filter(function (p) { return hit(p.name + ' ' + p.gpu + ' ' + p.cpu + ' ' + p.ram + 'gb ' + (p.type === 'w' ? 'workstation ' + D.uses[p.use].name : 'gaming pc')); }),
      gear: D.gear.filter(function (p) { return hit(p.name + ' ' + p.brand + ' ' + D.gcat[p.cat] + ' ' + p.spec + (p.cat === 'mice' ? ' mouse' : '')); }),
      pages: PAGES.filter(function (g) { return hit(g.t + ' ' + g.k); })
    };
  };
  function searchRender() {
    var q = RD.$('#q').value.trim(), box = RD.$('.sres');
    if (!q) {
      box.innerHTML = '<div class="quick"><a class="chip" href="gaming-pcs.html?budget=lt2">Under $2,000</a><a class="chip" href="gaming-pcs.html?ship=rts">Ready to ship</a><a class="chip" href="gear.html?cat=monitors">Monitors</a><a class="chip" href="gear.html?cat=keyboards">Keyboards</a><a class="chip" href="workstations.html">Workstations</a></div>';
      return;
    }
    var r = RD.search(q), h = '';
    r.products.concat(r.gear).slice(0, 8).forEach(function (p) {
      h += '<a href="' + RD.url(p) + '"><span class="th' + RD.fit(p) + '">' + RD.pic(p, { alt: '', w: 200 }) + '</span><span><b>' + RD.esc(RD.title(p)) + '</b><span>' + RD.esc(RD.specs(p)) + '</span></span><em>' + RD.fmt(p.price) + '</em></a>';
    });
    r.pages.slice(0, 4).forEach(function (g) { h += '<a href="' + g.u + '" style="grid-template-columns:1fr"><b>' + RD.esc(g.t) + '</b></a>'; });
    box.innerHTML = h || '<p class="none">No match for "' + RD.esc(q) + '"</p>';
  }
  RD.$('#q').addEventListener('input', searchRender);
  RD.$('#search form').addEventListener('submit', function (e) {
    var q = RD.$('#q').value.trim(), r = RD.search(q);
    if (!q) { e.preventDefault(); return; }
    var pcs = r.products.filter(function (p) { return p.type !== 'w'; });
    if (!pcs.length && r.gear.length) { e.preventDefault(); location.href = 'gear.html?q=' + encodeURIComponent(q); }
    else if (!pcs.length && r.products.length) { e.preventDefault(); location.href = RD.url(r.products[0]); }
  });

  /* ---------- trust: Google rating, real reviews, true facts, a builder to talk to ---------- */
  var G = D.google;
  RD.stars = function (n) { var h = '<span class="stars" role="img" aria-label="' + n + ' out of 5 stars">'; for (var i = 1; i <= 5; i++) h += RD.icon('star', i <= Math.round(n) ? 'on' : 'off'); return h + '</span>'; };
  RD.rateLine = function (href) {
    return '<a class="rate" href="' + (href || G.url) + '"' + (href ? '' : ' target="_blank" rel="noopener"') + '>' + RD.icon('star', 'on') + '<span><b>' + G.rating + ' on Google</b>, ' + G.count + ' reviews</span></a>';
  };
  RD.reviewsBand = function (id) {
    return '<section class="revs" id="' + (id || 'reviews') + '" aria-labelledby="rv-h"><div class="sh"><h2 class="h2" id="rv-h">' + G.rating + ' on Google, ' + G.count + ' reviews</h2>' +
      '<a class="link" href="' + G.url + '" target="_blank" rel="noopener">Read all reviews on Google</a></div><div class="rail rv">' +
      G.reviews.map(function (r) {
        return '<figure class="rvc"><figcaption>' + RD.stars(r.stars) + '</figcaption><blockquote>\u201c' + RD.esc(r.text) + '\u201d</blockquote><p class="who"><b>' + RD.esc(r.name) + '</b><span>' + r.month + ', Google</span></p></figure>';
      }).join('') + '</div></section>';
  };
  RD.trustStrip = function (cls) {
    return '<ul class="trust-s' + (cls ? ' ' + cls : '') + '" aria-label="Why buy from Radium">' + [
      ['shield', '3-year warranty, parts and labour, extendable to 5 years'],
      ['swap', 'We pay shipping both ways on warranty repairs'],
      ['chat', 'Lifetime tech support'],
      ['pin', 'Built and tested at 207 Hyde St, Yarraville'],
      ['truck', 'Free shipping on PCs over $1,000'],
      ['card', 'Afterpay and PayPal']
    ].map(function (t) { return '<li>' + RD.icon(t[0]) + '<span>' + t[1] + '</span></li>'; }).join('') + '</ul>';
  };
  RD.talk = function () {
    return '<div class="talk"><p class="tt">Talk to a builder</p><div class="tl"><a href="tel:1300935884">' + RD.icon('phone') + '1300 935 884</a><a href="mailto:sales@radiumpcs.com.au">' + RD.icon('mail') + 'Email</a><a href="contact.html#f">' + RD.icon('chat') + 'Chat</a></div></div>';
  };
  /* newsletter: shows success only */
  var nf = RD.$('#news');
  if (nf) nf.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = RD.$('#nl').value.trim(), er = RD.$('#nl-e'), ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    er.hidden = ok; er.textContent = ok ? '' : 'Enter an email like name@example.com';
    RD.$('#nl').setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (ok) { nf.querySelector('.nrow').hidden = true; nf.querySelector('.nok').hidden = false; } else RD.$('#nl').focus();
  });

  /* ---------- cart drawer ---------- */
  RD.renderCart = function () {
    var n = RD.cart.count();
    RD.$$('.cnt').forEach(function (c) { c.textContent = n; c.hidden = !n; });
    RD.$$('[data-open="cart"]').forEach(function (b) { b.setAttribute('aria-label', 'Cart, ' + n + (n === 1 ? ' item' : ' items')); });
    var lines = RD.$('.dlines'), foot = RD.$('.dfoot');
    if (!lines) return;
    if (!cart.length) {
      lines.innerHTML = '<div class="empty"><p class="h3">Your cart is empty</p><a class="btn" href="gaming-pcs.html">Shop gaming PCs</a><a class="link" href="gear.html">Shop gear</a></div>';
      foot.innerHTML = ''; foot.style.display = 'none'; return;
    }
    foot.style.display = '';
    var latest = null, pcOver = false, war = 0;
    lines.innerHTML = cart.map(function (l) {
      var p = RD.lineItem(l), pr = RD.price(p, l.sel), sh = RD.ship(p);
      if (!latest || sh.date > latest.date) latest = sh;
      var thumb = '<a class="th' + RD.fit(p) + '" href="' + RD.url(p) + '" tabindex="-1">' + RD.pic(p, { alt: '', w: 200 }) + '</a>';
      if (RD.isGear(p)) {
        var q = l.sel.qty || 1;
        return '<div class="line"><div class="top">' + thumb + '<div><h3><a href="' + RD.url(p) + '">' + RD.esc(p.short) + '</a></h3><p>' + RD.esc(p.spec) + '</p><b class="lp">' + RD.fmt(pr.total) + '</b></div></div>' +
          '<div class="acts"><div class="qty" role="group" aria-label="Quantity of ' + RD.esc(p.short) + '"><button type="button" data-q="' + l.id + '" data-d="-1" aria-label="One fewer"' + (q < 2 ? ' disabled' : '') + '>' + RD.icon('minus') + '</button><span aria-live="polite">' + q + '</span><button type="button" data-q="' + l.id + '" data-d="1" aria-label="One more"' + (q > 8 ? ' disabled' : '') + '>' + RD.icon('plus') + '</button></div>' +
          '<button class="tlink muted" type="button" data-remove="' + l.id + '">Remove</button></div></div>';
      }
      if (p.price >= 1000) pcOver = true;
      war = Math.max(war, +l.sel.war || 3);
      if (p.type === 'b') {
        return '<div class="line"><div class="top">' + thumb + '<div><h3><a href="' + RD.esc(p.url) + '">' + RD.esc(p.name) + '</a></h3><b class="lp">' + RD.fmt(pr.total) + '</b></div></div>' +
          '<ul class="adds parts">' + l.sel.parts.map(function (x) { return '<li><span>' + RD.esc(x[0]) + '</span><span>' + RD.esc(x[1]) + '</span></li>'; }).join('') + '</ul>' +
          '<div class="acts"><a class="tlink" href="' + RD.esc(p.url) + '&edit=' + l.id + '">Edit build</a><button class="tlink muted" type="button" data-remove="' + l.id + '">Remove</button></div></div>';
      }
      var ups = pr.ups.filter(function (u) { return !/^\d+ (GB|TB) (memory|SSD)$/.test(u.label); }).map(function (u) { return u.label; });
      var specs = RD.gpu(p) + ', ' + p.cpu + ', ' + l.sel.mem + ' GB, ' + l.sel.sto + ' TB';
      var adds = pr.adds.map(function (a) { return '<li><span>' + RD.esc(a.label) + '</span><span>' + (a.free ? 'Free' : '+' + RD.fmt(a.add)) + '</span></li>'; }).join('');
      return '<div class="line"><div class="top">' + thumb +
        '<div><h3><a href="' + RD.url(p) + '">' + RD.esc(p.name) + '</a></h3><p>' + RD.esc(specs + (ups.length ? ', ' + ups.join(', ') : '')) + '</p>' +
        '<b class="lp">' + RD.fmt(pr.total) + '</b></div></div>' +
        (adds ? '<ul class="adds">' + adds + '</ul>' : '') +
        '<div class="acts"><a class="tlink" href="' + RD.url(p) + '&edit=' + l.id + '">Edit build</a><button class="tlink muted" type="button" data-remove="' + l.id + '">Remove</button></div></div>';
    }).join('');
    var tot = RD.cart.total();
    lines.insertAdjacentHTML('beforeend', '<div class="cextra">' + RD.rateLine() + RD.talk() + '</div>');
    var pick = RD.store.get('rdsf-pick', 0) === 1;
    foot.innerHTML = '<div class="seg dsel" role="group" aria-label="Delivery"><button type="button" data-pick="0" aria-pressed="' + !pick + '">Delivery</button><button type="button" data-pick="1" aria-pressed="' + pick + '">Pick up from Yarraville</button></div><ul class="ticks">' +
      (pick ? '<li>' + RD.icon('pin') + 'Free pick-up, 207 Hyde St, Yarraville, Mon to Fri 9:30 am to 5:30 pm</li>' : '<li>' + RD.icon('check') + (pcOver ? 'Free standard shipping' : 'Shipping worked out at checkout') + '</li>') +
      '<li>' + RD.icon('check') + RD.esc(pick ? latest.short.replace('ships by', 'ready by').replace('Usually out', 'Usually ready') : latest.short) + '</li>' +
      (war ? '<li>' + RD.icon('check') + war + '-year warranty on the PC, parts and labour</li>' : '') + '</ul>' +
      '<div class="tot"><span>Total</span><b>' + RD.fmt(tot) + '</b></div>' +
      '<p class="gst">GST included (' + RD.fmt(tot / 11) + ')</p>' +
      '<button class="btn" type="button" data-checkout style="width:100%">Checkout</button><p class="note" hidden>Concept demo: checkout is switched off.</p>';
  };
  RD.$('#cart').addEventListener('click', function (e) {
    var r = e.target.closest('[data-remove]');
    if (r) {
      var id = r.getAttribute('data-remove'), idx = cart.map(function (x) { return x.id; }).indexOf(id), l = cart[idx];
      RD.cart.remove(id);
      RD.toast((l ? RD.title(RD.lineItem(l)) : 'Item') + ' removed', l ? function () { cart.splice(idx, 0, l); save(); } : null);
      var f = RD.$('#cart [data-remove], #cart .btn'); f && f.focus();
      return;
    }
    var qb = e.target.closest('[data-q]');
    if (qb && !qb.disabled) {
      var ln = RD.cart.get(qb.getAttribute('data-q')); if (!ln) return;
      ln.sel.qty = Math.max(1, Math.min(9, (ln.sel.qty || 1) + +qb.getAttribute('data-d'))); save();
      var again = RD.$('#cart [data-q="' + ln.id + '"][data-d="' + qb.getAttribute('data-d') + '"]');
      if (again && !again.disabled) again.focus(); else { again = RD.$('#cart [data-q="' + ln.id + '"]:not([disabled])'); again && again.focus(); }
      return;
    }
    var pk = e.target.closest('[data-pick]');
    if (pk) { RD.store.set('rdsf-pick', +pk.getAttribute('data-pick')); RD.renderCart(); var again2 = RD.$('#cart [data-pick="' + pk.getAttribute('data-pick') + '"]'); again2 && again2.focus(); return; }
    if (e.target.closest('[data-checkout]')) { var nt = RD.$('#cart .note'); nt.hidden = false; }
  });
  /* Draw the cart once the whole script has run, so every helper it calls exists. */
  Promise.resolve().then(function () { RD.renderCart(); });
  window.addEventListener('storage', function (e) { if (e.key === KC) { cart = RD.store.get(KC, []).filter(valid); RD.renderCart(); } });

  /* ---------- shared tile markup: price first, flat white ---------- */
  RD.tile = function (p, o) {
    o = o || {};
    var gear = RD.isGear(p), sh = RD.ship(p), stk = '', fps = '';
    if (!gear && p.ship === 'rts') stk += '<span class="pill ok">Ready to ship</span>';
    if (o.game && p.fps) {
      var res = o.res || p.tier, gname = D.games.filter(function (g) { return g.k === o.game; })[0].name;
      fps = '<span class="fp">' + p.fps[o.game][RD.resIdx[res]] + ' fps in ' + gname + ' at ' + RD.resName[res] + ', estimated</span>';
    }
    var sp = gear ? RD.esc(p.spec) : RD.esc(RD.gpu(p)) + '<br>' + RD.esc(p.cpu);
    return '<a class="tile" href="' + RD.url(p) + '"><span class="im' + RD.fit(p) + '">' + RD.pic(p, { alt: '' }) +
      (stk ? '<span class="stk">' + stk + '</span>' : '') + (p.video ? '<span class="vid">' + RD.icon('play', '') + 'Build video</span>' : '') + '</span>' +
      '<span class="tx"><b class="pr num">' + RD.fmt(p.price) + '</b><h3 class="nm">' + RD.esc(RD.title(p)) + '</h3><span class="sp">' + sp + '</span>' + fps +
      '<span class="ship">' + RD.icon('truck') + RD.esc(sh.short) + '</span></span></a>';
  };
  /* a set: one PC plus gear, priced as the sum */
  RD.setCard = function (s) {
    var pc = RD.find(s.pc), items = s.gear.map(RD.item);
    return '<div class="set"><a class="sp1" href="' + RD.url(pc) + '"><span class="im">' + RD.pic(pc, { alt: pc.name }) + '</span></a>' +
      '<div class="sg">' + items.map(function (g) { return '<a class="im fit" href="' + RD.url(g) + '" title="' + RD.esc(g.short) + '">' + RD.pic(g, { alt: g.short, w: 300 }) + '</a>'; }).join('') + '</div>' +
      '<div class="stx"><h3>' + RD.esc(s.name) + '</h3><p>' + RD.esc(pc.name) + ' + ' + items.length + ' pieces of gear</p><b class="num">' + RD.fmt(RD.setTotal(s)) + '</b>' +
      '<button class="btn" type="button" data-addset="' + s.id + '">Add the set</button></div></div>';
  };
})();
