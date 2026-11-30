/* Custom PC builder engine (Sale Floor site): prices relative to each base build, compatibility with automatic swaps,
   estimated fps, the build in the URL, and the cart line. Used by builder.html (landing) and build.html (the builder). */
(function () {
  var B = window.RD_BUILD, RB = window.RB = { B: B };
  RB.STEPS = [
    { k: 'cpu', n: 'Processor', g: 'Core', pop: ['r5-7500f', 'r7-7700', 'r7-9800x3d'] },
    { k: 'mb', n: 'Motherboard', g: 'Core' },
    { k: 'ram', n: 'Memory', g: 'Core', pop: ['5-32rgb', '4-32', '5-32'] },
    { k: 'gpu', n: 'Graphics card', g: 'Core' },
    { k: 'ssd', n: 'Storage', g: 'Core', pop: ['1t-nq780', '2t-nq780', '1t-nm990'] },
    { k: 'ssd2', n: 'Second drive', g: 'Core', pop: ['none', '1t-nq780', '2t-nq780'] },
    { k: 'psu', n: 'Power supply', g: 'Power', pop: ['p750-fsp-vic-gd', 'p850-fsp-vita-gd'] },
    { k: 'cool', n: 'Cooler', g: 'Power', pop: ['tr-assassin-rgb', 'radium-240mm-liquid', 'tr-360mm-aqua-elite'] },
    { k: 'fans', n: 'Fans', g: 'Looks', pop: ['f6-radium-argb', 'f6-corsair-rs12'] },
    { k: 'cab', n: 'Cables', g: 'Looks', pop: ['std', 'sl-black', 'sl-white'] },
    { k: 'grill', n: 'Fan grills', g: 'Looks', pop: ['none', 'g3-logo', 'g3-sakura', 'g6-hitmarker'] },
    { k: 'os', n: 'Windows', g: 'Extras', req: true },
    { k: 'acc', n: 'Accessories', g: 'Extras', multi: true, pop: ['a4', 'a11', 'a15', 'a25'] }
  ];
  RB.GROUPS = ['Core', 'Power', 'Looks', 'Extras'];
  RB.base = function (id) { return B.bases.filter(function (b) { return b.id === id; })[0] || null; };
  RB.tbl = function (b, k) { return b.own === 'pw' && B.pw[k] ? B.pw[k] : B.opts[k]; };
  RB.opt = function (b, k, id) { var t = RB.tbl(b, k); for (var i = 0; i < t.length; i++) if (t[i].id === id) return t[i]; return null; };
  function mem(mb) { return mb.sock === 'AM4' ? 'DDR4' : 'DDR5'; }

  /* compatibility: is option o fine for step k in selection s? */
  RB.need = function (b, s) { var g = RB.opt(b, 'gpu', s.gpu), c = RB.opt(b, 'cpu', s.cpu); return Math.max(650, (g ? g.w : 450) + (c && c.hot ? 100 : 0)); };
  RB.ok = function (b, k, o, s) {
    var c = RB.opt(b, 'cpu', s.cpu);
    if (k === 'mb') return o.sock === c.sock;
    if (k === 'ram') { var m = RB.opt(b, 'mb', s.mb); return !m || o.mem === mem(m); }
    if (k === 'psu') return o.w >= RB.need(b, s);
    if (k === 'cool') return !o.box || c.box;
    return true;
  };
  /* fill or fix dependent parts with the cheapest compatible choice; returns the changes */
  RB.resolve = function (b, s) {
    s = JSON.parse(JSON.stringify(s)); var ch = [];
    ['mb', 'ram', 'psu', 'cool'].forEach(function (k) {
      var cur = s[k] && RB.opt(b, k, s[k]);
      if (cur && RB.ok(b, k, cur, s)) return;
      var best = null;
      RB.tbl(b, k).forEach(function (o) {
        if (!RB.ok(b, k, o, s)) return;
        if (!best || o.d < best.d || (o.d === best.d && k === 'cool' && b.look === 'white' && /-w$/.test(o.id))) best = o;
      });
      if (cur) ch.push({ k: k, from: cur, to: best });
      s[k] = best.id;
    });
    return { s: s, ch: ch };
  };
  /* the base build exactly as its card shows it */
  RB.defaults = function (b) {
    var s = { cpu: b.cpu, gpu: b.gpu, ram: b.ram || null, mb: null, psu: null, cool: b.look === 'white' && !RB.opt(b, 'cpu', b.cpu).box ? 'tr-assassin-rgb-w' : null,
      ssd: b.ssd || RB.tbl(b, 'ssd')[0].id, ssd2: 'none', fans: b.look === 'white' ? 'f3-radium-argb-w' : 'f3-radium-argb', cab: 'std', grill: 'none', os: null, acc: [] };
    return RB.resolve(b, s).s;
  };
  RB.start = function (b) { var s = RB.defaults(b); if (RD.sale()) s.grill = 'g3-logo'; return s; };

  /* prices */
  RB.P = function (b, k, id) {
    if (k === 'acc') return (id || []).reduce(function (t, a) { var o = RB.opt(b, 'acc', a); return t + (o ? o.d : 0); }, 0);
    if (!id) return 0;
    var o = RB.opt(b, k, id); if (!o) return 0;
    if (k === 'grill' && RD.sale() && o.k === 3) return 0;
    return o.d;
  };
  var DEF = {};
  RB.total = function (b, s) {
    var d = DEF[b.id] || (DEF[b.id] = RB.defaults(b)), t = b.price;
    RB.STEPS.forEach(function (st) { t += RB.P(b, st.k, s[st.k]) - RB.P(b, st.k, d[st.k]); });
    return t;
  };
  RB.set = function (b, s, k, id) {
    var n = JSON.parse(JSON.stringify(s));
    if (k === 'acc') { var i = n.acc.indexOf(id); if (i > -1) n.acc.splice(i, 1); else n.acc.push(id); } else n[k] = id;
    return RB.resolve(b, n);
  };
  RB.net = function (b, s, k, id) { var r = RB.set(b, s, k, id); return { d: RB.total(b, r.s) - RB.total(b, s), ch: r.ch, s: r.s }; };
  RB.money = function (d) { return (d < 0 ? '−$' : '+$') + Math.abs(Math.round(d)).toLocaleString('en-AU'); };
  var NEEDS = { mb: function (o) { return 'an ' + o.sock + ' motherboard'; }, ram: function (o) { return o.mem + ' memory'; }, psu: function (o) { return 'a ' + o.w + ' W power supply'; }, cool: function () { return 'a cooler'; } };
  RB.note = function (b, ch) {
    if (!ch.length) return '';
    var cost = ch.reduce(function (t, c) { return t + RB.P(b, c.k, c.to.id) - RB.P(b, c.k, c.from.id); }, 0);
    var w = ch.map(function (c) { return NEEDS[c.k](c.to); });
    var list = w.length > 1 ? w.slice(0, -1).join(', ') + ' and ' + w[w.length - 1] : w[0];
    return 'Needs ' + list + '. We’ll switch ' + (ch.length > 1 ? 'them' : 'it') + ' for you (' + RB.money(cost) + ').';
  };
  RB.complete = function (s) { return !!s.os; };

  /* estimated fps: Radium's own figures (assets/data.js) normalised to a Ryzen 5 7500F, then scaled by the chosen processor */
  var W = [1, 0.6, 0.25], CPUREF = { 'Ryzen 5 5600': 0.92, 'Ryzen 5 7500F': 1, 'Core Ultra 5 225F': 1, 'Core Ultra 7 270K Plus': 1.1, 'Ryzen 7 7700X': 1.04 };
  var NORM = {};
  function norm(src) {
    if (NORM[src]) return NORM[src];
    var out = {}, g;
    if (src.indexOf('x:') === 0) {
      var a = norm('talos-core'), c = norm('delta-core-black'), m = { 'x:3050': 0.6, 'x:7600': 0.85 }[src];
      for (g in a) out[g] = a[g].map(function (v, i) { return m ? v * m : (v + c[g][i]) / 2; });
    } else {
      var p = RD.find(src), f = CPUREF[p.cpu] || 1;
      for (g in p.fps) out[g] = p.fps[g].map(function (v, i) { return v / (1 + (f - 1) * W[i]); });
    }
    return (NORM[src] = out);
  }
  RB.fps = function (b, s, game, res) {
    var g = RB.opt(b, 'gpu', s.gpu), c = RB.opt(b, 'cpu', s.cpu), i = RD.resIdx[res];
    if (!g || !g.src) return null;
    var v = norm(g.src)[game][i] * (1 + (c.f - 1) * W[i]);
    return Math.max(5, Math.round(v / 5) * 5);
  };

  /* URL: only the parts that differ from the base */
  RB.query = function (b, s) {
    var d = RB.defaults(b), q = ['base=' + b.id];
    RB.STEPS.forEach(function (st) {
      var v = s[st.k], dv = d[st.k];
      if (st.k === 'acc') { if (v.length) q.push('acc=' + v.join('.')); return; }
      if (st.k === 'grill') { if (v !== 'none') q.push('grill=' + v); else if (RD.sale()) q.push('grill=none'); return; }
      if (v && v !== dv) q.push(st.k + '=' + v);
    });
    return 'build.html?' + q.join('&');
  };
  RB.parse = function (b) {
    var s = RB.start(b), p = new URLSearchParams(location.search);
    RB.STEPS.forEach(function (st) {
      var v = p.get(st.k); if (!v) return;
      if (st.k === 'acc') { s.acc = v.split('.').filter(function (a) { return RB.opt(b, 'acc', a); }); return; }
      if (RB.opt(b, st.k, v)) s[st.k] = v;
    });
    var r = RB.resolve(b, s);
    /* a link may ask for a part that doesn't fit: keep the chosen processor and fix the rest */
    return r.s;
  };

  RB.label = function (b, k, id) { var o = RB.opt(b, k, id); return o ? o.n : ''; };
  RB.cartLine = function (b, s) {
    var parts = [];
    RB.STEPS.forEach(function (st) {
      if (st.k === 'acc') { s.acc.forEach(function (a) { parts.push(['Accessory', RB.label(b, 'acc', a)]); }); return; }
      if (st.k === 'ssd2' && s.ssd2 === 'none') return;
      var o = RB.opt(b, st.k, s[st.k]); if (!o) return;
      var t = o.n + (o.s && st.k !== 'grill' ? ', ' + o.s : '');
      if (st.k === 'grill' && s.grill !== 'none') t = o.n + ', ' + o.s + (RB.P(b, 'grill', s.grill) === 0 ? ', free' : '');
      parts.push([st.n, t]);
    });
    parts.unshift(['Case', b.name + ' case']);
    return { build: 1, base: b.id, name: b.name + ' custom', img: b.img, total: RB.total(b, s), parts: parts, url: RB.query(b, s) };
  };
  RB.img = function (b, w) { return b.img + '?width=' + (w || 600); };
  RB.band = function (p) { return p < 1500 ? 'lt15' : p < 2000 ? 'lt2' : p < 3000 ? 'lt3' : 'gt3'; };
})();
