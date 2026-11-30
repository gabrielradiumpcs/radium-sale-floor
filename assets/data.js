/* Radium demo catalogue (Sale Floor site). Names, parts and estimated fps are copied from radiumpcs.com.au product pages
   (read-only, 30 Nov 2026). Prices mirror the live store on that day; fps are Radium's own estimates at High settings.
   Photos: each gaming PC's own listing photos (research/look-r5-pc-images.json), linked from Radium's CDN.
   Workstations and gear use Radium's own product photos from research/look-r5-store-kit.csv.
   The img/ stills are build-video frames, shown only as the optional "Build video" extra.
   fps arrays are [1080p, 1440p, 4K]. */
window.RD_DATA = (function () {
  // stills: f = file in img/, p = object-position, z = zoom, o = zoom origin
  var S = {
    sff:   { f: 'sff-lit.webp',  p: '45% 55%', z: 1.7, o: '42% 56%', alt: 'Silver small-form PC lit on the studio table' },
    hero:  { f: 'hero-wide.webp', p: '50% 50%', alt: 'Small-form PC on the workshop bench, from its build video' },
    gpuh:  { f: 'gpu-hands.webp', p: '40% 50%', alt: 'Hands peeling the film off a white graphics card' },
    aio:   { f: 'aio-box.webp',   p: '55% 50%', alt: 'Hands opening a liquid cooler box on the bench' },
    itxh:  { f: 'itx-held.webp',  p: '55% 45%', alt: 'A white mini-ITX motherboard held over the desk' },
    gpus:  { f: 'gpu-stand.webp', p: '70% 50%', z: 1.5, o: '74% 55%', alt: 'A white triple-fan graphics card standing on the bench' },
    itxb:  { f: 'itx-box.webp',   p: '40% 50%', alt: 'Hands lifting a motherboard box on the workshop desk' },
    wood:  { f: 'ws-wood.webp',   p: '50% 60%', alt: 'Black compact PC with a walnut base and a triple-fan graphics card' },
    frac:  { f: 'fractal-grey.webp', p: '50% 50%', alt: 'Grey tower PC with a glass side, on a light studio floor' }
  };
  function v(k, extra) { var o = {}; for (var a in S[k]) o[a] = S[k][a]; for (var b in (extra || {})) o[b] = extra[b]; return o; }

  // type g = gaming, w = workstation. ship: rts = ready to ship (next business day), std = usually 5-8 business days
  var P = [
    { id: 'talos-prime', name: 'Talos Prime', gpu: 'RTX 5060 Ti 8GB', cpu: 'Ryzen 5 5600', ram: 16, ramType: 'DDR4', sto: 1, cs: 'Talos E2 ATX', fans: 4, price: 1799, ship: 'std', tier: 1080, min: 14, img: v('hero'),
      fps: { bf6: [90, 70, 25], fn: [85, 70, 40], mr: [110, 90, 45], cs2: [235, 165, 85] } },
    { id: 'frost-core', name: 'FROST Core', gpu: 'RX 9060 8GB', cpu: 'Core Ultra 5 225F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'Darkflash DLM 22 White', fans: 3, price: 1799, ship: 'rts', tier: 1080, min: 12, img: v('sff'),
      fps: { bf6: [90, 60, 30], fn: [80, 60, 30], mr: [90, 65, 35], cs2: [150, 95, 45] } },
    { id: 'mecha-core', name: 'Mecha Core', gpu: 'RX 9060 8GB', cpu: 'Ryzen 5 5500', ram: 16, ramType: 'DDR4', sto: 1, cs: 'Cooler Master NR200 Black', fans: 2, price: 1799, ship: 'rts', tier: 1080, min: 13, img: v('gpus'),
      fps: { bf6: [80, 55, 30], fn: [75, 55, 30], mr: [90, 65, 30], cs2: [150, 95, 45] } },
    { id: 'talos-core', name: 'Talos Core', gpu: 'RX 9060 8GB', cpu: 'Ryzen 5 5600', ram: 16, ramType: 'DDR4', sto: 1, cs: 'Talos E2 ATX', fans: 4, price: 1699, ship: 'std', tier: 1080, min: 14, img: v('frac', { p: '50% 28%' }),
      fps: { bf6: [85, 60, 30], fn: [80, 60, 30], mr: [95, 65, 35], cs2: [150, 95, 45] } },
    { id: 'kudan-elite', name: 'KUDAN Elite', gpu: 'RTX 5060 8GB', cpu: 'Ryzen 5 5600', ram: 16, ramType: 'DDR4', sto: 1, cs: 'Radium Kudan White', fans: 3, price: 1449, ship: 'std', tier: 1080, min: 15, img: v('hero', { z: 1.35, o: '55% 45%' }),
      fps: { bf6: [90, 55, 20], fn: [80, 60, 35], mr: [105, 75, 40], cs2: [215, 145, 75] } },
    { id: 'delta-core-black', name: 'Delta Core Black', gpu: 'RX 9070 GRE 12GB', cpu: 'Ryzen 5 7500F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'DeepCool CG330 Black', fans: 3, price: 1999, ship: 'std', tier: 1440, min: 16, img: v('sff', { z: 1.25, o: '45% 50%' }),
      fps: { bf6: [115, 100, 60], fn: [95, 85, 45], mr: [115, 95, 50], cs2: [235, 155, 75] } },
    { id: 'apex-core', name: 'APEX Core', gpu: 'RTX 5060 Ti 8GB', cpu: 'Ryzen 5 7500F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'ASUS AP202 Black', fans: 6, price: 2149, ship: 'std', tier: 1080, min: 15, img: v('gpus', { z: 2, o: '72% 50%' }),
      fps: { bf6: [115, 80, 30], fn: [90, 70, 40], mr: [110, 90, 50], cs2: [245, 170, 90] } },
    { id: 'redemption-core', name: 'Redemption Core', gpu: 'RTX 5060 8GB', cpu: 'Core Ultra 5 225F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'Gamdias Aura GC10M Black', fans: 4, price: 2199, ship: 'std', tier: 1080, min: 14, img: v('hero', { z: 1.2, o: '62% 58%' }),
      fps: { bf6: [100, 55, 20], fn: [85, 60, 35], mr: [105, 75, 40], cs2: [220, 145, 75] } },
    { id: 'apex-prime', name: 'APEX Prime', gpu: 'RX 9070 GRE 12GB', cpu: 'Ryzen 5 7500F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'ASUS AP202 Black', fans: 6, price: 2299, ship: 'std', tier: 1440, min: 16, img: v('frac', { z: 1.25, o: '50% 30%', p: '50% 30%' }),
      fps: { bf6: [115, 100, 60], fn: [95, 85, 45], mr: [115, 95, 50], cs2: [235, 155, 75] } },
    { id: 'redemption-prime', name: 'Redemption Prime', gpu: 'RTX 5060 Ti 8GB', cpu: 'Core Ultra 5 225F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'Gamdias Aura GC10M Black', fans: 4, price: 2299, ship: 'std', tier: 1080, min: 15, img: v('sff', { z: 1, p: '45% 55%' }),
      fps: { bf6: [105, 80, 30], fn: [85, 70, 40], mr: [105, 90, 50], cs2: [230, 170, 90] } },
    { id: 'talos-elite', name: 'Talos Elite', gpu: 'RX 9070 XT 16GB', cpu: 'Ryzen 5 7500F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'Talos E2 ATX', fans: 4, price: 2799, ship: 'std', tier: 1440, min: 17, img: v('gpus', { z: 1.25, o: '70% 50%' }),
      fps: { bf6: [120, 120, 80], fn: [100, 95, 65], mr: [120, 115, 75], cs2: [285, 215, 105] } },
    { id: 'omen-prime', name: 'OMEN Prime', gpu: 'RTX 5070 12GB', cpu: 'Core Ultra 5 225F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'Gamdias Athena M3', fans: 4, price: 2799, ship: 'std', tier: 1440, min: 16, img: v('hero', { z: 1.5, o: '50% 40%' }),
      fps: { bf6: [105, 105, 60], fn: [90, 85, 55], mr: [110, 105, 65], cs2: [245, 225, 125] } },
    { id: 'apex-elite', name: 'APEX Elite', gpu: 'RX 9070 XT 16GB', cpu: 'Ryzen 7 7700X', ram: 16, ramType: 'DDR5', sto: 1, cs: 'ASUS AP202 Black', fans: 6, price: 3049, ship: 'std', tier: 1440, min: 17, img: v('sff', { z: 2.1, o: '42% 58%' }),
      fps: { bf6: [130, 125, 80], fn: [110, 105, 65], mr: [130, 120, 75], cs2: [300, 215, 105] } },
    { id: 'delta-prime-black', name: 'Delta Prime Black', gpu: 'RTX 5070 12GB', cpu: 'Ryzen 5 7500F', ram: 32, ramType: 'DDR5', sto: 1, cs: 'DeepCool CG330 Black', fans: 3, price: 3099, ship: 'std', tier: 1440, min: 16, img: v('gpus', { z: 1.8, o: '75% 45%' }),
      fps: { bf6: [135, 115, 60], fn: [105, 90, 55], mr: [155, 115, 65], cs2: [305, 235, 125] } },
    { id: 'talos-ultra', name: 'Talos Ultra', gpu: 'RTX 5070 Ti 16GB', cpu: 'Ryzen 5 7500F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'Talos E2 ATX', fans: 4, price: 3199, ship: 'std', tier: 2160, min: 18, img: v('hero', { z: 1.1, o: '40% 50%' }),
      fps: { bf6: [120, 120, 85], fn: [100, 95, 70], mr: [120, 115, 85], cs2: [300, 270, 160] } },
    { id: 'delta-elite-black', name: 'Delta Elite Black', gpu: 'RX 9070 XT 16GB', cpu: 'Ryzen 7 7700X', ram: 32, ramType: 'DDR5', sto: 1, cs: 'DeepCool CG330 Black', fans: 9, price: 3399, ship: 'std', tier: 1440, min: 18, img: v('sff', { z: 1.5, o: '38% 60%' }),
      fps: { bf6: [145, 140, 80], fn: [120, 110, 65], mr: [170, 130, 75], cs2: [305, 215, 105] } },
    { id: 'xpower-elite-black', name: 'Xpower Elite Black', gpu: 'RTX 5060 Ti 16GB', cpu: 'Ryzen 7 7700X', ram: 32, ramType: 'DDR5', sto: 1, cs: 'DeepCool CG330 Black', fans: 6, price: 3499, ship: 'std', tier: 1080, min: 16, img: v('frac', { p: '50% 22%', z: 1.1, o: '50% 20%' }),
      fps: { bf6: [130, 90, 45], fn: [100, 75, 40], mr: [130, 90, 45], cs2: [240, 165, 85] } },
    { id: 'redemption-ultra', name: 'Redemption Ultra', gpu: 'RX 9070 XT 16GB', cpu: 'Core Ultra 7 270K Plus', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Gamdias Aura GC10M Black', fans: 4, price: 3849, ship: 'std', tier: 1440, min: 18, img: v('gpus', { z: 1.6, o: '68% 60%' }),
      fps: { bf6: [130, 125, 80], fn: [110, 105, 65], mr: [130, 120, 75], cs2: [300, 215, 105] } },
    { id: 'omen-elite', name: 'OMEN Elite', gpu: 'RTX 5070 Ti 16GB', cpu: 'Core Ultra 5 250K Plus', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Gamdias Athena M3', fans: 4, price: 3899, ship: 'std', tier: 2160, min: 19, img: v('hero', { z: 1.3, o: '35% 55%' }),
      fps: { bf6: [145, 135, 85], fn: [120, 105, 70], mr: [175, 140, 85], cs2: [365, 290, 160] } },
    { id: 'apex-ultra', name: 'APEX Ultra', gpu: 'RTX 5070 Ti 16GB', cpu: 'Ryzen 7 7800X3D', ram: 32, ramType: 'DDR5', sto: 1, cs: 'ASUS AP202 Black', fans: 6, price: 3999, ship: 'std', tier: 2160, min: 19, img: v('sff', { z: 1.85, o: '48% 52%' }),
      fps: { bf6: [175, 145, 85], fn: [130, 105, 70], mr: [185, 140, 85], cs2: [380, 290, 160] } },
    { id: 'omen-ultra', name: 'OMEN Ultra', gpu: 'RTX 5080 16GB', cpu: 'Core Ultra 7 270K Plus', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Gamdias Athena M3', fans: 4, price: 4999, ship: 'std', tier: 2160, min: 19, img: v('gpus', { z: 1.35, o: '76% 40%' }),
      fps: { bf6: [155, 145, 90], fn: [125, 110, 75], mr: [185, 155, 95], cs2: [390, 315, 180] } },
    { id: 'apex-titan', name: 'APEX Titan', gpu: 'RTX 5080 16GB', cpu: 'Ryzen 7 9800X3D', ram: 32, ramType: 'DDR5', sto: 1, cs: 'ASUS AP202 Black', fans: 6, price: 5199, ship: 'std', tier: 2160, min: 19, img: v('hero', { z: 1.6, o: '58% 48%' }),
      fps: { bf6: [195, 160, 90], fn: [140, 115, 75], mr: [200, 155, 95], cs2: [430, 320, 180] } },

    // workstations: use = cad | ai | video
    { id: 'creator-ws-core', type: 'w', use: 'video', name: 'Creator WS Core', gpu: 'RTX 5060 Ti 8GB', cpu: 'Core Ultra 5 250K Plus', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Fractal North Charcoal', fans: 6, price: 3249, ship: 'std', min: 16, img: v('frac', { p: '50% 28%' }) },
    { id: 'creator-ws-pro', type: 'w', use: 'video', name: 'Creator WS Pro', gpu: 'RTX 5070 12GB', cpu: 'Core Ultra 5 250K Plus', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Fractal North Charcoal', fans: 6, price: 3849, ship: 'std', min: 17, img: v('gpus', { z: 1.5, o: '72% 52%' }) },
    { id: 'creator-ws-studio', type: 'w', use: 'video', name: 'Creator WS Studio', gpu: 'RTX 5070 Ti 16GB', cpu: 'Core Ultra 7 270K Plus', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Fractal North Charcoal', fans: 6, price: 4599, ship: 'std', min: 18, img: v('hero', { z: 1.25, o: '48% 50%' }) },
    { id: 'cadforce-ws-core', type: 'w', use: 'cad', name: 'CADFORCE WS Core', gpu: 'RTX PRO 2000 Blackwell 16GB', cpu: 'Ryzen 7 7700', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Antec C8 Wood', fans: 6, price: 4999, ship: 'std', min: 18, img: v('wood') },
    { id: 'cadforce-ws-pro', type: 'w', use: 'cad', name: 'CADFORCE WS Pro', gpu: 'RTX PRO 4000 Blackwell 24GB', cpu: 'Ryzen 9 9900X', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Antec C8 Wood', fans: 6, price: 8249, ship: 'std', min: 19, img: v('hero', { z: 1.4, o: '45% 45%' }) },
    { id: 'precision-ws-core', type: 'w', use: 'ai', name: 'Precision WS Core', gpu: 'RTX 5070 12GB', cpu: 'Ryzen 7 7700', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Antec Flux Walnut Trim', fans: 6, price: 3799, ship: 'std', min: 17, img: v('frac', { p: '50% 30%', z: 1.15, o: '50% 30%' }) },
    { id: 'precision-ws-pro', type: 'w', use: 'ai', name: 'Precision WS Pro', gpu: 'RTX 5070 Ti 16GB', cpu: 'Ryzen 9 9900X', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Antec Flux Walnut Trim', fans: 6, price: 4699, ship: 'std', min: 18, img: v('gpus', { z: 2, o: '72% 50%' }) },
    { id: 'precision-ws-studio', type: 'w', use: 'ai', name: 'Precision WS Studio', gpu: 'RTX 5080 16GB', cpu: 'Ryzen 9 9950X', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Antec Flux Walnut Trim', fans: 6, price: 5899, ship: 'std', min: 19, img: v('sff', { z: 1.45, o: '44% 56%' }) },
    // from the store kit (research/look-r5-store-kit.csv): specs as written on Radium's own product pages
    { id: 'focal-dark-core', type: 'w', use: 'everyday', name: 'Focal Dark: Core', gpu: 'Built-in Radeon 780M', cpu: 'Ryzen 7 8700G', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Focal, black', price: 1899, ship: 'std', img: v('frac') },
    { id: 'focal-light-core', type: 'w', use: 'everyday', name: 'Focal Light: Core', gpu: 'Built-in Radeon 780M', cpu: 'Ryzen 7 8700G', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Focal, white', price: 1899, ship: 'std', img: v('frac') },
    { id: 'fractal-terra-ws-core', type: 'w', use: 'everyday', name: 'Fractal Terra WS Core', gpu: 'Built-in Radeon 780M', cpu: 'Ryzen 7 8700G', ram: 16, ramType: 'DDR5', sto: 1, cs: 'Fractal Terra, Mini-ITX', price: 1999, ship: 'std', img: v('frac') },
    { id: 'focal-dark-pro', type: 'w', use: 'everyday', name: 'Focal Dark: PRO', gpu: 'RX 9060 8GB', cpu: 'Ryzen 5 7500F', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Focal, black', price: 2349, ship: 'std', img: v('frac') },
    { id: 'focal-light-pro', type: 'w', use: 'everyday', name: 'Focal Light: PRO', gpu: 'RX 9060 8GB', cpu: 'Ryzen 5 7500F', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Focal, white', price: 2349, ship: 'std', img: v('frac') },
    { id: 'focal-dark-studio', type: 'w', use: 'everyday', name: 'Focal Dark: Studio', gpu: 'RTX 5060 Ti 8GB', cpu: 'Core Ultra 5 225F', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Focal, black', price: 2599, ship: 'std', img: v('frac') },
    { id: 'focal-light-studio', type: 'w', use: 'everyday', name: 'Focal Light: Studio', gpu: 'RTX 5060 Ti 8GB', cpu: 'Core Ultra 5 225F', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Focal, white', price: 2599, ship: 'std', img: v('frac') }
  ];

  // Real listing photos (file names on Radium's Shopify CDN). Gaming PCs: research/look-r5-pc-images.json.
  // Workstations: the studio shots from the store kit. xpower-elite-black and CADFORCE have no clean photo yet,
  // so they keep a workshop still.
  var PCDN = 'https://cdn.shopify.com/s/files/1/0549/6638/6775/files/';
  var APEX = ['1_79c9fd9d-4b17-460b-a6b6-67113c212c27.jpg', '3_36d07a3a-d53f-48a2-bb35-4639f08e72fe.jpg', '2_85fff37e-e87f-4963-8bf8-e981289484b0.jpg', '4_ee37a169-f559-47d4-b115-2dc24e0e73a2.jpg', '5_05c10fb0-cb2f-4555-ad6c-5ca1bfeccbfc.jpg'];
  var TALOS = ['talos1.png', 'talos3.png', 'talos2.png', 'talos6.png'];
  var pics = {
    'talos-prime': TALOS,
    'frost-core': ['4_b0dcefdd-a515-4618-a1d7-5e6e752e0681.png'],
    'mecha-core': ['1_a0553772-45c2-46a6-8e4a-e99edfd3d7cb.jpg', '2_489b7adf-b90e-4cd7-bd66-55281be4882f.jpg', '3_d2f64156-2e18-4ab4-b4a3-889353c198f6.jpg'],
    'talos-core': TALOS.concat('talos5.png'),
    'kudan-elite': ['1_webp_cd803610-3404-4f55-8f4d-56bff12592e1.webp', '2_webp_46f51611-52e7-4e27-ab88-ca3c91573803.webp', '3_webp_51569ebd-93e5-41f8-bdf5-35e22c79fafe.webp', '4_webp_19d2c283-7700-4883-ab72-c6ed81b6792a.webp', '5_webp_efcf4a9f-0c3f-4b5c-8eda-aa4bb52945fa.webp'],
    'delta-core-black': ['db1.png', 'db2.png', 'db3.png', 'db4.png'],
    'apex-core': APEX,
    'redemption-core': ['redemption-core.webp'],
    'apex-prime': APEX,
    'redemption-prime': ['redemption-prime.webp'],
    'talos-elite': TALOS,
    'omen-prime': ['DSC07010_1.png', 'DSC06972_63d94736-a8fb-4575-97ad-55e542999678.jpg', 'DSC06982_8fb4aaf6-63d3-4569-92c8-bae6f8bdfec3.jpg', 'DSC07032_1848529c-da3a-48e6-9de2-4b99c930020b.png', 'DSC06918_82bbfbff-1a78-4a08-872c-ca540b14dfdd.jpg'],
    'apex-elite': APEX,
    'delta-prime-black': ['DR1.png', 'DR2.png', 'DR3.png', 'DR4.png', 'DR5.png'],
    'talos-ultra': TALOS.concat('talos5.png'),
    'delta-elite-black': ['DP1.png', 'DP2.png', 'DP3.png', 'DP4.png', 'DP5.png'],
    'redemption-ultra': ['redemption-ultra.webp'],
    'omen-elite': ['DSC07010_1.png', 'DSC06972_63d94736-a8fb-4575-97ad-55e542999678.jpg', 'DSC06982_8fb4aaf6-63d3-4569-92c8-bae6f8bdfec3.jpg', 'DSC06984_16e03338-266b-431c-8958-a493e0fe89f8.jpg', 'DSC06993_c471b8d8-b30c-4aed-9faf-2389bbeeef2b.jpg'],
    'apex-ultra': APEX,
    'omen-ultra': ['DSC07010.png', 'DSC06972.jpg', 'DSC06985.jpg', 'DSC06993.jpg', 'DSC06982.jpg'],
    'apex-titan': APEX,
    'creator-ws-core': ['Fractal_North_0502ccb2-bdc2-42d3-9944-07c1137b6505.png'],
    'creator-ws-pro': ['Fractal_North_0502ccb2-bdc2-42d3-9944-07c1137b6505.png'],
    'creator-ws-studio': ['Fractal_North_0502ccb2-bdc2-42d3-9944-07c1137b6505.png'],
    'precision-ws-core': ['no_logo.png'],
    'precision-ws-pro': ['no_logo.png'],
    'precision-ws-studio': ['no_logo.png'],
    'focal-dark-core': ['Focal_Dark_59fb03b8-337e-40d8-92ec-c0633417b21e.png'],
    'focal-dark-pro': ['Focal_Dark_59fb03b8-337e-40d8-92ec-c0633417b21e.png'],
    'focal-dark-studio': ['Focal_Dark_59fb03b8-337e-40d8-92ec-c0633417b21e.png'],
    'focal-light-core': ['Focal_Light_152c28f3-b6f3-4809-a1e6-00d374a23b8e.png'],
    'focal-light-pro': ['Focal_Light_152c28f3-b6f3-4809-a1e6-00d374a23b8e.png'],
    'focal-light-studio': ['Focal_Light_152c28f3-b6f3-4809-a1e6-00d374a23b8e.png'],
    'fractal-terra-ws-core': ['Fractal_Terra_White_acb5662c-3ff5-4af3-804a-166a3e9b0385.png']
  };
  // Build videos are an optional extra: only these PCs carry one in the demo.
  var video = { 'talos-prime': 1, 'frost-core': 1, 'kudan-elite': 1, 'omen-prime': 1 };
  P.forEach(function (p) {
    p.pics = (pics[p.id] || []).map(function (f) { return PCDN + f; });
    p.studio = p.type === 'w' && p.pics.length > 0;
    p.video = !!video[p.id];
  });

  // Gear: a spread of Radium's live accessory range (research/look-r5-gear.json, 30 Nov 2026): real titles, prices and photos.
  // Specs come only from each product's own title.
  var gcat = { monitors: 'Monitors', keyboards: 'Keyboards', mice: 'Mice', headsets: 'Headsets' };
  var gear = [
    {"id": "msi-mag-255f", "cat": "monitors", "brand": "MSI", "short": "MSI MAG 255F X24", "name": "MSI MAG 255F X24 24.5\" FHD 240Hz Rapid IPS Gaming Monitor", "price": 159, "pics": ["1024_GegGsDo.png", "1024_2_zzPfZ7B.png", "1024_3_s3JCMDo.png", "1024_1_9kCgG2f.png"], "spec": "24.5\", 1080p, 240 Hz", "specs": [["Screen", "24.5 inches"], ["Resolution", "1080p (FHD)"], ["Refresh rate", "Up to 240 Hz"], ["Panel", "Rapid IPS"]], "wireless": null, "tier": 1080},
    {"id": "msi-mag-255xf-24", "cat": "monitors", "brand": "MSI", "short": "MSI MAG 255XF", "name": "MSI MAG 255XF 24.5\" FHD 300Hz Rapid IPS Gaming Monitor", "price": 219, "pics": ["1024_78uiKvB.png", "1026.png", "1027.png", "1028.png"], "spec": "24.5\", 1080p, 300 Hz", "specs": [["Screen", "24.5 inches"], ["Resolution", "1080p (FHD)"], ["Refresh rate", "Up to 300 Hz"], ["Panel", "Rapid IPS"]], "wireless": null, "tier": 1080},
    {"id": "msi-mag-275qf", "cat": "monitors", "brand": "MSI", "short": "MSI MAG 275QF E20", "name": "MSI MAG 275QF E20 27\" WQHD 200Hz Rapid IPS Gaming Monitor", "price": 219, "pics": ["1024_faSx9FG.png", "1024_2_kuwmWDc.png", "1024_3_WrrTVfx.png", "1024_4_TAF68Ae.png"], "spec": "27\", 1440p, 200 Hz", "specs": [["Screen", "27 inches"], ["Resolution", "1440p (WQHD)"], ["Refresh rate", "Up to 200 Hz"], ["Panel", "Rapid IPS"]], "wireless": null, "tier": 1440},
    {"id": "msi-mag-275cqf-e18", "cat": "monitors", "brand": "MSI", "short": "MSI MAG 275CQF E18", "name": "MSI MAG 275CQF E18 27\" WQHD 180Hz Curved Gaming Monitor", "price": 239, "pics": ["product_1742539220359640555429a28410c6e854ada33399.png", "product_1742539220cb8c7c78db1d586f5aeadd3f7fa68ba8.png", "product_1742539222f6c413472606b1accd8a840e9602f458.png", "product_17425392249efd0ee3934eecfddb631068eebc32dd.png"], "spec": "27\", 1440p, 180 Hz, curved", "specs": [["Screen", "27 inches, curved"], ["Resolution", "1440p (WQHD)"], ["Refresh rate", "Up to 180 Hz"]], "wireless": null, "tier": 1440},
    {"id": "msi-mag-321cqf", "cat": "monitors", "brand": "MSI", "short": "MSI MAG 321CQF E18", "name": "MSI MAG 321CQF E18 31.5\" WQHD 180Hz Curved Gaming Monitor", "price": 309, "pics": ["1024_0vuQGEL.png", "1024_2_VBDqY1Y.png", "1024_3_If3xu9Y.png", "1024_1_Nhq3dLR.png"], "spec": "31.5\", 1440p, 180 Hz, curved", "specs": [["Screen", "31.5 inches, curved"], ["Resolution", "1440p (WQHD)"], ["Refresh rate", "Up to 180 Hz"]], "wireless": null, "tier": 1440},
    {"id": "msi-mag-274qpf-x32", "cat": "monitors", "brand": "MSI", "short": "MSI MAG 274QPF X32", "name": "MSI MAG 274QPF X32 27\" WQHD 320Hz Rapid IPS Gaming Monitor", "price": 349, "pics": ["1024_og1qjoF.png", "1024_2_1hwkhTu.png", "1024_3_eCHKviK.png", "1024_4_aUEKfFn.png"], "spec": "27\", 1440p, 320 Hz", "specs": [["Screen", "27 inches"], ["Resolution", "1440p (WQHD)"], ["Refresh rate", "Up to 320 Hz"], ["Panel", "Rapid IPS"]], "wireless": null, "tier": 1440},
    {"id": "msi-mag-274qrfw-x32", "cat": "monitors", "brand": "MSI", "short": "MSI MAG 274QRFW X32", "name": "MSI MAG 274QRFW X32 27\" WQHD 320Hz Rapid IPS Gaming Monitor (White)", "price": 349, "pics": ["1024_Mkf2SwU.png", "1024_2_p78CmLh.png", "1024_3_1cM4gJS.png", "1024_4_XD4MGoC.png"], "spec": "27\", 1440p, 320 Hz", "specs": [["Screen", "27 inches"], ["Resolution", "1440p (WQHD)"], ["Refresh rate", "Up to 320 Hz"], ["Panel", "Rapid IPS"], ["Colour", "White"]], "wireless": null, "tier": 1440},
    {"id": "msi-mag-275upd-e14", "cat": "monitors", "brand": "MSI", "short": "MSI MAG 275UPD E14", "name": "MSI MAG 275UPD E14 27\" 4K 144Hz / FHD 288Hz Dual-Mode Gaming Monitor", "price": 379, "pics": ["1024_3M9xlyK.png", "1024_2_DoSIkdc.png", "1024_3_C7Lhv4r.png", "1024_1_EpOhqeE.png"], "spec": "27\", 4K, 144 Hz", "specs": [["Screen", "27 inches"], ["Resolution", "4K (UHD)"], ["Refresh rate", "4K 144 Hz / FHD 288 Hz, dual mode"]], "wireless": null, "tier": 2160},
    {"id": "msi-mag-342cqrf-e20", "cat": "monitors", "brand": "MSI", "short": "MSI MAG 342CQRF E20", "name": "MSI MAG 342CQRF E20 34\" UWQHD 200Hz Curved Gaming Monitor", "price": 399, "pics": ["1024_eUSUHz3.png", "1024_1_UV5vEUg.png", "1024_2_DDK9AQJ.png", "1024_3_MiSudAz.png"], "spec": "34\", 1440p ultrawide, 200 Hz, curved", "specs": [["Screen", "34 inches, curved"], ["Resolution", "1440p ultrawide (UWQHD)"], ["Refresh rate", "Up to 200 Hz"]], "wireless": null, "tier": 1440},
    {"id": "fantech-atom-he68-8k", "cat": "keyboards", "brand": "Fantech", "short": "Fantech ATOM HE68", "name": "Fantech ATOM HE68 8K Wired Magnetic Gaming Keyboard", "price": 59, "pics": ["MK811-black_1.png", "MK811-white_1.png", "MK811-black_3.png", "MK811-white_3.png"], "spec": "Magnetic, wired, 8K", "specs": [["Switches", "Magnetic"], ["Connection", "Wired"], ["Polling rate", "8K"]], "wireless": false, "tier": 0},
    {"id": "mchose-g75-pro-wireless", "cat": "keyboards", "brand": "MCHOSE", "short": "MCHOSE G75 Pro", "name": "MCHOSE G75 Pro Wireless Mechanical Keyboard", "price": 99, "pics": ["mchose-official-keyboard-mchose-g75-pro-tri-mode-gasket-structure-gaming-mechanical-keyboard-1166639495.jpg", "mchose-official-keyboard-arctic-snow-matcha-latte-switch-mchose-g75-pro-tri-mode-gasket-structure-gaming-mechanical-keyboard-1166639833.jpg"], "spec": "Mechanical, wireless", "specs": [["Switches", "Mechanical"], ["Connection", "Wireless"]], "wireless": true, "tier": 0},
    {"id": "mchose-ace-68", "cat": "keyboards", "brand": "MCHOSE", "short": "MCHOSE Ace 68 V2", "name": "MCHOSE Ace 68 V2 8K Wired Magnetic Gaming Keyboard", "price": 119, "pics": ["Ace-68-V2-Translucent-Black-Royal-Steed-Magnetic-Switch_aa9109e1-7361-481a-9f92-0a8d27e72366.jpg", "Ace-68-V2-Translucent-Black-Royal-Steed-Magnetic-Switch_3f5761de-3e71-45ae-b337-0e7bb5cad273.jpg", "Ace-68-V2-Translucent-White-Royal-Steed-Magnetic-Switch_jpg.jpg", "Ace-68-V2-Translucent-White-Royal-Steed-Magnetic-Switch_67e5892d-acbc-422f-a561-028dfb440229.jpg"], "spec": "Magnetic, wired, 8K", "specs": [["Switches", "Magnetic"], ["Connection", "Wired"], ["Polling rate", "8K"]], "wireless": false, "tier": 0},
    {"id": "yunzii-b75-pro-wireless", "cat": "keyboards", "brand": "YUNZII", "short": "YUNZII B75 Pro", "name": "YUNZII B75 Pro Wireless Mechanical Keyboard", "price": 129, "pics": ["b75-pro-green-2.jpg", "b75-pro-heart-main-2.jpg", "b75-pro-green-3.jpg", "b75-pro-heart-main-3.jpg"], "spec": "Mechanical, wireless", "specs": [["Switches", "Mechanical"], ["Connection", "Wireless"]], "wireless": true, "tier": 0},
    {"id": "nuphy-node75", "cat": "keyboards", "brand": "NuPhy", "short": "NuPhy Node75", "name": "NuPhy Node75 Low-Profile Wireless Mechanical Keyboard", "price": 139, "pics": ["imgi_36_NuPhy_Node_75_Low-Profile_Ink_Gray_v2_1080x_90aeeacf-e0ab-423d-9f7d-918960f7697f.jpg", "imgi_34_NuPhy_Node_75_Low-Profile_Lunar_White_v2_1080x_ce2cd516-efd9-4be1-b29e-0f33c2cf42d1.jpg", "imgi_37_NuPhy_Node_75_Low-Profile_Ink_Gray_Bottom_f5f5f5_1800x_1080x_cb068e6c-cab7-4cf0-b217-310ee5d6a0ec.jpg", "NuPhyNode75Low-ProfileLunarWhiteBottomF5F5F51800x.jpg"], "spec": "Low-profile, wireless", "specs": [["Switches", "Low-profile mechanical"], ["Connection", "Wireless"]], "wireless": true, "tier": 0},
    {"id": "lofree-flow-lite84-low", "cat": "keyboards", "brand": "Lofree", "short": "Lofree Flow Lite84", "name": "Lofree Flow Lite84 Low-Profile Wireless Mechanical Keyboard", "price": 149, "pics": ["Flow84_Marble_PI01.webp", "Flow84_White_PI01.webp", "Flow84_Marble_PI03.webp", "Flow84_White_PI03.webp"], "spec": "Low-profile, wireless", "specs": [["Switches", "Low-profile mechanical"], ["Connection", "Wireless"]], "wireless": true, "tier": 0},
    {"id": "nuphy-kick75-wireless-mechanical", "cat": "keyboards", "brand": "NuPhy", "short": "NuPhy Kick75", "name": "NuPhy Kick75 Wireless Mechanical Keyboard", "price": 179, "pics": ["Main03v2.jpg", "21b243ae36281b6ee1dc3f50cbbbb6c_1080x_9addec49-fb3d-481d-94cf-fac8ee495262.jpg", "5d4015e35931c780bf8176ae9f15daa_1080x_a878ac00-b1b9-4a48-8074-bd96dafefd28.jpg", "Low-profile.jpg"], "spec": "Mechanical, wireless", "specs": [["Switches", "Mechanical"], ["Connection", "Wireless"]], "wireless": true, "tier": 0},
    {"id": "keychron-k10-ultra", "cat": "keyboards", "brand": "Keychron", "short": "Keychron K10 Ultra", "name": "Keychron K10 Ultra 8K Wireless Mechanical Keyboard", "price": 199, "pics": ["Keychron-K10-Ultra-8K-Apex-Switch-Red.jpg", "k10u-p6.jpg", "Keychron-K10-Ultra-8K-Feature-Apex-Switch-2.jpg", "Keychron-K10-Ultra-8K-Feature-Double-Shot-PBT-Keycaps.jpg"], "spec": "Mechanical, wireless, 8K", "specs": [["Switches", "Mechanical"], ["Connection", "Wireless"], ["Polling rate", "8K"]], "wireless": true, "tier": 0},
    {"id": "melgeek-real67-magnetic-he", "cat": "keyboards", "brand": "MelGeek", "short": "MelGeek REAL67", "name": "MelGeek REAL67 Magnetic HE Gaming Keyboard", "price": 199, "pics": ["Real67_gaming_keyboard_3.jpg", "MelGeek_Real67_magnetic_keyboard_16.jpg", "MelGeek_Real67_magnetic_keyboard_12.jpg", "MelGeek_Real67_magnetic_keyboard_13.jpg"], "spec": "Magnetic", "specs": [["Switches", "Magnetic"]], "wireless": null, "tier": 0},
    {"id": "nuphy-air75-v3-wireless", "cat": "keyboards", "brand": "NuPhy", "short": "NuPhy Air75 V3", "name": "NuPhy Air75 V3 Wireless Low-Profile Mechanical Keyboard", "price": 219, "pics": ["Main04_1800x1800_538ed7c3-df60-463a-b9e9-10a94a4e488c.webp", "Main01_1800x1800_14e2a64a-84c3-4e69-8244-2b75f8c6f7e2.webp", "Main02_1800x1800_2d48ec28-1725-4321-af02-118fea949bac.webp", "Main03v2_1800x1800_f59e4cfb-12f4-44d1-ace7-7705a8426e30.webp"], "spec": "Low-profile, wireless", "specs": [["Switches", "Low-profile mechanical"], ["Connection", "Wireless"]], "wireless": true, "tier": 0},
    {"id": "lofree-flow-2-84", "cat": "keyboards", "brand": "Lofree", "short": "Lofree Flow 2 84", "name": "Lofree Flow 2 84 Low-Profile Wireless Mechanical Keyboard", "price": 259, "pics": ["Flow284_White_PI01.png", "Flow284_White_PI02.png", "Flow284_White_PI03.png", "Flow284_White_PI04.png"], "spec": "Low-profile, wireless", "specs": [["Switches", "Low-profile mechanical"], ["Connection", "Wireless"]], "wireless": true, "tier": 0},
    {"id": "nuphy-field75-he", "cat": "keyboards", "brand": "NuPhy", "short": "NuPhy Field75 HE V2", "name": "NuPhy Field75 HE V2 8K Wired Magnetic Gaming Keyboard", "price": 299, "pics": ["Field75_V2_HE_v3_f5f5f5.webp", "Field75_V2_HE_f5f5f5_c5bf5f7c-3896-42b9-8583-3962d1ee2656.jpg", "Field75_V2_HE_f5f5f5_64cebfb9-56fa-4bf6-b56f-b08c3780045d.jpg", "unnamed_2af43f7b-ccaa-4a39-be9c-0449de3e55d6.webp"], "spec": "Magnetic, wired, 8K", "specs": [["Switches", "Magnetic"], ["Connection", "Wired"], ["Polling rate", "8K"]], "wireless": false, "tier": 0},
    {"id": "nuphy-wh80-he", "cat": "keyboards", "brand": "NuPhy", "short": "NuPhy WH80 HE", "name": "NuPhy WH80 HE Wireless 8K Magnetic Gaming Keyboard", "price": 349, "pics": ["NuPhyWH80NovaWhiteTopf5f5f5.jpg", "NuPhy_WH80_Nova_White_Bottom_f5f5f5.jpg", "unnamed_b248292f-2a2d-4ee0-9570-b97fda820116.webp", "unnamed_3f7e1867-0c23-40ce-8c89-3adff5ec3fcf.png"], "spec": "Magnetic, wireless, 8K", "specs": [["Switches", "Magnetic"], ["Connection", "Wireless"], ["Polling rate", "8K"]], "wireless": true, "tier": 0},
    {"id": "keychron-q6-he", "cat": "keyboards", "brand": "Keychron", "short": "Keychron Q6 HE", "name": "Keychron Q6 HE 8K Wired Magnetic Switch Keyboard", "price": 399, "pics": ["KeychronQ6HE8KMagneticSwitchKeyboardFullyAssembledKnobBlackKeychronUltra-fastLimeMagneticSwitch.jpg", "KeychronQ6HE8KMagneticSwitchKeyboardFullyAssembledKnobWhiteKeychronUltra-fastLimeMagneticSwitch.jpg", "Keychron_Q6_HE_8K_Full_Size_Keychron_Ultra-fast_Lime_Magnetic_Switch_Keyboard-Black1_5aa8784c-e5ea-4893-9372-67d0ca6f1a13.jpg", "KeychronQ6HE8KFullSizeKeychronUltra-fastLimeMagneticSwitchKeyboard-2.jpg"], "spec": "Magnetic, wired, 8K", "specs": [["Switches", "Magnetic"], ["Connection", "Wired"], ["Polling rate", "8K"]], "wireless": false, "tier": 0},
    {"id": "fantech-kanata-vx9s-gaming", "cat": "mice", "brand": "Fantech", "short": "Fantech Kanata VX9S", "name": "Fantech Kanata VX9S RGB Black", "price": 19, "pics": ["black3.png", "triple.png", "6554c219-1500x1500.jpg", "2fd12330-1500x1500.jpg"], "spec": "RGB", "specs": [["Lighting", "RGB"]], "wireless": null, "tier": 0},
    {"id": "voicsky-cloud-s1-pro", "cat": "mice", "brand": "VOICSKY", "short": "VOICSKY CLOUD S1 PRO", "name": "VOICSKY CLOUD S1 PRO Lightweight Wireless Gaming Mouse", "price": 69, "pics": ["CLOUDS1PRO-DARK_4.png", "CLOUDS1PRO-DARK_3.png", "CLOUDS1PRO-DARK_2.png", "CLOUDS1PRO-DARK_1.png"], "spec": "Wireless, lightweight", "specs": [["Connection", "Wireless"], ["Build", "Lightweight"]], "wireless": true, "tier": 0},
    {"id": "mchose-a5-v3", "cat": "mice", "brand": "MCHOSE", "short": "MCHOSE A5 V3", "name": "MCHOSE A5 V3 8K Wireless Gaming Mouse", "price": 79, "pics": ["mchose-official-mouse-white-mchose-a5-v3-ultralight-8k-wireless-ergonomic-gaming-mouse-1211788600.jpg", "mchose-official-mouse-black-mchose-a5-v3-ultralight-8k-wireless-ergonomic-gaming-mouse-1211788602.jpg", "mchose-official-mouse-berry-red-mchose-a5-v3-ultralight-8k-wireless-ergonomic-gaming-mouse-1213084118.jpg"], "spec": "Wireless, 8K", "specs": [["Connection", "Wireless"], ["Polling rate", "8K"]], "wireless": true, "tier": 0},
    {"id": "mchose-l7-ultra", "cat": "mice", "brand": "MCHOSE", "short": "MCHOSE L7 Ultra+", "name": "MCHOSE L7 Ultra+ 8K Wireless Gaming Mouse", "price": 99, "pics": ["mchose-official-mouse-l7-ultra-black-mchose-l7-series-ultra-lightweight-wireless-gaming-mouse-1176754739.jpg", "mchose-official-mouse-l7-pro-white-mchose-l7-series-ultra-lightweight-wireless-gaming-mouse-1176331422.jpg"], "spec": "Wireless, 8K", "specs": [["Connection", "Wireless"], ["Polling rate", "8K"]], "wireless": true, "tier": 0},
    {"id": "yunzii-m2-dual-8k", "cat": "mice", "brand": "YUNZII", "short": "YUNZII M2 Dual", "name": "YUNZII M2 Dual 8K Wireless Gaming Mouse", "price": 99, "pics": ["m2-main-3.jpg", "m2-main-6.jpg", "m2-main-1.jpg", "m2-main-4.jpg"], "spec": "Wireless, 8K", "specs": [["Connection", "Wireless"], ["Polling rate", "8K"]], "wireless": true, "tier": 0},
    {"id": "keychron-g4", "cat": "mice", "brand": "Keychron", "short": "Keychron G4", "name": "Keychron G4 8K Wireless Gaming Mouse", "price": 129, "pics": ["Keychron_G4_Wireless_Mouse-2.jpg", "Keychron-G4-Wireless-Mouse-Features_2.jpg", "Keychron-G4-Wireless-Mouse-8000-Polling-Rate.jpg", "Keychron-G4-Wireless-Mouse-Lightweight.jpg"], "spec": "Wireless, 8K", "specs": [["Connection", "Wireless"], ["Polling rate", "8K"]], "wireless": true, "tier": 0},
    {"id": "keychron-g3-he-8k", "cat": "mice", "brand": "Keychron", "short": "Keychron G3 HE", "name": "Keychron G3 HE 8K UltraLight Wireless Mouse", "price": 129, "pics": ["Keychron_G3_HE_Wireless_Mouse_2.jpg", "Keychron_G3_HE_Wireless_Mouse_Features.jpg", "Keychron_G3_HE_Wireless_Mouse_Carbon_Fiber_Texture_2.png", "Keychron_G3_HE_Wireless_Mouse_MagOptic_Switch_c991b52c-d54a-4ce6-afea-b89ed68a60e2.jpg"], "spec": "Wireless, 8K, ultralight", "specs": [["Connection", "Wireless"], ["Polling rate", "8K"], ["Build", "Ultralight"]], "wireless": true, "tier": 0},
    {"id": "keychron-g6-he", "cat": "mice", "brand": "Keychron", "short": "Keychron G6 HE", "name": "Keychron G6 HE 8K UltraLight Wireless Mouse", "price": 169, "pics": ["Keychron-G6-HE-UltraLight-Wireless-Mouse-Black-new.jpg", "Keychron-G6-HE-UltraLight-Wireless-Mouse-White-new.jpg", "Keychron-G6-HE-UltraLight-Wireless-Mouse-Frosted-Mint-new.jpg", "Keychron-G6-HE-UltraLight-Wireless-Mouse-Frosted-Lavender-new.jpg"], "spec": "Wireless, 8K, ultralight", "specs": [["Connection", "Wireless"], ["Polling rate", "8K"], ["Build", "Ultralight"]], "wireless": true, "tier": 0},
    {"id": "melgeek-horus-8k-wireless", "cat": "mice", "brand": "MelGeek", "short": "MelGeek Horus", "name": "MelGeek Horus 8K Wireless Gaming Mouse", "price": 179, "pics": ["MelGeekHorusLightweightEsportsGamingMouse_4.jpg", "MelGeekHorusLightweightEsportsGamingMouse_13.jpg", "MelGeekHorusLightweightEsportsGamingMouse_6.jpg", "Melgeek_Horus_Mouse_2.jpg"], "spec": "Wireless, 8K", "specs": [["Connection", "Wireless"], ["Polling rate", "8K"]], "wireless": true, "tier": 0},
    {"id": "pulsar-jinggg-x-8k", "cat": "mice", "brand": "Pulsar", "short": "Pulsar Jinggg-X", "name": "Pulsar Jinggg-X 8K Wireless Gaming Mouse (Medium)", "price": 209, "pics": ["Pulsar-jingggX_top.png", "Pulsar-proseries-jingggX_thumbnail.png", "Pulsar-jingggX_bottom.png", "Pulsar-jingggX_left.png"], "spec": "Wireless, 8K", "specs": [["Connection", "Wireless"], ["Polling rate", "8K"]], "wireless": true, "tier": 0},
    {"id": "wlmouse-beast-x-v2", "cat": "mice", "brand": "WLMouse", "short": "WLMouse Beast X V2", "name": "WLMouse Beast X V2 x TheShy 8K Magnesium Wireless Gaming Mouse", "price": 249, "pics": ["V20914_.2.png", "2b8a398f0c077f579a581d4a2722ec97.png", "V20918_.2.jpg", "V20918_.1.jpg"], "spec": "Wireless, 8K, magnesium", "specs": [["Connection", "Wireless"], ["Polling rate", "8K"], ["Build", "Magnesium"]], "wireless": true, "tier": 0},
    {"id": "pwnage-trinity-cf-8k", "cat": "mice", "brand": "Pwnage", "short": "Pwnage Trinity CF", "name": "Pwnage Trinity CF 8K Ultralight Wireless Gaming Mouse", "price": 249, "pics": ["trinity_platinum_07_001.png", "trinity_purple_07_001.png", "trinity_white_07_001_587a37b3-c289-4702-b138-e0867a503d32.png", "trinity_platinum_02_002.png"], "spec": "Wireless, 8K, ultralight", "specs": [["Connection", "Wireless"], ["Polling rate", "8K"], ["Build", "Ultralight"]], "wireless": true, "tier": 0},
    {"id": "moondrop-quarks-wired-in", "cat": "headsets", "brand": "MOONDROP", "short": "MOONDROP Quarks", "name": "MOONDROP Quarks Wired In-Ear Monitors with Mic", "price": 29, "pics": ["64269e4db527fa90a997b656_QUARKS.jpg", "d72882ca3c508a609a8b2101517e703e.jpg", "99b755a427479a1d51edfca033545bd4.jpg", "97faaf5a7070dd2f3fba388a7f47bea7.jpg"], "spec": "Wired, in-ear, mic", "specs": [["Type", "In-ear monitors"], ["Connection", "Wired"], ["Microphone", "Yes"]], "wireless": false, "tier": 0},
    {"id": "fantech-cruze-7-1", "cat": "headsets", "brand": "Fantech", "short": "Fantech CRUZE 7.1 HG31", "name": "Fantech CRUZE 7.1 HG31 Wired Gaming Headset", "price": 49, "pics": ["0468e474.png", "Product_Image_Cruize_HG31.png"], "spec": "Wired, headset", "specs": [["Type", "Gaming headset"], ["Connection", "Wired"], ["Sound", "7.1 surround"]], "wireless": false, "tier": 0},
    {"id": "moondrop-old-fashioned-open", "cat": "headsets", "brand": "MOONDROP", "short": "MOONDROP Old Fashioned", "name": "MOONDROP Old Fashioned Open-Back On-Ear Headphones", "price": 49, "pics": ["694ce0a032bd5c5ba715a08d_oldfashioned.jpg", "PHI_2529-_-NR_1_49b1b1e4-4572-4a34-8c01-545152873e92.jpg", "PHI_2533-_-NR_1.jpg", "PHI_2550-_-NR_1.jpg"], "spec": "On-ear", "specs": [["Type", "Open-back on-ear headphones"]], "wireless": null, "tier": 0},
    {"id": "fantech-carbon-pro-whg06", "cat": "headsets", "brand": "Fantech", "short": "Fantech CARBON PRO WHG06", "name": "Fantech CARBON PRO WHG06 Wireless Gaming Headset (SUPER MAXFIT)", "price": 59, "pics": ["WHG06_3_75a0c86b-e7dc-4f39-a13b-c94b3ea33acd.png", "WHG06_1_2bf92c6e-b2a5-4466-b5d7-57badd5e4c26.png", "Product_Image_Carbon_Pro_WHG06_2.png", "Product_Image_Carbon_Pro_WHG06_1.png"], "spec": "Wireless, headset", "specs": [["Type", "Gaming headset"], ["Connection", "Wireless"]], "wireless": true, "tier": 0},
    {"id": "fantech-gaming-headset-sniper", "cat": "headsets", "brand": "Fantech", "short": "Fantech ALTO 7.1 HG26", "name": "Fantech Gaming Headset (ALTO 7.1 HG26)", "price": 59, "pics": ["ProductImage_Alto7.1.webp", "2.webp"], "spec": "7.1 surround, headset", "specs": [["Type", "Gaming headset"], ["Sound", "7.1 surround"]], "wireless": null, "tier": 0},
    {"id": "mchose-v9-pro", "cat": "headsets", "brand": "MCHOSE", "short": "MCHOSE V9 Pro", "name": "MCHOSE V9 Pro Wireless Gaming Headset", "price": 79, "pics": ["mchose-official-headphones-mchose-v9-series-wireless-gaming-headset-1242801647.jpg", "mchose-official-headphones-v9-pro-steel-black-mchose-v9-series-wireless-gaming-headset-1166639654.jpg", "mchose-official-headphones-mchose-v9-series-wireless-gaming-headset-1166639402.jpg", "mchose-official-headphones-mchose-v9-series-wireless-gaming-headset-1166639409.jpg"], "spec": "Wireless, headset", "specs": [["Type", "Gaming headset"], ["Connection", "Wireless"]], "wireless": true, "tier": 0},
    {"id": "moondrop-lan-ii-pop", "cat": "headsets", "brand": "MOONDROP", "short": "MOONDROP LAN II POP", "name": "MOONDROP LAN II POP Wired In-Ear Monitors", "price": 99, "pics": ["6a2fad684695e50bce678b20_LANII.jpg", "1_baccd776-7125-40f1-8615-fa11e974e700.jpg", "4_5cc716cf-1730-4670-b9e3-b2078b9b4f83.jpg", "8_dfb1ff30-ac7d-470f-b7d4-5e3ff89d6dbb.jpg"], "spec": "Wired, in-ear", "specs": [["Type", "In-ear monitors"], ["Connection", "Wired"]], "wireless": false, "tier": 0},
    {"id": "mchose-v9-turbo", "cat": "headsets", "brand": "MCHOSE", "short": "MCHOSE V9 Turbo+", "name": "MCHOSE V9 Turbo+ Wireless Gaming Headset with Magnetic Charging Dock", "price": 179, "pics": ["mchose-official-white-gold-mchose-v9-turbo-magnetic-wireless-gaming-headset-1214637908.png", "mchose-official-mchose-v9-turbo-magnetic-wireless-gaming-headset-1214637918.png", "mchose-official-black-gold-mchose-v9-turbo-magnetic-wireless-gaming-headset-1214637917.png"], "spec": "Wireless, headset", "specs": [["Type", "Gaming headset"], ["Connection", "Wireless"], ["In the box", "Magnetic charging dock"]], "wireless": true, "tier": 0}
  ];
  gear.forEach(function (x) { x.type = 'a'; x.ship = x.cat === 'monitors' ? 'mon' : 'acc'; x.pics = x.pics.map(function (f) { return PCDN + f; }); });

  // Sets: a PC plus gear, priced as the plain sum of the parts (no bundle discount is claimed).
  var sets = [
    { id: 'set-1080', name: '1080p set', pc: 'frost-core', gear: ['msi-mag-255f', 'mchose-ace-68', 'mchose-a5-v3', 'mchose-v9-pro'] },
    { id: 'set-1440', name: '1440p set', pc: 'delta-core-black', gear: ['msi-mag-275qf', 'nuphy-field75-he', 'keychron-g6-he', 'mchose-v9-turbo'] },
    { id: 'set-big', name: 'Big-screen set', pc: 'talos-elite', gear: ['msi-mag-321cqf', 'keychron-q6-he', 'wlmouse-beast-x-v2', 'mchose-v9-turbo'] }
  ];

  var games = [
    { k: 'fn', name: 'Fortnite' },
    { k: 'cs2', name: 'CS2' },
    { k: 'mr', name: 'Marvel Rivals' },
    { k: 'bf6', name: 'Battlefield 6' }
  ];

  var uses = {
    cad: { name: 'CAD and engineering', apps: 'SolidWorks, Revit, AutoCAD', img: v('wood') },
    ai: { name: 'AI and data', apps: 'Python, PyTorch, MATLAB', img: v('gpus') },
    video: { name: 'Video and 3D', apps: 'Premiere Pro, DaVinci Resolve, Blender', img: v('gpuh') },
    everyday: { name: 'Office and everyday', apps: 'Office work, study and browsing', img: v('frac') }
  };

  // Upgrade prices mirror the live product page options on 30 Nov 2026.
  var up = {
    cool: [{ v: 'stock', label: 'Included cooler', add: 0 }, { v: 'air', label: 'Radium Air', add: 40 }, { v: 'liquid', label: 'Radium Liquid 240', add: 60 }],
    sto: [{ v: 1, label: '1 TB', add: 0 }, { v: 2, label: '2 TB', add: 200 }, { v: 4, label: '4 TB', add: 600 }],
    // second drive: the live builder's secondary-drive prices (Lexar NQ780), rounded
    sto2: [{ v: 0, label: 'None', add: 0 }, { v: 1, label: '1 TB', add: 238 }, { v: 2, label: '2 TB', add: 527 }],
    win: [{ v: 'none', label: 'Not included', add: 0 }, { v: 'home', label: 'Windows 11 Home', add: 179 }, { v: 'pro', label: 'Windows 11 Pro', add: 249 }],
    war: [{ v: 3, label: '3 years', add: 0 }, { v: 4, label: '4 years', add: 149 }, { v: 5, label: '5 years', add: 249 }]
  };
  function memOpts(p) {
    if (p.ram >= 32) return [{ v: 32, label: '32 GB', add: 0 }, { v: 64, label: '64 GB', add: 390 }];
    return [{ v: 16, label: '16 GB', add: 0 }, { v: 32, label: '32 GB', add: p.ramType === 'DDR4' ? 250 : 190 }];
  }

  // Add-ons as sold on today's product pages (Radium's own product photos, linked from radiumpcs.com.au)
  var CDN = 'https://radiumpcs.com.au/cdn/shop/files/';
  var themes = [
    { id: 'sakura', name: 'Sakura', price: 65, img: 'theme-pack-sakura.webp', charms: 'cat, blossom branch and pink cat',
      alt: 'Sakura theme pack: white fan grills with a cherry blossom branch, a blossom branch and a cat' },
    { id: 'roman', name: 'Roman', price: 65, img: 'theme-pack-roman.webp', charms: 'eagle statue, SPQR plaque and Colosseum',
      alt: 'Roman theme pack: V and X fan grills, an eagle statue, an SPQR plaque and the Colosseum' },
    { id: 'egypt', name: 'Egypt', price: 65, img: 'theme-pack-egypt.webp', charms: 'winged sun, Eye of Horus and pharaoh keychains',
      alt: 'Egypt theme pack: scarab and lotus fan grills, a winged sun, and Eye of Horus and pharaoh keychains' }
  ];
  var grills = {
    designs: [
      { id: 'logo', name: 'Radium Logo', f: '6_Radium_Logo' },
      { id: 'sakura', name: 'Sakura', f: '7_Sakura' },
      { id: 'hitmarker', name: 'Hitmarker', f: '2_Hitmarker' },
      { id: 'radioactive', name: 'Radioactive', f: '5_Radioactive' },
      { id: 'honeycomb', name: 'Honeycomb', f: '3_Honeycomb' },
      { id: 'roman', name: 'Roman', f: '4_Roman', only: 'white', ext: 'webp' },
      { id: 'tree', name: 'Tree of Life', f: '8_Tree_of_Life' },
      { id: 'biohazard', name: 'Biohazard', f: '1_Biohazard' }
    ],
    colours: [{ v: 'black', label: 'Black' }, { v: 'white', label: 'White' }, { v: 'colour', label: 'Multicolour' }],
    packs: [{ v: 3, price: 30, multi: 45 }, { v: 6, price: 50, multi: 75 }, { v: 9, price: 70, multi: 105 }]
  };
  function grillImg(d, colour, w) {
    var c = d.only || colour;
    return CDN + d.f + '_' + c + '.' + (d.ext || 'png') + '?width=' + (w || 200);
  }

  // Sales mode: one campaign a staff member switches on. Illustrative offer; no countdown, no "was" price.
  // On by default on the Sale Floor site.
  var campaign = {
    on: true,
    bar: 'Black Friday sale on now',
    text: 'Free fan-grill 3-pack with every gaming PC',
    short: 'Free fan-grill 3-pack',
    img: CDN + '6_Radium_Logo_black.png?width=160',
    link: 'deals.html'
  };

  // Google reviews for Radium PCs (Business Profile), read 30 Nov 2026 (research/look-r5-reviews.json). Short excerpts of
  // real reviews only; never add or pad. No REVIEWS.io figures anywhere (DEC-051/054).
  var google = {
    rating: 4.6, count: 441, read: '30 Nov 2026',
    url: 'https://www.google.com/maps/place/Radium+PCs/@-37.818716,144.8966197,17z/data=!4m8!3m7!1s0x6ad6679690d33de3:0x90d2e34e6b9064b7!8m2!3d-37.818716!4d144.8966197!9m1!1b1!16s%2Fg%2F11qwyyqnnv',
    reviews: [
      { name: 'Matt D', stars: 5, month: 'Oct 2026', text: 'Received my custom Prism (white) build yesterday and am ecstatic with it! It only took two weeks to arrive from ordering and came cheaper than any competitor.' },
      { name: 'Ashlock S', stars: 4, month: 'Nov 2026', text: 'I got a custom built Omen about a week ago and so far I am absolutely blown away by the value and performance of it. The process to buy the PC itself was easy and straightforward.' },
      { name: 'Andy L', stars: 5, month: 'Jul 2026', text: 'Got my PC about a week ago. Runs perfectly. Silent as possible. Also does what was promised. The build quality is fantastic as well.' },
      { name: 'Sharpy', stars: 5, month: 'Sep 2026', text: 'First PC from Radium. Could highly recommend them to anyone. Has a great build runs any game perfectly.' }
    ]
  };

  return { google: google, stills: S, products: P, gear: gear, gcat: gcat, sets: sets, games: games, uses: uses, up: up, memOpts: memOpts, themes: themes, grills: grills, grillImg: grillImg, cdn: CDN, campaign: campaign };
})();
