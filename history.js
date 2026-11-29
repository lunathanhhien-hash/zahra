/* Hồi ức Ba Tư (v21): Tiểu Quất hình người, nhân vật cổ, cảnh nền lịch sử và phim thuyết minh. */
Object.assign(CAST, {
  '少女小橘': { vi: 'Tiểu Quất (hình người)', en: 'Xiao Ju (human form)', fa: 'شیائوجو (شکل انسانی)', bg: '#ffe6c7', skin: '#ffe4cf', hair: '#f2922e', st: 'long', hairLong: 1, eye: '#2fae6e', acc: ['oears', 'circlet', 'earring'], shirt: '#2f5fa8', robe: 1, sash: '#e8b84a', shoe: '#b0703a', otail: 1 },
  '阿拉什': { vi: 'Arash', en: 'Arash', fa: 'آرش', bg: '#f3e6d6', skin: '#eac4a2', hair: '#2a1e1e', st: 'messy', acc: ['headband'], shirt: '#b07a4f', robe: 1, sash: '#7a4a2a', pants: '#e2d2b0', kid: 1 },
  '老石匠': { vi: 'Thầy thợ đá', en: 'Master mason', fa: 'استاد سنگتراش', bg: '#ece3d6', skin: '#e2b896', hair: '#d9d6d2', st: 'bald', acc: ['beard'], shirt: '#8a7a5a', robe: 1, sash: '#5a4a3a', pants: '#cbbd9e' },
  '法尔哈德': { vi: 'Farhad', en: 'Farhad', fa: 'فرهاد', bg: '#f6e2e2', skin: '#e2b896', hair: '#2a1e1e', st: 'short', acc: ['turban', 'mustache'], turban: '#f4ead7', shirt: '#8e3b46', robe: 1, sash: '#e8b84a', pants: '#3d3a52' },
  '小玉': { vi: 'Tiểu Ngọc', en: 'Xiaoyu', fa: 'شیائویو', bg: '#ffe3e8', skin: '#ffe6d6', hair: '#1f1a24', st: 'bun', acc: ['clip', 'earring'], shirt: '#e8455d', skirt: '#ffb3c4' },
  '马汉': { vi: 'Mahan', en: 'Mahan', fa: 'ماهان', bg: '#e2f3ea', skin: '#e8c09a', hair: '#2a1e1e', st: 'short', acc: ['turban'], turban: '#ffffff', shirt: '#3f8a6a', robe: 1, sash: '#d9b98f', pants: '#e2d2b0' },
  '帕丽': { vi: 'Pari', en: 'Pari', fa: 'پری', bg: '#ffe0ea', skin: '#f2cfb0', hair: '#3a2424', st: 'bun', acc: ['scarf'], shirt: '#e8455d', skirt: '#2f5fa8', kid: 1 }
});
Object.values(CAST).forEach(c => { if (c.vi && typeof TRM !== 'undefined' && !TRM.has(c.vi)) TRM.set(c.vi, [c.en, c.fa]); });
const _accSVG0 = accSVG;
accSVG = function (c, a) {
  if (a === 'oears') return `<path d="M17.5 22L15 9.5L26 15.5Z" fill="${c.hair}" ${SO}/><path d="M46.5 22L49 9.5L38 15.5Z" fill="${c.hair}" ${SO}/><path d="M18.4 18.5L17 12.6L22.6 15.6Z" fill="#ffc9a8"/><path d="M45.6 18.5L47 12.6L41.4 15.6Z" fill="#ffc9a8"/>`;
  if (a === 'circlet') return `<path d="M17 25Q32 17 47 25" stroke="#e8b84a" stroke-width="2.4" fill="none"/><path d="M32 18.5l2.4 3-2.4 3-2.4-3z" fill="#2f5fa8" stroke="#e8b84a" stroke-width="1.2"/>`;
  if (a === 'turban') { const t = c.turban || '#f4ead7'; return `<path d="M14.5 27Q13 8 32 7Q51 8 49.5 27Q45 19 32 19Q19 19 14.5 27Z" fill="${t}" ${SO}/><path d="M17 20Q32 12 47 20M16 24Q32 15 48 24" stroke="#000" stroke-opacity=".12" stroke-width="1.4" fill="none"/><circle cx="32" cy="13" r="2.6" fill="#e8455d" ${SO} stroke-width="1"/>`; }
  return _accSVG0(c, a);
};

/* Cảnh nền lịch sử 800×450 */
const PAST_SCENES = {
  persepolis(o) {
    const col = x => `<g><rect x="${x - 9}" y="120" width="18" height="190" fill="#e9d9bd" ${o}/><path d="M${x - 9} 150H${x + 9}M${x - 9} 190H${x + 9}M${x - 9} 230H${x + 9}" stroke="#c9b28a" stroke-width="2"/><path d="M${x - 26} 120Q${x - 30} 100 ${x - 16} 98L${x + 16} 98Q${x + 30} 100 ${x + 26} 120Z" fill="#d9c49c" ${o}/><circle cx="${x - 20}" cy="106" r="4" fill="#8a6a4a"/><circle cx="${x + 20}" cy="106" r="4" fill="#8a6a4a"/></g>`;
    const fig = (x, i) => `<g transform="translate(${x} 0)"><circle cx="0" cy="268" r="7" fill="#b89a6a"/><path d="M-8 276H8L10 304H-10Z" fill="#b89a6a"/>${i % 3 === 1 ? `<path d="M10 284h10v-8" stroke="#b89a6a" stroke-width="4" fill="none"/>` : i % 3 === 2 ? `<path d="M14 296q12-14 24 0v8h-24z" fill="#b89a6a"/>` : ''}</g>`;
    return `<defs><linearGradient id="psky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffd9a0"/><stop offset="1" stop-color="#fff1d6"/></linearGradient></defs><rect width="800" height="450" fill="url(#psky)"/><circle cx="660" cy="90" r="40" fill="#fff3c4"/>
<path d="M0 230L120 170L240 220L380 150L520 215L680 160L800 210V330H0Z" fill="#e3c9a6"/>${[90, 190, 290, 510, 610, 710].map(col).join('')}
<rect x="0" y="310" width="800" height="40" fill="#d9c49c" ${o}/><rect x="40" y="252" width="720" height="58" fill="#e9d9bd" ${o}/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(i => fig(70 + i * 50, i)).join('')}
<rect x="0" y="350" width="800" height="100" fill="#cdb592"/><path d="M0 350H800" ${o}/>${[0, 1, 2, 3].map(i => `<path d="M330 ${350 + i * 22}H470" stroke="#b89a6a" stroke-width="3"/>`).join('')}`;
  },
  desert(o) {
    return `<defs><linearGradient id="dsky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffb877"/><stop offset="1" stop-color="#ffe9c2"/></linearGradient></defs><rect width="800" height="450" fill="url(#dsky)"/><circle cx="160" cy="110" r="50" fill="#fff0b0" class="glow"/>
<path d="M0 260Q160 200 320 250T640 230T800 240V450H0Z" fill="#f2c27a" ${o}/><path d="M0 320Q200 270 420 315T800 300V450H0Z" fill="#e8ad5e" ${o}/>
<g class="bob">${[0, 1, 2].map(i => `<g transform="translate(${480 + i * 90} ${222 - i * 6}) scale(.8)" fill="#8a5a3a"><path d="M0 0q10-26 26-10q8-22 22-6q14 2 20 12l10-8q8 0 6 8l-8 10v14h-6v-12h-34v12h-6v-14q-14 0-30-6z"/></g>`).join('')}</g>
<path d="M0 400Q300 360 800 390" stroke="#d6964a" stroke-width="4" fill="none" stroke-dasharray="14 12"/>`;
  },
  changan(o) {
    const roof = (x, y, w) => `<path d="M${x - 20} ${y}Q${x + w / 2} ${y - 46} ${x + w + 20} ${y}Q${x + w / 2} ${y - 14} ${x - 20} ${y}Z" fill="#3a3f5c" ${o}/>`;
    return `<rect width="800" height="450" fill="#ffe8d0"/><circle cx="680" cy="80" r="34" fill="#fff6c9"/>
<rect x="210" y="110" width="380" height="80" fill="#e8455d" ${o}/>${roof(210, 110, 380)}${[240, 330, 420, 510].map(x => `<rect x="${x}" y="130" width="26" height="60" fill="#ffd54a" ${o} stroke-width="2"/>`).join('')}
<rect x="160" y="190" width="480" height="140" fill="#c9a77e" ${o}/><path d="M350 330V250Q400 200 450 250V330Z" fill="#5b3a4a" ${o}/>${roof(160, 190, 480)}
${[60, 740].map(x => `<g class="sway" style="transform-origin:${x}px 0"><path d="M${x} 0V120" stroke="${KO}" stroke-width="2"/><ellipse cx="${x}" cy="140" rx="20" ry="24" fill="#ff5a6e" ${o}/></g>`).join('')}
<rect x="0" y="330" width="800" height="120" fill="#d9b98f"/><path d="M0 330H800" ${o}/>${[30, 600].map((x, i) => `<g><rect x="${x}" y="270" width="170" height="60" fill="#fff6e0" ${o}/><path d="M${x - 10} 270L${x + 20} 240H${x + 150}L${x + 180} 270Z" fill="${['#e8455d', '#5fb79a'][i]}" ${o}/></g>`).join('')}`;
  },
  observatory(o) {
    return `<defs><linearGradient id="osky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#141a40"/><stop offset="1" stop-color="#3b3570"/></linearGradient></defs><rect width="800" height="450" fill="url(#osky)"/>
${Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 131) % 800}" cy="${15 + (i * 67) % 220}" r="${1.2 + i % 3}" fill="#fff" class="twinkle" style="animation-delay:${i * .2}s"/>`).join('')}<circle cx="620" cy="90" r="38" fill="#fff6c9" class="glow"/>
<path d="M40 330V200Q130 110 220 200V330Z" fill="#c9b6e8" ${o}/><path d="M60 330V250h140v80" fill="#a894d6" ${o}/>
<path d="M330 330A220 220 0 0 1 550 110" fill="none" stroke="#e8c36a" stroke-width="16"/><path d="M330 330A220 220 0 0 1 550 110" fill="none" stroke="${KO}" stroke-width="3"/><path d="M550 330H330M550 330V110M550 330L395 175" stroke="#e8c36a" stroke-width="6"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => { const a = Math.PI / 2 + i / 8 * Math.PI / 2, r = 220; return `<path d="M${550 + Math.cos(a) * (r - 14)} ${330 - Math.sin(a) * (r - 14)}L${550 + Math.cos(a) * (r + 8)} ${330 - Math.sin(a) * (r + 8)}" stroke="#fff" stroke-width="2"/>`; }).join('')}
<rect x="0" y="330" width="800" height="120" fill="#4a4270"/><path d="M0 330H800" ${o}/>`;
  },
  isfahan(o) {
    const arch = x => `<path d="M${x} 330V270Q${x + 22} 238 ${x + 44} 270V330" fill="#2d5f9a" ${o} stroke-width="2"/>`;
    return `<rect width="800" height="450" fill="#bfe6ff"/><circle cx="120" cy="80" r="34" fill="#fff6c9"/>
<rect x="300" y="140" width="200" height="190" fill="#3b7fc4" ${o}/><path d="M310 140Q400 10 490 140Z" fill="#2fa6c9" ${o}/><path d="M400 30V12" stroke="#e8c36a" stroke-width="4"/><circle cx="400" cy="10" r="5" fill="#e8c36a"/>
<path d="M350 330V230Q400 170 450 230V330Z" fill="#1f4a7a" ${o}/>${[270, 530].map(x => `<rect x="${x - 10}" y="70" width="20" height="260" fill="#3b7fc4" ${o}/><path d="M${x - 14} 70L${x} 40L${x + 14} 70Z" fill="#2fa6c9" ${o}/><rect x="${x - 14}" y="110" width="28" height="10" fill="#e8c36a" ${o} stroke-width="2"/>`).join('')}
<rect x="0" y="250" width="250" height="80" fill="#e9d6b0" ${o}/><rect x="550" y="250" width="250" height="80" fill="#e9d6b0" ${o}/>${[10, 70, 130, 190, 560, 620, 680, 740].map(arch).join('')}
<rect x="0" y="330" width="800" height="120" fill="#e9d6b0"/><path d="M0 330H800" ${o}/><rect x="250" y="370" width="300" height="34" rx="6" fill="#7fc4ef" ${o}/>${[60, 740].map(x => `<g transform="translate(${x} 330)"><rect x="-5" y="0" width="10" height="40" fill="#b07a4f"/><circle cx="0" cy="-10" r="22" fill="#5fb37a" ${o}/></g>`).join('')}`;
  }
};
const _sceneSVGx0 = sceneSVGx;
sceneSVGx = function (k) { if (!PAST_SCENES[k]) return _sceneSVGx0(k); const o = `stroke="${KO}" stroke-width="3" stroke-linejoin="round"`; return `<svg class="bg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${PAST_SCENES[k](o)}</svg>`; };
const _sceneKind1 = sceneKind;
sceneKind = function (txt) {
  const t = (txt || '').toLowerCase();
  if (/persepolis/.test(t)) return 'persepolis';
  if (/lạc đà|tơ lụa/.test(t)) return 'desert';
  if (/đài thiên văn/.test(t)) return 'observatory';
  if (/isfahan|naqsh/.test(t)) return 'isfahan';
  if (/trường an/.test(t)) return 'changan';
  return _sceneKind1(txt);
};
PLACES.unshift([/长安/, 'changan']);
Object.assign(PLACE_NAME, { persepolis: ['🏛️', '波斯波利斯', 'Persepolis · ~515 TCN', 'Persepolis · c. 515 BCE', 'تخت جمشید · ۵۱۵ پ.م.'], desert: ['🐪', '丝绸之路', 'Con đường tơ lụa · thế kỷ 7', 'Silk Road · 7th c.', 'راه ابریشم · سده ۷'],
  changan: ['🏯', '长安', 'Trường An · nhà Đường', "Chang'an · Tang dynasty", 'چانگ‌آن · دوره تانگ'], observatory: ['🔭', '伊斯法罕', 'Đài thiên văn · 1079', 'Observatory · 1079', 'رصدخانه · ۱۰۷۹'], isfahan: ['🕌', '伊斯法罕', 'Isfahan · ~1600', 'Isfahan · c. 1600', 'اصفهان · حدود ۱۶۰۰'] });

/* ---------- Phim thuyết minh lịch sử ---------- */
const ERAS = [['前550年', '阿契美尼德'], ['224—651年', '萨珊'], ['1079年', '塞尔柱'], ['1598年', '萨法维'], ['今天', '北京']];
const DOCS = {
  bio: { t: 'Anahita: câu chuyện của Tiểu Quất', era: 4, s: [] },
  '3.18.101': { t: 'Đế quốc Achaemenid và Persepolis', era: 0, s: [
    ['tl', 'Đế quốc Achaemenid · 550–330 TCN', 'Năm 550 trước Công nguyên, Cyrus Đại đế lập nên Đế quốc Achaemenid, đế quốc lớn đầu tiên của người Ba Tư. Lúc cực thịnh, đất đai của đế quốc trải từ Ai Cập và Tiểu Á tới thung lũng sông Ấn.'],
    ['scene:persepolis', 'Persepolis · khởi công khoảng 518 TCN', 'Khoảng năm 518 trước Công nguyên, vua Darius I cho xây Persepolis trên một nền đá lớn ở vùng Fars, miền nam Iran. Người Ba Tư gọi nơi này là Parsa. Đây là nơi triều đình tổ chức những nghi lễ lớn nhất.'],
    ['relief', 'Phù điêu điện Apadana', 'Trên cầu thang điện Apadana, thợ đá khắc đoàn sứ giả của khoảng hai mươi ba dân tộc mang lễ vật: cốc, vải, vàng, ngựa và lạc đà. Nhiều nhà nghiên cứu cho rằng cảnh này gắn với lễ Năm mới Nowruz, nhưng đến nay đó vẫn chỉ là một giả thuyết.'],
    ['route:royal', 'Con đường Hoàng gia', 'Để cai quản vùng đất rộng lớn, nhà Achaemenid làm Con đường Hoàng gia dài khoảng hai nghìn năm trăm cây số, từ Sardis tới Susa, có trạm đổi ngựa dọc đường. Theo sử gia Hy Lạp Herodotus, người đưa thư chạy tiếp sức đi hết tuyến chỉ mất khoảng một tuần.'],
    ['xj', 'Tiểu Quất ở thời này', 'Trong truyện, Tiểu Quất sinh ra ở Lorestan, vùng núi phía tây Iran, nơi nổi tiếng với đồ đồng cổ. Cô theo đoàn thợ đá tới Persepolis và lần đầu biến thành người: một cô bé tóc cam dài, tai và đuôi mèo, mặc váy dài màu xanh đá lapis.'],
    ['scene:persepolis:dusk', 'Kết thúc · 330 TCN', 'Năm 330 trước Công nguyên, Alexander Đại đế chiếm và đốt Persepolis. Tàn tích của thành được UNESCO công nhận là Di sản Thế giới năm 1979.']] },
  '3.18.102': { t: 'Nhà Sasan và Con đường tơ lụa', era: 1, s: [
    ['tl', 'Nhà Sasan · 224–651', 'Nhà Sasan cai trị Iran từ năm 224 đến năm 651. Đây là triều đại Ba Tư lớn cuối cùng trước khi người Ả Rập đưa đạo Hồi tới Iran.'],
    ['route:silk', 'Con đường tơ lụa', 'Ba Tư nằm ở giữa Con đường tơ lụa, tuyến buôn bán nối Trung Quốc với vùng Địa Trung Hải. Lụa đi từ phương Đông sang phương Tây; theo chiều ngược lại là đồ bạc, thủy tinh, đá quý và hương liệu.'],
    ['scene:desert', 'Đoàn lạc đà', 'Thương nhân Ba Tư và người Sogdia ở Trung Á đi thành những đoàn lạc đà lớn, nghỉ ở các trạm dọc đường. Một chuyến đi có thể kéo dài nhiều tháng, có khi hơn một năm.'],
    ['scene:changan', 'Trường An thời Đường', 'Trường An, kinh đô nhà Đường, là một trong những thành phố lớn nhất thế giới thời ấy, với khoảng một triệu dân. Chợ Tây là nơi tụ họp của thương nhân nước ngoài, và trong thành còn có đền thờ của đạo Hỏa giáo Ba Tư.'],
    ['scene:changan:dusk', 'Hoàng tử Ba Tư ở Trường An', 'Năm 651, vua cuối cùng của nhà Sasan là Yazdegerd III qua đời. Con trai ông là Peroz chạy sang nhà Đường, được triều đình tiếp đón ở Trường An và mất tại đây.'],
    ['xj', 'Tiểu Quất ở thời này', 'Trong truyện, Tiểu Quất đi theo đoàn lạc đà, lần đầu uống trà Trung Quốc và tự nhủ sẽ có ngày quay lại. Hơn một nghìn ba trăm năm sau, cô thật sự sống ở Bắc Kinh.']] },
  '3.18.103': { t: 'Omar Khayyam và lịch Jalali', era: 2, s: [
    ['tl', 'Nhà Seljuk · thế kỷ 11', 'Thế kỷ 11, người Seljuk gốc Thổ lập nên một đế quốc rộng lớn, gồm cả Iran. Tể tướng Nizam al-Mulk cho mở nhiều trường học lớn gọi là Nizamiyya.'],
    ['scene:observatory', 'Omar Khayyam · 1048–1131', 'Omar Khayyam sinh năm 1048 ở Nishapur, đông bắc Iran. Ông là nhà toán học, nhà thiên văn và nhà thơ. Vua Malik-Shah I mời ông cùng các học giả làm việc ở một đài thiên văn, theo nhiều nguồn là ở Isfahan.'],
    ['cal', 'Một năm dài bao nhiêu?', 'Các học giả đo thời gian Mặt Trời đi hết một vòng năm. Họ tính ra một năm dài khoảng ba trăm sáu mươi lăm phẩy hai bốn ngày, rất gần với con số đo được ngày nay.'],
    ['drift', 'Vì sao lịch bị lệch', 'Nếu năm nào cũng chỉ tính 365 ngày, lịch sẽ lệch gần 6 tiếng mỗi năm, khoảng một trăm năm là lệch gần hai mươi lăm ngày. Lịch Jalali, dùng từ năm 1079, thêm ngày nhuận để năm mới luôn rơi vào ngày xuân phân.'],
    ['haftsin', 'Nowruz ngày nay', 'Lịch Iran ngày nay vẫn dựa trên cách tính ấy. Vì vậy Nowruz luôn rơi vào khoảng ngày 20 hoặc 21 tháng 3, ngày đầu tiên của mùa xuân. Mỗi nhà bày một mâm Haft-sin với bảy món có tên bắt đầu bằng chữ S.'],
    ['scene:observatory:dusk', 'Nhà thơ Khayyam', 'Khayyam còn nổi tiếng với những bài thơ bốn câu gọi là Rubaiyat. Năm 1859, Edward FitzGerald dịch chúng sang tiếng Anh, và tên ông được biết đến khắp thế giới.']] },
  '3.18.104': { t: 'Nhà Safavid và Isfahan', era: 3, s: [
    ['tl', 'Nhà Safavid · 1501–1736', 'Nhà Safavid cai trị Iran từ năm 1501 đến năm 1736. Họ thống nhất đất nước và đưa dòng Shia của đạo Hồi thành quốc giáo.'],
    ['scene:isfahan', 'Isfahan · kinh đô từ 1598', 'Năm 1598, vua Shah Abbas I dời đô về Isfahan và cho xây quảng trường Naqsh-e Jahan, nghĩa là «hình ảnh của thế giới». Quảng trường dài khoảng 560 mét, rộng khoảng 160 mét, thuộc hàng lớn nhất thế giới.'],
    ['square', 'Bốn phía quảng trường', 'Bốn phía quảng trường là Thánh đường Shah, Thánh đường Sheikh Lotfollah, cung điện Ali Qapu và cổng vào khu chợ lớn. Giữa quảng trường từng là sân chơi chogan, môn cưỡi ngựa đánh bóng mà ngày nay gọi là polo.'],
    ['carpet', 'Thảm Ba Tư', 'Thời Safavid, nghề dệt thảm Ba Tư phát triển rực rỡ, triều đình có cả xưởng dệt riêng. Người Isfahan khi ấy hay nói: «Isfahan là một nửa thế giới».'],
    ['xj', 'Tiểu Quất ở thời này · phần truyện', 'Trong truyện, Tiểu Quất sống với một gia đình dệt thảm ở Isfahan và hứa sẽ luôn giúp đỡ con cháu của cô bé Pari. Nhiều thế kỷ sau, một người con gái của gia đình ấy rời Iran, mở quán cà phê Mèo Cam ở Bắc Kinh: đó là chị Hy Lâm.'],
    ['scene:isfahan:dusk', 'Di sản Thế giới', 'Quảng trường Naqsh-e Jahan, nay gọi là quảng trường Imam, được UNESCO công nhận là Di sản Thế giới năm 1979.']] }
};
function docArt(a, era) {
  const o = `stroke="${KO}" stroke-width="3" stroke-linejoin="round"`, svg = b => `<svg class="dart" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${b}</svg>`;
  const [kind, arg, mod, who] = a.split(':');
  if (kind === 'scene') return `<div class="dscene ${mod || ''}">${sceneSVGx(arg)}${mod === 'rain' ? `<div class="wx wx-rain">${Array.from({ length: 40 }, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:${(i * .23) % 2}s"></i>`).join('')}</div>` : ''}${who ? `<div class="dxj-figs one"><div class="dxj-f ${who === 'c' ? 'pet' : ''}">${figOf(who === 'c' ? '小橘' : '少女小橘')}</div></div>` : ''}</div>`;
  if (kind === 'xj') return `<div class="dxj">${sceneSVGx(['persepolis', 'desert', 'observatory', 'isfahan', 'cafe'][era] || 'persepolis')}<div class="dxj-figs"><div class="dxj-f">${figOf('少女小橘')}<b>少女小橘</b><small>人形</small></div><div class="dxj-f pet">${figOf('小橘')}<b>小橘</b><small>猫形</small></div></div></div>`;
  if (kind === 'tl') return svg(`<rect width="800" height="450" fill="#fff4e4"/><path d="M60 250H740" stroke="${KO}" stroke-width="5" stroke-linecap="round"/>${ERAS.map(([y, n], i) => { const x = 90 + i * 155, on = i === era; return `<g class="${on ? 'tl-on' : ''}"><circle cx="${x}" cy="250" r="${on ? 20 : 12}" fill="${on ? '#f0659f' : '#fff'}" ${o}/><text x="${x}" y="${i % 2 ? 340 : 300}" text-anchor="middle" font-size="${on ? 28 : 22}" font-weight="800" fill="#5b3a4a" font-family="Nunito,'Noto Sans SC',sans-serif">${y}</text><text x="${x}" y="${i % 2 ? 368 : 328}" text-anchor="middle" font-size="18" fill="#8a6a7a" font-family="Nunito,'Noto Sans SC',sans-serif">${n}</text></g>`; }).join('')}
<g class="tl-cat" style="--tx:${90 + era * 155}px">${'<g transform="translate(-30 162) scale(.5)">' + figPet(castOf('小橘')).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '') + '</g>'}</g><text x="400" y="420" text-anchor="middle" font-size="16" fill="#8a6a7a" font-family="Nunito,'Noto Sans SC',sans-serif">时间轴不按比例 · không theo tỉ lệ</text>`);
  if (kind === 'route') {
    const R = arg === 'royal' ? [['萨迪斯', 90, 170], ['安卡拉', 200, 140], ['巴比伦', 430, 250], ['苏萨', 560, 280], ['波斯波利斯', 700, 330]] : [['安条克', 70, 200], ['泰西封', 230, 250], ['木鹿', 380, 200], ['撒马尔罕', 480, 160], ['敦煌', 620, 210], ['长安', 730, 270]];
    const d = 'M' + R.map(p => p[1] + ' ' + p[2]).join(' L');
    return svg(`<rect width="800" height="450" fill="#f7ecd4"/><path d="M0 380Q200 340 400 370T800 350V450H0Z" fill="#bfe0f0"/><path d="M0 60Q150 100 300 70T600 90T800 70" stroke="#e8d6b0" stroke-width="40" fill="none"/>
<path class="rt" d="${d}" stroke="#e8455d" stroke-width="6" fill="none" stroke-dasharray="1400" stroke-dashoffset="1400" stroke-linecap="round" stroke-linejoin="round"/>${R.map(([n, x, y], i) => `<g class="rtp" style="animation-delay:${.3 + i * .45}s"><circle cx="${x}" cy="${y}" r="10" fill="#fff" ${o}/><text x="${x}" y="${y - 20}" text-anchor="middle" font-size="20" font-weight="800" fill="#5b3a4a" font-family="Nunito,'Noto Sans SC',sans-serif">${n}</text></g>`).join('')}
<text x="400" y="425" text-anchor="middle" font-size="16" fill="#8a6a7a" font-family="Nunito,'Noto Sans SC',sans-serif">示意图 · sơ đồ minh họa, không phải bản đồ chính xác</text>`);
  }
  if (kind === 'relief') return svg(`<rect width="800" height="450" fill="#e9d9bd"/><rect x="20" y="60" width="760" height="330" fill="#dcc7a0" ${o}/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => { const x = 70 + i * 60; return `<g class="rel" style="animation-delay:${i * .15}s"><circle cx="${x}" cy="170" r="14" fill="#b89a6a" ${o} stroke-width="2"/><path d="M${x - 14} 186H${x + 14}L${x + 18} 290H${x - 18}Z" fill="#b89a6a" ${o} stroke-width="2"/>${i % 4 === 1 ? `<path d="M${x + 18} 220h14v-14" stroke="#8a6a4a" stroke-width="5" fill="none"/>` : i % 4 === 3 ? `<path d="M${x + 22} 280q10-30 34-22l4 22z" fill="#a0805a"/>` : ''}</g>`; }).join('')}<path d="M20 310H780" ${o}/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(i => `<path d="M${40 + i * 50} 330l12-14 12 14z" fill="#c9b28a"/>`).join('')}`);
  if (kind === 'cal') return svg(`<rect width="800" height="450" fill="#1f2350"/><circle cx="400" cy="225" r="40" fill="#ffd54a" class="glow"/><circle cx="400" cy="225" r="150" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="3" stroke-dasharray="6 8"/>
<path d="M400 75A150 150 0 1 1 392 75" fill="none" stroke="#7cc6ff" stroke-width="10" class="calarc" stroke-dasharray="940" stroke-dashoffset="940"/><g class="orbit" style="transform-origin:400px 225px"><circle cx="400" cy="75" r="16" fill="#5fb7ff" ${o}/></g>
<text x="400" y="425" text-anchor="middle" font-size="22" font-weight="800" fill="#fff" font-family="Nunito,'Noto Sans SC',sans-serif">365天 + 差不多6个小时</text><text x="600" y="110" font-size="22" fill="#ffd54a" font-family="Nunito,'Noto Sans SC',sans-serif">≈ 365.24天</text>`);
  if (kind === 'drift') return svg(`<rect width="800" height="450" fill="#fff4e4"/>
${['二月', '三月', '四月'].map((m, i) => `<rect x="${100 + i * 200}" y="200" width="200" height="60" fill="${['#e2e8ff', '#dff3ea', '#ffe0ec'][i]}" ${o}/><text x="${200 + i * 200}" y="240" text-anchor="middle" font-size="22" fill="#5b3a4a" font-family="Nunito,'Noto Sans SC',sans-serif">${m}</text>`).join('')}
<g class="drift"><path d="M440 190l-14-30h28z" fill="#e8455d"/><text x="440" y="150" text-anchor="middle" font-size="20" font-weight="800" fill="#e8455d" font-family="Nunito,'Noto Sans SC',sans-serif">诺鲁孜节</text></g><text x="400" y="330" text-anchor="middle" font-size="20" fill="#8a6a7a" font-family="Nunito,'Noto Sans SC',sans-serif">一百年 ≈ 差24—25天</text>
<rect x="190" y="360" width="420" height="50" rx="12" fill="#5fb79a" ${o}/><text x="400" y="393" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" font-family="Nunito,'Noto Sans SC',sans-serif">哲拉里历：加闰日</text>`);
  if (kind === 'haftsin') return svg(`<rect width="800" height="450" fill="#e9f7e4"/><ellipse cx="400" cy="330" rx="330" ry="70" fill="#fff" ${o}/>
<g class="hs"><path d="M160 320q20-60 40 0z" fill="#7cc46a" ${o}/><path d="M150 320h60v14h-60z" fill="#e8c36a" ${o}/></g><g class="hs"><circle cx="270" cy="310" r="24" fill="#e8455d" ${o}/><path d="M270 286q4-10 10-12" stroke="#5aa86a" stroke-width="4" fill="none"/></g>
<g class="hs"><ellipse cx="370" cy="305" rx="40" ry="30" fill="#bfe6ff" ${o}/><path d="M360 305q10-10 22 0q-10 10-22 0z M382 305l8-6v12z" fill="#ff8a3a"/></g><g class="hs"><rect x="440" y="250" width="54" height="70" rx="8" fill="#e8f4ff" ${o}/><circle cx="467" cy="282" r="18" fill="#fff" ${o} stroke-width="2"/></g>
<g class="hs"><rect x="520" y="270" width="18" height="50" fill="#fff6c9" ${o}/><path d="M529 252q8 10 0 18q-8-8 0-18z" fill="#ffb347" class="twinkle"/><rect x="560" y="270" width="18" height="50" fill="#fff6c9" ${o}/><path d="M569 252q8 10 0 18q-8-8 0-18z" fill="#ffb347" class="twinkle"/></g>
<g class="hs"><circle cx="640" cy="315" r="12" fill="#e8c36a" ${o}/><circle cx="664" cy="320" r="12" fill="#e8c36a" ${o}/></g><text x="400" y="430" text-anchor="middle" font-size="28" font-weight="800" fill="#5b3a4a" font-family="Nunito,'Noto Sans SC',sans-serif">七鲜桌 · هفت‌سین</text>`);
  if (kind === 'square') return svg(`<rect width="800" height="450" fill="#e9d6b0"/><rect x="120" y="70" width="560" height="310" fill="#f3e6c8" ${o}/><rect x="300" y="190" width="200" height="70" rx="8" fill="#7fc4ef" ${o}/>
${[[400, 70, '伊玛目清真寺'], [680, 225, '鲁特菲拉清真寺'], [120, 225, '阿里·卡普宫'], [400, 380, '大巴扎']].map(([x, y, n], i) => `<g class="rtp" style="animation-delay:${.3 + i * .5}s"><circle cx="${x}" cy="${y}" r="24" fill="${['#2fa6c9', '#e8c36a', '#e8455d', '#7cc46a'][i]}" ${o}/><text x="${x}" y="${y + (y < 100 ? -36 : y > 300 ? 56 : 54)}" text-anchor="middle" font-size="20" font-weight="800" fill="#5b3a4a" font-family="Nunito,'Noto Sans SC',sans-serif">${n}</text></g>`).join('')}
<text x="400" y="232" text-anchor="middle" font-size="18" fill="#1f4a7a" font-family="Nunito,'Noto Sans SC',sans-serif">约560米 × 160米</text>`);
  if (kind === 'carpet') return svg(`<rect width="800" height="450" fill="#f3e6c8"/><g class="carpet"><rect x="150" y="40" width="500" height="370" rx="6" fill="#9b2d3a" ${o}/><rect x="180" y="70" width="440" height="310" fill="#c0392b" stroke="#e8c36a" stroke-width="8"/><path d="M400 110L520 225L400 340L280 225Z" fill="#1f4a7a" stroke="#e8c36a" stroke-width="6"/><circle cx="400" cy="225" r="36" fill="#e8c36a"/>${[[210, 100], [590, 100], [210, 350], [590, 350]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16" fill="#1f4a7a" stroke="#e8c36a" stroke-width="4"/>`).join('')}${Array.from({ length: 12 }, (_, i) => `<path d="M${160 + i * 40} 410v16M${160 + i * 40} 40v-16" stroke="#e9d6b0" stroke-width="4"/>`).join('')}</g>`);
  return '';
}
const DOC = { tid: null, i: 0, play: false, tok: 0, sound: true, py: true, tr: true };
const docData = tid => { const Z = typeof DOCZH !== 'undefined' && DOCZH[tid], V = DOCS[tid]; return { t: Z ? Z.t : V.t, tv: V.t, era: V.era, s: Z ? Z.s : V.s.map(x => [x[0], x[1], x[1], x[2], '', x[2], [], '']) }; };
function docHTML() {
  const D = docData(DOC.tid), s = D.s[DOC.i], [art, hz, hv, zh, py, vi, ws, hpy] = s;
  return `<div class="stg-box doc-box" role="dialog" aria-label="Phim thuyết minh lịch sử"><div class="stg-top"><b class="stg-ttl"><span class="hz">📜 ${esc(D.t)}</span> <small class="muted">${esc(D.tv)}</small></b><button class="btn sm" data-a="docClose" aria-label="Đóng">✕</button></div>
  <div class="stg-view doc-view"><div class="dart-wrap" data-k="${DOC.i}">${docArt(art, D.era)}</div><div class="doc-h" data-noi18n><span>${DOC.i + 1}/${D.s.length}</span><b class="hz">${esc(hz)}</b>${STG.py !== false && DOC.py && hpy ? `<small class="dpy">${esc(hpy)}</small>` : ''}${DOC.tr ? `<small class="dhv">${esc(hv)}</small>` : ''}</div></div>
  <div class="stg-sub doc-sub" data-noi18n><div class="hz dzh">${esc(zh)}</div>${DOC.py && py ? `<div class="bpy dpy2">${esc(py)}</div>` : ''}${DOC.tr ? `<div class="dvi">${esc(vi)}</div>` : ''}
  ${ws.length ? `<div class="dkws">${ws.map(([w, p, v]) => `<button class="dkw" data-a="docSay" data-z="${esc(w)}"><b class="hz">${esc(w)}</b><small>${esc(p)} · ${esc(v)}</small></button>`).join('')}</div>` : ''}</div>
  <div class="stg-ctl"><button class="btn sm" data-a="docStep" data-k="-1" aria-label="Cảnh trước">⏮</button>${DOC.play ? `<button class="btn pri" data-a="docPause">⏸ Tạm dừng</button>` : `<button class="btn pri" data-a="docPlay">▶ ${DOC.i >= D.s.length - 1 ? 'Xem lại' : 'Phát'}</button>`}<button class="btn sm" data-a="docStep" data-k="1" aria-label="Cảnh sau">⏭</button>
  <span class="doc-dots">${D.s.map((_, i) => `<i class="${i === DOC.i ? 'on' : i < DOC.i ? 'past' : ''}"></i>`).join('')}</span>
  <button class="btn sm ${DOC.py ? 'on' : ''}" data-a="docTg" data-k="py">Pinyin</button><button class="btn sm ${DOC.tr ? 'on' : ''}" data-a="docTg" data-k="tr">Bản dịch</button>${canSpeak() ? `<button class="btn sm ${DOC.sound ? 'on' : ''}" data-a="docTg" data-k="sound">${DOC.sound ? 'Có thuyết minh' : 'Tắt tiếng'}</button>` : ''}</div>
  <div class="muted small doc-note">Thuyết minh tiếng Trung, có pinyin và bản dịch. Phần lịch sử là kiến thức phổ thông; phần «故事 · trong truyện» là hư cấu.</div></div>`;
}
function paintDoc() { let el = $('#docstage'); if (!DOC.tid) { if (el) el.remove(); return; } if (!el) { el = document.createElement('div'); el.id = 'docstage'; el.className = 'stg'; document.body.appendChild(el); } el.innerHTML = docHTML(); }
function sayZh(text, rateK = 1) {
  return new Promise(res => { const rate = (S.settings.rate || 0.9) * rateK, fall = () => setTimeout(res, 1500 + text.length * 300);
    if (!DOC.sound || !canSpeak()) return fall();
    let done = false; const fin = () => { if (!done) { done = true; res(); } };
    if (TTS) { TTS.speak([{ text, voice: 'airy', language: 'zh-CN', rate }]).then(fin, fin); setTimeout(fin, 4000 + text.length * 500); return; }
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'zh-CN'; const zv = typeof zhVoice === 'function' && zhVoice(); if (zv) u.voice = zv; u.rate = rate; u.onend = fin; u.onerror = fin; speechSynthesis.speak(u); setTimeout(fin, 4000 + text.length * 500); } catch (e) { fall(); } });
}
async function docRun() {
  const tok = ++DOC.tok, D = docData(DOC.tid);
  while (DOC.play && tok === DOC.tok) {
    paintDoc(); await sayZh(D.s[DOC.i][3]); if (tok !== DOC.tok) return; await new Promise(r => setTimeout(r, 800)); if (tok !== DOC.tok) return;
    if (DOC.i >= D.s.length - 1) { DOC.play = false; paintDoc(); break; } DOC.i++;
  }
}
Object.assign(A, {
  docBio: () => { if (typeof stopPlay === 'function') stopPlay(); if (STG.tid) A.animClose(); DOC.tid = 'bio'; DOC.i = 0; DOC.play = false; paintDoc(); return false; },
  docOpen: () => { if (typeof stopPlay === 'function') stopPlay(); A.animClose && STG.tid && A.animClose(); DOC.tid = S.cur.text; DOC.i = 0; DOC.play = false; paintDoc(); return false; },
  docClose: () => { DOC.tok++; DOC.play = false; DOC.tid = null; stopSpeech(); paintDoc(); return false; },
  docPlay: () => { const D = docData(DOC.tid); if (DOC.i >= D.s.length - 1) DOC.i = 0; DOC.play = true; docRun(); return false; },
  docPause: () => { DOC.play = false; DOC.tok++; stopSpeech(); paintDoc(); return false; },
  docStep: d => { const D = docData(DOC.tid); DOC.play = false; DOC.tok++; stopSpeech(); DOC.i = Math.max(0, Math.min(D.s.length - 1, DOC.i + +d.k)); paintDoc(); return false; },
  docTg: d => { DOC[d.k] = !DOC[d.k]; if (d.k === 'sound' && !DOC.sound) stopSpeech(); paintDoc(); return false; },
  docSay: d => { const was = DOC.sound; DOC.sound = true; sayZh(d.z, .9); DOC.sound = was; return false; }
});
document.addEventListener('keydown', e => { if (!DOC.tid) return; if (e.key === 'Escape') A.docClose(); else if (e.key === 'ArrowRight') A.docStep({ k: 1 }); else if (e.key === 'ArrowLeft') A.docStep({ k: -1 }); });
const _decorate0 = decorate;
decorate = function (root) {
  _decorate0(root);
  if (!root || !root.querySelector || route !== 'bai-doc') return;
  const T0 = TEXTS[S.cur.text], ab0 = root.querySelector('[data-a="animOpen"]');
  if (ab0 && T0 && (T0.past || S.cur.text === '1.1.a') && !ab0.parentElement.querySelector('[data-a="docBio"]')) ab0.parentElement.insertAdjacentHTML('beforeend', `<button class="btn anim-btn bio-btn" data-a="docBio">🐱 Tiểu sử Anahita</button>`);
  if (!DOCS[S.cur.text]) return;
  const ab = root.querySelector('[data-a="animOpen"]');
  if (ab && !ab.parentElement.querySelector('[data-a="docOpen"]')) { ab.textContent = '🎬 Video 1 · Hội thoại'; ab.insertAdjacentHTML('afterend', `<button class="btn pri anim-btn doc-btn" data-a="docOpen">📜 Video 2 · Thuyết minh lịch sử</button>`); }
};

/* Tiểu Quất không thể vừa là mèo vừa là người trên cùng một cảnh */
const _presentAt0 = presentAt;
presentAt = function (T, i) {
  const P = _presentAt0(T, i); if (!(P.has('小橘') && P.has('少女小橘'))) return P;
  const k = Math.max(i, 0); let keep = null;
  for (let j = k; j >= 0 && !keep; j--) if (T.L[j].sp === '小橘' || T.L[j].sp === '少女小橘') keep = T.L[j].sp;
  if (!keep) keep = T.L.slice(k).find(z => z.sp === '小橘' || z.sp === '少女小橘').sp;
  P.delete(keep === '小橘' ? '少女小橘' : '小橘'); return P;
};
