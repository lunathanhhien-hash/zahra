/* i18n.js — (1) chuyển ngôn ngữ vi / en / fa, (2) avatar nhân vật trước lời thoại,
   (3) sân khấu hoạt hình cho mỗi bài khóa, (4) trò chuyện tự do với nhân vật trong phim. */
'use strict';
const LANGS = [['vi', 'Tiếng Việt', 'VI'], ['en', 'English', 'EN'], ['fa', 'فارسی', 'FA']];
S.settings.lang = S.settings.lang || 'vi';
const LG = () => S.settings.lang || 'vi';
const LI = () => LG() === 'en' ? 0 : 1;

/* ---------- Diễn viên ---------- */
const CAST = {
  '阿梅': { vi: 'A Mai', en: 'A Mei', fa: 'آمی', bg: '#ffd9e8', skin: '#ffe1cf', hair: '#2b2030', st: 'long', acc: ['clip'], shirt: '#ff8fb8' },
  '希琳': { vi: 'Hy Lâm', en: 'Shirin', fa: 'شیرین', bg: '#d8f3ea', skin: '#f2cfb0', hair: '#4a2a1e', st: 'wavy', eye: '#3f7d5a', acc: ['earring', 'necklace'], shirt: '#5fb79a' },
  '王浩': { vi: 'Vương Hạo', en: 'Wang Hao', fa: 'وانگ هائو', bg: '#dbe7ff', skin: '#ffe0c8', hair: '#1f1a24', st: 'short', acc: ['glasses'], shirt: '#7aa2f0' },
  '小橘': { vi: 'Tiểu Quất', en: 'Xiao Ju', fa: 'شیائوجو', bg: '#ffe6c7', cat: 1 },
  '黑先生': { vi: 'Ông Hắc', en: 'Mr. Hei', fa: 'آقای هِی', bg: '#e6dcf3', skin: '#f3d7c2', hair: '#1b1420', st: 'swept', eye: '#e0a800', acc: ['foxears'], shirt: '#3a2f45' },
  '黑狐': { vi: 'Hắc Hồ', en: 'Black Fox', fa: 'روباه سیاه', bg: '#e6dcf3', fox: 1 },
  '白雪': { vi: 'Bạch Tuyết', en: 'Bai Xue', fa: 'بای‌شوئه', bg: '#eef3ff', skin: '#fff0e6', hair: '#f4f4fa', st: 'bob', eyeL: '#4a8fe0', eye: '#e2b100', acc: ['catears'], shirt: '#ffffff' },
  '大卫': { vi: 'Đại Vệ', en: 'David', fa: 'دیوید', bg: '#fff3c4', skin: '#ffe6d8', hair: '#e8b84a', st: 'curly', eye: '#4a7ab8', acc: ['beret'], shirt: '#f2a65a' },
  '莉拉': { vi: 'Lệ La', en: 'Leila', fa: 'لیلا', bg: '#f3e1ff', skin: '#eec9a8', hair: '#9b9097', st: 'bun', eye: '#4b3a2a', acc: ['scarf'], shirt: '#b07fd6' },
  '胡医生': { vi: 'Bác sĩ Hồ', en: 'Dr. Hu', fa: 'دکتر هو', bg: '#e0f6ff', skin: '#ffe0c8', hair: '#2a2428', st: 'short', acc: ['mirror', 'coat'], shirt: '#ffffff' },
  '爷爷': { vi: 'Ông nội', en: 'Grandpa', fa: 'پدربزرگ', bg: '#eaf2dc', skin: '#f6d5bb', hair: '#d9d6d2', st: 'bald', acc: ['beard', 'glasses'], shirt: '#8aa86a' },
  '奶奶': { vi: 'Bà nội', en: 'Grandma', fa: 'مادربزرگ', bg: '#ffe8de', skin: '#f6d5bb', hair: '#cfcac6', st: 'bun', acc: [], shirt: '#e88f7a' },
  '老人': { vi: 'Ông cụ', en: 'Old man', fa: 'پیرمرد', bg: '#efe6d6', skin: '#f2d1b6', hair: '#e2ded8', st: 'bald', acc: ['hat', 'mustache'], shirt: '#9c8466' },
  '老奶奶': { vi: 'Bà cụ', en: 'Old lady', fa: 'پیرزن', bg: '#fbe4ef', skin: '#f6d5bb', hair: '#d6d0cc', st: 'bun', acc: ['glasses'], shirt: '#c97aa6' },
  '小林': { vi: 'Tiểu Lâm', en: 'Xiao Lin', fa: 'شیائولین', bg: '#e4f7d6', skin: '#ffe0c8', hair: '#2a2228', st: 'messy', acc: ['headband'], shirt: '#7cc46a' },
  '房东': { vi: 'Chủ nhà', en: 'Landlord', fa: 'صاحب‌خانه', bg: '#ece6dc', skin: '#f2cfb2', hair: '#2e2626', st: 'swept', acc: ['mustache', 'tie'], shirt: '#6d6a7c' },
  '送货员': { vi: 'Người giao hàng', en: 'Delivery man', fa: 'پیک', bg: '#fff1c9', skin: '#f2cfb2', hair: '#221c22', st: 'short', acc: ['cap:#f5c33b'], shirt: '#f5c33b' },
  '司机': { vi: 'Tài xế', en: 'Driver', fa: 'راننده', bg: '#dfe9f7', skin: '#eac4a2', hair: '#221c22', st: 'short', acc: ['cap:#5b7fc7'], shirt: '#5b7fc7' },
  '银行': { vi: 'Nhân viên ngân hàng', en: 'Bank clerk', fa: 'کارمند بانک', bg: '#e3eef0', skin: '#ffe0c8', hair: '#3a2a26', st: 'bun', acc: ['tie'], shirt: '#46607a' },
  '小偷': { vi: 'Kẻ trộm', en: 'Thief', fa: 'دزد', bg: '#e9e4ea', skin: '#efc9a8', hair: '#231d22', st: 'short', acc: ['beanie'], shirt: '#55505c' },
  '小男孩': { vi: 'Cậu bé', en: 'Little boy', fa: 'پسرک', bg: '#dff0ff', skin: '#ffe3cf', hair: '#2a2228', st: 'messy', acc: [], shirt: '#6ab0f0', kid: 1 },
  '小女孩': { vi: 'Cô bé', en: 'Little girl', fa: 'دخترک', bg: '#ffe0ee', skin: '#ffe3cf', hair: '#3a2424', st: 'pig', acc: ['clip'], shirt: '#ff9cc4', kid: 1 },
  '王老师': { vi: 'Cô Vương', en: 'Ms. Wang', fa: 'خانم وانگ', bg: '#e8f0ff', skin: '#ffe0c8', hair: '#3a2a2a', st: 'bob', acc: ['glasses', 'earring'], shirt: '#7a8cff' },
  '张先生': { vi: 'Ông Trương', en: 'Mr. Zhang', fa: 'آقای ژانگ', bg: '#efe6d6', skin: '#f2d1b6', hair: '#d9d6d2', st: 'swept', acc: ['glasses', 'mustache'], shirt: '#8a7a5a' },
  '娜娜': { vi: 'Na Na', en: 'Nana', fa: 'نانا', bg: '#fff0d6', skin: '#e9c09a', hair: '#2a1e1e', st: 'long', acc: ['clip', 'earring'], shirt: '#ffb347' },
  '姐姐': { vi: 'Chị gái A Mai', en: "A Mei's sister", fa: 'خواهر آمی', bg: '#ffe6ef', skin: '#ffe1cf', hair: '#2b2030', st: 'bun', acc: ['earring'], shirt: '#e88fb0' },
  '妈妈': { vi: 'Bà mẹ', en: 'Mum', fa: 'مادر', bg: '#fde9dc', skin: '#f2cfb0', hair: '#4a2a1e', st: 'bob', acc: [], shirt: '#e8a06a' },
  '女士': { vi: 'Quý cô', en: 'Lady', fa: 'خانم', bg: '#f0e6ff', skin: '#ffe0c8', hair: '#5a3a2a', st: 'wavy', acc: ['earring'], shirt: '#b07fd6' },
  '售货员': { vi: 'Người bán hàng', en: 'Shop assistant', fa: 'فروشنده', bg: '#e4f7d6', skin: '#f2cfb2', hair: '#221c22', st: 'short', acc: ['cap:#7cc46a'], shirt: '#7cc46a' },
  '弟弟': { vi: 'Em trai Vương Hạo', en: "Wang Hao's brother", fa: 'برادر وانگ هائو', bg: '#dbe7ff', skin: '#ffe3cf', hair: '#1f1a24', st: 'messy', acc: [], shirt: '#ffb347', kid: 1 },
  '学生': { vi: 'Học sinh', en: 'Student', fa: 'دانش‌آموز', bg: '#e2f6ff', skin: '#ffe3cf', hair: '#2a2228', st: 'short', acc: [], shirt: '#5fb79a', kid: 1 },
  '同学们': { vi: 'Các bạn học', en: 'Classmates', fa: 'هم‌کلاسی‌ها', bg: '#e2f6ff', skin: '#ffe3cf', hair: '#3a2424', st: 'pig', acc: [], shirt: '#5fb79a', kid: 1 },
  '豆豆': { vi: 'Đậu Đậu', en: 'Doudou', fa: 'دودو', bg: '#f0ece6', cat2: ['#a89a8c', '#7a6a5c'] },
  '猫们': { vi: 'Lũ mèo', en: 'The cats', fa: 'گربه‌ها', bg: '#fff0e0', cat2: ['#f2b26b', '#c97a3a'] },
  '客人': { vi: 'Khách', en: 'Customer', fa: 'مشتری', bg: '#eef0e2', skin: '#f2cfb2', hair: '#5a3a2a', st: 'short', acc: [], shirt: '#a3b86c' }
};
const HAIRS = ['#2b2030', '#4a2a1e', '#1f1a24', '#6b4a2b', '#3a2a3a', '#8a5a3a'], BGS = ['#ffe0ec', '#dff3ea', '#e2e8ff', '#fff2c7', '#f0e2ff', '#e2f6ff'], STS = ['short', 'long', 'bob', 'bun', 'messy', 'swept'];
const hash = s => [...s].reduce((h, c) => (h * 31 + c.codePointAt(0)) >>> 0, 7);
function castOf(sp) {
  if (CAST[sp]) return CAST[sp];
  const h = hash(sp) >>> 0, g = gloss(sp), w = WORD[sp], fem = /[妈姐妹女娘奶婆姨]|小语|王老师/.test(sp);
  return CAST[sp] = { vi: g.vi || sp, en: (w && w.en) || g.py || sp, fa: (w && w.en) || g.py || sp, bg: BGS[h % 6], skin: ['#ffe1cf', '#f2cfb0', '#ffe0c8'][h % 3], hair: HAIRS[(h >>> 3) % 6], st: fem ? ['long', 'bob', 'bun'][(h >>> 5) % 3] : STS[(h >>> 5) % 6], acc: sp.includes('老师') ? ['glasses'] : sp.includes('小语') ? ['headset'] : [], shirt: BGS[(h >>> 7) % 6].replace('#f', '#c').replace('#e', '#9'), gen: 1 };
}
const castName = sp => { const c = castOf(sp); return c[LG()] || c.vi || sp; };
const SO = `stroke="${typeof KO !== 'undefined' ? KO : '#5b3a4a'}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`;
function hairBack(c) { const f = `fill="${c.hair}" ${SO}`;
  if (c.st === 'long') return `<path d="M15 30Q14 13 32 12Q50 13 49 30L51 53Q46 57 41 51L40 36L24 36L23 51Q18 57 13 53Z" ${f}/>`;
  if (c.st === 'wavy') return `<path d="M15 30Q13 12 32 11Q51 12 49 30Q53 37 50 43Q54 49 49 55Q44 58 41 52L40 36L24 36L23 52Q20 58 15 55Q10 49 14 43Q11 37 15 30Z" ${f}/>`;
  if (c.st === 'bob' || c.st === 'pig') return `<path d="M15 32Q14 13 32 13Q50 13 49 32L49 43Q45 46 42 41L22 41Q19 46 15 43Z" ${f}/>` + (c.st === 'pig' ? `<circle cx="12" cy="33" r="6" ${f}/><circle cx="52" cy="33" r="6" ${f}/>` : '');
  if (c.st === 'bun') return `<circle cx="32" cy="11" r="7" ${f}/>`;
  return ''; }
function hairFront(c) { const f = `fill="${c.hair}" ${SO}`;
  switch (c.st) {
    case 'long': case 'wavy': return `<path d="M17 31Q16 15 32 14Q48 15 47 31Q43 23 37 20Q31 27 22 24Q19 26 17 31Z" ${f}/>`;
    case 'bob': case 'pig': return `<path d="M17 29Q17 15 32 15Q47 15 47 29Q40 25 32 26Q24 25 17 29Z" ${f}/>`;
    case 'bun': return `<path d="M17 30Q16 16 32 15Q48 16 47 30Q44 21 32 20Q20 21 17 30Z" ${f}/>`;
    case 'messy': return `<path d="M16 31Q15 17 24 15L26 9L30 14L34 8L37 14L42 11L42 16Q49 19 48 31Q44 23 32 23Q22 22 16 31Z" ${f}/>`;
    case 'swept': return `<path d="M17 31Q15 15 33 14Q49 15 47 30Q42 20 26 22Q20 23 17 31Z" ${f}/>`;
    case 'curly': return [[20, 20], [26, 15], [33, 13], [40, 15], [45, 21], [17, 27], [47, 28]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.4" ${f}/>`).join('');
    case 'bald': return `<path d="M17 34Q15 28 19 25" fill="none" stroke="${c.hair}" stroke-width="4" stroke-linecap="round"/><path d="M47 34Q49 28 45 25" fill="none" stroke="${c.hair}" stroke-width="4" stroke-linecap="round"/><path d="M26 19Q29 17 32 17" stroke="#fff" stroke-width="1.6" fill="none" opacity=".8"/>`;
    default: return `<path d="M17 31Q16 15 32 14Q48 15 47 31Q44 22 38 21Q33 25 24 22Q19 25 17 31Z" ${f}/>`;
  } }
function accSVG(c, a) {
  const [k, col] = a.split(':');
  switch (k) {
    case 'glasses': return `<g fill="rgba(255,255,255,.35)" ${SO}><circle cx="26" cy="34" r="4.6"/><circle cx="38" cy="34" r="4.6"/></g><path d="M30.6 34h2.8" ${SO}/>`;
    case 'clip': return `<path d="M42 17l1.4 2.6 2.9.4-2.1 2 .5 2.9-2.7-1.4-2.6 1.4.5-2.9-2.1-2 2.9-.4z" fill="#ffd54a" ${SO} stroke-width="1"/>`;
    case 'earring': return `<circle cx="16.6" cy="39" r="1.8" fill="#ffd54a" ${SO} stroke-width="1"/><circle cx="47.4" cy="39" r="1.8" fill="#ffd54a" ${SO} stroke-width="1"/>`;
    case 'necklace': return `<path d="M24 51Q32 57 40 51" fill="none" stroke="#e8455d" stroke-width="1.4"/><circle cx="32" cy="55" r="2.4" fill="#e8455d" ${SO} stroke-width="1"/>`;
    case 'scarf': return `<path d="M13 37Q11 11 32 10Q53 11 51 37Q50 47 44 52Q47 41 46 32Q44 21 32 21Q20 21 18 32Q17 41 20 52Q14 47 13 37Z" fill="#b07fd6" ${SO}/><path d="M20 23Q32 18 44 23" stroke="#fff" stroke-width="1.2" fill="none" opacity=".6"/>`;
    case 'beret': return `<ellipse cx="29" cy="16" rx="15" ry="5.5" fill="#c0392b" ${SO} transform="rotate(-8 29 16)"/><circle cx="27" cy="10.5" r="1.6" fill="#c0392b" ${SO} stroke-width="1"/>`;
    case 'cap': return `<path d="M17 25Q17 12 32 12Q47 12 47 25Z" fill="${col}" ${SO}/><path d="M33 25L55 27Q52 22 46 22" fill="${col}" ${SO}/>`;
    case 'hat': return `<path d="M15 23L49 23" stroke="${KO}" stroke-width="3.5"/><path d="M20 23Q21 11 32 11Q43 11 44 23Z" fill="#7a6a58" ${SO}/>`;
    case 'beanie': return `<path d="M16 27Q16 9 32 9Q48 9 48 27Z" fill="#4b4453" ${SO}/><rect x="15" y="23" width="34" height="5" rx="2.5" fill="#6b6475" ${SO}/>`;
    case 'beard': return `<path d="M20 40Q22 54 32 55Q42 54 44 40Q38 46 32 45Q26 46 20 40Z" fill="#eeeae6" ${SO}/><path d="M29 41Q32 43 35 41" ${SO} fill="none"/>`;
    case 'mustache': return `<path d="M26 40.5Q29 38.5 32 40.5Q35 38.5 38 40.5Q35 42.5 32 41.4Q29 42.5 26 40.5Z" fill="${c.hair === '#e2ded8' ? '#bdb8b2' : '#2e2626'}" ${SO} stroke-width="1"/>`;
    case 'headband': return `<path d="M17 25Q32 18 47 25" stroke="#ff6b6b" stroke-width="3.2" fill="none"/>`;
    case 'mirror': return `<circle cx="32" cy="18" r="4" fill="#dff3ff" ${SO}/><path d="M18 22Q32 15 46 22" stroke="#9aa" stroke-width="1.4" fill="none"/>`;
    case 'coat': return `<path d="M27 50L32 57L37 50" fill="none" ${SO}/><path d="M32 57L32 64" ${SO}/>`;
    case 'tie': return `<path d="M30 50L34 50L33 53L35 62L32 64L29 62L31 53Z" fill="#c0392b" ${SO} stroke-width="1"/>`;
    case 'headset': return `<path d="M15 33Q15 14 32 14Q49 14 49 33" fill="none" stroke="#7a8cff" stroke-width="2.4"/><rect x="12" y="30" width="6" height="9" rx="3" fill="#7a8cff" ${SO} stroke-width="1"/><rect x="46" y="30" width="6" height="9" rx="3" fill="#7a8cff" ${SO} stroke-width="1"/>`;
    case 'foxears': return `<path d="M17 24L15 8L27 17Z" fill="#1b1420" ${SO}/><path d="M47 24L49 8L37 17Z" fill="#1b1420" ${SO}/><path d="M18 19L17 12L22 16Z" fill="#ff9aa8"/><path d="M46 19L47 12L42 16Z" fill="#ff9aa8"/>`;
    case 'catears': return `<path d="M17 25L18 9L28 17Z" fill="#f4f4fa" ${SO}/><path d="M47 25L46 9L36 17Z" fill="#f4f4fa" ${SO}/><path d="M19 20L19.5 13L24 17Z" fill="#ffb3c4"/><path d="M45 20L44.5 13L40 17Z" fill="#ffb3c4"/>`;
  } return ''; }
function foxSVG() { return `<path d="M13 24L19 6L28 17Q32 16 36 17L45 6L51 24Q53 37 32 53Q11 37 13 24Z" fill="#2b2230" ${SO}/><path d="M17 20L19 11L24 17Z" fill="#ff9aa8"/><path d="M47 20L45 11L40 17Z" fill="#ff9aa8"/><path d="M24 38Q32 50 40 38Q32 44 24 38Z" fill="#f7f1ea"/><path d="M22 31Q25 28 28 31Q25 32 22 31Z" fill="#ffcc33" ${SO} stroke-width="1"/><path d="M36 31Q39 28 42 31Q39 32 36 31Z" fill="#ffcc33" ${SO} stroke-width="1"/><circle cx="32" cy="44" r="2" fill="#111"/><path d="M8 58Q32 46 56 58L56 64L8 64Z" fill="#3a2f45" ${SO}/>`; }
function avatar(sp, cls) {
  const c = castOf(sp);
  if (c.cat) return `<span class="av ${cls || ''}" style="--avbg:${c.bg}">${catSVG('happy', 'avcat')}</span>`;
  let body;
  if (c.fox) body = foxSVG();
  else if (c.cat2) { const [a, b] = c.cat2; body = `<path d="M14 30L12 10L26 19Q32 17 38 19L52 10L50 30Q54 50 32 56Q10 50 14 30Z" fill="${a}" ${SO}/><path d="M16 22L15 14L22 19Z" fill="#ffb3c4"/><path d="M48 22L49 14L42 19Z" fill="#ffb3c4"/><path d="M24 21l3 5M32 18v6M40 21l-3 5" stroke="${b}" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="25" cy="35" rx="3" ry="3.6" fill="#3a2a20"/><ellipse cx="39" cy="35" rx="3" ry="3.6" fill="#3a2a20"/><circle cx="26" cy="33.6" r="1.1" fill="#fff"/><circle cx="40" cy="33.6" r="1.1" fill="#fff"/><path d="M30 41l2 2 2-2z" fill="#ff8fab"/><path d="M32 43q-2 3-5 2M32 43q2 3 5 2" fill="none" ${SO} stroke-width="1.3"/><path d="M14 42h-8M14 45l-7 3M50 42h8M50 45l7 3" stroke="${KO}" stroke-width="1"/>`; }
  else { const eyeL = c.eyeL || c.eye || '#2e2230', eyeR = c.eye || '#2e2230', y = c.kid ? 36 : 34;
    body = hairBack(c) + `<path d="M9 64Q11 50 32 49Q53 50 55 64Z" fill="${c.shirt}" ${SO}/><rect x="28" y="44" width="8" height="7" fill="${c.skin}"/>`
      + (c.acc.includes('scarf') ? accSVG(c, 'scarf') : '')
      + `<ellipse cx="32" cy="${c.kid ? 34 : 33}" rx="${c.kid ? 15.5 : 15}" ry="${c.kid ? 15 : 16}" fill="${c.skin}" ${SO}/>`
      + (c.acc.includes('scarf') ? '' : hairFront(c))
      + `<ellipse cx="26" cy="${y}" rx="2.3" ry="2.9" fill="${eyeL}"/><ellipse cx="38" cy="${y}" rx="2.3" ry="2.9" fill="${eyeR}"/><circle cx="26.8" cy="${y - 1.1}" r=".9" fill="#fff"/><circle cx="38.8" cy="${y - 1.1}" r=".9" fill="#fff"/>`
      + `<ellipse cx="21.5" cy="${y + 5}" rx="2.6" ry="1.5" fill="#ff8fab" opacity=".45"/><ellipse cx="42.5" cy="${y + 5}" rx="2.6" ry="1.5" fill="#ff8fab" opacity=".45"/>`
      + `<path d="M29 ${y + 6.5}Q32 ${y + 9} 35 ${y + 6.5}" fill="none" ${SO}/>`
      + c.acc.filter(a => a !== 'scarf').map(a => accSVG(c, a)).join(''); }
  return `<span class="av ${cls || ''}" style="--avbg:${c.bg}"><svg viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="avc"><circle cx="32" cy="32" r="32"/></clipPath></defs><g clip-path="url(#avc)">${body}</g></svg></span>`;
}

/* ---------- Bản dịch ---------- */
const TRM = new Map();
Object.entries(I18N_D).forEach(([k, v]) => TRM.set(k, v));
if (typeof AITR !== 'undefined') Object.entries(AITR).forEach(([les, t]) => { const a = AITEXT[les]; if (!a) return; const [tt, cc] = [a[0].split(' — ')[0], a[0].split(' — ').slice(1).join(' — ').trim()];
  TRM.set(tt, t.t); TRM.set(cc, t.c); TRM.set(a[0].trim(), [t.t[0] + ' — ' + t.c[0], t.t[1] + ' — ' + t.c[1]]);
  a[1].forEach((r, i) => { const vi = r.split('|')[3]; if (t.L[i] && !TRM.has(vi)) TRM.set(vi, t.L[i]); }); });
if (typeof SIDETR !== 'undefined') Object.entries(SIDETR).forEach(([tid, t]) => { const a = SIDETEXT[tid]; if (!a) return; const tt = a[0].split(' — ')[0], cc = a[0].split(' — ').slice(1).join(' — ').trim();
  TRM.set(tt, t.t); TRM.set(cc, t.c); TRM.set(a[0].trim(), [t.t[0] + ' — ' + t.c[0], t.t[1] + ' — ' + t.c[1]]); a[1].forEach((r, i) => { const vi = r.split('|')[3]; if (t.L[i] && !TRM.has(vi)) TRM.set(vi, t.L[i]); }); });
LEVELS.forEach(lv => lv.lessons.forEach(([n, zh, en, vi]) => { if (vi && en && !TRM.has(vi)) TRM.set(vi, [en, en]); }));
const VOCM = new Map(); VOCAB.forEach(v => { if (v.vi && v.en && !TRM.has(v.vi) && !VOCM.has(v.vi)) VOCM.set(v.vi, v.en); });
Object.values(CAST).forEach(c => { if (c.vi && !TRM.has(c.vi)) TRM.set(c.vi, [c.en, c.fa]); });
const lineTr = vi => { if (LG() === 'vi') return vi; const t = TRM.get((vi || '').trim()); return t ? t[LI()] : (VOCM.get(vi) || vi); };
const POSM = { 'đại từ': 0, 'tính từ': 0, 'danh từ riêng': 0, 'danh từ': 0, 'hậu tố': 0, 'động từ năng nguyện': 0, 'động từ': 0, 'phó từ': 0, 'trợ từ': 0, 'thán từ': 0, 'cụm từ': 0, 'số từ': 0, 'lượng từ': 0, 'giới từ': 0, 'liên từ': 0, 'tiền tố': 0, 'từ tượng thanh': 0 };
function trStr(s) {
  const t = s.trim(); if (!t || !/[A-Za-zÀ-ỹ]/.test(t)) return null;
  const hit = TRM.get(t); if (hit) return s.replace(t, hit[LI()]);
  if (VOCM.has(t)) return s.replace(t, VOCM.get(t));
  let o = s, ix = LI();
  for (const [re, en, fa] of I18N_F) { re.lastIndex = 0; if (!re.test(o)) continue; re.lastIndex = 0;
    o = en === null ? o.replace(re, m => { const p = m.replace(/ · $/, ''); return (TRM.get(p) || [p, p])[ix] + ' · '; }) : o.replace(re, ix ? fa : en); }
  return o !== s ? o : null;
}
const ORIG = new Map();
const SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|svg|path)$/;
function i18nPass(root) {
  if (LG() === 'vi' || !root) return;
  if (root.nodeType === 3) { tNode(root); return; }
  if (root.closest && root.closest('[data-noi18n]')) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => { const p = n.parentElement; return !p || SKIP.test(p.tagName) || p.closest('[data-noi18n],.py') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } });
  const nodes = []; while (w.nextNode()) nodes.push(w.currentNode); nodes.forEach(tNode);
  (root.querySelectorAll ? [root, ...root.querySelectorAll('[placeholder],[title],[aria-label]')] : []).forEach(el => ['placeholder', 'title', 'aria-label'].forEach(a => { if (!el.getAttribute || !el.hasAttribute(a) || el.hasAttribute('data-o-' + a)) return; const v = el.getAttribute(a), r = trStr(v); if (r) { el.setAttribute('data-o-' + a, v); el.setAttribute(a, r); } }));
}
function tNode(n) { const v = n.nodeValue, r = trStr(v); if (r !== null && r !== v) { if (!ORIG.has(n)) ORIG.set(n, v); n.nodeValue = r; } }
function restoreVi() { ORIG.forEach((v, n) => { if (n.isConnected) n.nodeValue = v; }); ORIG.clear(); document.querySelectorAll('[data-o-placeholder],[data-o-title],[data-o-aria-label]').forEach(el => ['placeholder', 'title', 'aria-label'].forEach(a => { const o = el.getAttribute('data-o-' + a); if (o !== null) { el.setAttribute(a, o); el.removeAttribute('data-o-' + a); } })); }
function applyLang() { const l = LG(); document.documentElement.lang = l; document.documentElement.dir = l === 'fa' ? 'rtl' : 'ltr'; document.body.classList.toggle('lang-fa', l === 'fa'); const s = $('#langsel'); if (s) s.value = l; }
function setLang(l) { if (!LANGS.some(x => x[0] === l)) return; restoreVi(); S.settings.lang = l; save(); applyLang(); render(); }

/* ---------- Trang trí sau mỗi lần vẽ: avatar + nút hoạt hình ---------- */
function decorate(root) {
  if (!root || !root.querySelectorAll) return;
  root.querySelectorAll('.dl > .sp:not([data-av])').forEach(sp => { const z = sp.textContent.trim(); if (!z) return; sp.setAttribute('data-av', z); sp.classList.add('spav'); sp.innerHTML = avatar(z) + `<span class="spn"><b class="zh">${esc(z)}</b><small data-noi18n>${esc(castName(z))}</small></span>`; });
  root.querySelectorAll('.full p > b:first-child:not([data-av])').forEach(b => { const z = b.textContent.replace(/[：:]\s*$/, '').trim(); if (!z || z.length > 8) return; b.setAttribute('data-av', z); b.insertAdjacentHTML('afterbegin', avatar(Object.keys(CAST).find(k => CAST[k].vi === z) || z, 'sm')); });
  const vb = root.querySelector('[data-a="rdVi"]'); if (vb && route === 'bai-doc' && !vb.parentElement.querySelector('[data-a="animOpen"]')) { const T = TEXTS[S.cur.text]; if (T && T.L.length) vb.insertAdjacentHTML('beforebegin', `<button class="btn pri anim-btn" data-a="animOpen">🎬 Xem hoạt hình</button>`); }
}
const MO = new MutationObserver(ms => { for (const m of ms) m.addedNodes.forEach(n => { if (n.nodeType === 1) { decorate(n); i18nPass(n); } else if (n.nodeType === 3) i18nPass(n); }); });

/* ---------- Sân khấu hoạt hình ---------- */
function sceneKind(txt) {
  const t = (txt || '').toLowerCase().replace(/bạch tuyết/g, ''), has = (...k) => k.some(x => t.includes(x));
  if (has('thảo nguyên', 'núi miêu tiên', 'cây cổ thụ')) return 'grass';
  if (has('sân bay', 'chuyến bay', 'máy bay')) return 'airport';
  if (has('tàu cao tốc', 'trên tàu')) return 'train';
  if (has('bệnh viện')) return 'hospital';
  if (has('thảo nguyên', 'núi miêu tiên', 'cây cổ thụ')) return 'grass';
  if (has('sông tần hoài', 'bờ sông')) return 'river';
  if (has('vườn thú', 'gấu trúc')) return 'zoo';
  if (has('thư viện', 'đại học bắc kinh', 'tây an', 'con đường tơ lụa')) return 'library';
  if (has('chợ', 'siêu thị', 'cửa hàng')) return 'market';
  if (has('trung tâm thương mại', 'mua quần áo')) return 'mall';
  if (has('mái quán', 'nửa đêm', 'trăng tròn', 'đêm giao thừa', 'đêm trước')) return 'night';
  if (has('công viên', 'di hòa viên', 'cuộc chạy')) return 'park';
  if (has('vịt quay', 'nhà hàng', 'bữa cơm')) return 'restaurant';
  if (has('ông bà', 'nhà ông', 'nhà ngoại')) return 'home';
  if (has('thi ', 'ôn thi', 'lớp học', 'trường')) return 'class';
  if (has('ngân hàng', 'khu dân cư', 'văn phòng', 'tàu điện')) return 'street';
  return 'cafe';
}
const weatherOf = txt => { const t = (txt || '').toLowerCase().replace(/bạch tuyết/g, ''); return t.includes('tuyết') ? 'snow' : t.includes('mưa') ? 'rain' : t.includes('nowruz') || t.includes('tết') || t.includes('sinh nhật') ? 'confetti' : t.includes('mùa xuân') ? 'petal' : ''; };
function sceneSVG(k) {
  const o = `stroke="${KO}" stroke-width="3" stroke-linejoin="round"`, floor = (c) => `<rect x="0" y="330" width="800" height="120" fill="${c}"/><path d="M0 330H800" ${o}/>`;
  const win = (x, y, w, h, sky) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${sky || '#bfe6ff'}" ${o}/><path d="M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}" ${o}/>`;
  const cloud = (x, y, s = 1) => `<g class="cloud"><g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="34" ry="16" fill="#fff"/><ellipse cx="24" cy="-8" rx="24" ry="16" fill="#fff"/><ellipse cx="-22" cy="-4" rx="18" ry="12" fill="#fff"/></g></g>`;
  const tree = (x, y, s = 1, c = '#7fcf9a') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="0" width="16" height="60" fill="#b07a4f" ${o}/><circle cx="0" cy="-14" r="40" fill="${c}" ${o}/><circle cx="-24" cy="6" r="24" fill="${c}" ${o}/><circle cx="26" cy="6" r="24" fill="${c}" ${o}/></g>`;
  const lantern = (x, y) => `<g class="sway" style="transform-origin:${x}px 0"><path d="M${x} 0V${y - 22}" stroke="${KO}" stroke-width="2"/><ellipse cx="${x}" cy="${y}" rx="20" ry="24" fill="#ff5a6e" ${o}/><path d="M${x - 8} ${y + 24}h16" ${o}/></g>`;
  const sky = (a, b) => `<defs><linearGradient id="skyg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="800" height="450" fill="url(#skyg)"/>`;
  let s = '';
  switch (k) {
    case 'airport': s = sky('#bfe6ff', '#eaf7ff') + cloud(140, 80) + cloud(600, 60, .8) + `<g class="fly"><path d="M520 120l90-8 22-26h16l-10 26 40-2 12-14h12l-6 18 6 18h-12l-12-14-40-2 10 26h-16l-22-26-90-8z" fill="#fff" ${o}/></g>` + `<rect x="0" y="180" width="800" height="150" fill="#dfe8f3" ${o}/>` + [60, 240, 420, 600].map(x => win(x, 196, 140, 110, '#cfefff')).join('') + floor('#c7d3e4') + `<rect x="300" y="20" width="200" height="54" rx="10" fill="#2f3550" ${o}/><text x="400" y="56" text-anchor="middle" font-size="24" fill="#ffd54a" font-family="sans-serif">航班 ✈ 13:30</text>`; break;
    case 'train': s = `<rect width="800" height="450" fill="#f3efe9"/>` + `<g><rect x="60" y="60" width="680" height="190" rx="30" fill="#bfe6ff" ${o}/><g class="scroll">${[0, 1].map(j => `<g transform="translate(${j * 680} 0)"><path d="M60 250Q160 150 260 230T460 210T740 230V250H60Z" fill="#9edb9e"/>${tree(180, 190, .5)}${tree(520, 196, .45)}</g>`).join('')}</g></g>` + `<rect x="60" y="60" width="680" height="190" rx="30" fill="none" ${o}/>` + floor('#c9b8a6') + `<rect x="40" y="250" width="250" height="110" rx="24" fill="#5b7fc7" ${o}/><rect x="510" y="250" width="250" height="110" rx="24" fill="#5b7fc7" ${o}/>`; break;
    case 'hospital': s = sky('#d8f1ff', '#f4fbff') + cloud(120, 70) + `<rect x="220" y="90" width="360" height="240" fill="#fff" ${o}/><rect x="370" y="110" width="60" height="60" rx="8" fill="#ff5a6e" ${o}/><path d="M400 122v36M382 140h36" stroke="#fff" stroke-width="10"/>` + [250, 480].map(x => win(x, 200, 70, 70)).join('') + tree(110, 250, .9) + tree(690, 250, .9) + floor('#cfe7d0'); break;
    case 'grass': s = sky('#9fd8ff', '#e6f7ff') + cloud(160, 90) + cloud(560, 70, 1.2) + `<path d="M0 260L140 120L260 240L380 90L520 250L660 140L800 250V450H0Z" fill="#b9c7e6" ${o}/><path d="M340 125L380 90L420 125L400 130L380 115L360 130Z" fill="#fff"/><path d="M0 300Q200 240 400 290T800 280V450H0Z" fill="#8ed28a" ${o}/>` + [[120, 360], [200, 380], [620, 350]].map(([x, y]) => `<g class="bob"><ellipse cx="${x}" cy="${y}" rx="26" ry="18" fill="#fff" ${o}/><circle cx="${x + 24}" cy="${y - 6}" r="9" fill="#3a2f45"/></g>`).join('') + tree(720, 290, .8, '#5fb37a'); break;
    case 'river': s = sky('#2c2f6b', '#7a5fa8') + `<circle cx="640" cy="90" r="40" fill="#fff6c9" ${o}/>` + [80, 220, 330, 480].map((x, i) => `<circle cx="${x}" cy="${50 + i * 17 % 60}" r="3" fill="#fff" class="twinkle"/>`).join('') + `<path d="M0 230H800V270H0Z" fill="#4a3f6b"/>` + [40, 180, 520, 660].map(x => `<g><rect x="${x}" y="170" width="110" height="60" fill="#e9d8c0" ${o}/><path d="M${x - 14} 172L${x + 55} 130L${x + 124} 172Z" fill="#3a2f45" ${o}/></g>`).join('') + `<rect x="0" y="270" width="800" height="180" fill="#3f6fb5"/><g class="wave">${[0, 1, 2, 3].map(i => `<path d="M${i * 220} 320q30 -12 60 0t60 0" stroke="#9fd0ff" stroke-width="3" fill="none"/>`).join('')}</g>` + lantern(300, 120) + lantern(470, 140) + `<g class="bob"><path d="M300 360H500L470 390H330Z" fill="#b07a4f" ${o}/><path d="M360 360V330H440V360" fill="#ffd9a0" ${o}/></g>`; break;
    case 'zoo': s = sky('#c6f0d4', '#eafff2') + [60, 120, 680, 740].map(x => `<g class="sway" style="transform-origin:${x}px 330px"><path d="M${x} 330V40" stroke="#5aa86a" stroke-width="14"/><path d="M${x} 120l40 -20M${x} 200l-40 -20M${x} 80l-36 -14" stroke="#5aa86a" stroke-width="8"/></g>`).join('') + floor('#a7d98c') + `<g class="bob"><g transform="translate(400 300)"><ellipse cx="0" cy="20" rx="50" ry="36" fill="#fff" ${o}/><circle cx="0" cy="-26" r="30" fill="#fff" ${o}/><circle cx="-24" cy="-50" r="11" fill="#2b2230"/><circle cx="24" cy="-50" r="11" fill="#2b2230"/><ellipse cx="-11" cy="-28" rx="8" ry="10" fill="#2b2230"/><ellipse cx="11" cy="-28" rx="8" ry="10" fill="#2b2230"/></g></g>`; break;
    case 'library': s = `<rect width="800" height="450" fill="#f7ead7"/>` + [40, 300, 560].map(x => `<rect x="${x}" y="50" width="200" height="280" fill="#b07a4f" ${o}/>` + [80, 150, 220, 290].map(y => `<path d="M${x} ${y}H${x + 200}" ${o}/>` + [0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${x + 10 + i * 26}" y="${y - 56}" width="20" height="56" fill="${['#ff8fb8', '#7aa2f0', '#ffd54a', '#7cc46a', '#b07fd6'][(i + y) % 5]}" ${o} stroke-width="2"/>`).join('')).join('')).join('') + floor('#d9b98f'); break;
    case 'market': s = sky('#ffe6b3', '#fff6e0') + cloud(400, 60) + [40, 300, 560].map((x, i) => `<g><rect x="${x}" y="190" width="200" height="140" fill="#fff" ${o}/><path d="M${x - 10} 190L${x + 20} 130H${x + 180}L${x + 210} 190Z" fill="${['#ff5a6e', '#5fb79a', '#ffb347'][i]}" ${o}/>${[0, 1, 2, 3, 4].map(j => `<circle cx="${x + 30 + j * 35}" cy="250" r="14" fill="${['#ff5a6e', '#ffd54a', '#7cc46a'][(i + j) % 3]}" ${o} stroke-width="2"/>`).join('')}</g>`).join('') + floor('#e4c9a4'); break;
    case 'mall': s = `<rect width="800" height="450" fill="#fde7f1"/>` + [80, 330, 580].map(x => `<rect x="${x}" y="60" width="160" height="200" rx="14" fill="#fff" ${o}/><path d="M${x + 10} 100H${x + 150}" ${o}/>` + [0, 1, 2].map(i => `<path d="M${x + 30 + i * 45} 100l-14 30h28z M${x + 18 + i * 45} 130h28v60h-28z" fill="${['#ff8fb8', '#7aa2f0', '#ffd54a'][i]}" ${o} stroke-width="2"/>`).join('')).join('') + floor('#f3d2e2'); break;
    case 'night': s = sky('#1f2350', '#4a3f7a') + `<circle cx="600" cy="100" r="54" fill="#fff6c9" ${o} class="glow"/>` + Array.from({ length: 18 }, (_, i) => `<circle cx="${(i * 97) % 800}" cy="${20 + (i * 53) % 180}" r="${1.5 + i % 3}" fill="#fff" class="twinkle" style="animation-delay:${i * .3}s"/>`).join('') + `<path d="M0 300L120 230L240 300L360 220L480 300L600 240L720 300L800 260V450H0Z" fill="#3a2f45" ${o}/>` + floor('#5a4a6b'); break;
    case 'park': s = sky('#bfe9ff', '#effaff') + cloud(200, 90) + cloud(620, 70, .9) + tree(120, 240, 1.1) + tree(680, 250, 1) + tree(400, 210, .8, '#9edb9e') + `<rect x="300" y="300" width="200" height="16" rx="6" fill="#b07a4f" ${o}/><path d="M320 316v24M480 316v24" ${o}/>` + floor('#9edb9e'); break;
    case 'restaurant': s = `<rect width="800" height="450" fill="#ffe3d6"/>` + lantern(150, 90) + lantern(400, 70) + lantern(650, 90) + `<rect x="250" y="130" width="300" height="140" rx="10" fill="#fff6e8" ${o}/><text x="400" y="215" text-anchor="middle" font-size="54" fill="#c0392b" font-family="'Ma Shan Zheng',serif">北京烤鸭</text>` + floor('#c98b5e') + `<ellipse cx="400" cy="360" rx="180" ry="30" fill="#fff" ${o}/>`; break;
    case 'home': s = `<rect width="800" height="450" fill="#fff1dc"/>` + win(90, 70, 180, 150) + `<rect x="480" y="80" width="140" height="110" fill="#fff" ${o}/><circle cx="550" cy="135" r="30" fill="#ffd54a" ${o}/>` + floor('#d9b98f') + `<rect x="120" y="270" width="560" height="90" rx="40" fill="#e88f7a" ${o}/>`; break;
    case 'class': s = `<rect width="800" height="450" fill="#eef6e9"/><rect x="160" y="50" width="480" height="210" rx="12" fill="#3f6b5d" ${o}/><text x="400" y="170" text-anchor="middle" font-size="64" fill="#fff" font-family="'Ma Shan Zheng',serif" opacity=".9">学 习</text>` + floor('#d9b98f'); break;
    case 'street': s = sky('#cfe9ff', '#f3fbff') + cloud(500, 70) + [20, 190, 360, 560].map((x, i) => `<rect x="${x}" y="${120 + i * 17 % 50}" width="160" height="${210 - i * 17 % 50}" fill="${['#f7d6c0', '#d6e4f7', '#f7e8b6', '#e2d6f7'][i]}" ${o}/>` + [0, 1].map(j => win(x + 22 + j * 64, 160 + i * 17 % 50, 50, 50)).join('')).join('') + floor('#c9c9d4'); break;
    default: s = `<rect width="800" height="450" fill="#ffe3ec"/>` + win(60, 60, 220, 170) + cloud(130, 120, .6) + `<rect x="330" y="40" width="200" height="56" rx="28" fill="#fff" ${o}/><text x="430" y="79" text-anchor="middle" font-size="30" fill="#f0659f" font-family="'ZCOOL KuaiLe',sans-serif">橘猫咖啡</text>` + `<g><rect x="600" y="110" width="22" height="220" fill="#d9b98f" ${o}/><rect x="560" y="120" width="110" height="20" rx="10" fill="#fff" ${o}/><rect x="560" y="210" width="110" height="20" rx="10" fill="#fff" ${o}/><circle cx="640" cy="104" r="16" fill="#cfcfe8" ${o}/><path d="M630 92l4-12 6 10M648 92l4-12 4 12" fill="#cfcfe8" ${o} stroke-width="2"/></g>` + lantern(400, 140) + floor('#e8c39e') + `<rect x="300" y="250" width="240" height="90" rx="12" fill="#fff" ${o}/><path d="M340 250v-22h22v22M470 250v-16h18v16" fill="#fff" ${o} stroke-width="2"/>`;
  }
  return `<svg class="bg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`;
}
const STG = { tid: null, i: -1, play: false, tok: 0, sound: true, py: true, tr: true };
function stageHTML() {
  const T = TEXTS[STG.tid]; if (!T) return '';
  const sps = [...new Set(T.L.map(l => l.sp))].slice(0, 6), n = sps.length, l = T.L[STG.i] || null, slot = sp => sps.indexOf(sp);
  const x = i => n === 1 ? 50 : 14 + i * (72 / (n - 1)), seen = new Set(T.L.slice(0, Math.max(STG.i + 1, 1)).map(z => z.sp));
  const ttl = T.ai ? (T.scene || '').split(' — ')[0] : (LESSONS[T.lesson].zh + ' · 课文 ' + T.n), wx = weatherOf(T.scene);
    return `<div class="stg-box" role="dialog" aria-label="Hoạt hình"><div class="stg-top"><b class="stg-ttl">${esc(ttl)}</b><button class="btn sm" data-a="animClose" aria-label="Đóng">✕</button></div>
  <div class="stg-view">${sceneSVG(sceneKind(T.scene + ' ' + ttl))}${wx ? `<div class="wx wx-${wx}">${Array.from({ length: 24 }, (_, i) => `<i style="left:${(i * 41) % 100}%;animation-delay:${(i * .37) % 4}s;animation-duration:${3 + (i % 5)}s"></i>`).join('')}</div>` : ''}
   ${sps.map((sp, i) => `<div class="actor ${l && l.sp === sp ? 'talk' : ''} ${seen.has(sp) ? 'in' : ''} ${castOf(sp).cat || castOf(sp).fox ? 'pet' : ''}" style="left:${x(i)}%;--d:${i * .15}s">${avatar(sp, 'big')}<span class="tag" data-noi18n>${esc(castName(sp))}</span></div>`).join('')}
   ${l ? `<div class="bubble2" data-noi18n><div class="bwho">${avatar(l.sp, 'sm')}${esc(castName(l.sp))}</div><div class="hz">${esc(l.zh)}</div>${STG.py ? `<div class="bpy">${esc(l.py)}</div>` : ''}</div>` : `<div class="stg-start">${T.L.length} ${LG() === 'vi' ? 'câu thoại' : LG() === 'en' ? 'lines' : 'گفته'} · ▶</div>`}
  </div>
  ${STG.tr && l ? `<div class="stg-sub" data-noi18n><b>${esc(castName(l.sp))}:</b> ${esc(lineTr(l.vi))}</div>` : `<div class="stg-sub muted">${STG.i >= T.L.length - 1 && STG.i >= 0 && !STG.play ? 'Hết tập. Bấm ⟲ để xem lại.' : '&nbsp;'}</div>`}
  <div class="stg-ctl"><button class="btn sm" data-a="animStep" data-k="-1" aria-label="Câu trước">⏮</button>${STG.play ? `<button class="btn pri" data-a="animPause">⏸ Tạm dừng</button>` : STG.i >= T.L.length - 1 && STG.i >= 0 ? `<button class="btn pri" data-a="animReplay">⟲ Xem lại</button>` : `<button class="btn pri" data-a="animPlay">▶ Phát</button>`}<button class="btn sm" data-a="animStep" data-k="1" aria-label="Câu sau">⏭</button>
   <span class="stg-prog">${Math.max(0, STG.i + 1)}/${T.L.length}</span>
   <button class="btn sm ${STG.py ? 'on' : ''}" data-a="animTg" data-k="py">Pinyin</button><button class="btn sm ${STG.tr ? 'on' : ''}" data-a="animTg" data-k="tr">Bản dịch</button>${canSpeak() ? `<button class="btn sm ${STG.sound ? 'on' : ''}" data-a="animTg" data-k="sound">${STG.sound ? 'Có tiếng' : 'Tắt tiếng'}</button>` : ''}</div></div>`;
}
function paintStage() { let el = $('#stage'); if (!STG.tid) { if (el) el.remove(); return; } if (!el) { el = document.createElement('div'); el.id = 'stage'; el.className = 'stg'; document.body.appendChild(el); } el.innerHTML = stageHTML(); }
function sayP(text, sp, all) {
  return new Promise(res => { const rate = S.settings.rate || 0.9, fall = () => setTimeout(res, 1400 + text.length * 260);
    if (!STG.sound || !canSpeak()) return fall();
    let done = false; const fin = () => { if (!done) { done = true; res(); } };
    if (TTS) { TTS.speak([{ text, voice: VOICES[Math.max(0, all.indexOf(sp)) % 4], language: 'zh-CN', rate }]).then(fin, fin); setTimeout(fin, 3000 + text.length * 700); return; }
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'zh-CN'; const zv = typeof zhVoice === 'function' && zhVoice(); if (zv) u.voice = zv; u.rate = rate; u.onend = fin; u.onerror = fin; speechSynthesis.speak(u); setTimeout(fin, 2500 + text.length * 700); } catch (e) { fall(); } });
}
async function stageRun() {
  const tok = ++STG.tok, T = TEXTS[STG.tid]; if (!T) return; const sps = [...new Set(T.L.map(l => l.sp))];
  while (STG.play && tok === STG.tok) {
    if (STG.i >= T.L.length - 1) { STG.play = false; paintStage(); break; }
    STG.i++; paintStage(); const l = T.L[STG.i];
    await sayP(l.zh, l.sp, sps); if (tok !== STG.tok) return; await new Promise(r => setTimeout(r, 500));
  }
}
function stopSpeech() { try { if (TTS && TTS.stop) TTS.stop(); } catch (e) {} try { if (browserTTS()) speechSynthesis.cancel(); } catch (e) {} }
Object.assign(A, {
  animOpen: () => { if (typeof stopPlay === 'function') stopPlay(); STG.tid = S.cur.text; STG.i = -1; STG.play = false; paintStage(); return false; },
  animClose: () => { STG.tok++; STG.play = false; STG.tid = null; stopSpeech(); paintStage(); return false; },
  animPlay: () => { STG.play = true; paintStage(); stageRun(); return false; },
  animPause: () => { STG.play = false; STG.tok++; stopSpeech(); paintStage(); return false; },
  animReplay: () => { STG.i = -1; STG.play = true; paintStage(); stageRun(); return false; },
  animStep: d => { const T = TEXTS[STG.tid]; STG.play = false; STG.tok++; stopSpeech(); STG.i = Math.max(0, Math.min(T.L.length - 1, STG.i + +d.k)); paintStage(); const l = T.L[STG.i]; if (STG.sound) sayP(l.zh, l.sp, [...new Set(T.L.map(x => x.sp))]); return false; },
  animTg: d => { STG[d.k] = !STG[d.k]; if (d.k === 'sound' && !STG.sound) stopSpeech(); paintStage(); return false; },
  setLang: d => { setLang(d.l); return false; }
});
document.addEventListener('keydown', e => { if (!STG.tid) return; if (e.key === 'Escape') A.animClose(); else if (e.key === 'ArrowRight') A.animStep({ k: LG() === 'fa' ? -1 : 1 }); else if (e.key === 'ArrowLeft') A.animStep({ k: LG() === 'fa' ? 1 : -1 }); else if (e.key === ' ' && !/INPUT|TEXTAREA|BUTTON/.test(document.activeElement.tagName)) { e.preventDefault(); STG.play ? A.animPause() : A.animPlay(); } });

/* ---------- Trò chuyện với nhân vật ---------- */
const CHARS = {
  '小橘': { p: 'Xiao Ju (小橘), a female orange Persian cat immortal whose true name is Anahita (阿娜希塔), born in Lorestan in the Achaemenid era, about 2,500 years old. She trained on Cat Immortal Mountain with a master and a fellow student, the Black Fox. After a fight on October 15 she lost her power, became a stray in Beijing, and was adopted by Shirin, the Iranian owner of the Orange Cat Café (橘猫咖啡), a descendant of the Isfahan family she once promised to protect. Only A Mei can hear her talk. Proud, playful, wise, loves fish, naps and warm spots; calls herself 我 and is a little vain. If asked, she is a girl (女孩子).', s: ['你好！你是谁？', '你多大了？', '你喜欢吃什么？'] },
  '阿梅': { p: 'A Mei (阿梅), a cheerful Vietnamese university student in Beijing who works part-time at the Orange Cat Café. She is the only human who can hear Xiao Ju talk. Curious, kind, a little clumsy, studies Chinese hard, likes coffee and Vietnamese food.', s: ['你好！你是哪国人？', '你在哪儿工作？', '你喜欢北京吗？'] },
  '希琳': { p: 'Shirin (希琳), the Iranian owner of the Orange Cat Café in Beijing; she has lived in China about ten years and has eight cats. Warm, generous, a great cook of Persian food, misses Iran but feels Beijing is home. Always wears her grandmother\'s red necklace. Her mother is Leila in Tehran.', s: ['您好！您是伊朗人吗？', '咖啡馆有几只猫？', '您会做什么菜？'] },
  '王浩': { p: 'Wang Hao (王浩), a Beijing university student studying medicine who interns at an animal hospital and visits the café often. Kind, a bit shy and earnest; his grandpa once wrote a book about cat immortals. He secretly likes A Mei.', s: ['你好！你学什么？', '你喜欢猫吗？', '你周末做什么？'] },
  '黑先生': { p: 'Mr. Hei (黑先生), the Black Fox spirit in human form, Xiao Ju\'s fellow student from 500 years ago. Once a villain who wanted the spirit pearl, he later changes, works as a cleaner at the café and tutors students in maths. Dry, proud, few words, secretly lonely and kind.', s: ['黑先生，你好。', '你为什么喜欢数学？', '你和小橘是朋友吗？'] },
  '白雪': { p: 'Bai Xue (白雪), a white Persian cat with one blue eye and one yellow eye, given to Shirin by her grandmother. She has trained for 20 years and can talk and take the form of a short-haired girl. Gentle, loyal, a bit shy, protective of Shirin.', s: ['白雪，你好！', '你喜欢希琳吗？', '你会说什么话？'] },
  '大卫': { p: 'David (大卫), an English painter living next to the café in Beijing. Funny, relaxed, loves painting the café and its cats, enjoys Chinese food, sometimes makes small mistakes in Chinese.', s: ['你好！你是英国人吗？', '你今天画什么？', '你喜欢中国菜吗？'] },
  '莉拉': { p: 'Leila (莉拉), Shirin\'s mother, visiting from Tehran. As a girl of eight she met Xiao Ju on a snowy evening fifty years ago. Loving, a little worried about her daughter, proud of Persian traditions like Nowruz.', s: ['阿姨，您好！', '德黑兰冷吗？', '您喜欢北京吗？'] }
};
S.cchat = S.cchat || {};
const CC = { who: '小橘', busy: false, err: '', draft: '' };
const LNAME = { vi: 'Vietnamese', en: 'English', fa: 'Persian (Farsi)' };
function epReached() { const ks = Object.keys(AITEXT); let ix = ks.indexOf(S.cur.lesson); if (ix < 0) ix = ks.findIndex(k => k.startsWith(String(S.settings.level) + '.')); return Math.max(1, ix + 1); }
function ccPrompt(who) {
  const L = LESSONS[S.cur.lesson] || {}, lv = S.settings.level || 1, ep = epReached(), ln = LNAME[LG()];
  const learned = VOCAB.filter(v => S.srs[v.id]).slice(-60).map(v => v.zh).join('、');
  return `You are role-playing ${CHARS[who].p}\nThis is an original Chinese-learning drama, "Fairy Cat Xiao Ju" (小橘猫仙), set in the Orange Cat Café in Beijing.\nThe learner speaks ${ln} and studies Chinese at HSK ${lv} level (currently lesson ${L.n || 1} of HSK ${lv}); they have watched up to episode ${ep} of 48. Do not reveal story events after episode ${ep}; if asked, stay playful and mysterious.${learned ? `\nWords the learner has studied: ${learned}.` : ''}\nRules:\n- Stay in character in first person; never mention being an AI or a role-play.\n- Reply in 1–3 short, natural sentences of simplified Chinese, using only HSK ${lv} (or lower) vocabulary and grammar. Prefer words the learner has studied.\n- Keep the conversation going with a simple question back when natural.\n- If the learner's Chinese has a mistake, reply in character first, then give a short correction in ${ln} on the 提示 line. Otherwise leave out the 提示 line.\n- If the learner writes in another language or pinyin, understand it and still answer in Chinese.\nAnswer in exactly this format and nothing else:\n中文：<reply in Chinese>\n拼音：<pinyin with tone marks>\n翻译：<translation into ${ln}>\n提示：<optional correction in ${ln}>`;
}
function ccParse(t) { const o = { zh: '', py: '', tr: '', tip: '' }; (t || '').split('\n').forEach(l => { const m = l.match(/^\s*\**\s*(中文|拼音|翻译|提示)\s*\**\s*[：:]\s*(.*)$/); if (m) o[{ 中文: 'zh', 拼音: 'py', 翻译: 'tr', 提示: 'tip' }[m[1]]] += m[2].trim(); }); if (!o.zh && t) o.zh = t.trim(); return o; }
function ccMsg(who, x) {
  if (x.role === 'user') return `<div class="msg user cc-u"><div><div class="who">${LG() === 'vi' ? 'Bạn' : LG() === 'en' ? 'You' : 'تو'}</div><div class="bubble zh">${esc(x.content).replace(/\n/g, '<br>')}</div></div></div>`;
  const p = ccParse(x.content);
  return `<div class="msg assistant cc-a">${avatar(who)}<div><div class="who" data-noi18n>${esc(who)} · ${esc(castName(who))}</div><div class="bubble"><div class="hz">${esc(p.zh)}</div>${p.py ? `<div class="py">${esc(p.py)}</div>` : ''}${p.tr && CC.tr !== false ? `<div class="cc-tr" data-noi18n>${esc(p.tr)}</div>` : ''}${p.tip ? `<div class="cc-tip" data-noi18n><b>💡</b> ${esc(p.tip)}</div>` : ''}${p.zh && canSpeak() ? `<button class="say" data-a="ccSay" data-t="${esc(p.zh)}" title="Nghe câu này" aria-label="Nghe câu này">🔊</button>` : ''}</div></div></div>`;
}
function vChat() {
  const who = CHARS[CC.who] ? CC.who : '小橘', hist = S.cchat[who] || [], on = !!AI;
  const off = on ? '' : `<div class="note"><b>${CAPS === 'wait' ? 'Đang kiểm tra kết nối AI…' : 'Trò chuyện cần AI của Claude.'}</b> ${CAPS === 'wait' ? '' : 'Tính năng này chỉ chạy khi trang được mở trong Claude và bạn cho phép dùng AI. Ứng dụng không tạo câu trả lời giả.'}</div>`;
  return `<h1>Trò chuyện với nhân vật</h1><p class="muted">Chọn một nhân vật trong phim và nói chuyện bằng tiếng Trung. Nhân vật trả lời đúng tính cách, dùng từ trong trình độ của bạn, kèm pinyin và bản dịch.</p>${off}
  <div class="cc-cast">${Object.keys(CHARS).map(z => `<button class="cc-card ${z === who ? 'on' : ''}" data-a="ccWho" data-z="${z}">${avatar(z)}<b class="zh">${z}</b><small data-noi18n>${esc(castName(z))}</small></button>`).join('')}</div>
  <div class="card mt cc-room"><div class="row between wrap"><div class="row">${avatar(who, 'md')}<div><h3 class="zh" style="margin:0">${who}</h3><span class="muted small" data-noi18n>${esc(castName(who))} · HSK ${S.settings.level || 1}</span></div></div><div class="row"><button class="btn sm" data-a="togglePy">${S.settings.pinyin ? 'Ẩn pinyin' : 'Hiện pinyin'}</button><button class="btn sm ghost" data-a="ccClear" ${hist.length ? '' : 'disabled'}>Xóa cuộc trò chuyện</button></div></div>
   <div class="chat" id="ccchat">${hist.length ? hist.map(x => ccMsg(who, x)).join('') : `<p class="muted">Chưa có tin nhắn. Hãy chào nhân vật bằng tiếng Trung!</p>`}${CC.busy ? `<div class="msg assistant cc-a">${avatar(who)}<div><div class="who" data-noi18n>${esc(who)}</div><div class="bubble" id="ccstream"><span class="muted">${esc(castName(who))} đang gõ…</span></div></div></div>` : ''}</div>
   ${CC.err ? `<div class="fb bad">${esc(CC.err)}</div>` : ''}
   <div class="eyebrow mt6">Gợi ý mở đầu</div><div class="row wrap">${CHARS[who].s.map(t => `<button class="chip link zh" data-a="ccQuick" data-t="${esc(t)}" ${on && !CC.busy ? '' : 'disabled'}>${esc(t)}</button>`).join('')}</div>
   <div class="composer"><textarea class="inp zh" id="ccin" rows="2" placeholder="Nhập tiếng Trung (hoặc pinyin)…" ${on ? '' : 'disabled'}>${esc(CC.draft)}</textarea><button class="btn pri" data-a="ccSend" ${on && !CC.busy ? '' : 'disabled'}>Gửi</button></div></div>`;
}
async function ccSend(text) {
  const who = CC.who; if (!AI || CC.busy || !text.trim()) return; const hist = S.cchat[who] = S.cchat[who] || [];
  hist.push({ role: 'user', content: text.trim() }); CC.busy = true; CC.err = ''; CC.draft = ''; render(); ccScroll();
  const msgs = hist.slice(-14).map(x => ({ role: x.role, content: x.content })); while (msgs.length && msgs[0].role !== 'user') msgs.shift();
  msgs[0] = { role: 'user', content: ccPrompt(who) + '\n\n--- Learner says ---\n' + msgs[0].content };
  try { const r = await AI(msgs, { cache: false, onText: ({ text }) => { const el = $('#ccstream'); if (el) { const p = ccParse(text); el.innerHTML = `<div class="hz">${esc(p.zh)}</div>`; ccScroll(); } } }); hist.push({ role: 'assistant', content: r.text }); if (typeof bump === 'function') bump(); }
  catch (e) { hist.pop(); CC.draft = text; CC.err = aiErr(e); }
  if (hist.length > 60) hist.splice(0, hist.length - 60); CC.busy = false; save(); if (route === 'tro-chuyen') { render(); ccScroll(); }
}
function ccScroll() { const c = $('#ccchat'); if (c) c.scrollTop = c.scrollHeight; }
Object.assign(A, {
  ccWho: d => { CC.who = d.z; CC.err = ''; setTimeout(ccScroll, 0); },
  ccSend: () => { const t = $('#ccin'); ccSend(t ? t.value : ''); return false; },
  ccQuick: d => { ccSend(d.t); return false; },
  ccClear: () => { delete S.cchat[CC.who]; save(); },
  ccSay: d => { speak(d.t); return false; }
});
document.addEventListener('input', e => { if (e.target.id === 'ccin') CC.draft = e.target.value; });
document.addEventListener('keydown', e => { if (e.target.id === 'ccin' && e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); ccSend(e.target.value); } });

/* ---------- Gắn vào ứng dụng ---------- */
ROUTES.splice(ROUTES.findIndex(r => r[0] === 'gia-su') + 1, 0, ['tro-chuyen', 'Trò chuyện', '聊', vChat]);
if (typeof ZHT !== 'undefined') ZHT['tro-chuyen'] = '聊天';
const _navI = navIcon;
navIcon = id => id === 'tro-chuyen' ? `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 9Q5 5 9 5H23Q27 5 27 9V18Q27 22 23 22H14L8 27V22Q5 22 5 18Z" fill="#ffd1e3" ${SO}/><path d="M11 12L12 9L14 12M18 12L20 9L21 12" fill="none" ${SO}/><circle cx="13" cy="15" r="1.2" fill="${KO}"/><circle cx="19" cy="15" r="1.2" fill="${KO}"/><path d="M15 17.5Q16 18.5 17 17.5" fill="none" ${SO}/></svg>` : _navI(id);
const setR2 = ROUTES.find(r => r[0] === 'cai-dat'), _set2 = setR2[3];
setR2[3] = () => `<div class="card"><h3>Ngôn ngữ giao diện</h3><div class="row wrap">${LANGS.map(([c, n]) => `<button class="btn ${LG() === c ? 'pri' : ''}" data-a="setLang" data-l="${c}" data-noi18n>${n}</button>`).join('')}</div><p class="muted small mt6">Giao diện, tiêu đề, phim bộ và bản dịch lời thoại đổi theo ngôn ngữ đã chọn. Nghĩa của từ hiện bằng tiếng Anh của sách khi chọn tiếng Anh hoặc tiếng Ba Tư. Giải thích ngữ pháp, câu hỏi đọc hiểu và phần phân tích chi tiết hiện vẫn bằng tiếng Việt.</p></div>` + _set2();
(function mountLang() { const top = $('#top'), py = $('#pybtn'); if (!top || $('#langsel')) return; const s = document.createElement('select'); s.id = 'langsel'; s.className = 'inp sm langsel'; s.setAttribute('aria-label', 'Ngôn ngữ'); s.setAttribute('data-noi18n', ''); s.innerHTML = LANGS.map(([c, n, a]) => `<option value="${c}">${a} · ${n}</option>`).join(''); s.addEventListener('change', () => setLang(s.value)); top.insertBefore(s, py); })();
const _renderI = render;
render = function () { _renderI(); decorate($('#main')); i18nPass(document.body); if (STG.tid) paintStage(); };
applyLang();
MO.observe(document.body, { childList: true, subtree: true });
readHash(); render();
