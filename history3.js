/* Hồi ức Anahita (v25): chuỗi 44 tập (id 3.18.201–244), đợt 1 thêm 10 tập Ba Tư cổ – An Tức – Sasan. */
const MEMMAP = { '3.18.101': '3.18.203', '3.18.102': '3.18.206', '3.18.103': '3.18.210', '3.18.104': '3.18.212', '3.18.105': '3.18.214', '3.18.106': '3.18.220', '3.18.107': '3.18.221', '3.18.108': '3.18.223', '3.18.109': '3.18.230', '3.18.110': '3.18.233', '3.18.111': '3.18.234', '3.18.112': '3.18.238', '3.18.113': '3.18.239', '3.18.114': '3.18.244' };
Object.entries(MEMMAP).forEach(([a, b]) => { if (DOCS[a]) { DOCS[b] = DOCS[a]; delete DOCS[a]; } });
try { if (S.cur && MEMMAP[S.cur.text]) S.cur.text = MEMMAP[S.cur.text]; Object.entries(MEMMAP).forEach(([a, b]) => { if (S.read && S.read[a]) { S.read[b] = S.read[a]; delete S.read[a]; } }); } catch (e) {}
ERAS.length = 0; ERAS.push(['前550年', '阿契美尼德'], ['前247年', '安息'], ['224—651年', '萨珊'], ['750—1300年', '黄金时代'], ['1300—1500年', '帖木儿·明朝'], ['1500—1750年', '萨法维·莫卧儿'], ['1800—1965年', '恺加·德黑兰'], ['今天', '北京']);
Object.entries({ 203: 0, 206: 0, 210: 1, 212: 2, 214: 2, 220: 3, 221: 3, 223: 3, 230: 4, 233: 4, 234: 4, 238: 5, 239: 5, 244: 6 }).forEach(([k, e]) => { if (DOCS['3.18.' + k]) DOCS['3.18.' + k].era = e; });
Object.assign(DOCS, {
  '3.18.201': { t: 'Cyrus Đại đế và Babylon', era: 0, s: [] }, '3.18.202': { t: 'Bia ký Behistun', era: 0, s: [] }, '3.18.204': { t: 'Ba Tư và sông Ấn', era: 0, s: [] }, '3.18.205': { t: 'Ai Cập thời Ba Tư', era: 0, s: [] },
  '3.18.207': { t: 'Cầu phao của Xerxes', era: 0, s: [] }, '3.18.208': { t: 'Alexander và Persepolis', era: 0, s: [] }, '3.18.209': { t: 'Trương Khiên và An Tức', era: 1, s: [] }, '3.18.211': { t: 'Bahram Gur', era: 2, s: [] },
  '3.18.213': { t: 'Học viện Gundeshapur', era: 2, s: [] }, '3.18.215': { t: 'Giấy tới Samarkand', era: 3, s: [] }
});
Object.assign(CAST, {
  '老商人': { vi: 'Ông lão thương nhân', en: 'Old merchant', fa: 'بازرگان پیر', bg: '#f3e6d6', skin: '#e2b896', hair: '#d9d6d2', st: 'bald', acc: ['beard', 'turban'], turban: '#c98a5e', shirt: '#8a5a3a', robe: 1, sash: '#e8c36a', pants: '#cbbd9e' },
  '斯库拉克斯': { vi: 'Scylax', en: 'Scylax', fa: 'اسکیلاکس', bg: '#e2ecf6', skin: '#f2d1b6', hair: '#6b4a2b', st: 'curly', acc: ['beard'], shirt: '#f4f4fa', robe: 1, sash: '#4a6aa0', pants: '#f4f4fa' },
  '埃及人': { vi: 'Người Ai Cập', en: 'Egyptian', fa: 'مصری', bg: '#fff1d6', skin: '#c99a6e', hair: '#1f1a24', st: 'bob', acc: ['necklace'], shirt: '#f4f4fa', robe: 1, sash: '#2fa6c9', pants: '#f4f4fa' },
  '船长': { vi: 'Thuyền trưởng', en: 'Captain', fa: 'ناخدا', bg: '#dfeef7', skin: '#d9a87c', hair: '#3a2a2a', st: 'short', acc: ['turban', 'beard'], turban: '#4a6aa0', shirt: '#4a6aa0', robe: 1, sash: '#e8c36a', pants: '#3d3a52' },
  '工人': { vi: 'Người thợ', en: 'Worker', fa: 'کارگر', bg: '#efe6d6', skin: '#d9a87c', hair: '#2a1e1e', st: 'messy', acc: ['headband'], shirt: '#b07a4f', pants: '#5a4a3a' },
  '老工人': { vi: 'Thợ già', en: 'Old worker', fa: 'کارگر پیر', bg: '#efe6d6', skin: '#d9a87c', hair: '#d9d6d2', st: 'bald', acc: ['mustache'], shirt: '#8a7a5a', pants: '#5a4a3a' },
  '守门人': { vi: 'Người gác cổng', en: 'Gatekeeper', fa: 'دروازه‌بان', bg: '#ece3d6', skin: '#e2b896', hair: '#e2ded8', st: 'bald', acc: ['beard', 'cap:#5a4a3a'], shirt: '#5f7a5a', robe: 1, sash: '#5a4a3a', pants: '#cbbd9e' },
  '汉使': { vi: 'Sứ giả nhà Hán', en: 'Han envoy', fa: 'فرستادهٔ هان', bg: '#e6e8f3', skin: '#ffe0c8', hair: '#1f1a24', st: 'swept', acc: ['hanhat', 'mustache'], shirt: '#5b3a4a', robe: 1, sash: '#c0392b', pants: '#1f1a24' },
  '安息人': { vi: 'Người An Tức', en: 'Parthian', fa: 'اشکانی', bg: '#f6e2e2', skin: '#e2b896', hair: '#2a1e1e', st: 'curly', acc: ['cap:#c0392b', 'beard'], shirt: '#c0392b', pants: '#e9d8b4' },
  '巴赫拉姆': { vi: 'Vua Bahram', en: 'King Bahram', fa: 'بهرام', bg: '#fff1c9', skin: '#e2b896', hair: '#2a1e1e', st: 'curly', acc: ['circlet', 'mustache'], shirt: '#5b3a8a', robe: 1, sash: '#e8b84a', pants: '#e8455d' },
  '乐师': { vi: 'Nhạc công', en: 'Musician', fa: 'نوازنده', bg: '#ffe6c7', skin: '#c99a6e', hair: '#1f1a24', st: 'long', acc: ['earring', 'necklace'], shirt: '#ffb347', skirt: '#e8455d' },
  '布尔佐': { vi: 'Borzuya', en: 'Borzuya', fa: 'برزویه', bg: '#e0f3ea', skin: '#e2b896', hair: '#3a2a2a', st: 'short', acc: ['turban', 'beard'], turban: '#f4ead7', shirt: '#3f8a6a', robe: 1, sash: '#e8c36a', pants: '#e9d8b4' },
  '商人': { vi: 'Thương nhân', en: 'Merchant', fa: 'بازرگان', bg: '#f6e2e2', skin: '#e2b896', hair: '#2a1e1e', st: 'short', acc: ['cap:#7a5fa8', 'mustache'], shirt: '#7a5fa8', robe: 1, sash: '#e8c36a', pants: '#3d3a52' },
  '工匠': { vi: 'Người thợ giấy', en: 'Papermaker', fa: 'کاغذساز', bg: '#e8eef4', skin: '#ffe0c8', hair: '#1f1a24', st: 'swept', acc: ['headband'], shirt: '#6d6a7c', robe: 1, sash: '#3a3f5c', pants: '#3d3a52' }
});
Object.values(CAST).forEach(c => { if (c.vi && !TRM.has(c.vi)) TRM.set(c.vi, [c.en, c.fa]); });
Object.assign(PAST_SCENES, {
  babylon(o) { return `<rect width="800" height="450" fill="#ffe6c0"/><circle cx="660" cy="80" r="36" fill="#fff6c9"/><rect x="0" y="120" width="800" height="210" fill="#d9b48a" ${o}/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<rect x="${i * 80 + 10}" y="100" width="40" height="24" fill="#d9b48a" ${o} stroke-width="2"/>`).join('')}
<rect x="250" y="70" width="300" height="260" fill="#2f5fa8" ${o}/><path d="M330 330V200Q400 130 470 200V330Z" fill="#5b3a4a" ${o}/>${[0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<g transform="translate(${276 + c * 96} ${96 + r * 52})"><path d="M0 18q8-14 20-6q10-10 20 0l-6 10h-28z" fill="#e8c36a"/></g>`).join('')).join('')}<path d="M250 90H550" stroke="#e8c36a" stroke-width="6"/>
<rect x="0" y="330" width="800" height="120" fill="#e9d6b0"/><path d="M0 330H800" ${o}/>${[90, 710].map(x => `<g transform="translate(${x} 330)"><rect x="-5" y="-70" width="10" height="70" fill="#8a5a3a"/>${[-1, 1].map(s => `<path d="M0 -70q${s * 30} -10 ${s * 46} 10" stroke="#5fb37a" stroke-width="8" fill="none" stroke-linecap="round"/>`).join('')}</g>`).join('')}`; },
  cliff(o) { return `<rect width="800" height="450" fill="#cfe9ff"/><path d="M80 450L120 120L260 40L540 30L700 110L760 450Z" fill="#a8988a" ${o}/><path d="M200 120L520 110L540 250L220 260Z" fill="#c9b8a6" ${o}/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${250 + i * 40}" cy="150" r="9" fill="#8a7a6a"/><path d="M${242 + i * 40} 160h16l3 40h-22z" fill="#8a7a6a"/>`).join('')}${Array.from({ length: 30 }, (_, i) => `<path d="M${232 + (i % 10) * 28} ${212 + Math.floor(i / 10) * 12}l6 -6l6 6" stroke="#6b5b4b" stroke-width="2" fill="none"/>`).join('')}
<rect x="0" y="330" width="800" height="120" fill="#9ec79a"/><path d="M0 330H800" ${o}/><path d="M0 390Q300 360 800 380" stroke="#7fc4ef" stroke-width="20" fill="none"/>`; },
  egypt(o) { return `<defs><linearGradient id="egsky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffd59a"/><stop offset="1" stop-color="#fff4dc"/></linearGradient></defs><rect width="800" height="450" fill="url(#egsky)"/><circle cx="640" cy="90" r="40" fill="#fff3c4"/>
${[[150, 160], [300, 110], [460, 150]].map(([x, h]) => `<path d="M${x - h * .9} 300L${x} ${300 - h}L${x + h * .9} 300Z" fill="#e8c88a" ${o}/><path d="M${x} ${300 - h}L${x + h * .9} 300H${x + 10}Z" fill="#000" opacity=".08"/>`).join('')}
<rect x="0" y="300" width="800" height="40" fill="#e2c9a0"/><rect x="0" y="330" width="800" height="70" fill="#3f8fc4"/><g class="wave">${[0, 1, 2, 3].map(i => `<path d="M${i * 220 + 30} 360q30 -10 60 0t60 0" stroke="#bfe6ff" stroke-width="3" fill="none"/>`).join('')}</g><g class="bob"><path d="M560 345H700L680 370H580Z" fill="#b07a4f" ${o}/><path d="M630 345V280" stroke="${KO}" stroke-width="3"/><path d="M630 284L670 336H630Z" fill="#f4ead7" ${o}/></g><rect x="0" y="400" width="800" height="50" fill="#e9d6b0"/><path d="M0 400H800" ${o}/>`; },
  bridge(o) { return `<rect width="800" height="450" fill="#cfe4f7"/><path d="M0 200L160 150L300 190L420 140L560 180L800 150V240H0Z" fill="#b9c7e6" ${o}/><rect x="0" y="220" width="800" height="140" fill="#3f8fc4"/>
<g class="bob">${Array.from({ length: 14 }, (_, i) => `<path d="M${i * 58 - 10} 280h50l-8 18h-34z" fill="#8a5a3a" ${o} stroke-width="2"/>`).join('')}<rect x="-10" y="268" width="820" height="12" fill="#c9a77e" ${o} stroke-width="2"/></g>
<g class="bob" style="animation-delay:.6s">${Array.from({ length: 14 }, (_, i) => `<path d="M${i * 58 + 18} 320h50l-8 18h-34z" fill="#7a4a2a" ${o} stroke-width="2"/>`).join('')}<rect x="-10" y="308" width="820" height="12" fill="#c9a77e" ${o} stroke-width="2"/></g>
<rect x="0" y="360" width="800" height="90" fill="#e9d6b0"/><path d="M0 360H800" ${o}/>`; },
  pfire(o) { return PAST_SCENES.persepolis(o).replace('#ffd9a0', '#c0392b').replace('#fff1d6', '#ffb347') + [150, 300, 470, 640].map((x, i) => `<g class="glow"><path d="M${x - 40} 252Q${x - 30} ${170 - i * 8} ${x} ${140 - i * 10}Q${x + 14} 190 ${x + 40} 252Z" fill="#ff7a2a" opacity=".85"/><path d="M${x - 18} 252Q${x - 10} 210 ${x} 196Q${x + 6} 220 ${x + 18} 252Z" fill="#ffe08a"/></g>`).join('') + `<rect width="800" height="450" fill="#5b1a1a" opacity=".18"/>`; }
});
const _sceneKind3 = sceneKind;
sceneKind = function (txt) {
  const t = (txt || '').toLowerCase();
  if (/babylon/.test(t)) return 'babylon';
  if (/behistun/.test(t)) return 'cliff';
  if (/scylax|sông ấn/.test(t)) return 'port';
  if (/ai cập|sông nile/.test(t)) return 'egypt';
  if (/hellespont/.test(t)) return 'bridge';
  if (/alexander/.test(t) && /persepolis/.test(t)) return 'pfire';
  if (/trương khiên/.test(t)) return 'desert';
  if (/bahram/.test(t)) return 'palace';
  if (/gundeshapur|samarkand/.test(t)) return 'study';
  return _sceneKind3(txt);
};
Object.assign(PLACE_NAME, {
  babylon: ['🏛️', '巴比伦', 'Babylon · 539 TCN', 'Babylon · 539 BCE', 'بابل · ۵۳۹ پ.م.'], cliff: ['⛰️', '贝希斯敦', 'Behistun · ~520 TCN', 'Behistun · c. 520 BCE', 'بیستون'], egypt: ['🐪', '埃及', 'Ai Cập · ~497 TCN', 'Egypt · c. 497 BCE', 'مصر'],
  bridge: ['🌉', '赫勒斯滂', 'Hellespont · 480 TCN', 'Hellespont · 480 BCE', 'هلسپونت'], pfire: ['🔥', '波斯波利斯', 'Persepolis · 330 TCN', 'Persepolis · 330 BCE', 'تخت جمشید · ۳۳۰ پ.م.']
});
const _docArt1 = docArt;
docArt = function (a, era) {
  const [kind, emo, label] = a.split(':');
  if (kind === 'obj') return `<svg class="dart" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="800" height="450" fill="#fff4e4"/><circle cx="400" cy="200" r="130" fill="#fff" stroke="${KO}" stroke-width="4"/><circle cx="400" cy="200" r="150" fill="none" stroke="#f3d2e2" stroke-width="10" stroke-dasharray="6 14" class="orbit" style="transform-origin:400px 200px"/><text class="hs" x="400" y="245" text-anchor="middle" font-size="130">${emo}</text><text x="400" y="405" text-anchor="middle" font-size="30" font-weight="800" fill="#5b3a4a" font-family="Nunito,'Noto Sans SC',sans-serif">${esc(label || '')}</text></svg>`;
  return _docArt1(a, era);
};
