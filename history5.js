/* Hồi ức Anahita (v27): đợt 3, Timur, Mughal, Afshar, Qajar (tập 29, 31, 32, 35–37, 40–43). */
Object.assign(DOCS, {
  '3.18.229': { t: 'Rashid al-Din và «Tập sử»', era: 4, s: [] }, '3.18.231': { t: 'Trần Thành đi sứ Herat', era: 4, s: [] }, '3.18.232': { t: 'Đài thiên văn Ulugh Beg', era: 4, s: [] },
  '3.18.235': { t: 'Babur và nhà Mughal', era: 5, s: [] }, '3.18.236': { t: 'Lăng Humayun', era: 5, s: [] }, '3.18.237': { t: 'Akbar Đại đế', era: 5, s: [] },
  '3.18.240': { t: 'Nader Shah và Ngai Khổng Tước', era: 5, s: [] }, '3.18.241': { t: 'Amir Kabir và trường Dar ul-Funun', era: 6, s: [] },
  '3.18.242': { t: 'Vị vua mê chụp ảnh', era: 6, s: [] }, '3.18.243': { t: 'Từ «Ba Tư» tới «Iran»', era: 6, s: [] }
});
const SC5 = { skin: '#e2b896', robe: 1, pants: '#e9d8b4' };
Object.assign(CAST, {
  '拉施特': { vi: 'Rashid al-Din', en: 'Rashid al-Din', fa: 'رشیدالدین', bg: '#e8eef8', ...SC5, hair: '#9b9097', st: 'short', acc: ['turban', 'beard'], turban: '#ffffff', shirt: '#2f5fa8', sash: '#e8c36a' },
  '陈诚': { vi: 'Trần Thành', en: 'Chen Cheng', fa: 'چن چنگ', bg: '#fbe2e0', skin: '#f2cfb0', hair: '#1f1a24', st: 'swept', acc: ['hanhat', 'mustache'], shirt: '#c0392b', robe: 1, sash: '#1f1a24', pants: '#1f1a24' },
  '沙哈鲁': { vi: 'Vua Shahrukh', en: 'Shahrukh', fa: 'شاهرخ', bg: '#e6f0e2', ...SC5, hair: '#2a1e1e', st: 'short', acc: ['turban', 'beard'], turban: '#2f6b5d', shirt: '#3f8a6a', sash: '#e8b84a' },
  '兀鲁伯': { vi: 'Ulugh Beg', en: 'Ulugh Beg', fa: 'الغ‌بیگ', bg: '#e2e6f6', ...SC5, hair: '#2a1e1e', st: 'short', acc: ['turban', 'mustache'], turban: '#1f4a7a', shirt: '#3a5fa0', sash: '#e8c36a' },
  '巴布尔': { vi: 'Babur', en: 'Babur', fa: 'بابر', bg: '#f3ead6', ...SC5, hair: '#2a1e1e', st: 'short', acc: ['turban', 'mustache'], turban: '#e9d8b4', shirt: '#8a5a3a', sash: '#c0392b' },
  '贝加': { vi: 'Bà Bega', en: 'Bega', fa: 'بیگه بیگم', bg: '#f6e2ec', ...SC5, hair: '#1f1a24', st: 'long', hairLong: 1, acc: ['necklace', 'earring'], shirt: '#a8456e', skirt: 1, sash: '#e8c36a' },
  '阿克巴': { vi: 'Vua Akbar', en: 'Akbar', fa: 'اکبرشاه', bg: '#fff1d6', skin: '#d8a77c', robe: 1, pants: '#ffffff', hair: '#2a1e1e', st: 'short', acc: ['turban', 'mustache', 'necklace'], turban: '#e8b84a', shirt: '#ffffff', sash: '#c0392b' },
  '纳迪尔': { vi: 'Nader Shah', en: 'Nader Shah', fa: 'نادرشاه', bg: '#f3e2dc', ...SC5, hair: '#2a1e1e', st: 'short', acc: ['turban', 'beard'], turban: '#c0392b', shirt: '#7a2e2e', sash: '#e8c36a' },
  '阿米尔': { vi: 'Amir Kabir', en: 'Amir Kabir', fa: 'امیرکبیر', bg: '#e6e8f3', skin: '#e2b896', hair: '#2a1e1e', st: 'short', acc: ['beard', 'cap:#1f1a24'], shirt: '#1f1a24', pants: '#1f1a24', robe: 1, sash: '#3a3f5c' },
  '纳赛尔丁': { vi: 'Vua Nasir al-Din', en: 'Nasir al-Din Shah', fa: 'ناصرالدین‌شاه', bg: '#e8e2f3', skin: '#e2b896', hair: '#1f1a24', st: 'short', acc: ['mustache', 'cap:#1f1a24'], shirt: '#2f3f6a', pants: '#1f1a24', sash: '#e8c36a' },
  '巴布里汗': { vi: 'Mèo Babri Khan', en: 'Babri Khan', fa: 'ببری‌خان', bg: '#f0ece6', cat2: ['#d9cdb8', '#8a7a62'] }
});
Object.values(CAST).forEach(c => { if (c.vi && !TRM.has(c.vi)) TRM.set(c.vi, [c.en, c.fa]); });
PAST_SCENES.tomb = o => `<rect width="800" height="450" fill="#e6f2ff"/><rect y="330" width="800" height="120" fill="#9fd08a"/><rect x="380" y="330" width="40" height="120" fill="#7fc4ef"/><rect y="372" width="800" height="16" fill="#7fc4ef"/>
<rect x="210" y="200" width="380" height="130" fill="#c0563b" ${o}/>${[250, 330, 430, 510].map(x => `<path d="M${x} 330V270Q${x + 20} 240 ${x + 40} 270V330Z" fill="#f4ead7" ${o}/>`).join('')}<rect x="300" y="170" width="200" height="34" fill="#c0563b" ${o}/>
<path d="M310 172Q310 70 400 64Q490 70 490 172Z" fill="#ffffff" ${o}/><path d="M400 64V36" stroke="#e8c36a" stroke-width="5"/><circle cx="400" cy="34" r="6" fill="#e8c36a"/>${[230, 570].map(x => `<rect x="${x - 12}" y="150" width="24" height="50" fill="#c0563b" ${o}/><path d="M${x - 16} 152Q${x} 120 ${x + 16} 152Z" fill="#ffffff" ${o}/>`).join('')}
${[90, 700].map(x => `<g transform="translate(${x} 330)"><rect x="-5" y="-60" width="10" height="60" fill="#8a5a3a"/><ellipse cx="0" cy="-80" rx="34" ry="40" fill="#5fb37a" ${o}/></g>`).join('')}`;
const _sceneKind5 = sceneKind;
sceneKind = function (txt) {
  const t = (txt || '').toLowerCase();
  if (/rashid al-din/.test(t)) return 'study';
  if (/herat/.test(t)) return 'market';
  if (/ulugh beg/.test(t)) return 'observatory';
  if (/babur/.test(t) && /panipat/.test(t)) return 'garden';
  if (/humayun/.test(t)) return 'tomb';
  if (/akbar/.test(t)) return 'palace';
  if (/nader shah/.test(t)) return 'road';
  if (/dar ul-funun/.test(t)) return 'study';
  if (/babri khan/.test(t)) return 'palace';
  if (/reza shah/.test(t)) return 'market';
  return _sceneKind5(txt);
};
Object.assign(PLACE_NAME, { tomb: ['🕌', '胡马雍陵', 'Lăng Humayun · Delhi · 1572', "Humayun's Tomb · Delhi · 1572", 'آرامگاه همایون · دهلی'] });
