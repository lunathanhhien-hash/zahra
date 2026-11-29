/* play.js — tranh minh họa (mèo Tiểu Quất vẽ lông bằng canvas, biểu tượng điều hướng),
   hệ thống điểm thưởng (XP, tiền đồng, huy hiệu, nhiệm vụ ngày) và khu trò chơi:
   大富翁 (cờ tỷ phú), 点球大战 (sút luân lưu), 沙滩排球 (bóng chuyền bãi biển). */
'use strict';

/* ---------- Mèo Tiểu Quất: vẽ lông từng nét ---------- */
const CAT_CACHE = {}; let CAT_BASE = null;
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const CW = 400, CH = 420, CS = 1.6;
function catBase() {
  if (CAT_BASE) return CAT_BASE;
  const cv = document.createElement('canvas'); cv.width = CW * CS; cv.height = CH * CS; const x = cv.getContext('2d'); x.scale(CS, CS); x.lineCap = 'round';
  const R = rng(20261116);
  const ORANGE = ['#f5b36e', '#efa158', '#e99243', '#f8c48c', '#f2aa62'], DARK = ['#d4732a', '#c9661f', '#d97e35'], WHITE = ['#fffaf2', '#fbf0e2', '#fff4e6', '#f6e6d2'];
  const ell = (cx, cy, rx, ry) => ({ cx, cy, rx, ry, inside: (a, b) => ((a - cx) / rx) ** 2 + ((b - cy) / ry) ** 2 <= 1, box: [cx - rx, cy - ry, cx + rx, cy + ry] });
  const tri = (pts) => { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]); const cx = xs.reduce((a, b) => a + b) / 3, cy = ys.reduce((a, b) => a + b) / 3;
    const sgn = (p1, p2, p3) => (p1[0] - p3[0]) * (p2[1] - p3[1]) - (p2[0] - p3[0]) * (p1[1] - p3[1]);
    return { cx, cy, pts, inside: (a, b) => { const p = [a, b], d1 = sgn(p, pts[0], pts[1]), d2 = sgn(p, pts[1], pts[2]), d3 = sgn(p, pts[2], pts[0]); return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0)); }, box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] }; };
  const under = (shape, col, blur) => { x.save(); x.filter = `blur(${blur || 3}px)`; x.fillStyle = col; x.beginPath();
    if (shape.pts) { x.moveTo(...shape.pts[0]); x.lineTo(...shape.pts[1]); x.lineTo(...shape.pts[2]); x.closePath(); } else x.ellipse(shape.cx, shape.cy, shape.rx, shape.ry, 0, 0, Math.PI * 2); x.fill(); x.restore(); };
  const fur = (shape, opt) => { const [x0, y0, x1, y1] = shape.box, area = (x1 - x0) * (y1 - y0) * .78, n = Math.round(area / (opt.dens || 6));
    for (let i = 0; i < n; i++) { const px = x0 + R() * (x1 - x0), py = y0 + R() * (y1 - y0); if (!shape.inside(px, py)) continue;
      let ang = Math.atan2(py - shape.cy, px - shape.cx) + (R() - .5) * .9; if (opt.down) ang = ang * .55 + Math.PI / 2 * .45;
      const len = (opt.len || 7) * (.6 + R() * .9) * (1 + .5 * Math.min(1, Math.hypot(px - shape.cx, py - shape.cy) / ((shape.rx || 40) * .9))), dx = Math.cos(ang) * len, dy = Math.sin(ang) * len, cu = (R() - .5) * len * .5;
      const dark = opt.stripe && opt.stripe(px, py); const pal = dark ? DARK : opt.white ? WHITE : ORANGE;
      x.strokeStyle = pal[(R() * pal.length) | 0]; x.globalAlpha = .45 + R() * .5; x.lineWidth = .9 + R() * 1.6;
      x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + dx * .5 - dy * cu / len, py + dy * .5 + dx * cu / len, px + dx, py + dy); x.stroke(); }
    x.globalAlpha = 1; };
  // bóng nền + gợn nước
  x.save(); x.filter = 'blur(7px)'; x.fillStyle = 'rgba(80,110,115,.22)'; x.beginPath(); x.ellipse(200, 398, 140, 16, 0, 0, Math.PI * 2); x.fill(); x.restore();
  // đuôi
  const tailPts = []; for (let t = 0; t <= 1; t += .025) { const P = [[262, 380], [372, 392], [398, 300], [338, 246]], u = 1 - t; tailPts.push([u * u * u * P[0][0] + 3 * u * u * t * P[1][0] + 3 * u * t * t * P[2][0] + t * t * t * P[3][0], u * u * u * P[0][1] + 3 * u * u * t * P[1][1] + 3 * u * t * t * P[2][1] + t * t * t * P[3][1], t]); }
  tailPts.forEach(([a, b, t]) => { const s = ell(a, b, 24 - t * 6, 24 - t * 6); under(s, '#eea057', 2); });
  tailPts.forEach(([a, b, t]) => { const s = ell(a, b, 22 - t * 6, 22 - t * 6); fur(s, { len: 7, dens: 9, stripe: () => Math.floor(t * 9) % 2 === 1 && R() < .7 }); });
  // thân
  const body = ell(200, 300, 112, 90); under(body, '#eea057'); fur(body, { len: 9, down: 1, stripe: (a, b) => Math.sin((a - 200) * .045 + b * .085) > .72 && b < 360 });
  const chest = ell(200, 292, 58, 66); under(chest, '#fbf0e2', 5); fur(chest, { len: 8, white: 1, down: 1, dens: 5 });
  // má lông xù
  [ell(84, 205, 42, 32), ell(316, 205, 42, 32)].forEach(s => { under(s, '#f2aa62'); fur(s, { len: 10, dens: 6 }); });
  // tai
  const earL = tri([[100, 118], [116, 30], [172, 84]]), earR = tri([[300, 118], [284, 30], [228, 84]]);
  [earL, earR].forEach(s => { under(s, '#eea057', 2); fur(s, { len: 6, dens: 5 }); });
  [tri([[114, 104], [122, 52], [158, 88]]), tri([[286, 104], [278, 52], [242, 88]])].forEach(s => { under(s, '#f2b8ad', 3); x.save(); x.globalAlpha = .7; fur(s, { len: 4, white: 1, dens: 6 }); x.restore(); });
  // đầu
  const head = ell(200, 172, 124, 102); under(head, '#efa158');
  fur(head, { len: 7, dens: 5, stripe: (a, b) => (b < 128 && Math.abs(Math.sin((a - 200) * .11)) > .8 && Math.abs(a - 200) < 60) || (Math.abs(a - 200) > 88 && Math.abs(Math.sin(b * .12)) > .86) });
  const muz = ell(200, 216, 54, 36); under(muz, '#fbf0e2', 5); fur(muz, { len: 5, white: 1, dens: 4 });
  [ell(152, 200, 26, 14), ell(248, 200, 26, 14)].forEach(s => { under(s, 'rgba(255,246,234,.8)', 6); });
  // chân trước
  [ell(160, 376, 32, 20), ell(240, 376, 32, 20)].forEach(s => { under(s, '#fbf0e2', 3); fur(s, { len: 5, white: 1, dens: 4 }); });
  x.strokeStyle = 'rgba(190,150,120,.55)'; x.lineWidth = 1.2; [[148, 380], [160, 383], [172, 380], [228, 380], [240, 383], [252, 380]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(a, b + 10); x.stroke(); });
  CAT_BASE = cv; return cv;
}
function catArt(mood) {
  if (CAT_CACHE[mood]) return CAT_CACHE[mood];
  let url = '';
  try {
    const base = catBase(), cv = document.createElement('canvas'); cv.width = base.width; cv.height = base.height; const x = cv.getContext('2d'); x.drawImage(base, 0, 0); x.scale(CS, CS); x.lineCap = 'round'; x.lineJoin = 'round';
    const INK = 'rgba(58,34,20,.9)';
    const blush = a => { x.save(); x.filter = 'blur(5px)'; x.fillStyle = `rgba(240,120,120,${a})`; [[124, 226], [276, 226]].forEach(([p, q]) => { x.beginPath(); x.ellipse(p, q, 22, 12, 0, 0, Math.PI * 2); x.fill(); }); x.restore(); };
    const eye = (cx, cy, ox, oy, lid) => {
      const g = x.createRadialGradient(cx - 4, cy - 4, 2, cx, cy, 26); g.addColorStop(0, '#f8e08a'); g.addColorStop(.55, '#e8ad45'); g.addColorStop(1, '#b97320');
      x.fillStyle = g; x.beginPath(); x.ellipse(cx, cy, 24, 26, 0, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#24160d'; x.beginPath(); x.ellipse(cx + ox, cy + oy, 12, 18, 0, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#fff'; x.beginPath(); x.arc(cx + ox - 7, cy + oy - 9, 6.5, 0, Math.PI * 2); x.fill(); x.globalAlpha = .9; x.beginPath(); x.arc(cx + ox + 7, cy + oy + 8, 3, 0, Math.PI * 2); x.fill(); x.globalAlpha = 1;
      x.strokeStyle = INK; x.lineWidth = 2.6; x.beginPath(); x.ellipse(cx, cy, 24, 26, 0, Math.PI * 1.05, Math.PI * 1.95); x.stroke();
      x.lineWidth = 1.2; x.globalAlpha = .5; x.beginPath(); x.ellipse(cx, cy, 24, 26, 0, Math.PI * .05, Math.PI * .95); x.stroke(); x.globalAlpha = 1;
      if (lid) { x.save(); x.beginPath(); x.ellipse(cx, cy, 25, 27, 0, 0, Math.PI * 2); x.clip(); x.fillStyle = '#eea057'; x.fillRect(cx - 30, cy - 30, 60, 30 * lid); x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(cx - 26, cy - 30 + 30 * lid); x.lineTo(cx + 26, cy - 30 + 30 * lid); x.stroke(); x.restore(); }
    };
    const arcEye = (cx, cy, up) => { x.strokeStyle = INK; x.lineWidth = 4.5; x.beginPath(); x.moveTo(cx - 20, cy + (up ? 6 : -4)); x.quadraticCurveTo(cx, cy + (up ? -18 : 14), cx + 20, cy + (up ? 6 : -4)); x.stroke(); };
    const E = [[150, 180], [250, 180]];
    if (mood === 'happy') { E.forEach(([a, b]) => arcEye(a, b, 1)); blush(.42); }
    else if (mood === 'sleep') { E.forEach(([a, b]) => arcEye(a, b + 4, 0)); blush(.25); x.fillStyle = '#7f9fb8'; x.font = 'italic 600 30px Georgia,serif'; x.fillText('z', 322, 96); x.font = 'italic 600 22px Georgia,serif'; x.fillText('z', 348, 70); }
    else if (mood === 'sad') { E.forEach(([a, b]) => eye(a, b, 0, 4, .42)); blush(.2); x.fillStyle = 'rgba(140,190,225,.9)'; x.beginPath(); x.moveTo(268, 202); x.quadraticCurveTo(280, 222, 268, 230); x.quadraticCurveTo(256, 222, 268, 202); x.fill(); }
    else if (mood === 'think') { E.forEach(([a, b]) => eye(a, b, 6, -8)); blush(.25); x.fillStyle = '#c4473a'; x.font = '700 40px Georgia,serif'; x.fillText('?', 330, 92); }
    else { E.forEach(([a, b]) => eye(a, b, 0, 2)); blush(.3); }
    // mũi + miệng
    x.fillStyle = '#e8918a'; x.beginPath(); x.moveTo(190, 208); x.quadraticCurveTo(200, 204, 210, 208); x.quadraticCurveTo(206, 218, 200, 220); x.quadraticCurveTo(194, 218, 190, 208); x.fill();
    x.strokeStyle = 'rgba(120,70,50,.85)'; x.lineWidth = 2.2;
    if (mood === 'happy') { x.fillStyle = '#d9706d'; x.beginPath(); x.moveTo(186, 228); x.quadraticCurveTo(200, 252, 214, 228); x.quadraticCurveTo(200, 234, 186, 228); x.fill(); x.stroke(); }
    else if (mood === 'sad') { x.beginPath(); x.moveTo(188, 236); x.quadraticCurveTo(200, 226, 212, 236); x.stroke(); }
    else { x.beginPath(); x.moveTo(200, 220); x.quadraticCurveTo(196, 232, 186, 230); x.moveTo(200, 220); x.quadraticCurveTo(204, 232, 214, 230); x.stroke(); }
    // râu
    x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 1.3;
    [[-1, 0], [1, 0]].forEach(([s]) => { [[-8, -2], [0, 4], [8, 10]].forEach(([dy, k]) => { x.beginPath(); x.moveTo(200 + s * 46, 222 + dy * .6); x.quadraticCurveTo(200 + s * 96, 214 + dy + k * .3, 200 + s * 150, 206 + dy * 2.2); x.stroke(); }); });
    if (mood === 'tutor') { x.strokeStyle = '#3a2a1e'; x.lineWidth = 3.2; E.forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 33, 0, Math.PI * 2); x.stroke(); }); x.beginPath(); x.moveTo(183, 176); x.quadraticCurveTo(200, 168, 217, 176); x.stroke();
      x.fillStyle = '#c4473a'; x.beginPath(); x.moveTo(132, 300); x.lineTo(268, 300); x.lineTo(258, 318); x.lineTo(142, 318); x.closePath(); x.fill(); x.fillStyle = '#e8c36a'; x.beginPath(); x.arc(200, 309, 7, 0, Math.PI * 2); x.fill(); }
    url = cv.toDataURL('image/png');
  } catch (e) { url = ''; }
  CAT_CACHE[mood] = url; return url;
}
catSVG = function (mood, cls) { const u = catArt(mood || 'idle'); return u ? `<img class="cat ${cls || ''}" src="${u}" alt="Mèo cam Tiểu Quất">` : ''; };

/* ---------- Biểu tượng điều hướng vẽ tay ---------- */
const ICONS = {
  'tong-quan': '<path d="M16 3v3" stroke="#8a5a2b" stroke-width="1.5"/><rect x="11" y="5.5" width="10" height="2.6" rx="1" fill="#d7a64a"/><ellipse cx="16" cy="16" rx="10" ry="9" fill="#d9483b"/><path d="M11 9 Q9 16 11 23 M16 7v18 M21 9 Q23 16 21 23" stroke="#b6352b" stroke-width="1" fill="none"/><rect x="11" y="23.5" width="10" height="2.6" rx="1" fill="#d7a64a"/><path d="M16 26v4" stroke="#d9483b" stroke-width="1.6"/><ellipse cx="13" cy="13" rx="2.5" ry="3.5" fill="#fff" opacity=".25"/>',
  'lo-trinh': '<rect x="7" y="7" width="18" height="18" rx="2" fill="#f3e3c3"/><rect x="4" y="5" width="4" height="22" rx="2" fill="#a6623a"/><rect x="24" y="5" width="4" height="22" rx="2" fill="#a6623a"/><path d="M11 12h10M11 16h7M11 20h9" stroke="#8a6a4a" stroke-width="1.2"/><circle cx="21" cy="21" r="2.3" fill="#c4473a"/>',
  'tu-vung': '<path d="M12 4l2 11M17 3v12M21 5l-2 10" stroke="#7b5a3a" stroke-width="1.6"/><path d="M11 4l1 3 1-3zM16 2.5l1 3 1-3zM20 4l1 3 1-3z" fill="#2c2420"/><path d="M8 14h16l-1.6 14a2 2 0 0 1-2 1.8h-8.8a2 2 0 0 1-2-1.8z" fill="#6fa08f"/><path d="M10 19h12" stroke="#e8f1ec" stroke-width="1" opacity=".7"/><ellipse cx="16" cy="14" rx="8" ry="1.6" fill="#4f7d6e"/>',
  'ngu-phap': '<path d="M16 27 L3 12 A16 16 0 0 1 29 12 Z" fill="#f1d9b0"/><path d="M16 27 L3 12 M16 27 L7 7.5 M16 27 L12 5 M16 27 L16 4.5 M16 27 L20 5 M16 27 L25 7.5 M16 27 L29 12" stroke="#b5835a" stroke-width=".9"/><path d="M5 11 A14 14 0 0 1 27 11" stroke="#d9707a" stroke-width="2.5" fill="none" opacity=".7"/><circle cx="16" cy="27" r="1.8" fill="#8a5a2b"/>',
  'bai-doc': '<rect x="6" y="5" width="20" height="23" rx="2" fill="#3f6f8f"/><rect x="18" y="8" width="5" height="13" rx="1" fill="#f6efe0"/><path d="M8.5 7v19" stroke="#e9e1cf" stroke-width="1" stroke-dasharray="2 2.5"/><path d="M19.5 10v9M21.5 10v6" stroke="#5a4636" stroke-width="1"/>',
  'ky-nang': '<path d="M16 21v9" stroke="#8a5a2b" stroke-width="2"/><circle cx="16" cy="13" r="8" fill="#d9483b"/><circle cx="16" cy="13" r="5" fill="#f3d9a6"/><circle cx="16" cy="13" r="2.4" fill="#d9483b"/><path d="M8 13 L3 9 M24 13 L29 9" stroke="#8a5a2b" stroke-width="1"/><circle cx="3" cy="9" r="1.8" fill="#3b2f27"/><circle cx="29" cy="9" r="1.8" fill="#3b2f27"/>',
  'tap-viet': '<path d="M23 3 L11 20" stroke="#a6623a" stroke-width="3" stroke-linecap="round"/><path d="M11 20 l-4 7 2.5-1 3-4z" fill="#2c2420"/><rect x="18.5" y="6.3" width="5" height="2.4" rx="1" transform="rotate(-55 21 7.5)" fill="#d7a64a"/><path d="M6 28 q4 -2 8 0 q4 2 10 0" stroke="#2c2420" stroke-width="2" fill="none" opacity=".75"/>',
  'luyen-tap': '<path d="M16 3v27" stroke="#c49a64" stroke-width="1.6"/><circle cx="16" cy="8" r="4.2" fill="#d8402f"/><circle cx="16" cy="15.5" r="4.2" fill="#e04c38"/><circle cx="16" cy="23" r="4.2" fill="#c93a2b"/><ellipse cx="14.5" cy="6.6" rx="1.5" ry="1" fill="#fff" opacity=".6"/><ellipse cx="14.5" cy="14" rx="1.5" ry="1" fill="#fff" opacity=".6"/><ellipse cx="14.5" cy="21.5" rx="1.5" ry="1" fill="#fff" opacity=".6"/>',
  'tro-choi': '<path d="M5 16 C10 7 21 7 26 15 C21 23 10 24 5 16Z" fill="#ee8a43"/><path d="M25 15 C28 10 30 9 31 8 C30 13 30 18 31 23 C29 21 27 19 25 16Z" fill="#f2a35c"/><path d="M12 12 c3 -2 6 -2 8 1 c-3 2 -6 2 -8 -1z" fill="#fff4ea"/><circle cx="9" cy="14.5" r="1.2" fill="#2b2118"/><path d="M14 19 q3 3 2 6" stroke="#d9532b" stroke-width="1.5" fill="none"/>',
  'gia-su': '<path d="M6 13 L8 4 L13 9 M26 13 L24 4 L19 9" fill="#ee9a4f"/><ellipse cx="16" cy="17" rx="11" ry="9.5" fill="#f0a35a"/><path d="M13 9.5 q3 1.5 6 0 M16 9 v3" stroke="#cf6a22" stroke-width="1.2" fill="none"/><ellipse cx="16" cy="21" rx="5" ry="3.2" fill="#fff4e6"/><circle cx="12" cy="16.5" r="2.4" fill="#2a1a10"/><circle cx="20" cy="16.5" r="2.4" fill="#2a1a10"/><circle cx="11.3" cy="15.7" r=".8" fill="#fff"/><circle cx="19.3" cy="15.7" r=".8" fill="#fff"/><path d="M15 19.5h2l-1 1z" fill="#e8918a"/>',
  'on-tap': '<ellipse cx="15" cy="19" rx="9" ry="7.5" fill="#6fa08f"/><path d="M6 17 Q1 15 2 12" stroke="#4f7d6e" stroke-width="2" fill="none"/><path d="M24 15 q5 0 5 5 q0 4 -4 4" stroke="#4f7d6e" stroke-width="1.8" fill="none"/><ellipse cx="15" cy="11.5" rx="5" ry="1.8" fill="#4f7d6e"/><circle cx="15" cy="9.5" r="1.5" fill="#d7a64a"/><path d="M10 19 q5 3 10 0" stroke="#e8f1ec" stroke-width="1" fill="none" opacity=".8"/><path d="M9 5 q1 -2 0 -3 M13 6 q1 -2 0 -3" stroke="#9bb7c4" stroke-width="1" fill="none"/>',
  'so-tay': '<path d="M16 4v3" stroke="#6a8f3a" stroke-width="1.6"/><path d="M17 5 q4 -2 5 1" stroke="#6a8f3a" stroke-width="1.2" fill="none"/><circle cx="16" cy="11" r="4.5" fill="#e3b85a"/><circle cx="16" cy="21" r="7.5" fill="#e7bd5e"/><path d="M11.5 14 q4.5 2 9 0" stroke="#b7863a" stroke-width="1.2" fill="none"/><path d="M12 13 q4 1.5 8 0" stroke="#c4473a" stroke-width="1.6" fill="none"/><ellipse cx="13" cy="19" rx="2" ry="3" fill="#fff" opacity=".3"/>',
  'thong-ke': '<rect x="4" y="6" width="24" height="20" rx="2" fill="none" stroke="#8a5a2b" stroke-width="2"/><path d="M4 12h24" stroke="#8a5a2b" stroke-width="1.5"/><path d="M8 7v18M13 7v18M19 7v18M24 7v18" stroke="#b5835a" stroke-width=".9"/><g fill="#c4473a"><circle cx="8" cy="9" r="1.7"/><circle cx="13" cy="15" r="1.7"/><circle cx="19" cy="18" r="1.7"/><circle cx="24" cy="15" r="1.7"/></g><g fill="#6fa08f"><circle cx="8" cy="20" r="1.7"/><circle cx="13" cy="21" r="1.7"/><circle cx="19" cy="22" r="1.7"/><circle cx="24" cy="21" r="1.7"/></g>',
  'cai-dat': '<path d="M3 14 Q16 0 29 14 Z" fill="#e7a0ab"/><path d="M3 14 Q9.5 9 16 14 Q22.5 9 29 14" fill="#f3c6cb"/><path d="M16 4 L16 14 M9 6.5 L12 14 M23 6.5 L20 14" stroke="#c97a87" stroke-width=".9"/><path d="M16 14v13 q0 2 -2 2" stroke="#8a5a2b" stroke-width="1.8" fill="none"/><circle cx="16" cy="3.5" r="1.2" fill="#c4473a"/>'
};
function navIcon(id) { return `<svg viewBox="0 0 32 32" aria-hidden="true">${ICONS[id] || ''}</svg>`; }
const COIN = '<svg class="coin" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="#e2b456" stroke="#b5863a" stroke-width="1.2"/><circle cx="10" cy="10" r="6.4" fill="none" stroke="#b5863a" stroke-width=".8"/><rect x="7.4" y="7.4" width="5.2" height="5.2" fill="#fff6e0" stroke="#b5863a" stroke-width=".8"/></svg>';
const LANTERN = '<svg class="av" viewBox="0 0 32 40" aria-hidden="true"><path d="M16 1v3" stroke="#8a5a2b" stroke-width="1.5"/><rect x="10" y="4" width="12" height="3" rx="1" fill="#d7a64a"/><ellipse cx="16" cy="18" rx="12" ry="11" fill="#d9483b"/><path d="M10 9 Q7 18 10 27 M16 7v22 M22 9 Q25 18 22 27" stroke="#b6352b" stroke-width="1.1" fill="none"/><rect x="10" y="28" width="12" height="3" rx="1" fill="#d7a64a"/><path d="M16 31v8" stroke="#d9483b" stroke-width="2"/><text x="16" y="22" text-anchor="middle" font-size="11" fill="#fff4e0" font-family="serif">你</text></svg>';
const ZHT = { 'tong-quan': '总览', 'lo-trinh': '学习路线', 'tu-vung': '词汇', 'ngu-phap': '语法', 'bai-doc': '阅读', 'ky-nang': '听说读写', 'tap-viet': '习字', 'luyen-tap': '练习', 'tro-choi': '游戏', 'gia-su': '小橘老师', 'on-tap': '复习', 'so-tay': '笔记', 'thong-ke': '统计', 'cai-dat': '设置' };

/* ---------- Điểm thưởng: XP, tiền đồng, huy hiệu, nhiệm vụ ---------- */
S.xp = S.xp || 0; S.coins = S.coins || 0; S.badges = S.badges || {}; S.gstat = S.gstat || {}; S.gday = S.gday || {}; S.qclaim = S.qclaim || {};
const lvOf = xp => Math.floor(Math.sqrt(xp / 50)) + 1;
const lvNext = l => 50 * l * l;
const BADGES = [
  ['first', '启', 'Khởi đầu', 'Trả lời đúng câu đầu tiên', () => S.attempts.some(a => a.ok)],
  ['streak3', '恒', 'Bền bỉ', 'Học 3 ngày liên tiếp', () => streak() >= 3],
  ['words50', '词', 'Kho từ', 'Học 50 từ', () => VOCAB.filter(v => S.srs[v.id]).length >= 50],
  ['write10', '书', 'Thư pháp', 'Luyện viết 10 từ', () => Object.keys(S.wwords || {}).length >= 10],
  ['mono', '富', 'Đại phú ông', 'Thắng một ván 大富翁', () => (S.gstat.mono || {}).win > 0],
  ['pen5', '球', 'Vua sút', 'Sút vào 5/5 quả luân lưu', () => (S.gstat.pen || {}).best >= 5],
  ['volley', '排', 'Bãi biển', 'Thắng một trận bóng chuyền', () => (S.gstat.volley || {}).win > 0],
  ['lv5', '五', 'Cấp 5', 'Đạt cấp 5', () => lvOf(S.xp) >= 5]];
function checkBadges() { BADGES.forEach(([id, z, n, d, f]) => { if (!S.badges[id] && f()) { S.badges[id] = now(); toast(`Huy hiệu mới: ${z} ${n}!`); } }); }
function grantXP(n, c) { const before = lvOf(S.xp); S.xp += n; S.coins += c || 0; const after = lvOf(S.xp); if (after > before) toast(`Lên cấp ${after}! Tiểu Quất vui lắm, meo!`); checkBadges(); save(); paintLv(); }
function paintLv() { const el = $('#lv'); if (!el) return; const l = lvOf(S.xp), base = lvNext(l - 1), nx = lvNext(l);
  el.innerHTML = `<div class="row between"><b>Cấp ${l}</b><span>${COIN} ${S.coins}</span></div><div class="bar"><i style="width:${pct(S.xp - base, nx - base)}%"></i></div><div class="muted small">${S.xp} / ${nx} XP · ${Object.keys(S.badges).length}/${BADGES.length} huy hiệu</div>`; }
const today = () => dkey();
const writesToday = () => Object.values(S.wwords || {}).filter(r => r.t && dkey(r.t) === today()).length;
const QUESTS = [['q1', 'Trả lời 20 câu hỏi', () => S.days[today()] || 0, 20], ['q2', 'Chơi 1 trò chơi', () => S.gday[today()] || 0, 1], ['q3', 'Luyện viết 3 từ', writesToday, 3]];
function questsHTML() { return QUESTS.map(([id, t, f, goal]) => { const v = Math.min(goal, f()), done = v >= goal, key = today() + id, cl = S.qclaim[key];
  return `<div class="quest ${done ? 'done' : ''}"><span class="ck">${done ? '✓' : ''}</span><div class="grow">${t}<div class="bar"><i style="width:${pct(v, goal)}%"></i></div></div><span class="small muted">${v}/${goal}</span>${done && !cl ? `<button class="btn pri sm" data-a="qClaim" data-k="${key}">Nhận +30 XP</button>` : cl ? '<span class="chip st-reviewing">Đã nhận</span>' : ''}</div>`; }).join(''); }
function badgesHTML() { return `<div class="badges">${BADGES.map(([id, z, n, d]) => `<div class="bdg ${S.badges[id] ? 'got' : ''}" title="${esc(d)}"><div class="s">${z}</div><b>${n}</b><br>${esc(d)}</div>`).join('')}</div>`; }
// móc vào luyện tập, flashcard, tập viết
const _submit = submitAnswer; submitAnswer = function () { _submit(); const s = U.ses, r = s && s.res[s.i]; if (r) grantXP(r.ok ? 10 : 2, r.ok ? 1 : 0); };
const _fcRate = A.fcRate; A.fcRate = d => { const q = +d.q; _fcRate(d); grantXP(q >= 3 ? 5 : 1); };
const _wr = wrRecord; wrRecord = function (m) { _wr(m); grantXP(8, 1); };

/* ---------- Câu hỏi dùng chung cho trò chơi ---------- */
const G = { mode: 'hub', scope: '', q: null, tok: 0 };
function gPool() { let sc = G.scope || ('L' + (S.cur.lesson || '1.1')[0]); if (typeof serCur === 'function' && serCur() === 2 && (sc === 'L1' || /^1\./.test(sc))) sc = 'L2'; let W;
  if (sc === 'known') W = VOCAB.filter(v => S.srs[v.id]); else if (sc[0] === 'L') W = VOCAB.filter(v => v.level === sc[1]); else W = VOCAB.filter(v => v.lesson === sc);
  W = W.filter(v => v.pos !== 'pn' && v.vi); return W.length >= 6 ? W : VOCAB.filter(v => v.level === (typeof serCur === 'function' && serCur() === 2 ? '2' : '1') && v.pos !== 'pn'); }
/* HSK 4: thêm câu điền từ lấy từ lời thoại các bài, đáp án nhiễu cùng cấp, cùng từ loại */
function gCloze(w) { const ls = LINES.filter(l => l.seg && l.seg.includes(w.zh) && l.zh.length <= 40); if (!ls.length) return null; const l = pick(ls, 1)[0];
  const same = VOCAB.filter(x => x.level === w.level && x.zh !== w.zh && x.pos === w.pos && x.pos !== 'pn' && x.text !== w.text && !l.zh.includes(x.zh)), ds = pick(same.length >= 3 ? same : VOCAB.filter(x => x.level === w.level && x.zh !== w.zh && !l.zh.includes(x.zh)), 3);
  return { k: 'blank', ui: 'single', p: `Điền từ vào chỗ trống · «${l.vi}»`, zh: l.zh.split(w.zh).join('＿＿'), hint: 'Pinyin: ' + w.py, o: shuffle([[w.zh, 1, `${w.zh} (${w.py}) = ${w.vi}.`], ...ds.map(d => [d.zh, 0, `${d.zh} (${d.py}) nghĩa là «${d.vi}», không hợp với câu.`])]), e: `${l.zh} — ${l.vi}`, v: [w.id], l: w.lesson, src: 'auto', zhOpts: 1 }; }
function gQuestion() { const w = pick(gPool(), 1)[0], fs = [qMeaning, qReverse, qChar]; if (canSpeak() && Math.random() < .25) fs.push(qListenW);
  if (w.level === '4' && Math.random() < .4) { const q = gCloze(w); if (q) return q; }
  return pick(fs, 1)[0](w); }
function gAsk(cb, opt) { const tok = G.tok; G.q = Object.assign({ q: gQuestion(), cb, res: null }, opt || {}); if (G.q.time) { G.q.t0 = now(); G.q.timer = setTimeout(() => { if (G.tok === tok && G.q && !G.q.res) gResolve(-1); }, G.q.time); } gRender(); }
function gResolve(i) { const g = G.q; if (!g || g.res) return; clearTimeout(g.timer); const q = g.q, ok = i >= 0 && !!q.o[i][1];
  g.res = { i, ok }; S.attempts.push({ t: now(), k: q.k, ok: ok ? 1 : 0, l: q.l || '' }); bump(); (q.v || []).forEach(id => VBY[id] && srsUpdate(id, ok ? 4 : 1));
  if (!ok) S.mistakes.unshift({ id: 'm' + now(), t: now(), q: JSON.parse(JSON.stringify(q)), your: i >= 0 ? q.o[i][0] : '(hết giờ)', done: false });
  grantXP(ok ? 6 : 1, ok ? 1 : 0); gRender(); const tok = G.tok; setTimeout(() => { if (G.tok !== tok) return; const cb = g.cb; G.q = null; cb(ok); }, ok ? 800 : 1700); }
function gQHTML() { const g = G.q; if (!g) return ''; const q = g.q, r = g.res;
  return `<div class="gq"><div class="row between"><b>${esc(q.p)}</b>${srcChip(q)}</div>${g.time && !r ? `<div class="timer"><i style="animation-duration:${g.time - (now() - g.t0)}ms"></i></div>` : ''}
  ${q.audio ? `<div class="row">${canSpeak() ? `<button class="btn sm" data-a="say" data-t="${esc(q.audio)}">▶ Nghe</button>` : '<span class="muted small">Không có giọng đọc trong trình xem này.</span>'}</div>` : ''}${q.zh ? `<div class="hz qzh">${esc(q.zh)}</div>` : ''}
  <div class="opts">${q.o.map((o, i) => `<button class="opt ${q.zhOpts ? 'zh' : ''} ${r ? (o[1] ? 'ok' : r.i === i ? 'bad' : '') : ''}" data-a="gAns" data-i="${i}" ${r ? 'disabled' : ''}><span class="ot">${esc(o[0])}</span></button>`).join('')}</div>
  ${r ? `<div class="small mt6">${r.ok ? '<b>Đúng rồi!</b> ' : `<b>${r.i < 0 ? 'Hết giờ.' : 'Chưa đúng.'}</b> Đáp án: <span class="zh">${esc(correctText(q))}</span>. `}${esc(q.e || '')}</div>` : ''}</div>`; }
function gRender() { if (route === 'tro-choi' && !U.ses && !U.fc) render(); }
function gLeave() { G.tok++; if (G.q) clearTimeout(G.q.timer); G.q = null; }
function gPlayed(kind) { S.gday[today()] = (S.gday[today()] || 0) + 1; const st = S.gstat[kind] = S.gstat[kind] || { play: 0, win: 0, best: 0 }; st.play++; save(); return st; }

/* ---------- 大富翁 ---------- */
const CITIES = [['北京', 'Bắc Kinh'], ['上海', 'Thượng Hải'], ['西安', 'Tây An'], ['南京', 'Nam Kinh'], ['杭州', 'Hàng Châu'], ['成都', 'Thành Đô'], ['广州', 'Quảng Châu'], ['苏州', 'Tô Châu'], ['桂林', 'Quế Lâm'], ['重庆', 'Trùng Khánh'], ['大理', 'Đại Lý'], ['青岛', 'Thanh Đảo'], ['厦门', 'Hạ Môn'], ['洛阳', 'Lạc Dương'], ['拉萨', 'Lhasa'], ['哈尔滨', 'Cáp Nhĩ Tân']];
const TILES = (() => { const t = []; let c = 0; for (let i = 0; i < 20; i++) { if (i === 0) t.push({ k: 'start', z: '起点', v: 'Xuất phát · +20' }); else if (i === 5) t.push({ k: 'tea', z: '茶馆', v: 'Quán trà · +10' }); else if (i === 10) t.push({ k: 'red', z: '红包', v: 'Lì xì' }); else if (i === 15) t.push({ k: 'chance', z: '机会', v: 'Cơ hội' }); else { const [z, v] = CITIES[c], price = 20 + c * 3; t.push({ k: 'city', z, v, price, rent: Math.round(price * .6) }); c++; } } return t; })();
const POSXY = i => i <= 5 ? [5, 5 - i] : i <= 10 ? [10 - i, 0] : i <= 15 ? [0, i - 10] : [i - 15, 5];
const CHANCE = [['Gió xuân thuận lợi: tiến 3 ô.', p => mMove(p, 3)], ['Được thưởng học giỏi: +15.', p => mCoins(p, 15)], ['Đánh rơi ví ở chợ: −10.', p => mCoins(p, -10)], ['Về ô 起点, nhận 20.', p => { M().pos[p] = 0; mCoins(p, 20); }], ['Mời bạn ăn sủi cảo: −8.', p => mCoins(p, -8)]];
const M = () => G.m;
function monoNew() { gLeave(); G.mode = 'mono'; G.m = { pos: [0, 0], coins: [120, 120], owner: Array(20).fill(-1), turn: 0, round: 1, maxRound: 10, dice: 1, rolling: false, phase: 'roll', log: ['Ván mới: bạn đi trước. Đến lượt bạn tung xúc xắc.'] }; gPlayed('mono'); gRender(); }
function mLog(t) { const m = M(); m.log.unshift(t); m.log.length = Math.min(m.log.length, 30); }
function mCoins(p, n) { M().coins[p] += n; }
function mMove(p, n, done) { const tok = G.tok, m = M(); let k = 0; const step = () => { if (G.tok !== tok) return; m.pos[p] = (m.pos[p] + 1) % 20; if (m.pos[p] === 0) { mCoins(p, 20); mLog(`${p ? 'Tiểu Quất' : 'Bạn'} đi qua 起点, +20.`); } gRender(); if (++k < n) setTimeout(step, 170); else if (done) setTimeout(done, 250); }; step(); }
function mRoll(p, done) { const m = M(), tok = G.tok; m.rolling = true; let k = 0; const t = setInterval(() => { if (G.tok !== tok) return clearInterval(t); m.dice = 1 + (Math.random() * 6 | 0); gRender(); if (++k > 7) { clearInterval(t); m.rolling = false; mLog(`${p ? 'Tiểu Quất' : 'Bạn'} tung được ${m.dice}.`); mMove(p, m.dice, () => mLand(p)); } }, 80); }
function mLand(p) { const m = M(), i = m.pos[p], t = TILES[i], who = p ? 'Tiểu Quất' : 'Bạn';
  if (t.k === 'start') { mLog(`${who} dừng ở 起点.`); return mEnd(p); }
  if (t.k === 'tea') { mCoins(p, 10); mLog(`${who} nghỉ ở 茶馆, +10.`); return mEnd(p); }
  if (t.k === 'red') { const n = 5 + (Math.random() * 26 | 0); mCoins(p, n); mLog(`${who} nhận 红包 ${n} đồng!`); return mEnd(p); }
  if (t.k === 'chance') { const c = pick(CHANCE, 1)[0]; mLog(`机会 · ${who}: ${c[0]}`); if (c === CHANCE[0]) return setTimeout(() => mMove(p, 3, () => mLand(p)), 500); c[1](p); gRender(); return mEnd(p); }
  const o = m.owner[i];
  if (p === 0) {
    if (o === -1) { m.phase = 'ask'; mLog(`Bạn đến ${t.z}. Trả lời đúng để mua (${t.price} đồng).`); return gAsk(ok => { if (ok && m.coins[0] >= t.price) { m.coins[0] -= t.price; m.owner[i] = 0; mLog(`Bạn mua ${t.z} ${t.v}!`); } else if (ok) mLog('Đúng rồi, nhưng không đủ tiền mua.'); else mLog(`Chưa đúng, chưa mua được ${t.z}.`); mEnd(0); }); }
    if (o === 1) { m.phase = 'ask'; mLog(`${t.z} là đất của Tiểu Quất. Trả lời đúng để đi qua miễn phí.`); return gAsk(ok => { if (ok) mLog('Đúng rồi! Đi qua miễn phí.'); else { mCoins(0, -t.rent); mCoins(1, t.rent); mLog(`Trả ${t.rent} đồng tiền trọ cho Tiểu Quất.`); } mEnd(0); }); }
    mCoins(0, 4); mLog(`Về đất nhà ở ${t.z}, thu hoạch +4.`); return mEnd(0);
  }
  if (o === -1) { if (m.coins[1] >= t.price && Math.random() < .68) { m.coins[1] -= t.price; m.owner[i] = 1; mLog(`Tiểu Quất mua ${t.z}.`); } else mLog(`Tiểu Quất ngắm ${t.z} rồi đi tiếp.`); }
  else if (o === 0) { mCoins(1, -t.rent); mCoins(0, t.rent); mLog(`Tiểu Quất trả bạn ${t.rent} đồng ở ${t.z}.`); }
  else { mCoins(1, 4); mLog(`Tiểu Quất về đất nhà ở ${t.z}.`); }
  mEnd(1);
}
function mWorth(p) { const m = M(); return m.coins[p] + TILES.reduce((s, t, i) => s + (m.owner[i] === p ? t.price : 0), 0); }
function mEnd(p) { const m = M(), tok = G.tok;
  if (m.coins[0] < 0 || m.coins[1] < 0 || (p === 1 && m.round >= m.maxRound)) return mOver();
  if (p === 0) { m.turn = 1; m.phase = 'cat'; gRender(); setTimeout(() => { if (G.tok === tok) mRoll(1); }, 900); }
  else { m.round++; m.turn = 0; m.phase = 'roll'; gRender(); }
}
function mOver() { const m = M(), a = mWorth(0), b = mWorth(1), win = a > b; m.phase = 'over'; m.result = { a, b, win };
  mLog(win ? `Bạn thắng với tổng tài sản ${a} so với ${b}!` : `Tiểu Quất thắng ${b} so với ${a}. Chơi lại nhé!`);
  const st = S.gstat.mono; if (win) st.win++; st.best = Math.max(st.best || 0, a); grantXP(win ? 60 : 20, win ? 25 : 5); gRender(); }
function diceHTML(n, roll) { const P = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }[n] || []; return `<div class="dice ${roll ? 'roll' : ''}" aria-label="Xúc xắc ${n}">${[...Array(9)].map((_, i) => `<i class="${P.includes(i) ? 'on' : ''}"></i>`).join('')}</div>`; }
function vMono() { const m = M(), catTok = catSVG('idle', 'tok1');
  const tiles = TILES.map((t, i) => { const [r, c] = POSXY(i), here = m.pos.map((p, k) => p === i ? k : -1).filter(k => k >= 0);
    return `<div class="tile ${t.k !== 'city' ? 'corner' : ''} ${m.owner[i] >= 0 ? 'own' + m.owner[i] : ''} ${here.length ? 'here' : ''}" style="grid-row:${r + 1};grid-column:${c + 1}"><span class="tz">${t.z}</span>${t.k === 'city' ? `<span class="tv">${t.v}</span><span class="tp">${COIN}${t.price}</span>` : `<span class="tv">${t.v}</span>`}<span class="tokens">${here.includes(0) ? LANTERN.replace('class="av"', 'class="tok0"') : ''}${here.includes(1) ? catTok : ''}</span></div>`; }).join('');
  const pl = (p, av, name) => `<div class="pl ${m.turn === p && m.phase !== 'over' ? 'turn' : ''}">${av}<div><b>${name}</b><div>${COIN} ${m.coins[p]} · ${m.owner.filter(o => o === p).length} đất</div></div></div>`;
  const center = `<div class="center"><div class="row between"><span class="brushfont" style="font-size:34px;color:var(--accent)">大富翁</span><span class="muted small">Vòng ${Math.min(m.round, m.maxRound)}/${m.maxRound}</span></div>
    <div class="players">${pl(0, LANTERN, 'Bạn')}${pl(1, catSVG(m.turn === 1 && m.phase !== 'over' ? 'think' : 'idle'), 'Tiểu Quất')}</div>
    <div class="row" style="gap:14px">${diceHTML(m.dice, m.rolling)}<div class="grow">${m.phase === 'roll' && !m.rolling ? '<button class="btn pri" data-a="mRoll">Tung xúc xắc</button>' : m.phase === 'cat' ? '<span class="muted">Tiểu Quất đang đi…</span>' : m.phase === 'over' ? `<b>${m.result.win ? 'Bạn thắng!' : 'Tiểu Quất thắng!'}</b> <span class="muted">${m.result.a} : ${m.result.b}</span>` : m.phase === 'ask' ? '<span class="muted">Trả lời câu hỏi bên dưới.</span>' : ''}</div></div>
    <div class="glog">${m.log.slice(0, 6).map((l, i) => `<div style="opacity:${1 - i * .13}">${esc(l)}</div>`).join('')}</div></div>`;
  return `<div class="board">${tiles}${center}</div><div class="mt" style="max-width:720px;margin-left:auto;margin-right:auto">${gQHTML()}${m.phase === 'over' ? '<div class="row mt"><button class="btn pri" data-a="gNew" data-g="mono">Chơi ván mới</button><button class="btn" data-a="gHub">Về sảnh trò chơi</button></div>' : ''}</div>
  <p class="muted small mt" style="max-width:720px;margin-left:auto;margin-right:auto">Luật: đến ô thành phố chưa có chủ, trả lời đúng để mua. Đến đất của Tiểu Quất, trả lời đúng thì đi qua miễn phí, sai thì trả tiền trọ. Sau ${m.maxRound} vòng, ai nhiều tài sản (tiền + giá đất) hơn thì thắng.</p>`; }

/* ---------- 点球大战: sút luân lưu ---------- */
const BALL = '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#fffaf0" stroke="#3b2f27" stroke-width="1.5"/><path d="M20 11l7 5-3 8h-8l-3-8z" fill="#3b2f27"/><path d="M20 11V3M27 16l7-3M24 24l5 7M16 24l-5 7M13 16l-7-3" stroke="#3b2f27" stroke-width="1.2"/></svg>';
function penNew() { gLeave(); G.mode = 'pen'; G.p = { i: 0, res: [], phase: 'ask', aim: null, dive: null, msg: '' }; gPlayed('pen'); gRender(); setTimeout(penAsk, 300); }
function penAsk() { const p = G.p; p.phase = 'ask'; p.aim = null; p.dive = null; p.msg = ''; gAsk(ok => { if (ok) { p.phase = 'aim'; gRender(); } else { penShoot('miss'); } }); }
function penShoot(dir) { const p = G.p, tok = G.tok; p.phase = 'anim'; p.aim = dir; p.T = null; p.dive = dir === 'miss' ? pick(['l', 'r'], 1)[0] : pick(['l', 'c', 'r', 'l', 'r'], 1)[0]; gRender();
  requestAnimationFrame(() => requestAnimationFrame(() => { const b = $('#ball'), k = $('#keeper'); if (!b) return; const T = p.T = { l: [33, 30], c: [50, 27], r: [67, 30], miss: [pick([12, 88], 1)[0], 8] }[dir]; b.style.left = T[0] + '%'; b.style.top = T[1] + '%'; b.style.width = '3.6%'; if (k) k.className = 'keeper ' + (p.dive === 'l' ? 'dl' : p.dive === 'r' ? 'dr' : ''); }));
  setTimeout(() => { if (G.tok !== tok) return; const goal = dir !== 'miss' && dir !== p.dive; p.res.push(goal ? 'g' : 'm'); p.msg = goal ? '进球!' : dir === 'miss' ? '射偏了' : '被扑出'; p.phase = 'res'; gRender();
    setTimeout(() => { if (G.tok !== tok) return; p.i++; if (p.i >= 5) { const n = p.res.filter(r => r === 'g').length; p.phase = 'over'; const st = S.gstat.pen; st.best = Math.max(st.best || 0, n); if (n >= 3) st.win++; grantXP(n * 12, n * 3); gRender(); } else penAsk(); }, 1300); }, 750); }
function vPen() { const p = G.p, n = p.res.filter(r => r === 'g').length;
  return `<div class="row between" style="max-width:720px;margin:0 auto 10px"><span class="brushfont" style="font-size:34px;color:var(--accent)">点球大战</span><div class="shots">${[0, 1, 2, 3, 4].map(i => `<i class="${p.res[i] || ''}"></i>`).join('')}</div><b>${n} / 5</b></div>
  <div class="pitch"><div class="line"></div><div class="goal"></div>${p.phase === 'aim' ? '<button class="zone" style="left:25%" data-a="penAim" data-d="l" aria-label="Sút góc trái"></button><button class="zone" style="left:41.5%" data-a="penAim" data-d="c" aria-label="Sút chính giữa"></button><button class="zone" style="left:58%" data-a="penAim" data-d="r" aria-label="Sút góc phải"></button>' : ''}
   <div class="keeper ${p.phase === 'res' ? (p.dive === 'l' ? 'dl' : p.dive === 'r' ? 'dr' : '') : ''}" id="keeper">${catSVG(p.phase === 'res' && p.res[p.res.length - 1] === 'g' ? 'sad' : 'tutor')}</div><div class="spot"></div><div class="ball" id="ball" ${p.phase === 'res' && p.T ? `style="left:${p.T[0]}%;top:${p.T[1]}%;width:3.6%;transition:none"` : ''}>${BALL}</div>${p.msg ? `<div class="msgbig">${p.msg}</div>` : ''}</div>
  <div class="mt" style="max-width:720px;margin-left:auto;margin-right:auto">${p.phase === 'aim' ? '<div class="gq"><b>Đúng rồi! Chọn hướng sút:</b><div class="row mt6"><button class="btn pri" data-a="penAim" data-d="l">↖ Góc trái</button><button class="btn pri" data-a="penAim" data-d="c">↑ Chính giữa</button><button class="btn pri" data-a="penAim" data-d="r">↗ Góc phải</button></div><p class="muted small">Thủ môn Tiểu Quất sẽ đổ người đoán hướng.</p></div>' : gQHTML()}
  ${p.phase === 'over' ? `<div class="card mt row">${catSVG(n >= 3 ? 'sad' : 'happy')}<div><h3>${n >= 3 ? 'Bạn thắng loạt sút!' : 'Tiểu Quất bắt tốt quá!'}</h3><p>Bạn ghi ${n}/5 bàn. Nhận ${n * 12} XP.</p><div class="row"><button class="btn pri" data-a="gNew" data-g="pen">Sút lượt mới</button><button class="btn" data-a="gHub">Về sảnh</button></div></div></div>` : ''}</div>
  <p class="muted small mt" style="max-width:720px;margin-left:auto;margin-right:auto">Luật: mỗi quả, trả lời câu hỏi trước. Sai thì bóng đi chệch; đúng thì bạn chọn hướng sút, nếu thủ môn đoán sai hướng là vào lưới.</p>`; }

/* ---------- 沙滩排球: bóng chuyền ---------- */
const VBALL = '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#fff6e3" stroke="#c4473a" stroke-width="1.6"/><path d="M20 2 C14 12 14 28 20 38 M3 15 C14 18 26 18 37 13 M6 31 C14 24 26 22 36 26" stroke="#e7a24f" stroke-width="2.4" fill="none"/></svg>';
function volNew() { gLeave(); G.mode = 'vol'; G.v = { me: 0, cat: 0, target: 7, rally: 0, at: 'cat', pos: 'cat', anim: '', phase: 'play', msg: 'Tiểu Quất giao bóng!' }; gPlayed('volley'); gRender(); setTimeout(() => volFly('me'), 600); }
function volFly(to, drop) { const v = G.v, tok = G.tok; v.at = to; gRender();
  requestAnimationFrame(() => requestAnimationFrame(() => { v.pos = to; const x = $('#bxx'), y = $('#byy'); if (!x) return; x.style.left = (to === 'me' ? 20 : 80) + '%'; y.classList.remove('arc', 'drop'); void y.offsetWidth; y.classList.add(drop ? 'drop' : 'arc'); }));
  setTimeout(() => { if (G.tok !== tok) return; if (drop) volPoint(to === 'me' ? 'cat' : 'me'); else if (to === 'me') volAsk(); else volCat(); }, 950); }
function volAsk() { const v = G.v; v.msg = 'Bóng sang sân bạn! Trả lời nhanh để đỡ.'; gAsk(ok => { if (ok) { v.rally++; v.msg = 'Đỡ đẹp!'; volFly('cat'); } else { v.msg = 'Hụt bóng!'; volFly('me', 1); } }, { time: 10000 }); }
function volCat() { const v = G.v, ret = Math.random() < Math.max(.35, .78 - v.rally * .06); if (ret) { v.msg = 'Tiểu Quất đập trả!'; volFly('me'); } else { v.msg = 'Tiểu Quất hụt bóng!'; volFly('cat', 1); } }
function volPoint(who) { const v = G.v, tok = G.tok; v[who]++; v.rally = 0; v.msg = who === 'me' ? 'Bạn ghi điểm!' : 'Tiểu Quất ghi điểm!'; gRender();
  if (v.me >= v.target || v.cat >= v.target) { v.phase = 'over'; const win = v.me > v.cat; const st = S.gstat.volley; if (win) st.win++; st.best = Math.max(st.best || 0, v.me); grantXP(win ? 50 : 15 + v.me * 2, win ? 20 : 4); gRender(); return; }
  setTimeout(() => { if (G.tok !== tok) return; v.pos = v.at = who; v.msg = who === 'me' ? 'Bạn giao bóng!' : 'Tiểu Quất giao bóng!'; gRender(); setTimeout(() => { if (G.tok === tok) volFly(who === 'me' ? 'cat' : 'me'); }, 700); }, 1100); }
function vVol() { const v = G.v;
  return `<div class="row between" style="max-width:720px;margin:0 auto 8px"><span class="brushfont" style="font-size:34px;color:var(--accent)">沙滩排球</span><div class="score"><div>${v.me}<small>Bạn</small></div><span class="muted">:</span><div>${v.cat}<small>Tiểu Quất</small></div></div><span class="muted small">Đến ${v.target} điểm</span></div>
  <div class="court"><div class="sun"></div><div class="net"></div><div class="me">${LANTERN}</div><div class="catp">${catSVG(v.phase === 'over' ? (v.me > v.cat ? 'sad' : 'happy') : 'idle')}</div>
   <div class="bx"><div class="bxx" id="bxx" style="left:${v.pos === 'me' ? 20 : 80}%"><div class="byy" id="byy">${VBALL}</div></div></div></div>
  <p class="mt6" style="text-align:center"><b>${esc(v.msg)}</b>${v.rally > 1 ? ` <span class="chip">Chuỗi đỡ ${v.rally}</span>` : ''}</p>
  <div style="max-width:720px;margin:0 auto">${gQHTML()}${v.phase === 'over' ? `<div class="card mt row">${catSVG(v.me > v.cat ? 'sad' : 'happy')}<div><h3>${v.me > v.cat ? 'Bạn thắng trận!' : 'Tiểu Quất thắng trận!'}</h3><p>Tỉ số ${v.me} : ${v.cat}.</p><div class="row"><button class="btn pri" data-a="gNew" data-g="vol">Đấu trận mới</button><button class="btn" data-a="gHub">Về sảnh</button></div></div></div>` : ''}</div>
  <p class="muted small mt" style="max-width:720px;margin-left:auto;margin-right:auto">Luật: khi bóng sang sân bạn, trả lời đúng trong 10 giây để đỡ bóng về. Chuỗi đỡ càng dài, Tiểu Quất càng dễ hụt. Ai đạt ${v.target} điểm trước thì thắng.</p>`; }

/* ---------- Sảnh trò chơi ---------- */
const ART = {
  mono: `<svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice"><rect width="300" height="150" fill="#f3e6cf"/><g opacity=".9">${[...Array(8)].map((_, i) => `<rect x="${10 + i * 36}" y="12" width="32" height="32" rx="6" fill="${i % 3 ? '#fffaf0' : '#f6d9cf'}" stroke="#d8c3a3"/><rect x="${10 + i * 36}" y="106" width="32" height="32" rx="6" fill="${i % 2 ? '#fffaf0' : '#e2eee7'}" stroke="#d8c3a3"/>`).join('')}</g><text x="150" y="88" text-anchor="middle" font-family="Ma Shan Zheng,serif" font-size="40" fill="#c4473a">大富翁</text><g transform="translate(222 58) rotate(14)"><rect width="34" height="34" rx="7" fill="#c9483b"/><circle cx="9" cy="9" r="3" fill="#fff"/><circle cx="17" cy="17" r="3" fill="#fff"/><circle cx="25" cy="25" r="3" fill="#fff"/></g><g transform="translate(40 66)">${COIN.replace('class="coin"', 'width="26" height="26"')}</g></svg>`,
  pen: `<svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice"><rect width="300" height="150" fill="#dfeae6"/><rect y="62" width="300" height="88" fill="#9ec395"/><rect x="80" y="26" width="140" height="56" fill="none" stroke="#fffaf0" stroke-width="5"/><path d="M80 40h140M80 54h140M80 68h140M100 26v56M120 26v56M140 26v56M160 26v56M180 26v56M200 26v56" stroke="#fffaf0" stroke-width=".8" opacity=".6"/><g transform="translate(140 110)">${BALL.replace('<svg', '<svg width="26" height="26"')}</g><text x="22" y="40" font-family="Ma Shan Zheng,serif" font-size="30" fill="#c4473a">点球</text></svg>`,
  vol: `<svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice"><rect width="300" height="150" fill="#f8ecd8"/><circle cx="250" cy="34" r="20" fill="#f1a974" opacity=".8"/><rect y="96" width="300" height="54" fill="#e3c08d"/><rect x="148" y="52" width="4" height="56" fill="#5c4a3a"/><path d="M150 52 h0" stroke="#fff"/><g transform="translate(96 38)">${VBALL.replace('<svg', '<svg width="30" height="30"')}</g><path d="M60 100 Q110 10 196 70" stroke="#c4473a" stroke-width="1.5" stroke-dasharray="4 5" fill="none"/><text x="20" y="40" font-family="Ma Shan Zheng,serif" font-size="30" fill="#c4473a">排球</text></svg>`
};
function vHub() { const st = k => S.gstat[k] || { play: 0, win: 0, best: 0 };
  const scopes = [['', `Cấp hiện tại (HSK ${(S.cur.lesson || '1')[0]})`], ['known', 'Từ tôi đã học'], ['L1', 'Toàn bộ HSK 1'], ['L2', 'Toàn bộ HSK 2'], ['L3', 'Toàn bộ HSK 3'], ['L4', 'Toàn bộ HSK 4'], ...EX_LESSONS.map(id => [id, `HSK ${LESSONS[id].level} · Bài ${LESSONS[id].n}: ${LESSONS[id].zh}`])].filter(o => !(typeof serCur === 'function' && serCur() === 2 && (o[0] === 'L1' || o[0][0] === '1' && o[0][1] === '.')));
  const card = (g, zh, vi, d, s) => `<button class="card gcard" data-a="gNew" data-g="${g}"><div class="art">${ART[g]}</div><div class="body"><span class="zhn">${zh}</span><h3>${vi}</h3><p class="muted small">${d}</p><p class="small">${s}</p></div></button>`;
  return `<div class="card hero">${catSVG('happy')}<div><h1>Sảnh trò chơi</h1><div class="speech"><b>Tiểu Quất:</b> Mỗi nước đi là một câu hỏi từ vựng. Chơi vui mà vẫn nhớ từ, meo!</div></div></div>
  <div class="toolbar mt"><span class="muted">Câu hỏi lấy từ:</span>${sel('gsc', 'gScope', scopes, G.scope)}</div>
  <div class="ghub">${card('mono', '大富翁', 'Cờ tỷ phú HSK', 'Tung xúc xắc đi quanh 16 thành phố Trung Quốc. Trả lời đúng để mua đất, thu tiền trọ của Tiểu Quất.', `Đã chơi ${st('mono').play} · Thắng ${st('mono').win}`)}
   ${card('pen', '点球大战', 'Sút luân lưu', '5 quả sút. Trả lời đúng mới được sút, rồi chọn góc để qua mặt thủ môn mèo.', `Kỷ lục ${st('pen').best || 0}/5`)}
   ${card('vol', '沙滩排球', 'Bóng chuyền bãi biển', 'Đỡ bóng bằng cách trả lời trong 10 giây. Ai đạt 7 điểm trước thì thắng.', `Thắng ${st('volley').win} trận`)}</div>
  <div class="grid g2 mt"><div class="card"><h3>Nhiệm vụ hôm nay</h3>${questsHTML()}</div><div class="card"><h3>Huy hiệu</h3>${badgesHTML()}</div></div>`; }
function vGames() { if (U.ses || U.fc) return ''; const back = G.mode !== 'hub' ? '<button class="btn ghost" data-a="gHub">← Sảnh trò chơi</button>' : '';
  return back + (G.mode === 'mono' && G.m ? vMono() : G.mode === 'pen' && G.p ? vPen() : G.mode === 'vol' && G.v ? vVol() : vHub()); }

Object.assign(A, {
  gNew: d => { ({ mono: monoNew, pen: penNew, vol: volNew })[d.g](); if (route !== 'tro-choi') go('tro-choi'); $('#main').scrollTop = 0; return false; },
  gHub: () => { gLeave(); G.mode = 'hub'; },
  gAns: d => { gResolve(+d.i); return false; },
  mRoll: () => { if (M().phase === 'roll' && !M().rolling) mRoll(0); return false; },
  penAim: d => { if (G.p.phase === 'aim') penShoot(d.d); return false; },
  qClaim: d => { if (!S.qclaim[d.k]) { S.qclaim[d.k] = 1; grantXP(30, 10); toast('Nhận thưởng nhiệm vụ: +30 XP, +10 đồng!'); } }
});
C.gScope = v => { G.scope = v; };

/* ---------- Đăng ký trang, tiêu đề chữ Hán, thẻ thưởng ở Tổng quan ---------- */
ROUTES.splice(ROUTES.findIndex(r => r[0] === 'gia-su'), 0, ['tro-choi', 'Trò chơi', '戏', vGames]);
const dashR = ROUTES.find(r => r[0] === 'tong-quan'), _dash = dashR[3];
dashR[3] = () => _dash().replace('<div class="mt"></div>', `<div class="mt"></div><div class="grid g2" style="margin-bottom:16px"><div class="card"><h3>Nhiệm vụ hôm nay</h3>${questsHTML()}</div><div class="card"><div class="row between"><h3>Trò chơi</h3><button class="btn sm" data-a="go" data-r="tro-choi">Vào sảnh</button></div><div class="row wrap"><button class="btn" data-a="gNew" data-g="mono">大富翁 Cờ tỷ phú</button><button class="btn" data-a="gNew" data-g="pen">点球 Sút luân lưu</button><button class="btn" data-a="gNew" data-g="vol">排球 Bóng chuyền</button></div><div class="badges mt6">${BADGES.filter(b => S.badges[b[0]]).map(b => `<div class="bdg got"><div class="s">${b[1]}</div>${b[2]}</div>`).join('') || '<span class="muted small">Chưa có huy hiệu. Chơi một ván để mở huy hiệu đầu tiên!</span>'}</div></div></div>`);
const _render = render;
render = function () { if (route !== 'tro-choi') gLeave(); _render(); const R = ROUTES.find(r => r[0] === route), t = $('#ttl'); if (t && R) t.innerHTML = `<span class="zht">${ZHT[route] || ''}</span><span>${R[1]}</span>`; paintLv(); };
(function initArt() {
  const cloud = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 18"><path d="M3 13 q-2 -6 4 -7 q1 -5 7 -4 q4 -3 8 1 q6 -1 6 5 q4 1 2 5 Z" fill="none" stroke="#c4473a" stroke-width="1.6"/><path d="M10 11 q2 -3 5 -1 M18 9 q3 -2 5 1" stroke="#c4473a" stroke-width="1.3" fill="none"/></svg>`;
  document.documentElement.style.setProperty('--cloud', `url("data:image/svg+xml;utf8,${encodeURIComponent(cloud)}")`);
  $('#brandcat').innerHTML = catSVG('idle');
  readHash(); render();
})();
