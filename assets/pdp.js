/* Case sizes in mm, width x height x depth (concept figures). */
function RD_DIMS(cs) {
  var t = [['NR200', '185 × 292 × 376'], ['Terra', '128 × 217 × 338'], ['Fractal North', '215 × 469 × 447'], ['AP202', '205 × 461 × 350'],
    ['Antec C8', '240 × 485 × 464'], ['Flux', '220 × 492 × 457'], ['DLM 22', '220 × 430 × 400'], ['CG330', '210 × 455 × 410'],
    ['Focal', '205 × 395 × 400'], ['Athena', '220 × 440 × 410'], ['GC10M', '210 × 420 × 400'], ['Kudan', '210 × 410 × 395'], ['Talos', '215 × 480 × 440']];
  for (var i = 0; i < t.length; i++) if (String(cs).indexOf(t[i][0]) > -1) return t[i][1] + ' mm';
  return '210 × 430 × 400 mm';
}
/* Product page (gaming and workstation PCs): swipeable gallery of the real listing photos (build video as an optional
   last slide), buy block with estimated fps and a resolution switch, upgrades with +$, theme packs, fan grills,
   complete your setup (gear), what's in the price, specs, step up or down, sticky add-to-cart, edit from cart. */
document.addEventListener('DOMContentLoaded', function () {
  var D = RD.D, $ = RD.$, $$ = RD.$$, esc = RD.esc;
  var box = $('#pdp');
  var p = RD.find(RD.param('id') || 'talos-prime');
  if (!p) {
    box.innerHTML = '<div class="miss wrap"><h1 class="h2">We couldn’t find that PC</h1><a class="btn" href="gaming-pcs.html">Shop gaming PCs</a><a class="link" href="workstations.html">Workstations</a></div>';
    $('#dock').remove();
    return;
  }
  var ws = p.type === 'w';
  document.title = p.name + ' | Radium concept demo';
  if (ws) $$('.cats a').forEach(function (a) { if (a.getAttribute('href') === 'workstations.html') a.setAttribute('aria-current', 'page'); else if (a.getAttribute('href') === 'gaming-pcs.html') a.removeAttribute('aria-current'); });

  var editId = RD.param('edit'), editLine = editId && RD.cart.get(editId);
  var sel = editLine && editLine.pid === p.id ? JSON.parse(JSON.stringify(editLine.sel)) : RD.defaults(p);
  if (!editLine || editLine.pid !== p.id) editId = null;
  var res = p.tier || 1440;

  /* gallery: the real listing photos first; the build video (if this PC has one) is an optional last slide */
  var slides = p.pics.length ? p.pics.map(function (u, i) { return { k: 'p', i: i }; }) : [{ k: 's' }];
  if (p.video) slides.push({ k: 'v' });
  function slideImg(s, eager, thumb) {
    if (s.k === 'p') return RD.pic(p, { i: s.i, w: thumb ? 200 : 900, eager: eager, alt: thumb ? '' : undefined });
    return RD.img(p.img, { eager: eager, alt: thumb ? '' : s.k === 'v' ? 'Still from the build video' : p.img.alt });
  }
  var groups = RD.groups(p);
  var cols = { mem: 'opts', sto: 'opts three', sto2: 'opts three', cool: 'opts one', win: 'opts one', war: 'opts three' };
  function addTxt(a) { return a ? '+' + RD.fmt(a) : ''; }

  var h = '';
  h += '<nav class="crumb wrap-d" aria-label="Breadcrumb"><a class="link" href="' + (ws ? 'workstations.html' : 'gaming-pcs.html') + '">' + (ws ? 'Workstations' : 'Gaming PCs') + '</a></nav>';
  h += '<div class="pd wrap-d"><div class="gal">' +
    '<div class="gtrack" id="gtrack" tabindex="0" role="region" aria-label="Photos, swipe for more">' + slides.map(function (s, i) {
      return '<figure class="gs' + (s.k === 'v' ? ' vs' : '') + RD.fit(p) + '">' + slideImg(s, i === 0) +
        (s.k === 'v' ? '<button class="play" type="button" data-play><i>' + RD.icon('play', '') + '</i>Play build video</button>' : '') + '</figure>';
    }).join('') + '</div>' +
    (slides.length > 1 ? '<div class="dots" aria-hidden="true">' + slides.map(function (s, i) { return '<i' + (i ? '' : ' class="on"') + '></i>'; }).join('') + '</div>' +
    '<div class="thumbs" role="group" aria-label="Photos">' + slides.map(function (s, i) {
      return '<button type="button" data-g="' + i + '" aria-pressed="' + (i === 0) + '" aria-label="' + (s.k === 'v' ? 'Build video' : 'Photo ' + (i + 1)) + '"' + (s.k === 'v' ? ' class="tv"' : '') + '>' + slideImg(s, false, true) + (s.k === 'v' ? '<span>' + RD.icon('play', '') + 'Video</span>' : '') + '</button>';
    }).join('') + '</div>' : '') + '</div>';

  /* buy block */
  h += '<div class="side"><div class="buy blk" id="buy"><h1 class="nm">' + esc(p.name) + '</h1>' +
    '<div class="prow"><b class="num" data-total></b><span>inc. GST</span></div>' + RD.rateLine('#reviews') +
    '<p class="ap" data-paylater></p>' +
    (ws ? '' : '<p class="gift" data-sale><span class="pill or">Free</span>' + esc(D.campaign.short) + ' with this PC</p>') +
    '<dl class="ks"><div><dt>Graphics</dt><dd>' + esc(RD.gpu(p)) + '</dd></div><div><dt>Processor</dt><dd>' + esc(p.cpu) + '</dd></div><div><dt>Memory</dt><dd data-mem></dd></div></dl>';
  if (!ws) {
    h += '<div class="fpsb" id="fps"><div class="fh"><h2>Estimated fps</h2><div class="seg" role="group" aria-label="Screen">' + [1080, 1440, 2160].map(function (r) {
      return '<button type="button" data-res="' + r + '" aria-pressed="false">' + RD.resName[r] + '</button>';
    }).join('') + '</div></div><dl class="fpsg" data-fps></dl><p class="fnote">High settings. Estimates, not measured on this exact PC.</p></div>';
  } else {
    h += '<p class="made"><span>Made for</span>' + esc(D.uses[p.use].apps) + '</p>';
  }
  h += '<p class="shipline">' + RD.icon('truck') + '<span><b>Free shipping.</b> <span data-ship></span></span></p>' +
    '<div class="acts"><button class="btn pb" type="button" id="add"><span>' + (editId ? 'Update cart' : 'Add to cart') + '</span><span data-total></span></button>' +
    (ws ? '<a class="btn ghost" href="workstations.html?build=' + p.id + '&qty=3#quote">Quote 3 or more</a>' : '') + '</div>' +
    RD.trustStrip('list') + RD.talk() + '</div>';
  /* upgrades */
  h += '<section class="blk" id="ups" aria-labelledby="ups-h"><h2 id="ups-h">Upgrades</h2>' + groups.map(function (g) {
    return '<details class="acc"><summary><span class="al">' + g.label + '</span><span class="av" data-sum="' + g.k + '"></span>' + RD.icon('chev') + '</summary><div class="' + cols[g.k] + '" role="group" aria-label="' + g.label + '">' + g.opts.map(function (o) {
      return '<button class="o" type="button" data-k="' + g.k + '" data-v="' + o.v + '" aria-pressed="false">' + esc(o.label) + '<span>' + addTxt(o.add) + '</span></button>';
    }).join('') + '</div></details>';
  }).join('') + '</section>';
  if (!ws) {
    h += '<section class="blk" id="addons" aria-labelledby="tp-h"><h2 id="tp-h">Theme packs</h2><p class="sub">Grills for all ' + p.fans + ' fans, charms in the box.</p><div class="packs" role="group" aria-label="Theme pack">' +
      '<button class="pk" type="button" data-theme="" aria-pressed="false"><span class="im none">None</span><b>No pack</b></button>' +
      D.themes.map(function (t) {
        return '<button class="pk" type="button" data-theme="' + t.id + '" aria-pressed="false"><span class="im"><img src="' + D.cdn + t.img + '?width=400" alt="' + esc(t.alt) + '" loading="lazy"></span><b>' + t.name + '</b><span class="p">+' + RD.fmt(t.price) + '</span></button>';
      }).join('') + '</div></section>';
    h += '<section class="blk" id="grills" aria-labelledby="fg-h"><h2 id="fg-h">Fan grills</h2>' +
      '<div class="grp"><p>Design <b data-gname></b></p><div class="gd" role="group" aria-label="Grill design">' + D.grills.designs.map(function (d) {
        return '<button type="button" data-gd="' + d.id + '" aria-label="' + esc(d.name) + '" aria-pressed="false"><img data-gimg="' + d.id + '" alt="" loading="lazy"></button>';
      }).join('') + '</div></div>' +
      '<div class="grp"><p>Colour</p><div class="seg" role="group" aria-label="Grill colour">' + D.grills.colours.map(function (c) {
        return '<button type="button" data-gc="' + c.v + '" aria-pressed="false">' + c.label + '</button>';
      }).join('') + '</div></div>' +
      '<div class="grp"><p>Pack</p><div class="opts" role="group" aria-label="Grill pack" data-packs></div></div></section>';
  }
  h += '</div></div>';

  /* below: complete your setup, in the price, specs, step up or down, delivery and warranty */
  var big = p.price >= 3000, mid = p.price >= 2000;
  var setup = [p.tier === 2160 ? 'msi-mag-321cqf' : p.tier === 1440 || mid ? 'msi-mag-275qf' : 'msi-mag-255f', big ? 'keychron-q6-he' : mid ? 'nuphy-field75-he' : 'mchose-ace-68', big ? 'wlmouse-beast-x-v2' : mid ? 'keychron-g6-he' : 'mchose-a5-v3', mid ? 'mchose-v9-turbo' : 'mchose-v9-pro'].map(RD.item);
  h += '<div class="more wrap-d">';
  h += '<section class="blk wide" aria-labelledby="cs-h"><div class="shd"><h2 id="cs-h">Complete your setup</h2><a class="link" href="gear.html">All gear</a></div><div class="gcs">' + setup.map(function (g) {
    return '<div class="gc"><a class="im fit" href="' + RD.url(g) + '" tabindex="-1">' + RD.pic(g, { alt: '', w: 300 }) + '</a><a class="gn" href="' + RD.url(g) + '">' + esc(g.short) + '</a><span class="gsp">' + esc(g.spec) + '</span><b class="num">' + RD.fmt(g.price) + '</b><button class="btn ghost" type="button" data-addgear="' + g.id + '">Add</button></div>';
  }).join('') + '</div><button class="btn setb" type="button" data-pdpset>Add the PC and all four, <span data-settotal></span></button></section>';
  h += '<section class="blk" aria-labelledby="ip-h"><h2 id="ip-h">In the price</h2><ul class="list ticks">' +
    ['3-year warranty, parts and labour', 'Lifetime tech support', 'Free standard shipping', 'GST included', 'Pick-up from Yarraville at checkout', 'Afterpay and PayPal at checkout'].map(function (t) { return '<li>' + RD.icon('check') + t + '</li>'; }).join('') + '</ul></section>';
  h += '<section class="blk" aria-labelledby="sp-h"><h2 id="sp-h">Specs</h2><dl class="spec" data-specs></dl></section>';
  var fam = (ws ? RD.workstations : RD.gaming).slice().sort(function (a, b) { return a.price - b.price || (a.id < b.id ? -1 : 1); });
  var at = fam.indexOf(p), trio = [fam[at - 1], p, fam[at + 1]].filter(Boolean);
  h += '<section class="blk wide" aria-labelledby="cmp-h"><div class="shd"><h2 id="cmp-h">Step up or down</h2><a class="link" href="compare.html?ids=' + trio.map(function (q) { return q.id; }).join(',') + '">Compare in detail</a></div><div class="cmp" style="grid-template-columns:repeat(' + trio.length + ',minmax(0,1fr))">' + trio.map(function (q) {
    return '<a href="' + RD.url(q) + '"' + (q === p ? ' aria-current="page" class="me"' : '') + '><span class="im' + RD.fit(q) + '">' + RD.pic(q, { alt: '', w: 300 }) + '</span><b class="num cp">' + RD.fmt(q.price) + '</b><span class="cn">' + esc(q.name) + '</span><span>' + esc(RD.gpu(q)) + '</span>' + (q.fps ? '<span data-cmpfps="' + q.id + '"></span>' : '') + '</a>';
  }).join('') + '</div></section>';
  h += '<section class="blk wide" aria-label="Delivery and warranty">' +
    '<details class="acc big"><summary><span class="al">Delivery and pick-up</span>' + RD.icon('chev') + '</summary><p>' + (p.ship === 'rts' ? 'Ready to ship: usually out the next business day (12 pm Melbourne cut-off).' : 'Usually ships in 5 to 8 business days.') + ' Free standard shipping on PCs over $1,000. Or pick it up from 207 Hyde St, Yarraville, Mon to Fri, 9:30 am to 5:30 pm.</p></details>' +
    '<details class="acc big"><summary><span class="al">Warranty and support</span>' + RD.icon('chev') + '</summary><p>3 years, parts and labour, return-to-base, and Radium pays shipping both ways. Extend to 4 years for $149 or 5 years for $249 above. Lifetime tech support. <a class="link" href="warranty.html">Warranty details</a></p></details>' +
    '<details class="acc big"><summary><span class="al">What if it arrives damaged?</span>' + RD.icon('chev') + '</summary><p>Contact us and we\u2019ll sort it. Call 1300 935 884 or email sales@radiumpcs.com.au.</p></details>' +
    '</section>';
  h += '<div class="blk wide rvw">' + RD.reviewsBand('reviews') + '</div>';
  var rv = RD.store.get('rdsf-rv', []).filter(function (id) { return id !== p.id && RD.find(id); }).slice(0, 4);
  if (rv.length) h += '<section class="blk wide" aria-labelledby="rv2-h"><h2 id="rv2-h">Recently viewed</h2><div class="rail">' + rv.map(function (id) { return RD.tile(RD.find(id)); }).join('') + '</div></section>';
  RD.store.set('rdsf-rv', [p.id].concat(RD.store.get('rdsf-rv', []).filter(function (id) { return id !== p.id; })).slice(0, 8));
  h += '</div>';
  box.innerHTML = h;

  /* dock */
  var dock = $('#dock');
  dock.innerHTML = '<span class="nm">' + esc(p.name) + '</span><div><b data-total></b><span class="l" data-shipshort></span></div><button class="btn" type="button" data-add>' + (editId ? 'Update cart' : 'Add to cart') + '</button>';

  /* ---------- render state ---------- */
  function optLabel(k) { var g = groups.filter(function (x) { return x.k === k; })[0]; var o = g.opts.filter(function (x) { return String(x.v) === String(sel[k]); })[0] || g.opts[0]; return o.label; }
  function render() {
    var pr = RD.price(p, sel), sh = RD.ship(p);
    $$('[data-total]').forEach(function (e) { e.textContent = RD.fmt(pr.total); });
    $('[data-settotal]').textContent = RD.fmt(pr.total + setup.reduce(function (t, g) { return t + g.price; }, 0));
    var q4 = pr.total / 4;
    $('[data-paylater]').innerHTML = 'or 4 × <b>$' + q4.toLocaleString('en-AU', { minimumFractionDigits: q4 % 1 ? 2 : 0, maximumFractionDigits: 2 }) + '</b> with Afterpay or PayPal';
    $('[data-mem]').textContent = optLabel('mem').replace(' ', '') + ' ' + p.ramType;
    groups.forEach(function (g) { var o = g.opts.filter(function (x) { return String(x.v) === String(sel[g.k]); })[0] || g.opts[0]; $('[data-sum="' + g.k + '"]').innerHTML = esc(o.label) + (o.add ? ' <i>+' + RD.fmt(o.add) + '</i>' : ''); });
    $$('[data-cmpfps]').forEach(function (e) { var q = RD.find(e.dataset.cmpfps); e.textContent = q.fps.fn[RD.resIdx[res]] + ' fps in Fortnite, ' + RD.resName[res]; });
    $('[data-ship]').textContent = sh.range;
    $('[data-shipshort]').textContent = sh.short;
    $$('[data-k]').forEach(function (b) { b.setAttribute('aria-pressed', String(sel[b.dataset.k]) === b.dataset.v); });
    if (!ws) {
      $$('[data-theme]').forEach(function (b) { b.setAttribute('aria-pressed', (sel.theme || '') === b.dataset.theme); });
      var g = sel.grill, gd = RD.grillDesign(g ? g.d : 'logo'), col = g ? g.c : 'black';
      $('[data-gname]').textContent = gd.name;
      $$('[data-gd]').forEach(function (b) {
        var d = RD.grillDesign(b.dataset.gd);
        b.setAttribute('aria-pressed', !!g && g.d === d.id);
        var im = b.querySelector('img'), src = D.grillImg(d, col, 200);
        if (im.getAttribute('src') !== src) im.setAttribute('src', src);
      });
      $$('[data-gc]').forEach(function (b) {
        b.disabled = !!gd.only && gd.only !== b.dataset.gc;
        b.setAttribute('aria-pressed', (gd.only || col) === b.dataset.gc);
      });
      var packs = [{ v: 0, label: 'None' }].concat(D.grills.packs.map(function (k) { return { v: k.v, label: k.v + '-pack' }; }));
      $('[data-packs]').innerHTML = packs.map(function (k) {
        var on = k.v === 0 ? !g : !!g && g.n === k.v, price;
        if (k.v) { var gp = RD.grillPrice({ d: gd.id, c: gd.only || col, n: k.v }, p); price = gp === 0 ? 'Free' : '+' + RD.fmt(gp); }
        return '<button class="o" type="button" data-pack="' + k.v + '" aria-pressed="' + on + '">' + k.label + (k.v ? '<span>' + price + '</span>' : '<span>No grills</span>') + '</button>';
      }).join('');
      $$('[data-res]').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.res === res); });
      $('[data-fps]').innerHTML = D.games.map(function (gm) { return '<div><dt>' + gm.name + '</dt><dd class="num">' + p.fps[gm.k][RD.resIdx[res]] + '</dd></div>'; }).join('');
    }
    var rows = [['Graphics', p.gpu], ['Processor', p.cpu], ['Memory', optLabel('mem') + ' ' + p.ramType], ['Storage', optLabel('sto') + ' NVMe SSD' + (sel.sto2 ? ', plus ' + optLabel('sto2') + ' second SSD' : '')], ['Cooler', sel.cool === 'stock' ? 'Included cooler' : optLabel('cool')], ['Case', p.cs], ['Size (W × H × D)', RD_DIMS(p.cs)]];
    if (p.fans) rows.push(['Fans', p.fans + ' × 120 mm']);
    rows.push(['Windows', sel.win === 'none' ? 'Not included' : optLabel('win')], ['Warranty', optLabel('war') + ', parts and labour']);
    if (!ws && sel.theme) rows.push(['Theme pack', RD.theme(sel.theme).name]);
    $('[data-specs]').innerHTML = rows.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('');
  }
  render();

  /* ---------- gallery ---------- */
  var track = $('#gtrack');
  function go(i) { track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' }); mark(i); }
  function mark(i) {
    $$('[data-g]').forEach(function (t) { t.setAttribute('aria-pressed', +t.dataset.g === i); });
    $$('.dots i').forEach(function (d, k) { d.classList.toggle('on', k === i); });
  }
  var st;
  track.addEventListener('scroll', function () { clearTimeout(st); st = setTimeout(function () { mark(Math.round(track.scrollLeft / Math.max(1, track.clientWidth))); }, 60); }, { passive: true });
  track.addEventListener('keydown', function (e) {
    var i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    if (e.key === 'ArrowRight' && i < slides.length - 1) { e.preventDefault(); go(i + 1); }
    if (e.key === 'ArrowLeft' && i > 0) { e.preventDefault(); go(i - 1); }
  });

  /* ---------- events ---------- */
  box.addEventListener('click', function (e) {
    var b;
    if ((b = e.target.closest('[data-k]'))) { var v = b.dataset.v; sel[b.dataset.k] = isNaN(+v) ? v : +v; render(); return; }
    if ((b = e.target.closest('[data-theme]'))) { sel.theme = b.dataset.theme || null; render(); return; }
    if ((b = e.target.closest('[data-gd]'))) { var d = RD.grillDesign(b.dataset.gd); sel.grill = { d: d.id, c: d.only || (sel.grill ? sel.grill.c : 'black'), n: sel.grill ? sel.grill.n : 3 }; render(); return; }
    if ((b = e.target.closest('[data-gc]'))) { if (b.disabled) return; if (!sel.grill) sel.grill = { d: 'logo', c: 'black', n: 3 }; sel.grill.c = b.dataset.gc; render(); return; }
    if ((b = e.target.closest('[data-pack]'))) { var n = +b.dataset.pack; if (!n) sel.grill = null; else { var gd = RD.grillDesign(sel.grill ? sel.grill.d : 'logo'); sel.grill = { d: gd.id, c: gd.only || (sel.grill ? sel.grill.c : 'black'), n: n }; } render(); return; }
    if ((b = e.target.closest('[data-res]'))) { res = +b.dataset.res; render(); return; }
    if ((b = e.target.closest('[data-g]'))) { go(+b.dataset.g); return; }
    if (e.target.closest('[data-play]')) { RD.toast('Build videos play here on the live site'); return; }
    if (e.target.closest('[data-pdpset]')) { RD.cart.add(p.id, JSON.parse(JSON.stringify(sel))); setup.forEach(function (g) { RD.cart.add(g.id, { qty: 1 }); }); RD.openCart(); return; }
    if (e.target.closest('#add')) addToCart();
  });
  dock.addEventListener('click', function (e) { if (e.target.closest('[data-add]')) addToCart(); });
  function addToCart() {
    var s = JSON.parse(JSON.stringify(sel));
    if (editId && RD.cart.get(editId)) { RD.cart.update(editId, s); }
    else { RD.cart.add(p.id, s); }
    RD.openCart();
  }
  document.addEventListener('rd:sale', function () {
    if (!ws && !editId) { if (RD.sale() && !sel.grill) sel.grill = { d: 'logo', c: 'black', n: 3 }; }
    render();
  });

  /* sticky bar once the buy button scrolls away */
  var addBtn = $('#add');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      var on = !en[0].isIntersecting && en[0].boundingClientRect.top < 0;
      dock.classList.toggle('on', on); dock.setAttribute('aria-hidden', !on);
      document.body.style.paddingBottom = on ? '80px' : '';
    }).observe(addBtn);
  }
  if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(function () { t.scrollIntoView(); }, 50); }
});
