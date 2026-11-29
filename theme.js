/* theme.js — giao diện pastel kiểu màn hình điện thoại: Tiểu Quất mới (mèo Ba Tư lông xù, nét viền dễ thương),
   biểu tượng nét viền, widget ở Tổng quan, dock trên điện thoại. */
'use strict';
const KO = '#5b3a4a';
/* ---------- Tiểu Quất: mèo Ba Tư lông xù ---------- */
function scallopPath(cx, cy, r, n, bump, a0 = -Math.PI / 2, a1 = a0 + Math.PI * 2, close = true) {
  const pts = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a), a]); }
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) { const am = (pts[i][2] + pts[i + 1][2]) / 2, rr = r + bump; d += ` Q${(cx + rr * Math.cos(am)).toFixed(1)} ${(cy + rr * Math.sin(am)).toFixed(1)} ${pts[i + 1][0].toFixed(1)} ${pts[i + 1][1].toFixed(1)}`; }
  return d + (close ? ' Z' : '');
}
const spark = (x, y, s, f) => `<path d="M${x} ${y - s}L${x + s * .3} ${y - s * .3}L${x + s} ${y}L${x + s * .3} ${y + s * .3}L${x} ${y + s}L${x - s * .3} ${y + s * .3}L${x - s} ${y}L${x - s * .3} ${y - s * .3}Z" fill="${f}" stroke="${KO}" stroke-width="2" stroke-linejoin="round"/>`;
const heart = (x, y, s, f) => `<path d="M${x} ${y + s * .9} C${x - s * 1.4} ${y} ${x - s * .9} ${y - s} ${x} ${y - s * .3} C${x + s * .9} ${y - s} ${x + s * 1.4} ${y} ${x} ${y + s * .9} Z" fill="${f}" stroke="${KO}" stroke-width="2" stroke-linejoin="round"/>`;
function persianCat(mood) {
  const F = '#ffc98f', F2 = '#f6a85f', C = '#fff4e6', P = '#ff9db8', S0 = `stroke="${KO}" stroke-linejoin="round" stroke-linecap="round"`, S = S0 + ' stroke-width="3.2"';
  const eyeOpen = (x, dx, dy) => `<circle cx="${x}" cy="92" r="15.5" fill="#f3a73c" ${S}/><circle cx="${x + dx}" cy="${92 + dy}" r="10" fill="#3b2433"/><circle cx="${x + dx - 4}" cy="${92 + dy - 5}" r="4.2" fill="#fff"/><circle cx="${x + dx + 4}" cy="${92 + dy + 4}" r="2" fill="#fff"/>`;
  const arcUp = x => `<path d="M${x - 12} 95 Q${x} 80 ${x + 12} 95" fill="none" ${S0} stroke-width="4"/>`;
  const arcDown = x => `<path d="M${x - 12} 90 Q${x} 101 ${x + 12} 90" fill="none" ${S0} stroke-width="4"/>`;
  let eyes = eyeOpen(75, 0, 1) + eyeOpen(125, 0, 1), mouth = `<path d="M89 112 Q94.5 119 100 112 Q105.5 119 111 112" fill="none" ${S0} stroke-width="2.8"/>`, extra = '', blush = .55;
  if (mood === 'happy') { eyes = arcUp(75) + arcUp(125); mouth = `<path d="M88 111 Q100 132 112 111 Z" fill="#ff7f9f" ${S0} stroke-width="2.8"/>`; blush = .8; extra = heart(170, 40, 9, '#ffc2dc') + heart(28, 58, 7, '#ffc2dc'); }
  else if (mood === 'sad') { eyes = eyeOpen(75, 0, 4) + eyeOpen(125, 0, 4) + `<path d="M62 74 L84 80 M138 74 L116 80" ${S0} stroke-width="3"/>`; mouth = `<path d="M91 117 Q100 109 109 117" fill="none" ${S0} stroke-width="2.8"/>`; extra = `<path d="M141 104 q6 10 0 14 q-6 -4 0 -14z" fill="#9fd3ff" ${S0} stroke-width="2"/>`; blush = .35; }
  else if (mood === 'think') { eyes = eyeOpen(75, 5, -5) + eyeOpen(125, 5, -5); extra = `<circle cx="170" cy="40" r="17" fill="#fff" ${S0} stroke-width="2.5"/><text x="170" y="48" text-anchor="middle" font-size="22" font-weight="800" fill="${KO}" font-family="Nunito,sans-serif">?</text>`; }
  else if (mood === 'sleep') { eyes = arcDown(75) + arcDown(125); extra = `<text x="160" y="46" font-size="22" font-weight="800" fill="#b49cff" font-family="Nunito,sans-serif">z</text><text x="176" y="30" font-size="16" font-weight="800" fill="#b49cff" font-family="Nunito,sans-serif">z</text>`; blush = .4; }
  const tutor = mood === 'tutor' ? `<g fill="none" ${S0} stroke-width="3"><circle cx="75" cy="92" r="20"/><circle cx="125" cy="92" r="20"/><path d="M95 90 Q100 86 105 90"/></g><path d="M118 150 l-14 -8 v16 z M82 150 l14 -8 v16 z" fill="#ff8fb8" ${S0} stroke-width="2.2"/><circle cx="100" cy="150" r="5" fill="#ffd56b" ${S0} stroke-width="2"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  ${spark(22, 26, 8, '#fff3a6')}${spark(182, 128, 6, '#fff')}${spark(16, 150, 5, '#ffd6e8')}${extra}
  <path d="M138 176 C178 178 196 140 180 110 C174 98 160 100 162 114 C170 134 158 152 134 154" fill="${F}" ${S}/>
  <path d="M170 116 q4 6 2 12 M176 138 q-2 6 -8 9" fill="none" stroke="${F2}" stroke-width="3" stroke-linecap="round"/>
  <path d="M48 192 C40 150 58 124 100 122 C142 124 160 150 152 192 Z" fill="${F}" ${S}/>
  <path d="${scallopPath(100, 132, 36, 9, 7, 0.15, Math.PI - 0.15, false)} Z" fill="${C}" ${S0} stroke-width="2.6"/>
  <ellipse cx="78" cy="190" rx="16" ry="9" fill="${C}" ${S}/><ellipse cx="122" cy="190" rx="16" ry="9" fill="${C}" ${S}/>
  <path d="M52 58 L56 34 L78 44 Z M148 58 L144 34 L122 44 Z" fill="${F}" ${S}/><path d="M57 52 L59 40 L70 45 Z M143 52 L141 40 L130 45 Z" fill="${P}" opacity=".8"/>
  <path d="${scallopPath(100, 90, 56, 20, 6)}" fill="${F}" ${S}/>
  <path d="M90 40 q2 9 -1 16 M100 37 q1 10 0 18 M110 40 q-2 9 1 16" fill="none" stroke="${F2}" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M50 100 q-8 4 -10 10 M150 100 q8 4 10 10" fill="none" stroke="${F2}" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="100" cy="112" rx="30" ry="19" fill="${C}"/>
  <ellipse cx="60" cy="112" rx="11" ry="7" fill="${P}" opacity="${blush}"/><ellipse cx="140" cy="112" rx="11" ry="7" fill="${P}" opacity="${blush}"/>
  ${eyes}
  <path d="M95 104 Q100 101 105 104 Q103 109 100 110 Q97 109 95 104 Z" fill="#ff8fab" ${S0} stroke-width="2.2"/>
  ${mouth}
  <path d="M70 114 L50 112 M70 119 L52 122 M130 114 L150 112 M130 119 L148 122" stroke="${KO}" stroke-width="1.8" stroke-linecap="round" opacity=".55"/>
  ${tutor}</svg>`;
}
const CAT2 = {};
catSVG = function (mood, cls) { const m = mood || 'idle'; if (!CAT2[m]) CAT2[m] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(persianCat(m)); return `<img class="cat ${cls || ''}" src="${CAT2[m]}" alt="Tiểu Quất, mèo Ba Tư lông cam">`; };

/* ---------- Biểu tượng nét viền ---------- */
const IS = `stroke="${KO}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"`;
const ICONS2 = {
  'tong-quan': `<path d="M5 15 L16 6 L27 15 V26 a2 2 0 0 1 -2 2 H7 a2 2 0 0 1 -2 -2 Z" fill="#ffd3e6" ${IS}/><path d="M16 25 c-5 -3 -6 -6 -3.5 -7.5 c1.5 -1 3 0 3.5 1 c.5 -1 2 -2 3.5 -1 c2.5 1.5 1.5 4.5 -3.5 7.5z" fill="#ff8fb8" ${IS}/>`,
  'lo-trinh': `<path d="M5 8 L12 5 L20 8 L27 5 V24 L20 27 L12 24 L5 27 Z" fill="#fff3b8" ${IS}/><path d="M12 5 V24 M20 8 V27" ${IS} fill="none"/><path d="M8 20 q4 -6 8 -2 t8 -6" fill="none" stroke="#ff7fae" stroke-width="1.8" stroke-dasharray="2 2.5"/><path d="M24 9 l1 2 2 .5 -1.5 1.5 .4 2 -1.9 -1 -1.9 1 .4 -2 -1.5 -1.5 2 -.5z" fill="#ffd34d" ${IS} stroke-width="1.2"/>`,
  'tu-vung': `<rect x="9" y="5" width="16" height="21" rx="3" fill="#e5dcff" ${IS} transform="rotate(8 17 15)"/><rect x="6" y="7" width="16" height="21" rx="3" fill="#fff" ${IS}/><text x="14" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="${KO}" font-family="Noto Sans SC,sans-serif">字</text>`,
  'ngu-phap': `<rect x="5" y="17" width="10" height="10" rx="2.5" fill="#ffd3e6" ${IS}/><rect x="17" y="17" width="10" height="10" rx="2.5" fill="#c9f0de" ${IS}/><rect x="11" y="5" width="10" height="10" rx="2.5" fill="#fff3b8" ${IS}/>`,
  'bai-doc': `<path d="M16 9 C12 6 7 6 4 7 V25 C7 24 12 24 16 27 C20 24 25 24 28 25 V7 C25 6 20 6 16 9 Z" fill="#fff" ${IS}/><path d="M16 9 V27" ${IS}/><path d="M7 12 h5 M7 16 h5 M20 12 h5 M20 16 h5" ${IS} stroke-width="1.4"/><path d="M22 20 c-2 -1.6 -3.4 0 -2 1.6 l2 1.6 2 -1.6 c1.4 -1.6 0 -3.2 -2 -1.6z" fill="#ff8fb8" stroke="none"/>`,
  'ky-nang': `<path d="M6 19 V16 a10 10 0 0 1 20 0 V19" fill="none" ${IS}/><rect x="4" y="18" width="6" height="9" rx="3" fill="#ffd3e6" ${IS}/><rect x="22" y="18" width="6" height="9" rx="3" fill="#ffd3e6" ${IS}/><path d="M15 10 v7 M15 10 l4 -1.4 v6" fill="none" ${IS} stroke-width="1.5"/><circle cx="14" cy="17.5" r="1.6" fill="${KO}"/><circle cx="18" cy="15.5" r="1.6" fill="${KO}"/>`,
  'tap-viet': `<path d="M7 25 L9 19 L22 6 a2.5 2.5 0 0 1 3.5 3.5 L12.5 22.5 Z" fill="#fff3b8" ${IS}/><path d="M20 8 l3.5 3.5" ${IS}/><path d="M7 25 l2 -6 4 4z" fill="#ffb3cf" ${IS}/><path d="M24 22 l1 2 2 .5 -1.5 1.5 .4 2 -1.9 -1 -1.9 1 .4 -2 -1.5 -1.5 2 -.5z" fill="#ff8fb8" ${IS} stroke-width="1.2"/>`,
  'luyen-tap': `<rect x="6" y="6" width="20" height="22" rx="3" fill="#fff" ${IS}/><rect x="11" y="3.5" width="10" height="5" rx="2" fill="#c9f0de" ${IS}/><path d="M10 15 l2 2 4 -4 M10 22 l2 2 4 -4" fill="none" stroke="#f0659f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 15.5 h4 M19 22.5 h4" ${IS} stroke-width="1.4"/>`,
  'tro-choi': `<path d="M8 11 h16 a5 5 0 0 1 5 5 l1 6 a4 4 0 0 1 -7 3 l-2 -3 h-10 l-2 3 a4 4 0 0 1 -7 -3 l1 -6 a5 5 0 0 1 5 -5z" fill="#e5dcff" ${IS}/><path d="M10 15 v5 M7.5 17.5 h5" ${IS}/><circle cx="22" cy="16" r="1.6" fill="#f0659f"/><circle cx="24.5" cy="19" r="1.6" fill="#ffd34d"/>`,
  'gia-su': `<path d="${scallopPath(16, 18, 10, 12, 1.6)}" fill="#ffc98f" ${IS} stroke-width="1.5"/><path d="M8 11 L8.5 4 L14 8 Z M24 11 L23.5 4 L18 8 Z" fill="#ffc98f" ${IS} stroke-width="1.5"/><circle cx="12" cy="18" r="2.6" fill="#f3a73c" ${IS} stroke-width="1.2"/><circle cx="20" cy="18" r="2.6" fill="#f3a73c" ${IS} stroke-width="1.2"/><circle cx="12" cy="18" r="1.3" fill="${KO}"/><circle cx="20" cy="18" r="1.3" fill="${KO}"/><path d="M14.5 22 q1.5 1.4 3 0" fill="none" ${IS} stroke-width="1.2"/>`,
  'on-tap': `<rect x="5" y="7" width="22" height="20" rx="3.5" fill="#fff" ${IS}/><path d="M5 13 h22" ${IS}/><rect x="5" y="7" width="22" height="6" rx="3" fill="#ffd3e6" ${IS}/><path d="M11 4.5 v5 M21 4.5 v5" ${IS}/><path d="M16 24 c-4 -2.6 -5 -5 -3 -6.4 c1.3 -.9 2.6 0 3 .8 c.4 -.8 1.7 -1.7 3 -.8 c2 1.4 1 3.8 -3 6.4z" fill="#ff8fb8" ${IS} stroke-width="1.4"/>`,
  'so-tay': `<rect x="7" y="4" width="19" height="24" rx="3" fill="#c9f0de" ${IS}/><path d="M11 4 V28" ${IS}/><path d="M15 10 h7 M15 14 h7" ${IS} stroke-width="1.4"/><path d="M19 20 v8 l2 -2 2 2 v-8" fill="#ff8fb8" ${IS} stroke-width="1.4"/>`,
  'thong-ke': `<path d="M5 27 H27" ${IS}/><rect x="7" y="17" width="4.5" height="10" rx="1.5" fill="#ffd3e6" ${IS}/><rect x="14" y="11" width="4.5" height="16" rx="1.5" fill="#e5dcff" ${IS}/><rect x="21" y="14" width="4.5" height="13" rx="1.5" fill="#c9f0de" ${IS}/><path d="M16 3.5 l1.2 2.4 2.6 .4 -1.9 1.8 .4 2.6 -2.3 -1.2 -2.3 1.2 .4 -2.6 -1.9 -1.8 2.6 -.4z" fill="#ffd34d" ${IS} stroke-width="1.2"/>`,
  'cai-dat': `<path d="M16 3.5 l3.6 7.4 8.1 1.2 -5.9 5.7 1.4 8.1 -7.2 -3.8 -7.2 3.8 1.4 -8.1 -5.9 -5.7 8.1 -1.2z" fill="#fff3b8" ${IS}/><circle cx="16" cy="16" r="3.2" fill="#fff" ${IS} stroke-width="1.5"/>`
};
navIcon = function (id) { return `<svg viewBox="0 0 32 32" aria-hidden="true">${ICONS2[id] || ''}</svg>`; };

/* ---------- Widget ở Tổng quan ---------- */
function widgetsHTML() {
  const goal = S.settings.goal || 20, today = S.days[dkey()] || 0, n = 6, full = Math.min(n, Math.round(n * today / goal));
  const first = S.attempts.length ? S.attempts[0].t : 0, days = first ? Math.floor((now() - first) / 864e5) + 1 : 0;
  const tid = TEXTS[S.cur.text] ? S.cur.text : TEXT_ORDER[0], T = TEXTS[tid], L = LESSONS[T.lesson];
  const title = T.ai ? (T.scene || '').split(' — ')[0] : `${L.zh} · 课文 ${T.n}`;
  return `<div class="widgets">
   <div class="wg loading"><div class="pix">${today >= goal ? 'COMPLETE' : 'LOADING'}</div><div class="hearts">${'♥'.repeat(full)}<i>${'♥'.repeat(n - full)}</i></div><div class="small muted">Mục tiêu hôm nay: ${today}/${goal} lượt trả lời</div></div>
   <div class="wg photo">${catSVG(today >= goal ? 'happy' : 'idle')}<span>小橘</span></div>
   <div class="wg days">${days ? `<b>${days}</b><span>ngày học cùng Tiểu Quất</span><small>Chuỗi ${streak()} ngày ♡</small>` : '<b>0</b><span>ngày học</span><small>Bắt đầu hôm nay nhé!</small>'}</div>
   <div class="wg player"><div class="art">${catSVG('sleep')}</div><div class="meta"><b>${esc(title)}</b><span>HSK ${L.level} · Bài ${L.n} · ${T.ai ? 'Phim bộ AI' : 'Bài khóa'}</span>
     <div class="ctl"><button data-a="wgPrev" aria-label="Bài đọc trước">⏮</button><button class="big" data-a="wgPlay" aria-label="Nghe hoặc mở bài đọc">▶</button><button data-a="wgNext" aria-label="Bài đọc sau">⏭</button></div></div></div>
   <div class="wg tip"><div class="eyebrow">Gợi ý</div><p class="small">${T.L.length ? 'Bấm ▶ để mở bài đọc và nghe cả bài.' : 'Bài này chưa có lời thoại. Mở để nhập bài khóa từ sách.'}</p></div>
  </div><div class="wg-dots">♡ ✦ ♡ ✦ ♡</div>`;
}
const dashT = ROUTES.find(r => r[0] === 'tong-quan'), _dashT = dashT[3];
dashT[3] = () => widgetsHTML() + _dashT();
const stepText = k => { const i = TEXT_ORDER.indexOf(S.cur.text), j = (Math.max(0, i) + k + TEXT_ORDER.length) % TEXT_ORDER.length; S.cur.text = TEXT_ORDER[j]; S.cur.lesson = TEXTS[S.cur.text].lesson; save(); };
Object.assign(A, {
  wgPrev: () => { stepText(-1); }, wgNext: () => { stepText(1); },
  wgPlay: () => { const T = TEXTS[S.cur.text]; go('bai-doc'); if (T && T.L.length && canSpeak()) setTimeout(() => speakLines(T.L), 300); return false; }
});

/* ---------- Dock trên điện thoại ---------- */
const DOCK = ['tong-quan', 'tu-vung', 'bai-doc', 'luyen-tap', 'tro-choi'];
(function mountDock() { const d = document.createElement('nav'); d.id = 'dock'; d.setAttribute('aria-label', 'Lối tắt'); document.body.appendChild(d); })();
function paintDock() { const d = $('#dock'); if (!d) return; d.innerHTML = DOCK.map(id => { const R = ROUTES.find(r => r[0] === id); return `<button class="${route === id ? 'on' : ''}" data-a="go" data-r="${id}" aria-label="${R ? R[1] : id}">${navIcon(id)}</button>`; }).join('') + `<button data-a="menu" aria-label="Mở menu"><svg viewBox="0 0 32 32"><path d="M8 11h16M8 16h16M8 21h16" ${IS} stroke-width="2.4"/></svg></button>`; }
const _renderT = render;
render = function () { _renderT(); paintDock(); };
$('#brandcat').innerHTML = catSVG('idle');
render();
