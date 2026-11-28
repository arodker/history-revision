/* Level themes: one full scene per level (used for the intro and the phone bottom),
 * and the same scene clipped to the two side panels for desktop.
 * Scenes draw in a 320 x 180 space. Content for the desktop split sits at the edges,
 * so the middle 160 columns are cleared when the split is drawn. */
(function () {
  // Drawing helpers. g.r = rectangle, g.c = filled circle, g.l = line, g.tri = triangle rows.
  function tri(g, cx, top, base, hw, col) {
    for (let y = top; y <= base; y++) {
      const w = Math.max(1, Math.round(hw * (y - top + 1) / (base - top + 1)));
      g.r(cx - w, y, w * 2, 1, col);
    }
  }
  function sun(g, cx, cy, rad, col, t, rays) {
    g.c(cx, cy, rad, col);
    if (rays) for (let k = 0; k < 12; k++) {
      const a = k * Math.PI / 6 + (t || 0) * 0.02;
      g.l(cx + Math.cos(a) * (rad + 4), cy + Math.sin(a) * (rad + 4), cx + Math.cos(a) * (rad + 14), cy + Math.sin(a) * (rad + 14), col, 1);
    }
  }
  function stars(g, n, col, h, seed) {
    for (let k = 0; k < n; k++) g.r((k * 37 + seed) % 320, (k * 53 + seed * 3) % h, 1, 1, col);
  }
  function hills(g, base, col, peaks) {
    peaks.forEach(([cx, hw, top]) => tri(g, cx, top, base, hw, col));
    g.r(0, base, 320, 180 - base, col);
  }
  function smoke(g, x, y, t, col, n) {
    for (let k = 0; k < n; k++) {
      const yy = y - ((t * 2 + k * 9) % 40);
      g.c(x + Math.round(Math.sin((t + k) / 2) * 2), yy, 3 + (k % 3), col);
    }
  }
  function brickWall(g, x0, x1, y0, y1, c1, c2) {
    g.r(x0, y0, x1 - x0, y1 - y0, c1);
    for (let y = y0; y < y1; y += 8) {
      g.r(x0, y, x1 - x0, 1, c2);
      const off = ((y >> 3) % 2) * 6;
      for (let x = x0 + off; x < x1; x += 12) g.r(x, y, 1, 8, c2);
    }
  }

  const SCENES = [];

  // 0 Stone Age hunter: cave with a fire
  SCENES[0] = { n: 'Stone Age hunter', sky: '#2b2024', art(g, t) {
    g.r(0, 0, 320, 180, '#2b2024');
    g.c(160, 60, 70, '#3a2c32'); g.c(160, 60, 52, '#1f171a');
    stars(g, 40, '#3a2c32', 120, 7);
    g.r(0, 150, 320, 30, '#3a2c32');
    g.c(160, 150, 16, '#7a3e20'); g.c(160, 146, 10, '#ff7a2a'); g.c(160, 142, 5, '#ffe060');
    for (let k = 0; k < 6; k++) g.r(150 + ((t * 2 + k * 5) % 24) - 12, 130 - ((t + k * 3) % 9) * 6, 1, 1, '#ffd060');
  }};

  // 1 Roman Briton: Hadrian's Wall with legionaries marching along the walkway
  SCENES[1] = { n: 'Roman Briton', sky: '#f3d3a4', art(g, t) {
    g.r(0, 0, 320, 180, '#f3d3a4');
    brickWall(g, 0, 320, 60, 180, '#b9a88a', '#8f8068');
    for (let x = 0; x < 320; x += 14) g.r(x, 48, 8, 12, '#d6c8a8');
    g.r(0, 58, 320, 4, '#e6dcc2');
    for (let k = 0; k < 5; k++) {
      const px = ((t + k * 60) % 380) - 30;
      g.r(px - 2, 36, 5, 1, '#c0a040'); g.c(px, 40, 2, '#e0b080');
      g.r(px - 2, 43, 5, 9, '#b8302a'); g.r(px + 2, 44, 2, 6, '#8a2a20');
      g.r(px - 2, 52, 1, 6, '#333'); g.r(px + 1, 52, 1, 6, '#333');
    }
    g.r(0, 164, 320, 16, '#5a6a30');
  }};

  // 2 Anglo-Saxon monk: scriptorium with a book, a quill and a candle
  SCENES[2] = { n: 'Anglo-Saxon monk', sky: '#e8d8b8', art(g, t) {
    g.r(0, 0, 320, 180, '#e8d8b8');
    for (let s = 0; s < 8; s++) g.r(10 + s * 14, 30, 11, 46, ['#a22', '#3f6f8a', '#c9a03a', '#4a7a3a', '#7a3e8a', '#8a5a2a'][s % 6]);
    g.r(0, 76, 320, 3, '#6b3d1a');
    g.r(200, 30, 11, 46, '#a22'); g.r(230, 30, 11, 46, '#3f6f8a'); g.r(260, 30, 11, 46, '#c9a03a'); g.r(290, 30, 11, 46, '#4a7a3a');
    g.r(0, 124, 320, 10, '#6b3d1a'); g.r(16, 134, 8, 46, '#5a3418'); g.r(296, 134, 8, 46, '#5a3418');
    g.r(120, 110, 80, 14, '#f6efdc'); g.r(159, 110, 2, 14, '#8a7a5a');
    for (let y = 113; y < 122; y += 2) { g.r(124, y, 30, 1, '#6a5a40'); g.r(164, y, 30, 1, '#6a5a40'); }
    const qx = 124 + ((t * 2) % 60), qy = 112 + ((t >> 2) % 3) * 2;
    g.l(qx - 4, qy - 7, qx, qy, '#2a1a0a', 1);
    g.r(230, 98, 2, 26, '#f4e6c0'); g.r(230, 95 + (t % 2), 2, 3, '#ffb030'); g.c(231, 100, 6, 'rgba(255,200,80,.12)');
  }};

  // 3 Viking raider: longship under a low sun, waves
  SCENES[3] = { n: 'Viking raider', sky: '#8fd0f4', art(g, t) {
    g.r(0, 0, 320, 180, '#8fd0f4');
    sun(g, 160, 50, 22, '#fff3a0', t, true);
    g.r(0, 120, 320, 60, '#2a6db5');
    for (let k = 0; k < 16; k++) g.r((k * 23 + t * 2) % 320, 124 + (k % 4) * 10, 10, 2, '#dff0ff');
    const bob = Math.round(Math.sin(t / 2));
    g.r(90, 112 + bob, 140, 12, '#5a3418');
    g.r(100, 124 + bob, 120, 4, '#3a2010');
    g.r(160, 60 + bob, 3, 56, '#6b4a2a');
    g.r(128, 66 + bob, 64, 40, '#e8dcc0');
    for (let k = 0; k < 4; k++) g.r(128, 70 + bob + k * 10, 64, 4, '#c0392b');
    g.r(224, 96 + bob, 4, 16, '#5a3418');
    for (let k = 0; k < 6; k++) g.c(96 + k * 22, 116 + bob, 3, '#e8c030');
  }};

  // 4 Norman knight: castle keep with a banner
  SCENES[4] = { n: 'Norman knight', sky: '#9ed0ee', art(g, t) {
    g.r(0, 0, 320, 180, '#9ed0ee');
    g.c(60, 30, 10, '#fff'); g.c(256, 40, 12, '#fff');
    hills(g, 150, '#4f8a3a', [[60, 70, 120], [260, 80, 110]]);
    g.r(100, 70, 120, 90, '#b9b1a0');
    for (let x = 100; x < 220; x += 12) g.r(x, 62, 8, 10, '#b9b1a0');
    g.r(144, 40, 32, 60, '#c9c1b0');
    g.r(152, 90, 16, 22, '#2b1a10'); g.r(120, 90, 4, 12, '#222'); g.r(196, 90, 4, 12, '#222');
    g.r(160, 22, 2, 20, '#6b4a2a');
    g.r(162 + (t % 2), 22, 14, 8, '#c0392b');
    g.r(0, 150, 320, 30, '#4f8a3a');
  }};

  // 5 Medieval merchant: harbour, houses, flags and gulls
  SCENES[5] = { n: 'Medieval merchant', sky: '#bfe0f0', art(g, t) {
    g.r(0, 0, 320, 180, '#bfe0f0');
    g.r(0, 104, 320, 76, '#2a5a8a');
    for (let k = 0; k < 5; k++) g.r(10 + k * 64, 60 + (k % 2) * 10, 40, 60, ['#c9a070', '#b58a60', '#d8b080'][k % 3]);
    for (let k = 0; k < 5; k++) g.r(20 + k * 64, 50 + (k % 2) * 10, 6, 6, '#4a3020');
    g.r(160, 22, 2, 40, '#6b4a2a'); g.r(162, 22 + (t % 2), 14, 8, '#c0392b');
    for (let k = 0; k < 2; k++) {
      const gx = (t * 2 + k * 150) % 340 - 10;
      g.l(gx, 36 + k * 8, gx + 4, 33 + k * 8, '#444', 1); g.l(gx + 4, 33 + k * 8, gx + 8, 36 + k * 8, '#444', 1);
    }
    g.r(0, 150, 320, 30, '#7a5a3a');
  }};

  // 6 Tudor courtier: panelled hall with banners and torches
  SCENES[6] = { n: 'Tudor courtier', sky: '#4a3020', art(g, t) {
    g.r(0, 0, 320, 180, '#4a3020');
    for (let x = 0; x < 320; x += 20) g.r(x, 0, 1, 150, '#3a2414');
    g.r(0, 150, 320, 30, '#6b3d1a');
    g.r(40, 30, 40, 80, '#7a1e20'); g.r(240, 30, 40, 80, '#7a1e20');
    g.r(54, 40, 12, 12, '#e8c030'); g.r(254, 40, 12, 12, '#e8c030');
    g.r(128, 100, 64, 10, '#8a5a2a');
    for (let k = 0; k < 2; k++) {
      const tx = k ? 300 : 20;
      g.r(tx, 90, 4, 20, '#444');
      g.r(tx - 2, 84 + (t % 3), 8, 6, '#ff9a30'); g.r(tx, 82 + (t % 2), 4, 3, '#ffe060');
    }
  }};

  // 7 Civil War pikeman: flags and drifting smoke over a field
  SCENES[7] = { n: 'Civil War pikeman', sky: '#c9d6d9', art(g, t) {
    g.r(0, 0, 320, 180, '#c9d6d9');
    hills(g, 130, '#6a7a3a', [[80, 90, 80], [240, 100, 70]]);
    g.r(0, 130, 320, 50, '#4f6a2a');
    for (let k = 0; k < 6; k++) g.r(20 + k * 50, 100, 2, 40, '#8a6a3a');
    for (let k = 0; k < 6; k++) g.r(20 + k * 50, 100 + (k % 2) * 0, 2, 4, '#ccc');
    g.r(40, 60, 24, 14, '#e8802a'); g.r(40, 60, 2, 40, '#6b4a2a');
    g.r(248, 60, 24, 14, '#c0392b'); g.r(248, 60, 2, 40, '#6b4a2a');
    smoke(g, 150, 80, t, 'rgba(120,120,130,.5)', 4);
  }};

  // 8 Industrial inventor: chimneys, smoke and lit windows
  SCENES[8] = { n: 'Industrial inventor', sky: '#8a98a4', art(g, t) {
    g.r(0, 0, 320, 180, '#8a98a4');
    g.r(0, 130, 320, 50, '#4a4a52');
    [[50, 14, 90], [110, 14, 80], [250, 14, 84]].forEach(([x, w, top], k) => {
      g.r(x, top, w, 180 - top, '#7a4a3a');
      smoke(g, x + 6, top, t + k * 3, 'rgba(70,60,60,.5)', 5);
    });
    for (let y = 60; y < 140; y += 14) for (let x = 130; x < 230; x += 16) g.r(x, y, 8, 8, ((t + x + y) % 9 < 6) ? '#f5c542' : '#3a3a40');
  }};

  // 9 Victorian explorer: palm trees, a river and a sun
  SCENES[9] = { n: 'Victorian explorer', sky: '#f2c9a0', art(g, t) {
    g.r(0, 0, 320, 180, '#f2c9a0');
    sun(g, 250, 50, 20, '#fff0c0', t, false);
    g.r(0, 124, 320, 56, '#4f8a3a');
    g.r(0, 138, 320, 12, '#2a6db5');
    for (let k = 0; k < 4; k++) {
      const px = 40 + k * 70, sway = Math.round(Math.sin((t + k) / 3) * 3);
      g.r(px, 70, 4, 60, '#6b4a2a');
      for (let f = 0; f < 5; f++) g.l(px + 2, 70, px + 2 + Math.cos(f) * 22 + sway, 74 + Math.sin(f) * 10, '#2a6a2a', 2);
    }
    g.r(190, 102, 40, 22, '#c0392b');
  }};

  // 10 WWI Tommy: night trench with searchlights
  SCENES[10] = { n: 'WWI Tommy', sky: '#0f1830', art(g, t) {
    g.r(0, 0, 320, 180, '#0f1830');
    stars(g, 50, '#fff', 90, 11);
    g.r(0, 130, 320, 50, '#3b2f22');
    for (let x = 0; x < 320; x += 12) g.r(x, 120, 10, 10, '#8a7a5a');
    const sx = Math.sin(t / 8) * 60;
    g.l(40, 130, 40 + sx, 20, 'rgba(255,255,220,.25)', 6);
    g.l(280, 130, 280 - sx, 20, 'rgba(255,255,220,.25)', 6);
    g.c(40 + sx, 20, 4, '#fff8d0');
  }};

  // 11 Spitfire pilot: night city with searchlights and a plane crossing
  SCENES[11] = { n: 'Spitfire pilot', sky: '#0a0f1e', art(g, t) {
    g.r(0, 0, 320, 180, '#0a0f1e');
    stars(g, 40, '#9fb0d0', 80, 5);
    for (let x = 0; x < 320; x += 18) { const h = 30 + ((x * 7) % 40); g.r(x, 180 - h, 14, h, '#1a2430'); }
    for (let x = 0; x < 320; x += 18) for (let y = 130; y < 170; y += 8) if ((t + x + y) % 7 < 4) g.r(x + 3, y, 2, 2, '#f5c542');
    const px = ((t * 3) % 380) - 30;
    g.r(px, 40, 22, 4, '#bfc6d6'); g.r(px + 8, 36, 4, 12, '#bfc6d6');
    g.l(60, 170, 60 + Math.sin(t / 5) * 30, 40, 'rgba(255,255,220,.22)', 5);
  }};

  // 12 Sixties rockstar: stage with coloured spotlights
  SCENES[12] = { n: 'Sixties rockstar', sky: '#14001f', art(g, t) {
    g.r(0, 0, 320, 180, '#14001f');
    const cc = ['#e33', '#3c3', '#36f', '#ec0'];
    for (let k = 0; k < 4; k++) g.c(40 + k * 60, 10, 6, cc[(t + k) % 4]);
    g.l(40, 10, 60, 120, 'rgba(255,255,255,.12)', 6); g.l(280, 10, 260, 120, 'rgba(255,255,255,.12)', 6);
    g.r(0, 150, 320, 30, '#4a1a6a');
    g.r(120, 120, 80, 30, '#2a0a3a'); g.r(130, 128, 60, 6, cc[t % 4]);
    g.c(160, 100, 12, '#f5f0c0');
  }};

  // 13 Modern Briton: night skyline with lit windows
  SCENES[13] = { n: 'Modern Briton', sky: '#0b1030', art(g, t) {
    g.r(0, 0, 320, 180, '#0b1030');
    stars(g, 40, '#fff', 90, 9);
    [[20, 40, 60], [70, 30, 40], [110, 50, 80], [170, 40, 50], [220, 30, 70], [260, 50, 90]].forEach(([x, w, h], k) => {
      g.r(x, 180 - h, w, h, '#1a2a55');
      for (let y = 180 - h + 6; y < 170; y += 10) for (let xx = x + 4; xx < x + w - 4; xx += 8) if ((t + xx + y + k) % 5 < 3) g.r(xx, y, 3, 4, '#f5c542');
    });
  }};

  // 14 Space age pioneer: rocket on the pad, flame flickers
  SCENES[14] = { n: 'Space age pioneer', sky: '#080818', art(g, t) {
    g.r(0, 0, 320, 180, '#080818');
    stars(g, 60, '#fff', 120, 3);
    g.r(0, 164, 320, 16, '#4a4a4a');
    tri(g, 160, 16, 40, 20, '#c0392b');
    g.r(154, 60, 12, 12, '#8ac');
    g.r(120, 110, 16, 30, '#c0392b'); g.r(184, 110, 16, 30, '#c0392b');
    const fl = t % 3;
    g.r(148, 140, 24, 10 + fl, '#ffb030'); g.r(154, 140, 12, 16 + fl, '#ffe060');
    g.r(40, 60, 6, 110, '#8a8a94'); g.r(274, 60, 6, 110, '#8a8a94');
  }};

  // 15 God of History: a turning galaxy
  SCENES[15] = { n: 'God of History', sky: '#05030f', art(g, t) {
    g.r(0, 0, 320, 180, '#05030f');
    stars(g, 60, '#fff', 180, 2);
    for (let i = 0; i < 110; i++) {
      const a = i * 0.2 + t * 0.12, rd = i * 0.34;
      const col = i < 30 ? '#ffe9a0' : i < 70 ? '#c9b8ff' : '#8ab4ff';
      g.r(Math.round(160 + Math.cos(a) * rd), Math.round(90 + Math.sin(a) * rd * 0.8), 2, 2, col);
    }
    g.c(160, 90, 6, '#fff4c0');
  }};

  // 16 Antarctic: aurora over ice, the Endurance crushed and sinking, then an ice camp
  SCENES[16] = { n: 'Antarctic', sky: '#0b1830', art(g, t) {
    g.r(0, 0, 320, 180, '#0b1830');
    stars(g, 50, '#fff', 80, 4);
    for (let k = 0; k < 3; k++) g.r(0, 30 + k * 10 + Math.round(Math.sin((t + k * 3) / 4) * 4), 320, 4, ['#3fd0a0', '#6af0c0', '#8a6af0'][k]);
    g.r(0, 110, 320, 70, '#dcecf6');
    const p = ((t * 2.4) % 60) / 60;
    const bend = Math.min(1, p / 0.4), sink = p < 0.5 ? 0 : Math.min(1, (p - 0.5) / 0.3);
    const s = Math.round(sink * 24);
    g.r(116, 110 + s, 88, 16, '#1a2a3a');
    g.r(124, 96 + s, 72, 14, '#2a3a4a');
    g.r(150, 60 + s, 3, 36, '#4a3a2a'); g.r(190, 66 + s, 3, 30, '#4a3a2a');
    g.r(118 + Math.round(bend * 4), 100 + s, 84, 3, '#2a1a0a');
    if (p >= 0.78) {
      g.r(90, 114, 14, 10, '#c9b890'); g.r(210, 116, 14, 10, '#e8dcc0');
      g.r(240, 90, 2, 24, '#5a4a3a'); g.r(242, 90, 8, 5, '#c0392b');
    }
  }};

  // 17 Spanish Armada: dusk over the Channel, a galleon and burning fireships
  SCENES[17] = { n: 'Spanish Armada', sky: '#2a3a5a', art(g, t) {
    g.r(0, 0, 320, 180, '#2a3a5a');
    g.r(0, 0, 320, 60, '#1a2a50');
    g.r(0, 100, 320, 80, '#1a4a66');
    for (let k = 0; k < 4; k++) g.r(((t * 2 + k * 90) % 360) - 20, 110 + k * 12, 40, 2, '#4a8aaa');
    // galleon
    g.r(60, 110, 70, 12, '#5a3418'); g.r(64, 122, 62, 4, '#3a2010');
    g.r(70, 74, 2, 36, '#6b4a2a'); g.r(96, 74, 2, 36, '#6b4a2a');
    g.r(64, 84, 28, 18, '#e8dcc0'); g.r(90, 84, 28, 18, '#e8dcc0');
    // fireships
    for (let k = 0; k < 3; k++) {
      const fx = 180 + k * 40, fy = 120 + (k % 2) * 8;
      g.r(fx, fy, 26, 8, '#3a2010');
      for (let j = 0; j < 4; j++) {
        const fl = (t + j + k) % 4, x2 = fx + 3 + j * 5;
        g.r(x2, fy - 12 - fl * 2, 4, 8 + fl * 2, (j + k) % 2 ? '#ff7a2a' : '#ffb030');
        g.r(x2 + 1, fy - 16 - fl * 2, 2, 5, '#ffe060');
      }
      smoke(g, fx + 12, fy - 20, t + k * 4, 'rgba(60,50,50,.5)', 4);
    }
  }};

  // 18 Cold War: Berlin Wall with a watchtower and searchlight, a rocket on the pad
  SCENES[18] = { n: 'Cold War', sky: '#05070f', art(g, t) {
    g.r(0, 0, 320, 180, '#05070f');
    stars(g, 60, '#fff', 90, 13);
    g.r(0, 132, 320, 48, '#3a3a44');
    g.r(40, 60, 8, 80, '#c8c8d0'); tri(g, 44, 36, 60, 6, '#e8e8f0');
    g.c(44, 36, 3, '#ffe27a');
    g.r(36, 110 + (t % 2), 6, 8, '#ffb030');
    // wall: concrete slabs across the whole width
    for (let x = 0; x < 320; x += 16) { g.r(x, 112, 16, 68, '#a0a0a0'); g.r(x + 15, 112, 1, 68, '#6a6a6a'); }
    g.r(0, 130, 320, 1, '#707070'); g.r(0, 150, 320, 1, '#707070');
    g.r(230, 74, 14, 38, '#8a8a8a'); g.r(226, 70, 22, 5, '#444');
    g.r(234, 84, 6, 6, '#222');
    g.l(237, 74, 40 + Math.sin(t / 8) * 80, 130, 'rgba(255,255,220,.22)', 5);
    g.r(0, 176, 320, 4, '#5a5a5a');
  }};

  // 19 Windrush: a liner in a sunset harbour
  SCENES[19] = { n: 'Windrush', sky: '#e8a070', art(g, t) {
    g.r(0, 0, 320, 180, '#e8a070');
    g.r(0, 0, 320, 60, '#f0c090');
    sun(g, 240, 40, 16, '#fff0c0', t, false);
    g.r(0, 110, 320, 70, '#2a5a8a');
    for (let k = 0; k < 16; k++) g.r((k * 23 + t * 2) % 320, 118 + (k % 3) * 8, 10, 2, '#7ab4d8');
    const sx = (t * 0.6) % 340 - 60;
    g.r(sx, 96, 150, 20, '#f2ede0'); g.r(sx, 116, 150, 4, '#c0392b');
    for (let k = 0; k < 8; k++) g.r(sx + 10 + k * 16, 102, 6, 6, '#2a4a6a');
    g.r(sx + 110, 80, 14, 16, '#c0392b');
  }};

  // 20 Weimar Berlin: neon cabaret street with a drifting zeppelin
  SCENES[20] = { n: 'Weimar Berlin', sky: '#14101c', art(g, t) {
    g.r(0, 0, 320, 180, '#14101c');
    const zx = (t * 1.5) % 380 - 40;
    g.r(zx, 24, 60, 14, '#8a8a9a'); g.r(zx + 20, 38, 20, 4, '#5a5a6a');
    g.r(0, 120, 320, 60, '#241a2a');
    for (let x = 0; x < 320; x += 24) g.r(x, 60, 18, 60, '#2a1e34');
    g.r(0, 170, 320, 10, '#0c0a10');
    for (let x = 4; x < 320; x += 22) for (let y = 70; y < 170; y += 12) {
      g.r(x, y, 8, 8, ((t + x + y) % 6) < 4 ? '#ffb050' : '#3a2a40');
    }
    g.r(120, 90, 80, 10, (t % 2) ? '#ff4aa0' : '#ff8a4a');
  }};

  window.THEMES = SCENES;
  // Desktop split: the same scene, shown only on the two side panels (x 0-80 and x 240-320).
  window.THEMES_SPLIT_RECTS = [[0, 0, 80, 180], [240, 0, 80, 180]];
})();
