/* Radium demo catalogue (Flagship look). Names, parts and estimated fps are copied from radiumpcs.com.au product pages
   (read-only, 30 Nov 2026). Prices mirror the live store on that day; fps are Radium's own estimates at High settings.
   Photos: each PC's own listing photos on Radium's Shopify CDN (research/look-r5-pc-images.json); workstations and gear
   from research/look-r5-store-kit.csv. Xpower Elite Black and CADFORCE keep a workshop still (no clean listing photo).
   fps arrays are [1080p, 1440p, 4K]. */
window.RD_DATA = (function () {
  var SHOP = 'https://cdn.shopify.com/s/files/1/0549/6638/6775/files/';
  // listing photos per PC id (first one leads tiles; all of them fill the product gallery)
  var PH = {
    'talos-prime': ['talos1.png', 'talos3.png', 'talos2.png', 'talos6.png'],
    'frost-core': ['4_b0dcefdd-a515-4618-a1d7-5e6e752e0681.png'],
    'mecha-core': ['1_a0553772-45c2-46a6-8e4a-e99edfd3d7cb.jpg', '2_489b7adf-b90e-4cd7-bd66-55281be4882f.jpg', '3_d2f64156-2e18-4ab4-b4a3-889353c198f6.jpg'],
    'talos-core': ['talos1.png', 'talos3.png', 'talos2.png', 'talos6.png', 'talos5.png'],
    'kudan-elite': ['1_webp_cd803610-3404-4f55-8f4d-56bff12592e1.webp', '2_webp_46f51611-52e7-4e27-ab88-ca3c91573803.webp', '3_webp_51569ebd-93e5-41f8-bdf5-35e22c79fafe.webp', '4_webp_19d2c283-7700-4883-ab72-c6ed81b6792a.webp', '5_webp_efcf4a9f-0c3f-4b5c-8eda-aa4bb52945fa.webp'],
    'delta-core-black': ['db1.png', 'db2.png', 'db3.png', 'db4.png'],
    'apex-core': ['1_79c9fd9d-4b17-460b-a6b6-67113c212c27.jpg', '3_36d07a3a-d53f-48a2-bb35-4639f08e72fe.jpg', '2_85fff37e-e87f-4963-8bf8-e981289484b0.jpg', '4_ee37a169-f559-47d4-b115-2dc24e0e73a2.jpg', '5_05c10fb0-cb2f-4555-ad6c-5ca1bfeccbfc.jpg'],
    'redemption-core': ['redemption-core.webp'],
    'redemption-prime': ['redemption-prime.webp'],
    'talos-elite': ['talos1.png', 'talos3.png', 'talos2.png', 'talos6.png'],
    'omen-prime': ['DSC07010_1.png', 'DSC06972_63d94736-a8fb-4575-97ad-55e542999678.jpg', 'DSC06982_8fb4aaf6-63d3-4569-92c8-bae6f8bdfec3.jpg', 'DSC07032_1848529c-da3a-48e6-9de2-4b99c930020b.png', 'DSC06918_82bbfbff-1a78-4a08-872c-ca540b14dfdd.jpg'],
    'delta-prime-black': ['DR1.png', 'DR2.png', 'DR3.png', 'DR4.png', 'DR5.png'],
    'talos-ultra': ['talos1.png', 'talos3.png', 'talos2.png', 'talos6.png', 'talos5.png'],
    'delta-elite-black': ['DP1.png', 'DP2.png', 'DP3.png', 'DP4.png', 'DP5.png'],
    'redemption-ultra': ['redemption-ultra.webp'],
    'omen-elite': ['DSC07010_1.png', 'DSC06972_63d94736-a8fb-4575-97ad-55e542999678.jpg', 'DSC06982_8fb4aaf6-63d3-4569-92c8-bae6f8bdfec3.jpg', 'DSC06984_16e03338-266b-431c-8958-a493e0fe89f8.jpg', 'DSC06993_c471b8d8-b30c-4aed-9faf-2389bbeeef2b.jpg'],
    'omen-ultra': ['DSC07010.png', 'DSC06972.jpg', 'DSC06985.jpg', 'DSC06993.jpg', 'DSC06982.jpg'],
    // workstations: studio shots from the store kit
    'creator-ws-core': ['Fractal_North_0502ccb2-bdc2-42d3-9944-07c1137b6505.png'],
    'creator-ws-pro': ['Fractal_North_0502ccb2-bdc2-42d3-9944-07c1137b6505.png'],
    'creator-ws-studio': ['Fractal_North_0502ccb2-bdc2-42d3-9944-07c1137b6505.png'],
    'precision-ws-core': ['no_logo.png'],
    'precision-ws-pro': ['no_logo.png'],
    'precision-ws-studio': ['no_logo.png'],
    'focal-light-core': ['Focal_Light_152c28f3-b6f3-4809-a1e6-00d374a23b8e.png'],
    'focal-dark-pro': ['Focal_Dark_59fb03b8-337e-40d8-92ec-c0633417b21e.png'],
    'focal-light-studio': ['Focal_Light_152c28f3-b6f3-4809-a1e6-00d374a23b8e.png'],
    'fractal-terra-ws-core': ['Fractal_Terra_White_acb5662c-3ff5-4af3-804a-166a3e9b0385.png']
  };
  var APEX = PH['apex-core'];
  PH['apex-prime'] = PH['apex-elite'] = PH['apex-ultra'] = PH['apex-titan'] = APEX;
  // build videos are an optional extra: only these PCs offer one (shown last in the gallery, badge on tiles)
  var VID = { 'talos-prime': 1, 'frost-core': 1, 'delta-core-black': 1, 'apex-elite': 1, 'omen-ultra': 1 };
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
    { id: 'talos-prime', name: 'Talos Prime', gpu: 'RTX 5060 Ti 8GB', cpu: 'Ryzen 5 5600', ram: 16, ramType: 'DDR4', sto: 1, cs: 'Talos E2 ATX', fans: 4, price: 1799, ship: 'std', tier: 1080, img: v('hero'),
      fps: { bf6: [90, 70, 25], fn: [85, 70, 40], mr: [110, 90, 45], cs2: [235, 165, 85] } },
    { id: 'frost-core', name: 'FROST Core', gpu: 'RX 9060 8GB', cpu: 'Core Ultra 5 225F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'Darkflash DLM 22 White', fans: 3, price: 1799, ship: 'rts', tier: 1080, img: v('sff'),
      fps: { bf6: [90, 60, 30], fn: [80, 60, 30], mr: [90, 65, 35], cs2: [150, 95, 45] } },
    { id: 'mecha-core', name: 'Mecha Core', gpu: 'RX 9060 8GB', cpu: 'Ryzen 5 5500', ram: 16, ramType: 'DDR4', sto: 1, cs: 'Cooler Master NR200 Black', fans: 2, price: 1799, ship: 'rts', tier: 1080, img: v('gpus'),
      fps: { bf6: [80, 55, 30], fn: [75, 55, 30], mr: [90, 65, 30], cs2: [150, 95, 45] } },
    { id: 'talos-core', name: 'Talos Core', gpu: 'RX 9060 8GB', cpu: 'Ryzen 5 5600', ram: 16, ramType: 'DDR4', sto: 1, cs: 'Talos E2 ATX', fans: 4, price: 1699, ship: 'std', tier: 1080, img: v('frac', { p: '50% 28%' }),
      fps: { bf6: [85, 60, 30], fn: [80, 60, 30], mr: [95, 65, 35], cs2: [150, 95, 45] } },
    { id: 'kudan-elite', name: 'KUDAN Elite', gpu: 'RTX 5060 8GB', cpu: 'Ryzen 5 5600', ram: 16, ramType: 'DDR4', sto: 1, cs: 'Radium Kudan White', fans: 3, price: 1449, ship: 'std', tier: 1080, img: v('hero', { z: 1.35, o: '55% 45%' }),
      fps: { bf6: [90, 55, 20], fn: [80, 60, 35], mr: [105, 75, 40], cs2: [215, 145, 75] } },
    { id: 'delta-core-black', name: 'Delta Core Black', gpu: 'RX 9070 GRE 12GB', cpu: 'Ryzen 5 7500F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'DeepCool CG330 Black', fans: 3, price: 1999, ship: 'std', tier: 1440, img: v('sff', { z: 1.25, o: '45% 50%' }),
      fps: { bf6: [115, 100, 60], fn: [95, 85, 45], mr: [115, 95, 50], cs2: [235, 155, 75] } },
    { id: 'apex-core', name: 'APEX Core', gpu: 'RTX 5060 Ti 8GB', cpu: 'Ryzen 5 7500F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'ASUS AP202 Black', fans: 6, price: 2149, ship: 'std', tier: 1080, img: v('gpus', { z: 2, o: '72% 50%' }),
      fps: { bf6: [115, 80, 30], fn: [90, 70, 40], mr: [110, 90, 50], cs2: [245, 170, 90] } },
    { id: 'redemption-core', name: 'Redemption Core', gpu: 'RTX 5060 8GB', cpu: 'Core Ultra 5 225F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'Gamdias Aura GC10M Black', fans: 4, price: 2199, ship: 'std', tier: 1080, img: v('hero', { z: 1.2, o: '62% 58%' }),
      fps: { bf6: [100, 55, 20], fn: [85, 60, 35], mr: [105, 75, 40], cs2: [220, 145, 75] } },
    { id: 'apex-prime', name: 'APEX Prime', gpu: 'RX 9070 GRE 12GB', cpu: 'Ryzen 5 7500F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'ASUS AP202 Black', fans: 6, price: 2299, ship: 'std', tier: 1440, img: v('frac', { z: 1.25, o: '50% 30%', p: '50% 30%' }),
      fps: { bf6: [115, 100, 60], fn: [95, 85, 45], mr: [115, 95, 50], cs2: [235, 155, 75] } },
    { id: 'redemption-prime', name: 'Redemption Prime', gpu: 'RTX 5060 Ti 8GB', cpu: 'Core Ultra 5 225F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'Gamdias Aura GC10M Black', fans: 4, price: 2299, ship: 'std', tier: 1080, img: v('sff', { z: 1, p: '45% 55%' }),
      fps: { bf6: [105, 80, 30], fn: [85, 70, 40], mr: [105, 90, 50], cs2: [230, 170, 90] } },
    { id: 'talos-elite', name: 'Talos Elite', gpu: 'RX 9070 XT 16GB', cpu: 'Ryzen 5 7500F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'Talos E2 ATX', fans: 4, price: 2799, ship: 'std', tier: 1440, img: v('gpus', { z: 1.25, o: '70% 50%' }),
      fps: { bf6: [120, 120, 80], fn: [100, 95, 65], mr: [120, 115, 75], cs2: [285, 215, 105] } },
    { id: 'omen-prime', name: 'OMEN Prime', gpu: 'RTX 5070 12GB', cpu: 'Core Ultra 5 225F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'Gamdias Athena M3', fans: 4, price: 2799, ship: 'std', tier: 1440, img: v('hero', { z: 1.5, o: '50% 40%' }),
      fps: { bf6: [105, 105, 60], fn: [90, 85, 55], mr: [110, 105, 65], cs2: [245, 225, 125] } },
    { id: 'apex-elite', name: 'APEX Elite', gpu: 'RX 9070 XT 16GB', cpu: 'Ryzen 7 7700X', ram: 16, ramType: 'DDR5', sto: 1, cs: 'ASUS AP202 Black', fans: 6, price: 3049, ship: 'std', tier: 1440, img: v('sff', { z: 2.1, o: '42% 58%' }),
      fps: { bf6: [130, 125, 80], fn: [110, 105, 65], mr: [130, 120, 75], cs2: [300, 215, 105] } },
    { id: 'delta-prime-black', name: 'Delta Prime Black', gpu: 'RTX 5070 12GB', cpu: 'Ryzen 5 7500F', ram: 32, ramType: 'DDR5', sto: 1, cs: 'DeepCool CG330 Black', fans: 3, price: 3099, ship: 'std', tier: 1440, img: v('gpus', { z: 1.8, o: '75% 45%' }),
      fps: { bf6: [135, 115, 60], fn: [105, 90, 55], mr: [155, 115, 65], cs2: [305, 235, 125] } },
    { id: 'talos-ultra', name: 'Talos Ultra', gpu: 'RTX 5070 Ti 16GB', cpu: 'Ryzen 5 7500F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'Talos E2 ATX', fans: 4, price: 3199, ship: 'std', tier: 2160, img: v('hero', { z: 1.1, o: '40% 50%' }),
      fps: { bf6: [120, 120, 85], fn: [100, 95, 70], mr: [120, 115, 85], cs2: [300, 270, 160] } },
    { id: 'delta-elite-black', name: 'Delta Elite Black', gpu: 'RX 9070 XT 16GB', cpu: 'Ryzen 7 7700X', ram: 32, ramType: 'DDR5', sto: 1, cs: 'DeepCool CG330 Black', fans: 9, price: 3399, ship: 'std', tier: 1440, img: v('sff', { z: 1.5, o: '38% 60%' }),
      fps: { bf6: [145, 140, 80], fn: [120, 110, 65], mr: [170, 130, 75], cs2: [305, 215, 105] } },
    { id: 'xpower-elite-black', name: 'Xpower Elite Black', gpu: 'RTX 5060 Ti 16GB', cpu: 'Ryzen 7 7700X', ram: 32, ramType: 'DDR5', sto: 1, cs: 'DeepCool CG330 Black', fans: 6, price: 3499, ship: 'std', tier: 1080, img: v('frac', { p: '50% 22%', z: 1.1, o: '50% 20%' }),
      fps: { bf6: [130, 90, 45], fn: [100, 75, 40], mr: [130, 90, 45], cs2: [240, 165, 85] } },
    { id: 'redemption-ultra', name: 'Redemption Ultra', gpu: 'RX 9070 XT 16GB', cpu: 'Core Ultra 7 270K Plus', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Gamdias Aura GC10M Black', fans: 4, price: 3849, ship: 'std', tier: 1440, img: v('gpus', { z: 1.6, o: '68% 60%' }),
      fps: { bf6: [130, 125, 80], fn: [110, 105, 65], mr: [130, 120, 75], cs2: [300, 215, 105] } },
    { id: 'omen-elite', name: 'OMEN Elite', gpu: 'RTX 5070 Ti 16GB', cpu: 'Core Ultra 5 250K Plus', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Gamdias Athena M3', fans: 4, price: 3899, ship: 'std', tier: 2160, img: v('hero', { z: 1.3, o: '35% 55%' }),
      fps: { bf6: [145, 135, 85], fn: [120, 105, 70], mr: [175, 140, 85], cs2: [365, 290, 160] } },
    { id: 'apex-ultra', name: 'APEX Ultra', gpu: 'RTX 5070 Ti 16GB', cpu: 'Ryzen 7 7800X3D', ram: 32, ramType: 'DDR5', sto: 1, cs: 'ASUS AP202 Black', fans: 6, price: 3999, ship: 'std', tier: 2160, img: v('sff', { z: 1.85, o: '48% 52%' }),
      fps: { bf6: [175, 145, 85], fn: [130, 105, 70], mr: [185, 140, 85], cs2: [380, 290, 160] } },
    { id: 'omen-ultra', name: 'OMEN Ultra', gpu: 'RTX 5080 16GB', cpu: 'Core Ultra 7 270K Plus', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Gamdias Athena M3', fans: 4, price: 4999, ship: 'std', tier: 2160, img: v('gpus', { z: 1.35, o: '76% 40%' }),
      fps: { bf6: [155, 145, 90], fn: [125, 110, 75], mr: [185, 155, 95], cs2: [390, 315, 180] } },
    { id: 'apex-titan', name: 'APEX Titan', gpu: 'RTX 5080 16GB', cpu: 'Ryzen 7 9800X3D', ram: 32, ramType: 'DDR5', sto: 1, cs: 'ASUS AP202 Black', fans: 6, price: 5199, ship: 'std', tier: 2160, img: v('hero', { z: 1.6, o: '58% 48%' }),
      fps: { bf6: [195, 160, 90], fn: [140, 115, 75], mr: [200, 155, 95], cs2: [430, 320, 180] } },

    // workstations: use = cad | ai | video
    { id: 'creator-ws-core', type: 'w', use: 'video', name: 'Creator WS Core', gpu: 'RTX 5060 Ti 8GB', cpu: 'Core Ultra 5 250K Plus', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Fractal North Charcoal', fans: 6, price: 3249, ship: 'std', img: v('frac', { p: '50% 28%' }) },
    { id: 'creator-ws-pro', type: 'w', use: 'video', name: 'Creator WS Pro', gpu: 'RTX 5070 12GB', cpu: 'Core Ultra 5 250K Plus', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Fractal North Charcoal', fans: 6, price: 3849, ship: 'std', img: v('gpus', { z: 1.5, o: '72% 52%' }) },
    { id: 'creator-ws-studio', type: 'w', use: 'video', name: 'Creator WS Studio', gpu: 'RTX 5070 Ti 16GB', cpu: 'Core Ultra 7 270K Plus', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Fractal North Charcoal', fans: 6, price: 4599, ship: 'std', img: v('hero', { z: 1.25, o: '48% 50%' }) },
    { id: 'cadforce-ws-core', type: 'w', use: 'cad', name: 'CADFORCE WS Core', gpu: 'RTX PRO 2000 Blackwell 16GB', cpu: 'Ryzen 7 7700', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Antec C8 Wood', fans: 6, price: 4999, ship: 'std', img: v('wood') },
    { id: 'cadforce-ws-pro', type: 'w', use: 'cad', name: 'CADFORCE WS Pro', gpu: 'RTX PRO 4000 Blackwell 24GB', cpu: 'Ryzen 9 9900X', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Antec C8 Wood', fans: 6, price: 8249, ship: 'std', img: v('hero', { z: 1.4, o: '45% 45%' }) },
    { id: 'precision-ws-core', type: 'w', use: 'ai', name: 'Precision WS Core', gpu: 'RTX 5070 12GB', cpu: 'Ryzen 7 7700', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Antec Flux Walnut Trim', fans: 6, price: 3799, ship: 'std', img: v('frac', { p: '50% 30%', z: 1.15, o: '50% 30%' }) },
    { id: 'precision-ws-pro', type: 'w', use: 'ai', name: 'Precision WS Pro', gpu: 'RTX 5070 Ti 16GB', cpu: 'Ryzen 9 9900X', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Antec Flux Walnut Trim', fans: 6, price: 4699, ship: 'std', img: v('gpus', { z: 2, o: '72% 50%' }) },
    { id: 'precision-ws-studio', type: 'w', use: 'ai', name: 'Precision WS Studio', gpu: 'RTX 5080 16GB', cpu: 'Ryzen 9 9950X', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Antec Flux Walnut Trim', fans: 6, price: 5899, ship: 'std', img: v('sff', { z: 1.45, o: '44% 56%' }) },
    // added from the store kit (specs as on Radium's own product pages, 30 Nov 2026)
    { id: 'focal-light-core', type: 'w', use: 'office', name: 'Focal Light: Core', gpu: 'Radeon 780M, built in', cpu: 'Ryzen 7 8700G', ram: 32, ramType: 'DDR5', sto: 1, cs: 'White case', price: 1899, ship: 'std', img: v('frac') },
    { id: 'fractal-terra-ws-core', type: 'w', use: 'office', name: 'Fractal Terra WS Core', gpu: 'Radeon 780M, built in', cpu: 'Ryzen 7 8700G', ram: 16, ramType: 'DDR5', sto: 1, cs: 'Fractal Terra, Mini-ITX', price: 1999, ship: 'std', img: v('frac') },
    { id: 'focal-dark-pro', type: 'w', use: 'office', name: 'Focal Dark: PRO', gpu: 'RX 9060 8GB', cpu: 'Ryzen 5 7500F', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Black case', price: 2349, ship: 'std', img: v('frac') },
    { id: 'focal-light-studio', type: 'w', use: 'video', name: 'Focal Light: Studio', gpu: 'RTX 5060 Ti 8GB', cpu: 'Core Ultra 5 225F', ram: 32, ramType: 'DDR5', sto: 1, cs: 'White case', price: 2599, ship: 'std', img: v('frac') }
  ];
  P.forEach(function (p) { p.ph = (PH[p.id] || []).map(function (f) { return SHOP + f; }); p.vid = !!VID[p.id]; });

  // Gear: a spread of the live accessory range (research/look-r5-gear.json, catalogue read 30 Nov 2026): real titles, prices and photos,
  // picked for calm product shots on white. Short spec lines are taken from each product's name.
  // cat: mon | kb | mouse | head. ship: mon = usually 3-5 business days, acc = usually 1-3 (Radium's own lead times).
  var GC = [['mon', 'Monitors', 'monitors'], ['kb', 'Keyboards', 'keyboards'], ['mouse', 'Mice', 'mice'], ['head', 'Headsets', 'headsets']];
  function g(id, cat, short, name, price, f, spec, wl) { return { id: id, type: 'g', cat: cat, short: short, name: name, brand: short.split(' ')[0], price: price, ph: [SHOP + f], spec: spec, wl: wl, ship: cat === 'mon' ? 'mon' : 'acc' }; }
  var G = [
    g("msi-mag-255f-x24", 'mon', "MSI MAG 255F X24", "MSI MAG 255F X24 24.5\" FHD 240Hz Rapid IPS Gaming Monitor", 159, "1024_GegGsDo.png", "24.5\", 1080p, 240 Hz", false),
    g("msi-mag-275f-e20", 'mon', "MSI MAG 275F E20", "MSI MAG 275F E20 27\" FHD 200Hz Rapid IPS Gaming Monitor", 209, "product_176818769623d2b0270573666abce7218dcdabdd8f.png", "27\", 1080p, 200 Hz", false),
    g("msi-mag-275qf-e20", 'mon', "MSI MAG 275QF E20", "MSI MAG 275QF E20 27\" WQHD 200Hz Rapid IPS Gaming Monitor", 219, "1024_faSx9FG.png", "27\", 1440p, 200 Hz", false),
    g("msi-mag-255xf", 'mon', "MSI MAG 255XF", "MSI MAG 255XF 24.5\" FHD 300Hz Rapid IPS Gaming Monitor", 219, "1024_78uiKvB.png", "24.5\", 1080p, 300 Hz", false),
    g("msi-mag-275cqf-e18", 'mon', "MSI MAG 275CQF E18", "MSI MAG 275CQF E18 27\" WQHD 180Hz Curved Gaming Monitor", 239, "product_1742539220359640555429a28410c6e854ada33399.png", "27\" curved, 1440p, 180 Hz", false),
    g("msi-mag-321cqf-e18", 'mon', "MSI MAG 321CQF E18", "MSI MAG 321CQF E18 31.5\" WQHD 180Hz Curved Gaming Monitor", 309, "1024_0vuQGEL.png", "31.5\" curved, 1440p, 180 Hz", false),
    g("msi-mag-274qpf-x32", 'mon', "MSI MAG 274QPF X32", "MSI MAG 274QPF X32 27\" WQHD 320Hz Rapid IPS Gaming Monitor", 349, "1024_og1qjoF.png", "27\", 1440p, 320 Hz", false),
    g("msi-mag-274qrfw-x32", 'mon', "MSI MAG 274QRFW X32", "MSI MAG 274QRFW X32 27\" WQHD 320Hz Rapid IPS Gaming Monitor (White)", 349, "1024_Mkf2SwU.png", "27\", 1440p, 320 Hz", false),
    g("msi-mag-275upd-e14", 'mon', "MSI MAG 275UPD E14", "MSI MAG 275UPD E14 27\" 4K 144Hz / FHD 288Hz Dual-Mode Gaming Monitor", 379, "1024_3M9xlyK.png", "27\", 4K or 1080p, 144 Hz or 288 Hz", false),
    g("msi-mag-342cqrf-e20", 'mon', "MSI MAG 342CQRF E20", "MSI MAG 342CQRF E20 34\" UWQHD 200Hz Curved Gaming Monitor", 399, "1024_eUSUHz3.png", "34\" curved, Ultrawide 1440p, 200 Hz", false),
    g("msi-mag-271kpd7", 'mon', "MSI MAG 271KPD7", "MSI MAG 271KPD7 27\" 5K 75Hz / WQHD 300Hz Dual-Mode Gaming Monitor", 789, "product_1780910696136cf309731d9ab2047c301efba63caf.webp", "27\", 5K or 1440p, 75 Hz or 300 Hz", false),
    g("fantech-atom-he68", 'kb', "Fantech ATOM HE68", "Fantech ATOM HE68 8K Wired Magnetic Gaming Keyboard", 59, "MK811-black_1.png", "Wired, magnetic switches", false),
    g("mchose-g75-pro", 'kb', "MCHOSE G75 Pro", "MCHOSE G75 Pro Wireless Mechanical Keyboard", 99, "mchose-official-keyboard-mchose-g75-pro-tri-mode-gasket-structure-gaming-mechanical-keyboard-1166639495.jpg", "Wireless, mechanical", true),
    g("mchose-ace-68-v2", 'kb', "MCHOSE Ace 68 V2", "MCHOSE Ace 68 V2 8K Wired Magnetic Gaming Keyboard", 119, "Ace-68-V2-Translucent-Black-Royal-Steed-Magnetic-Switch_aa9109e1-7361-481a-9f92-0a8d27e72366.jpg", "Wired, magnetic switches", false),
    g("yunzii-b75-pro", 'kb', "YUNZII B75 Pro", "YUNZII B75 Pro Wireless Mechanical Keyboard", 129, "b75-pro-green-2.jpg", "Wireless, mechanical", true),
    g("nuphy-node75", 'kb', "NuPhy Node75", "NuPhy Node75 Low-Profile Wireless Mechanical Keyboard", 139, "imgi_36_NuPhy_Node_75_Low-Profile_Ink_Gray_v2_1080x_90aeeacf-e0ab-423d-9f7d-918960f7697f.jpg", "Wireless, low profile", true),
    g("lofree-flow-lite84", 'kb', "Lofree Flow Lite84", "Lofree Flow Lite84 Low-Profile Wireless Mechanical Keyboard", 149, "Flow84_Marble_PI01.webp", "Wireless, low profile", true),
    g("keychron-v1-ultra", 'kb', "Keychron V1 Ultra", "Keychron V1 Ultra 8K Wireless Mechanical Keyboard", 179, "V1U-SR1-1.jpg", "Wireless, mechanical", true),
    g("keychron-k10-ultra", 'kb', "Keychron K10 Ultra", "Keychron K10 Ultra 8K Wireless Mechanical Keyboard", 199, "Keychron-K10-Ultra-8K-Apex-Switch-Red.jpg", "Wireless, mechanical", true),
    g("melgeek-real67", 'kb', "MelGeek REAL67", "MelGeek REAL67 Magnetic HE Gaming Keyboard", 199, "Real67_gaming_keyboard_3.jpg", "Wired, magnetic switches", false),
    g("nuphy-air75-v3", 'kb', "NuPhy Air75 V3", "NuPhy Air75 V3 Wireless Low-Profile Mechanical Keyboard", 219, "Main04_1800x1800_538ed7c3-df60-463a-b9e9-10a94a4e488c.webp", "Wireless, low profile", true),
    g("lofree-flow-2-84", 'kb', "Lofree Flow 2 84", "Lofree Flow 2 84 Low-Profile Wireless Mechanical Keyboard", 259, "Flow284_White_PI01.png", "Wireless, low profile", true),
    g("nuphy-field75-he-v2", 'kb', "NuPhy Field75 HE V2", "NuPhy Field75 HE V2 8K Wired Magnetic Gaming Keyboard", 299, "Field75_V2_HE_v3_f5f5f5.webp", "Wired, magnetic switches", false),
    g("nuphy-wh80-he", 'kb', "NuPhy WH80 HE", "NuPhy WH80 HE Wireless 8K Magnetic Gaming Keyboard", 349, "NuPhyWH80NovaWhiteTopf5f5f5.jpg", "Wireless, magnetic switches", true),
    g("iqunix-ez63", 'kb', "IQUNIX EZ63", "IQUNIX EZ63 8K Magnetic HE Gaming Keyboard", 349, "20240618-175252.jpg", "Wired, magnetic switches", false),
    g("keychron-q6-he", 'kb', "Keychron Q6 HE", "Keychron Q6 HE 8K Wired Magnetic Switch Keyboard", 399, "KeychronQ6HE8KMagneticSwitchKeyboardFullyAssembledKnobBlackKeychronUltra-fastLimeMagneticSwitch.jpg", "Wired, magnetic switches", false),
    g("fantech-kanata-vx9s", 'mouse', "Fantech Kanata VX9S", "Fantech Kanata VX9S RGB Black", 19, "black3.png", "Wired, RGB", false),
    g("voicsky-cloud-s1-pro", 'mouse', "VOICSKY CLOUD S1 PRO", "VOICSKY CLOUD S1 PRO Lightweight Wireless Gaming Mouse", 69, "CLOUDS1PRO-DARK_4.png", "Wireless", true),
    g("mchose-a5-v3", 'mouse', "MCHOSE A5 V3", "MCHOSE A5 V3 8K Wireless Gaming Mouse", 79, "mchose-official-mouse-white-mchose-a5-v3-ultralight-8k-wireless-ergonomic-gaming-mouse-1211788600.jpg", "Wireless, 8K", true),
    g("yunzii-m2-dual", 'mouse', "YUNZII M2 Dual", "YUNZII M2 Dual 8K Wireless Gaming Mouse", 99, "m2-main-3.jpg", "Wireless, 8K", true),
    g("mchose-l7-ultra", 'mouse', "MCHOSE L7 Ultra+", "MCHOSE L7 Ultra+ 8K Wireless Gaming Mouse", 99, "mchose-official-mouse-l7-ultra-black-mchose-l7-series-ultra-lightweight-wireless-gaming-mouse-1176754739.jpg", "Wireless, 8K", true),
    g("keychron-g4", 'mouse', "Keychron G4", "Keychron G4 8K Wireless Gaming Mouse", 129, "Keychron_G4_Wireless_Mouse-2.jpg", "Wireless, 8K", true),
    g("keychron-g6-he", 'mouse', "Keychron G6 HE", "Keychron G6 HE 8K UltraLight Wireless Mouse", 169, "Keychron-G6-HE-UltraLight-Wireless-Mouse-Black-new.jpg", "Wireless, 8K, ultralight", true),
    g("melgeek-horus", 'mouse', "MelGeek Horus", "MelGeek Horus 8K Wireless Gaming Mouse", 179, "MelGeekHorusLightweightEsportsGamingMouse_4.jpg", "Wireless, 8K", true),
    g("pulsar-jinggg-x", 'mouse', "Pulsar Jinggg-X", "Pulsar Jinggg-X 8K Wireless Gaming Mouse (Medium)", 209, "Pulsar-jingggX_top.png", "Wireless, 8K", true),
    g("wlmouse-beast-x-v2", 'mouse', "WLMouse Beast X V2", "WLMouse Beast X V2 x TheShy 8K Magnesium Wireless Gaming Mouse", 249, "V20914_.2.png", "Wireless, 8K, magnesium", true),
    g("pwnage-trinity-cf", 'mouse', "Pwnage Trinity CF", "Pwnage Trinity CF 8K Ultralight Wireless Gaming Mouse", 249, "trinity_platinum_07_001.png", "Wireless, 8K, ultralight", true),
    g("moondrop-quarks", 'head', "MOONDROP Quarks", "MOONDROP Quarks Wired In-Ear Monitors with Mic", 29, "64269e4db527fa90a997b656_QUARKS.jpg", "Wired, in-ear with mic", false),
    g("fantech-carbon-pro-whg06", 'head', "Fantech CARBON PRO WHG06", "Fantech CARBON PRO WHG06 Wireless Gaming Headset (SUPER MAXFIT)", 59, "WHG06_3_75a0c86b-e7dc-4f39-a13b-c94b3ea33acd.png", "Wireless, over-ear", true),
    g("fantech-alto-7-1-hg26", 'head', "Fantech ALTO 7.1 HG26", "Fantech Gaming Headset (ALTO 7.1 HG26)", 59, "ProductImage_Alto7.1.webp", "Wired, over-ear 7.1", false),
    g("mchose-v9-pro", 'head', "MCHOSE V9 Pro", "MCHOSE V9 Pro Wireless Gaming Headset", 79, "mchose-official-headphones-mchose-v9-series-wireless-gaming-headset-1242801647.jpg", "Wireless, over-ear", true),
    g("moondrop-lan-ii-pop", 'head', "MOONDROP LAN II POP", "MOONDROP LAN II POP Wired In-Ear Monitors", 99, "6a2fad684695e50bce678b20_LANII.jpg", "Wired, in-ear", false),
    g("mchose-v9-turbo", 'head', "MCHOSE V9 Turbo+", "MCHOSE V9 Turbo+ Wireless Gaming Headset with Magnetic Charging Dock", 179, "mchose-official-white-gold-mchose-v9-turbo-magnetic-wireless-gaming-headset-1214637908.png", "Wireless, charging dock", true),
    g("moondrop-blessing-3", 'head', "MOONDROP Blessing 3", "MOONDROP Blessing 3 Hybrid Wired In-Ear Monitors", 559, "6440b2b621093331fce44fc9_B3.jpg", "Wired, in-ear", false)
  ];

  var games = [
    { k: 'fn', name: 'Fortnite' },
    { k: 'cs2', name: 'CS2' },
    { k: 'mr', name: 'Marvel Rivals' },
    { k: 'bf6', name: 'Battlefield 6' }
  ];

  var uses = {
    office: { name: 'Office and everyday', apps: 'Microsoft 365, Teams, web apps', img: v('frac') },
    cad: { name: 'CAD and engineering', apps: 'SolidWorks, Revit, AutoCAD', img: v('wood') },
    ai: { name: 'AI and data', apps: 'Python, PyTorch, MATLAB', img: v('gpus') },
    video: { name: 'Video and 3D', apps: 'Premiere Pro, DaVinci Resolve, Blender', img: v('gpuh') }
  };

  // Upgrade prices mirror the live product page options on 30 Nov 2026.
  var up = {
    cool: [{ v: 'stock', label: 'Included cooler', add: 0 }, { v: 'air', label: 'Radium Air', add: 40 }, { v: 'liquid', label: 'Radium Liquid 240', add: 60 }],
    sto: [{ v: 1, label: '1 TB', add: 0 }, { v: 2, label: '2 TB', add: 200 }, { v: 4, label: '4 TB', add: 600 }],
    win: [{ v: 'none', label: 'Not included', add: 0 }, { v: 'home', label: 'Windows 11 Home', add: 179 }, { v: 'pro', label: 'Windows 11 Pro', add: 249 }],
    war: [{ v: 3, label: '3 years', add: 0 }, { v: 4, label: '4 years', add: 149 }, { v: 5, label: '5 years', add: 249 }],
    // second drive: the live builder's secondary-drive prices, rounded to whole dollars
    sto2: [{ v: 0, label: 'None', add: 0 }, { v: 1, label: '1 TB', add: 238 }, { v: 2, label: '2 TB', add: 527 }]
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
  var campaign = {
    on: true,
    text: 'Free fan-grill 3-pack with every gaming PC',
    short: 'Free fan-grill 3-pack',
    img: CDN + '6_Radium_Logo_black.png?width=160',
    link: 'deals.html'
  };

  // Google reviews of Radium PCs (Business Profile, public view, read 30 Nov 2026: research/look-r5-reviews.json).
  // Short excerpts of the only four quotable reviews, word for word. Never add or pad.
  var google = { rating: 4.6, count: 441, read: 'Nov 2026',
    url: 'https://www.google.com/maps/place/Radium+PCs/@-37.818716,144.8966197,17z/data=!4m8!3m7!1s0x6ad6679690d33de3:0x90d2e34e6b9064b7!8m2!3d-37.818716!4d144.8966197!9m1!1b1!16s%2Fg%2F11qwyyqnnv',
    reviews: [
      { name: 'Matt D', stars: 5, month: 'Oct 2026', text: 'Received my custom Prism (white) build yesterday and am ecstatic with it! It only took two weeks to arrive from ordering and came cheaper than any competitor.' },
      { name: 'Andy L', stars: 5, month: 'Jul 2026', text: 'The build quality is fantastic as well. Quality inside and out. The cable management is something to behold.' },
      { name: 'Ashlock S', stars: 4, month: 'Nov 2026', text: 'I got a custom built Omen about a week ago and so far I am absolutely blown away by the value and performance of it. The process to buy the PC itself was easy and straightforward.' },
      { name: 'Sharpy', stars: 5, month: 'Sep 2026', text: 'First PC from Radium. Could highly recommend them to anyone. Has a great build runs any game perfectly.' }
    ] };

  return { google: google, stills: S, products: P, gear: G, gearCats: GC, shop: SHOP, games: games, uses: uses, up: up, memOpts: memOpts, themes: themes, grills: grills, grillImg: grillImg, cdn: CDN, campaign: campaign };
})();
