/* Hồi ức Anahita (v26): đợt 2, thời hoàng kim Hồi giáo (tập 16–19, 22, 24–28). */
Object.assign(DOCS, {
  '3.18.216': { t: 'Thành tròn Baghdad', era: 3, s: [] }, '3.18.217': { t: 'Al-Khwarizmi và chữ số', era: 3, s: [] }, '3.18.218': { t: 'Thầy thuốc al-Razi', era: 3, s: [] },
  '3.18.219': { t: 'Rudaki và nhà Samanid', era: 3, s: [] }, '3.18.222': { t: 'Al-Biruni và Ấn Độ', era: 3, s: [] }, '3.18.224': { t: 'Nizami và Khamsa', era: 3, s: [] },
  '3.18.225': { t: 'Attar và «Hội nghị chim»', era: 3, s: [] }, '3.18.226': { t: 'Rumi ở Konya', era: 3, s: [] }, '3.18.227': { t: 'Saadi và «Gulistan»', era: 3, s: [] }, '3.18.228': { t: 'Đài thiên văn Maragheh', era: 3, s: [] }
});
const SCH = { skin: '#e2b896', robe: 1, pants: '#e9d8b4' };
Object.assign(CAST, {
  '瑙巴赫特': { vi: 'Nawbakht', en: 'Nawbakht', fa: 'نوبخت', bg: '#e6e2f6', ...SCH, hair: '#d9d6d2', st: 'bald', acc: ['beard', 'turban'], turban: '#3a3f5c', shirt: '#3a3f5c', sash: '#e8c36a' },
  '花拉子米': { vi: 'Al-Khwarizmi', en: 'Al-Khwarizmi', fa: 'خوارزمی', bg: '#e0f3ea', ...SCH, hair: '#2a1e1e', st: 'short', acc: ['turban', 'beard'], turban: '#ffffff', shirt: '#2f6b5d', sash: '#e8c36a' },
  '拉齐': { vi: 'Al-Razi', en: 'Al-Razi', fa: 'رازی', bg: '#e8f0f8', ...SCH, hair: '#6b6466', st: 'short', acc: ['turban', 'beard'], turban: '#f4ead7', shirt: '#4a6aa0', sash: '#cbbd9e' },
  '大臣': { vi: 'Vị quan', en: 'Courtier', fa: 'درباری', bg: '#fff1c9', ...SCH, hair: '#2a1e1e', st: 'short', acc: ['turban', 'mustache'], turban: '#c0392b', shirt: '#8e3b46', sash: '#e8b84a' },
  '鲁达基': { vi: 'Rudaki', en: 'Rudaki', fa: 'رودکی', bg: '#f3e6d6', ...SCH, hair: '#d9d6d2', st: 'bald', acc: ['beard', 'turban'], turban: '#e9d8b4', shirt: '#7a6a4a', sash: '#5a4a3a' },
  '比鲁尼': { vi: 'Al-Biruni', en: 'Al-Biruni', fa: 'بیرونی', bg: '#e2ecf6', ...SCH, hair: '#3a2a2a', st: 'short', acc: ['turban', 'beard'], turban: '#2f5fa8', shirt: '#5b7fc7', sash: '#e8c36a' },
  '印度学者': { vi: 'Học giả Ấn Độ', en: 'Indian scholar', fa: 'دانشمند هندی', bg: '#fff1d6', skin: '#b98a5e', hair: '#1f1a24', st: 'bald', acc: ['beard', 'necklace'], shirt: '#ffb347', robe: 1, sash: '#e8455d', pants: '#ffb347' },
  '尼扎米': { vi: 'Nizami', en: 'Nizami', fa: 'نظامی', bg: '#ece2f6', ...SCH, hair: '#3a2a2a', st: 'short', acc: ['turban', 'beard'], turban: '#5b3a8a', shirt: '#7a5fa8', sash: '#e8c36a' },
  '阿塔尔': { vi: 'Attar', en: 'Attar', fa: 'عطار', bg: '#e8f6e2', ...SCH, hair: '#9b9097', st: 'bald', acc: ['beard', 'turban'], turban: '#5fb79a', shirt: '#3f8a6a', sash: '#ffd54a' },
  '鲁米': { vi: 'Rumi', en: 'Rumi', fa: 'مولوی', bg: '#f6f0e6', ...SCH, hair: '#3a2a2a', st: 'short', acc: ['beard', 'cap:#b07a4f'], shirt: '#ffffff', sash: '#b07a4f' },
  '萨迪': { vi: 'Saadi', en: 'Saadi', fa: 'سعدی', bg: '#fbe4ef', ...SCH, hair: '#e2ded8', st: 'bald', acc: ['beard', 'turban'], turban: '#ffffff', shirt: '#c0566e', sash: '#e8c36a' },
  '图西': { vi: 'Nasir al-Din Tusi', en: 'Nasir al-Din Tusi', fa: 'خواجه نصیر', bg: '#e6e8f3', ...SCH, hair: '#6b6466', st: 'short', acc: ['turban', 'beard'], turban: '#1f4a7a', shirt: '#1f4a7a', sash: '#e8c36a' },
  '傅孟质': { vi: 'Phó Mạnh Chất', en: 'Fu Mengzhi', fa: 'فو منگ‌جی', bg: '#fbe2e0', skin: '#f2cfb0', hair: '#1f1a24', st: 'swept', acc: ['hanhat', 'mustache'], shirt: '#5b7fc7', robe: 1, sash: '#3a3f5c', pants: '#1f1a24' }
});
Object.values(CAST).forEach(c => { if (c.vi && !TRM.has(c.vi)) TRM.set(c.vi, [c.en, c.fa]); });
PAST_SCENES.baghdad = o => `<rect width="800" height="450" fill="#ffe8c8"/><circle cx="660" cy="80" r="34" fill="#fff6c9"/><ellipse cx="400" cy="300" rx="360" ry="70" fill="#d9b48a" ${o}/><ellipse cx="400" cy="270" rx="300" ry="50" fill="#e9d6b0" ${o}/>
<rect x="340" y="150" width="120" height="110" fill="#f4ead7" ${o}/><path d="M340 150Q400 60 460 150Z" fill="#5fb79a" ${o}/><path d="M400 82V60" stroke="#e8c36a" stroke-width="4"/>${[120, 640].map(x => `<rect x="${x}" y="190" width="40" height="70" fill="#c9a77e" ${o}/><path d="M${x - 6} 190h52l-26-26z" fill="#5fb79a" ${o}/>`).join('')}
<rect x="0" y="360" width="800" height="90" fill="#3f8fc4"/><g class="wave">${[0, 1, 2, 3].map(i => `<path d="M${i * 220 + 20} 400q30 -10 60 0t60 0" stroke="#bfe6ff" stroke-width="3" fill="none"/>`).join('')}</g>${[60, 250, 560, 740].map(x => `<g transform="translate(${x} 350)"><rect x="-5" y="-70" width="10" height="70" fill="#8a5a3a"/>${[-1, 1].map(s => `<path d="M0 -70q${s * 30} -10 ${s * 46} 10" stroke="#5fb37a" stroke-width="8" fill="none" stroke-linecap="round"/>`).join('')}</g>`).join('')}`;
const _sceneKind4 = sceneKind;
sceneKind = function (txt) {
  const t = (txt || '').toLowerCase();
  if (/al-razi/.test(t)) return 'clinic';
  if (/khwarizmi/.test(t)) return 'study';
  if (/al-mansur|tigris/.test(t)) return 'baghdad';
  if (/rudaki/.test(t)) return 'garden';
  if (/al-biruni/.test(t)) return 'grass';
  if (/nizami|ganja/.test(t)) return 'study';
  if (/attar/.test(t)) return 'clinic';
  if (/rumi|konya/.test(t)) return 'market';
  if (/maragheh/.test(t)) return 'observatory';
  return _sceneKind4(txt);
};
Object.assign(PLACE_NAME, { baghdad: ['🕌', '巴格达', 'Baghdad · 762', 'Baghdad · 762', 'بغداد · ۷۶۲'] });
