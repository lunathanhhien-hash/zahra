/* series.js (v30): chọn bộ truyện để học.
   Bộ 1 《小橘的千年日常》 Nhật ký nghìn năm của Tiểu Quất: phim bộ 48 tập (id «bài.a») + 44 tập Hồi ức Anahita (3.18.2NN).
   Bộ 2 《地府说我阳寿未尽》 Địa phủ nói tôi chưa hết tuổi thọ: 33 tập huyền nghi, HSK 2 Bài 1 → HSK 3 Bài 18 (id «bài.3NN»).
   Hai bộ độc lập. Ngoại truyện quán Mèo Cam (mỗi 课文 một truyện) và bài của sách vẫn hiện ở cả hai bộ. */
const SERIES = [
  { id: 1, zh: '小橘的千年日常', vi: 'Nhật ký nghìn năm của Tiểu Quất', en: 'Xiao Ju’s Thousand-Year Diary', fa: 'روزنوشت هزارسالهٔ شیائوجو', ic: '🐱', genre: 'Đời thường · hài hước · lịch sử', range: 'HSK 1 → HSK 4 · 68 tập + 44 tập Hồi ức Anahita', desc: 'Quán cà phê mèo ở Bắc Kinh, mèo tiên Tiểu Quất và bạn bè; các tập hồi ức đưa bạn qua 2.500 năm lịch sử Ba Tư và Con đường tơ lụa.', first: '1.1.a' },
  { id: 2, zh: '地府说我阳寿未尽', vi: 'Địa phủ nói tôi chưa hết tuổi thọ', en: 'The Underworld Says My Time Isn’t Up', fa: 'جهان مردگان می‌گوید عمرم به سر نیامده', ic: '🏮', genre: 'Huyền nghi · linh dị · trinh thám', range: 'HSK 2 → HSK 4 · 53 tập (Phần 1: 33 · Phần 2: 20)', desc: 'Một cuộc gọi lúc nửa đêm báo Tiểu Quất đã chết 2.500 năm trước. Bảy vụ án lạ ở Địa phủ, và càng điều tra, cô càng thấy chính mình mới là bí mật đáng sợ nhất.', first: '2.1.301' }
];
Object.assign(I18N_D, {
  'Chọn bộ truyện': ['Choose a story', 'انتخاب داستان'], 'Bộ truyện': ['Story series', 'مجموعهٔ داستان'], 'Đang học': ['Studying', 'در حال یادگیری'], 'Học bộ này': ['Study this one', 'یادگیری این مجموعه'], 'Bắt đầu từ tập 1': ['Start from episode 1', 'شروع از قسمت ۱'],
  'Nhật ký nghìn năm của Tiểu Quất': ['Xiao Ju’s Thousand-Year Diary', 'روزنوشت هزارسالهٔ شیائوجو'], 'Địa phủ nói tôi chưa hết tuổi thọ': ['The Underworld Says My Time Isn’t Up', 'جهان مردگان می‌گوید عمرم به سر نیامده'],
  'Đời thường · hài hước · lịch sử': ['Slice of life · comedy · history', 'زندگی روزمره · طنز · تاریخ'], 'Huyền nghi · linh dị · trinh thám': ['Mystery · supernatural · detective', 'معمایی · فراطبیعی · کارآگاهی'],
  'HSK 1 → HSK 4 · 68 tập + 44 tập Hồi ức Anahita': ['HSK 1 → HSK 4 · 68 episodes + 44 Anahita’s Memories', 'HSK 1 → HSK 4 · ۶۸ قسمت + ۴۴ خاطرات آناهیتا'], 'HSK 2 → HSK 4 · 53 tập (Phần 1: 33 · Phần 2: 20)': ['HSK 2 → HSK 4 · Part 1 (33 episodes) + Part 2', 'HSK 2 → HSK 4 · بخش ۱ (۳۳ قسمت) + بخش ۲'],
  'Quán cà phê mèo ở Bắc Kinh, mèo tiên Tiểu Quất và bạn bè; các tập hồi ức đưa bạn qua 2.500 năm lịch sử Ba Tư và Con đường tơ lụa.': ['A cat café in Beijing, the fairy cat Xiao Ju and friends; the memory episodes take you through 2,500 years of Persian and Silk Road history.', 'کافه‌گربه‌ای در پکن، گربهٔ جاودانه شیائوجو و دوستانش؛ قسمت‌های خاطره شما را از ۲۵۰۰ سال تاریخ ایران و جادهٔ ابریشم عبور می‌دهند.'],
  'Một cuộc gọi lúc nửa đêm báo Tiểu Quất đã chết 2.500 năm trước. Bảy vụ án lạ ở Địa phủ, và càng điều tra, cô càng thấy chính mình mới là bí mật đáng sợ nhất.': ['A midnight call says Xiao Ju died 2,500 years ago. Seven strange cases in the Underworld — and the more she investigates, the more she finds that she herself is the most frightening secret.', 'تماسی نیمه‌شب می‌گوید شیائوجو ۲۵۰۰ سال پیش مرده است. هفت پروندهٔ عجیب در جهان مردگان؛ و هرچه بیشتر می‌کاود، بیشتر می‌فهمد که ترسناک‌ترین راز خود اوست.'],
  'Hai bộ độc lập với nhau. Đổi bộ sẽ đổi cả tập phim chính và ngoại truyện của mỗi bài; bài của sách và tiến độ học vẫn giữ nguyên. Bộ 2 bắt đầu từ HSK 2, nên khi học Bộ 2 phần HSK 1 được ẩn.': ['The two series are independent. Switching changes both the main episode and the side stories of each lesson; book lessons and your progress stay the same. Series 2 starts at HSK 2, so HSK 1 is hidden while studying Series 2.', 'دو مجموعه مستقل‌اند. تغییر مجموعه هم قسمت اصلی و هم داستان‌های کناری هر درس را عوض می‌کند؛ درس‌های کتاب و پیشرفت شما همان می‌ماند. مجموعهٔ ۲ از HSK 2 آغاز می‌شود، پس هنگام خواندن مجموعهٔ ۲، HSK 1 پنهان است.'],
  'Bộ 2 bắt đầu từ HSK 2 · Bài 1. Ở HSK 1, bài này chỉ có ngoại truyện quán Mèo Cam.': ['Series 2 starts at HSK 2 · Lesson 1. At HSK 1, this lesson only has the café side stories.', 'مجموعهٔ ۲ از HSK 2 · درس ۱ آغاز می‌شود. در HSK 1 این درس فقط داستان‌های کافه را دارد.'],
  'Tới tập 1 của Bộ 2': ['Go to episode 1 of Series 2', 'رفتن به قسمت ۱ مجموعهٔ ۲'], 'Đổi bộ truyện': ['Change series', 'تغییر مجموعه']
});
I18N_F.unshift(
  [/Bộ 1 «小橘的千年日常» · AI viết/g, 'Series 1 «小橘的千年日常» · AI-written', 'مجموعهٔ ۱ «小橘的千年日常» · نوشتهٔ هوش مصنوعی'],
  [/Bộ 2 «地府说我阳寿未尽» · AI viết/g, 'Series 2 «地府说我阳寿未尽» · AI-written', 'مجموعهٔ ۲ «地府说我阳寿未尽» · نوشتهٔ هوش مصنوعی'],
  [/Hồi ức Anahita · Bộ 1 · AI viết/g, 'Anahita’s Memories · Series 1 · AI-written', 'خاطرات آناهیتا · مجموعهٔ ۱ · نوشتهٔ هوش مصنوعی'],
  [/Bộ 1 «Nhật ký nghìn năm của Tiểu Quất» \(AI viết\)/g, 'Series 1 “Xiao Ju’s Thousand-Year Diary” (AI-written)', 'مجموعهٔ ۱ «روزنوشت هزارسالهٔ شیائوجو» (نوشتهٔ هوش مصنوعی)'],
  [/Tập (\d+) · Bộ 2 «Địa phủ nói tôi chưa hết tuổi thọ»/g, 'Episode $1 · Series 2 “The Underworld Says My Time Isn’t Up”', 'قسمت $1 · مجموعهٔ ۲ «جهان مردگان می‌گوید عمرم به سر نیامده»'],
  [/Địa phủ (\d+) · /g, 'Underworld $1 · ', 'جهان مردگان $1 · ']
);
/* ---- lọc danh sách bài theo bộ ---- */
const SER_ORDER = [...TEXT_ORDER], SER_LES = {};
Object.values(LESSONS).forEach(L => SER_LES[L.id] = [...L.texts]);
function serOf(tid) { const T = TEXTS[tid]; if (!T || !T.ai) return 0; if (T.s2) return 2; if (T.past || !T.side) return 1; return 0; }
function serCur() { return S.settings.series === 2 ? 2 : 1; }
function serVisible(tid) { const s = serOf(tid); if (serCur() === 2 && TEXTS[tid] && String(TEXTS[tid].lesson)[0] === '1') return false; return !s || s === serCur(); }
/* Bộ 2 không có HSK 1 → ẩn HSK 1 khỏi lộ trình, đọc, luyện tập, từ vựng, ngữ pháp */
const SER_LV_ALL = [...LEVELS], SER_EX_ALL = [...EX_LESSONS];
const serNo1 = () => serCur() === 2;
function serHide1() {
  const h = serNo1();
  LEVELS.splice(0, LEVELS.length, ...SER_LV_ALL.filter(l => !h || l.id !== '1'));
  EX_LESSONS = SER_EX_ALL.filter(id => !h || id[0] !== '1');
  if (!h) return;
  if (S.settings.level === '1' || S.settings.level === 1) S.settings.level = '2';
  if (S.cur && S.cur.lesson && String(S.cur.lesson)[0] === '1') S.cur.lesson = '2.1';
  if (S.cur && S.cur.text && TEXTS[S.cur.text] && String(TEXTS[S.cur.text].lesson)[0] === '1') { S.cur.text = '2.1.301'; S.cur.lesson = '2.1'; }
  if (typeof U !== 'undefined') { if (U.vocab && U.vocab.level === '1') { U.vocab.level = ''; U.vocab.lesson = ''; } if (U.vocab && U.vocab.lesson && U.vocab.lesson[0] === '1') U.vocab.lesson = ''; if (U.gram && U.gram.level === '1') U.gram.level = ''; if (U.wr && U.wr.scope && String(U.wr.scope)[0] === '1') U.wr.scope = ''; }
}
(function serVF() { const vf = vocabFiltered; vocabFiltered = () => { const l = vf(); return serNo1() ? l.filter(v => v.level !== '1') : l; }; })();
const SER_OPT1 = '<option value="1" >HSK 1</option>';
function serApply() {
  if (typeof serSwap === 'function') serSwap();
  serHide1();
  const keep = SER_ORDER.filter(serVisible); TEXT_ORDER.splice(0, TEXT_ORDER.length, ...keep);
  Object.entries(SER_LES).forEach(([id, all]) => { const L = LESSONS[id]; L.texts.splice(0, L.texts.length, ...all.filter(serVisible)); });
  if (S.cur && S.cur.text && TEXTS[S.cur.text] && !serVisible(S.cur.text)) {
    const T = TEXTS[S.cur.text], L = LESSONS[T.lesson], alt = L && L.texts.find(t => serOf(t) === serCur()) || L && L.texts[0];
    if (alt) S.cur.text = alt;
  }
}
/* ---- thẻ chọn bộ ---- */
(function serStyle() { const st = document.createElement('style'); st.textContent = `
.sergrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:10px}
.sercard{display:grid;gap:6px;align-content:start;text-align:start;padding:14px 16px;border-radius:18px;border:2px solid var(--line,#eadbe5);background:var(--card,#fff);color:inherit;font:inherit;cursor:pointer;position:relative}
.sercard.on{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft,rgba(226,73,138,.2))}
.sercard .sz{font-family:'Noto Serif SC','ZCOOL XiaoWei',serif;font-size:21px;font-weight:700;line-height:1.2}
.sercard .sv{font-weight:800}.sercard .sg{font-size:12px;color:var(--accent);font-weight:800}.sercard .sr{font-size:12px;color:var(--muted)}.sercard p{margin:0;font-size:13px;line-height:1.45;color:var(--muted)}
.sercard .sic{position:absolute;inset-inline-end:12px;top:10px;font-size:26px}.sercard .now{justify-self:start;font-size:11px;font-weight:800;color:#fff;background:var(--accent);border-radius:999px;padding:2px 10px}
.sercard.s2{background:linear-gradient(160deg,#2a1f33,#3c2236 70%,#5a1e2a);color:#f6e9ef;border-color:#5a3a4f}.sercard.s2 p,.sercard.s2 .sr{color:#d9c3cf}.sercard.s2 .sg{color:#ff9aa8}.sercard.s2.on{border-color:#ff6b81;box-shadow:0 0 0 3px rgba(255,107,129,.3)}
.serbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 12px;border-radius:14px;background:var(--accent-soft,#fde8f1);margin:0 0 12px}.serbar .sz{font-family:'Noto Serif SC',serif;font-weight:700}
.sernote{padding:10px 14px;border-radius:14px;border:1px dashed var(--accent);margin:0 0 12px}
@media (max-width:640px){.sergrid{grid-template-columns:minmax(0,1fr)}}`; document.head.appendChild(st); })();
function serCard(compact) {
  const cur = serCur();
  return `<div class="card mb"><h3>Chọn bộ truyện</h3><p class="muted small">Hai bộ độc lập với nhau. Đổi bộ sẽ đổi cả tập phim chính và ngoại truyện của mỗi bài; bài của sách và tiến độ học vẫn giữ nguyên. Bộ 2 bắt đầu từ HSK 2, nên khi học Bộ 2 phần HSK 1 được ẩn.</p><div class="sergrid">${SERIES.map(s => `<button class="sercard s${s.id} ${cur === s.id ? 'on' : ''}" data-a="setSeries" data-s="${s.id}" aria-pressed="${cur === s.id}"><span class="sic" aria-hidden="true">${s.ic}</span><span class="sz" data-noi18n>${s.zh}</span><span class="sv">${s.vi}</span><span class="sg">${s.genre}</span><span class="sr">${s.range}</span>${compact ? '' : `<p>${s.desc}</p>`}${cur === s.id ? '<span class="now">Đang học</span>' : ''}</button>`).join('')}</div></div>`;
}
function serBar() { const s = SERIES[serCur() - 1]; return `<div class="serbar"><span aria-hidden="true">${s.ic}</span><span class="muted small">Bộ truyện</span><span class="sz" data-noi18n>${s.zh}</span><span class="small">${s.vi}</span><button class="btn sm" data-a="go" data-r="cai-dat" style="margin-inline-start:auto">Đổi bộ truyện</button></div>`; }
(function serHook() {
  const wrap = (rid, f) => { const r = ROUTES.find(x => x[0] === rid); if (r) { const g = r[3]; r[3] = (...a) => f(g(...a)); } };
  const afterH1 = (h, add) => { const i = h.indexOf('</h1>'); return i < 0 ? add + h : h.slice(0, i + 5) + add + h.slice(i + 5); };
  wrap('cai-dat', h => afterH1(h, serCard(false)));
  const drop1 = h => serNo1() ? h.split(SER_OPT1).join('') : h;
  wrap('tu-vung', h => drop1(h));
  const rg = ROUTES.find(x => x[0] === 'ngu-phap'); if (rg) { const g = rg[3]; rg[3] = (...a) => { if (!serNo1()) return g(...a); const all = [...GLIST]; GLIST.splice(0, GLIST.length, ...all.filter(x => String(x.lesson)[0] !== '1')); try { return drop1(g(...a)); } finally { GLIST.splice(0, GLIST.length, ...all); } }; }
  wrap('lo-trinh', h => afterH1(h, serCard(true)));
  wrap('bai-doc', h => { const T = TEXTS[S.cur.text]; let add = serBar(); if (serCur() === 2 && T && T.lesson && T.lesson[0] === '1') add += `<div class="sernote">Bộ 2 bắt đầu từ HSK 2 · Bài 1. Ở HSK 1, bài này chỉ có ngoại truyện quán Mèo Cam. <button class="btn sm pri" data-a="serFirst">Tới tập 1 của Bộ 2</button></div>`; return add + h; });
})();
A.setSeries = d => { const n = +d.s === 2 ? 2 : 1, changed = n !== serCur(); S.settings.series = n; serApply();
  if (changed) { const T = TEXTS[S.cur.text]; if (!T || !serVisible(S.cur.text) || (n === 2 && T.lesson[0] === '1') || (n === 1 && T.s2)) S.cur.text = SERIES[n - 1].first; if (TEXTS[S.cur.text]) S.cur.lesson = TEXTS[S.cur.text].lesson; typeof toast === 'function' && toast((n === 2 ? '🏮 ' : '🐱 ') + SERIES[n - 1].vi); }
  save(); };
A.serFirst = () => { S.cur.text = '2.1.301'; S.cur.lesson = '2.1'; save(); go('bai-doc'); return false; };
/* ---- nhân vật Bộ 2 ---- */
Object.assign(CAST, {
  '电话里的人': { vi: 'Giọng trong điện thoại', en: 'Voice on the phone', fa: 'صدای پشت تلفن', bg: '#2b2633', skin: '#d8d4e0', hair: '#1b1420', st: 'short', shirt: '#1b1420', pants: '#1b1420' },
  '穿黑衣服的人': { vi: 'Người áo đen', en: 'Man in black', fa: 'مرد سیاه‌پوش', bg: '#2b2633', skin: '#e6e3ee', hair: '#1b1420', st: 'short', acc: ['hanhat'], shirt: '#1b1420', robe: 1, sash: '#5a1e2a', pants: '#1b1420' },
  '谢无常': { vi: 'Tạ Vô Thường', en: 'Xie Wuchang', fa: 'شیه ووچانگ', bg: '#e9e6f0', skin: '#f1ece8', hair: '#1b1420', st: 'long', acc: ['hanhat'], shirt: '#f4f1ea', robe: 1, sash: '#1b1420', pants: '#1b1420' },
  '阎王': { vi: 'Diêm Vương', en: 'King Yama', fa: 'یاما', bg: '#f6dcd8', skin: '#e2b896', hair: '#1b1420', st: 'short', acc: ['hanhat', 'beard'], shirt: '#a8241f', robe: 1, sash: '#e8b84a', pants: '#5a1e2a' },
  '没有名字的人': { vi: 'Người không tên', en: 'The nameless man', fa: 'مرد بی‌نام', bg: '#e6e8ec', skin: '#e9e4df', hair: '#6b6466', st: 'swept', shirt: '#9aa3ad', pants: '#6b7480' },
  '城里的人': { vi: 'Người trong thành', en: 'City dweller', fa: 'شهرنشین', bg: '#e6e8ec', skin: '#e9e4df', hair: '#3a3440', st: 'short', shirt: '#8a93a0', pants: '#5a6270' },
  '小橘的影子': { vi: 'Bóng của Tiểu Quất', en: 'Xiao Ju’s shadow', fa: 'سایهٔ شیائوجو', bg: '#d6d2dc', cat2: ['#4a4352', '#2b2633'] },
  '白离': { vi: 'Bạch Ly', en: 'Bai Li', fa: 'بای‌لی', bg: '#f2f0f6', skin: '#fbf3ee', hair: '#f4f4f8', st: 'long', hairLong: 1, eye: '#5aa0d8', acc: ['oears'], otail: 1, shirt: '#cfd8e8', skirt: 1, sash: '#8aa0c8' },
  '新娘': { vi: 'Cô dâu', en: 'The bride', fa: 'عروس', bg: '#fbe2e0', skin: '#f6dccb', hair: '#1b1420', st: 'long', hairLong: 1, acc: ['earring'], shirt: '#c8241f', skirt: 1, sash: '#e8b84a' },
  '新郎': { vi: 'Chú rể', en: 'The groom', fa: 'داماد', bg: '#fbe2e0', skin: '#ecd2bd', hair: '#1b1420', st: 'short', acc: ['hanhat'], shirt: '#a8241f', robe: 1, sash: '#e8b84a', pants: '#1b1420' },
  '开车的人': { vi: 'Người lái tàu', en: 'Train driver', fa: 'راننده قطار', bg: '#e6e8ec', skin: '#e2d8d0', hair: '#3a3440', st: 'short', acc: ['cap:#2b2633'], shirt: '#3a4a6a', pants: '#2b2633' },
  '小孩儿': { vi: 'Đứa trẻ', en: 'Child', fa: 'کودک', bg: '#fff1d6', skin: '#f6dccb', hair: '#1b1420', st: 'bun', shirt: '#9fd08a', pants: '#5a8a6a', kid: 1 },
  '屏风后的声音': { vi: 'Giọng sau bình phong', en: 'Voice behind the screen', fa: 'صدای پشت پرده', bg: '#2b2633', cat2: ['#2b2230', '#1b1420'] },
  '另一个小橘': { vi: 'Tiểu Quất kia', en: 'The other Xiao Ju', fa: 'شیائوجوی دیگر', bg: '#3c2236', cat2: ['#d9782a', '#8a3a1a'] },
  '镜子里的猫': { vi: 'Con mèo trong gương', en: 'The cat in the mirror', fa: 'گربهٔ درون آینه', bg: '#2a2f3c', cat2: ['#c98a4a', '#7a4a2a'] }
});
if (!CAST['客人']) CAST['客人'] = { vi: 'Khách', en: 'Customer', fa: 'مشتری', bg: '#fff0e0', skin: '#f6dccb', hair: '#3a2a20', st: 'short', shirt: '#7fb0d8', pants: '#3a4a6a' };
Object.values(CAST).forEach(c => { if (!c.cat && !c.fox && !c.cat2 && !Array.isArray(c.acc)) c.acc = []; });
Object.values(CAST).forEach(c => { if (c.vi && typeof TRM !== 'undefined' && !TRM.has(c.vi)) TRM.set(c.vi, [c.en, c.fa]); });
/* ---- cảnh Địa phủ ---- */
const LANT = (xs, y) => xs.map(x => `<g transform="translate(${x} ${y})"><path d="M0 -26V-12" stroke="#2b2230" stroke-width="2"/><ellipse cx="0" cy="0" rx="14" ry="17" fill="#d6332a"/><ellipse cx="0" cy="0" rx="8" ry="15" fill="#f0573e" opacity=".7"/><rect x="-6" y="15" width="12" height="4" fill="#e8b84a"/><circle cx="0" cy="0" r="30" fill="#ff6b4a" opacity=".12"/></g>`).join('');
Object.assign(PAST_SCENES, {
  hellhall: o => `<rect width="800" height="450" fill="#2a1820"/><rect y="320" width="800" height="130" fill="#3c2028"/>${[90, 250, 550, 710].map(x => `<rect x="${x - 18}" y="40" width="36" height="290" fill="#7a1e22" ${o}/>`).join('')}<path d="M0 40H800" stroke="#e8b84a" stroke-width="6"/>
<rect x="330" y="150" width="140" height="150" rx="8" fill="#a8241f" ${o}/><rect x="300" y="290" width="200" height="30" fill="#5a1e2a" ${o}/><text x="400" y="120" text-anchor="middle" font-size="40" fill="#e8b84a" font-family="'Ma Shan Zheng',serif">阎罗殿</text>${LANT([170, 630], 90)}`,
  hellstreet: o => `<rect width="800" height="450" fill="#232030"/><circle cx="640" cy="80" r="34" fill="#c9c3d8" opacity=".5"/>${[[20, 160], [200, 130], [420, 150], [620, 120]].map(([x, h]) => `<rect x="${x}" y="${330 - h}" width="170" height="${h}" fill="#3a3448" ${o}/><path d="M${x - 10} ${330 - h}L${x + 85} ${300 - h}L${x + 180} ${330 - h}Z" fill="#2b2633" ${o}/><rect x="${x + 60}" y="${280}" width="44" height="50" fill="#1b1420"/>`).join('')}<rect y="330" width="800" height="120" fill="#4a4458"/>${LANT([110, 310, 510, 710], 230)}<path d="M0 400Q200 380 400 400T800 400" stroke="#8a84a0" stroke-width="2" fill="none" opacity=".5"/>`,
  prison: o => `<rect width="800" height="450" fill="#1f1d28"/><rect y="340" width="800" height="110" fill="#2b2836"/>${Array.from({ length: 13 }, (_, i) => `<rect x="${120 + i * 44}" y="70" width="10" height="270" fill="#5a5466" ${o}/>`).join('')}<rect x="110" y="60" width="580" height="16" fill="#5a5466" ${o}/><circle cx="400" cy="40" r="16" fill="#fff6c9"/><path d="M400 56L330 340H470Z" fill="#fff6c9" opacity=".12"/>`,
  redhouse: o => `<rect width="800" height="450" fill="#1c1420"/><circle cx="120" cy="80" r="30" fill="#f5e6c8" opacity=".6"/><rect x="200" y="150" width="400" height="200" fill="#a8241f" ${o}/><path d="M180 150L400 80L620 150Z" fill="#5a1e2a" ${o}/><rect x="355" y="230" width="90" height="120" fill="#e8b84a" ${o}/><text x="400" y="210" text-anchor="middle" font-size="46" fill="#e8b84a" font-family="'Ma Shan Zheng',serif">囍</text>${LANT([240, 560], 180)}<rect y="350" width="800" height="100" fill="#2b1a22"/>`,
  subway: o => `<rect width="800" height="450" fill="#1d1f2a"/><rect x="0" y="80" width="800" height="250" fill="#3a3f52" ${o}/>${[40, 230, 420, 610].map(x => `<rect x="${x}" y="110" width="150" height="90" rx="10" fill="#151722" ${o}/><rect x="${x + 10}" y="118" width="130" height="74" rx="6" fill="#2a3a5a" opacity=".6"/>`).join('')}<rect y="330" width="800" height="120" fill="#2b2d3a"/><path d="M0 230H800" stroke="#e8b84a" stroke-width="4"/><text x="760" y="70" text-anchor="end" font-size="28" fill="#ff6b81" font-family="'Ma Shan Zheng',serif">零号线</text>`,
  village: o => `<rect width="800" height="450" fill="#2b2a36"/><circle cx="660" cy="90" r="36" fill="#d8d2c8" opacity=".55"/><rect y="320" width="800" height="130" fill="#3c3a46"/>${[[80, 200], [300, 220], [540, 190]].map(([x, y]) => `<rect x="${x}" y="${y}" width="150" height="${320 - y}" fill="#5a5466" ${o}/><path d="M${x - 15} ${y}L${x + 75} ${y - 60}L${x + 165} ${y}Z" fill="#3a3448" ${o}/><rect x="${x + 55}" y="${y + 50}" width="40" height="40" fill="#e8c36a" opacity=".55"/>`).join('')}<path d="M0 360Q400 340 800 360" stroke="#6b667a" stroke-width="3" fill="none"/>`,
  hellgate: o => `<rect width="800" height="450" fill="#1b1622"/><rect y="340" width="800" height="110" fill="#2b2230"/><rect x="250" y="80" width="300" height="260" fill="#3a2a30" ${o}/><path d="M300 340V170Q400 90 500 170V340Z" fill="#0f0c14" ${o}/><text x="400" y="70" text-anchor="middle" font-size="34" fill="#e8b84a" font-family="'Ma Shan Zheng',serif">第十三门</text>${LANT([200, 600], 140)}`,
  styx: o => `<rect width="800" height="450" fill="#1e1a2a"/><circle cx="150" cy="80" r="28" fill="#f5e6c8" opacity=".55"/><rect y="250" width="800" height="200" fill="#3a2a4a"/><g class="wave">${[0, 1, 2, 3].map(i => `<path d="M${i * 220 + 20} 320q30 -10 60 0t60 0" stroke="#8a6aa0" stroke-width="3" fill="none"/>`).join('')}</g>${[120, 300, 520, 680].map((x, i) => `<g transform="translate(${x} ${290 + (i % 2) * 40})"><path d="M-12 0Q0 -22 12 0Z" fill="#d6332a"/><circle cx="0" cy="-6" r="4" fill="#ffd54a"/></g>`).join('')}<rect y="230" width="800" height="24" fill="#2b2230"/>`,
  mirror: o => `<rect width="800" height="450" fill="#12101a"/><ellipse cx="400" cy="420" rx="300" ry="30" fill="#221e2c"/><rect x="290" y="40" width="220" height="330" rx="110" fill="#8a6a3a" ${o}/><rect x="308" y="58" width="184" height="294" rx="92" fill="#3a4a6a"/><rect x="308" y="58" width="184" height="294" rx="92" fill="#9ab8e0" opacity=".25"/><path d="M340 100L380 80" stroke="#fff" stroke-width="5" opacity=".4" stroke-linecap="round"/>`,
  cafenight: o => `<rect width="800" height="450" fill="#2a2238"/><rect x="60" y="60" width="200" height="150" rx="10" fill="#1b1730" ${o}/><circle cx="200" cy="110" r="24" fill="#fff6c9" opacity=".8"/><rect y="320" width="800" height="130" fill="#3a2f48"/><rect x="420" y="250" width="300" height="70" fill="#5a4630" ${o}/><rect x="560" y="200" width="60" height="50" rx="8" fill="#1b1420" ${o}/><rect x="572" y="210" width="36" height="24" fill="#7fe0c8" opacity=".8"/>`
});
Object.assign(PLACE_NAME, {
  hellhall: ['🏮', '阎罗殿', 'Điện Diêm Vương', "King Yama's hall", 'تالار یاما'], hellstreet: ['🏮', '地府', 'Phố Địa phủ', 'Underworld street', 'کوچهٔ جهان مردگان'], prison: ['⛓️', '地府最下面', 'Nhà giam tầng dưới', 'The lowest prison', 'زندان ژرف'],
  redhouse: ['🏮', '红房子', 'Ngôi nhà đỏ', 'The red house', 'خانهٔ سرخ'], subway: ['🚇', '零号线', 'Tàu số 0', 'Train Number Zero', 'قطار شمارهٔ صفر'], village: ['🏚️', '没有长大的村子', 'Ngôi làng', 'The village', 'روستا'],
  hellgate: ['🚪', '第十三门', 'Cổng thứ mười ba', 'The thirteenth gate', 'دروازهٔ سیزدهم'], styx: ['🌊', '忘川', 'Sông Vong Xuyên', 'River of Forgetting', 'رود فراموشی'], mirror: ['🪞', '镜子', 'Tấm gương cổ', 'The ancient mirror', 'آینهٔ کهن'], cafenight: ['☕', '咖啡馆', 'Quán cà phê lúc nửa đêm', 'The café at midnight', 'کافه در نیمه‌شب']
});
const S2_SCENE = { 301: 'cafenight', 302: 'cafe', 303: 'hellhall', 304: 'hellhall', 305: 'hellstreet', 306: 'hellstreet', 307: 'hellstreet', 308: 'hellstreet', 309: 'prison', 310: 'redhouse', 311: 'redhouse', 312: 'subway', 313: 'subway', 314: 'hellhall', 315: 'hellgate',
  316: 'village', 317: 'prison', 318: 'prison', 319: 'hellgate', 320: 'hellgate', 321: 'styx', 322: 'hellhall', 323: 'hellhall', 324: 'hellhall', 325: 'hellstreet', 326: 'hellstreet', 327: 'styx', 328: 'hellhall', 329: 'mirror', 330: 'mirror', 331: 'mirror', 332: 'hellhall', 333: 'hellhall', 334: 'hellhall', 335: 'hellstreet', 336: 'hellhall', 337: 'subway', 338: 'hellstreet', 339: 'hellstreet', 340: 'hellstreet', 341: 'hellstreet', 342: 'hellstreet', 343: 'styx', 344: 'hellstreet', 345: 'hellhall', 346: 'styx', 347: 'hellstreet', 348: 'hellstreet', 349: 'hellstreet', 350: 'styx', 351: 'hellhall', 352: 'styx', 353: 'hellstreet' };
const _sceneAtS = sceneAt;
sceneAt = function (T, ttl, i) {
  if (!T || !T.s2) return _sceneAtS(T, ttl, i);
  if (T.n === 333 && i >= 7) return ['cafe', 7];
  return [S2_SCENE[T.n] || 'hellhall', -1];
};
const _sceneKindS = sceneKind;
sceneKind = function (txt) { const t = (txt || '').toLowerCase(); if (/^địa phủ \d+|địa phủ|tạ vô thường/.test(t) && !/quán cà phê/.test(t)) return 'hellhall'; return _sceneKindS(txt); };
I18N_F.unshift([/Bộ 2 «地府说我阳寿未尽 · Địa phủ nói tôi chưa hết tuổi thọ»: Phần 2 «Mã QR về nhà» \(HSK 4\), tiếp nối Phần 1, độc lập với Bộ 1\. Lời thoại chỉ dùng từ đã học tới Bài (\d+)\./g, 'Series 2 «地府说我阳寿未尽 · The Underworld Says My Time Isn’t Up»: Part 2 “The Go-Home Code” (HSK 4), continuing Part 1, independent of Series 1. The dialogue only uses words learned up to Lesson $1.', 'مجموعهٔ ۲ «地府说我阳寿未尽 · جهان مردگان می‌گوید عمرم به سر نیامده»: بخش ۲ «کدِ برگرد خانه» (HSK 4)، ادامهٔ بخش ۱، مستقل از مجموعهٔ ۱. گفت‌وگوها فقط از واژه‌های آموخته‌شده تا درس $1 استفاده می‌کنند.']);
I18N_F.unshift([/Bộ 2 «地府说我阳寿未尽 · Địa phủ nói tôi chưa hết tuổi thọ»: truyện huyền nghi gồm 33 tập \(HSK 2 → HSK 3\), độc lập với Bộ 1\. Lời thoại chỉ dùng từ đã học tới Bài (\d+)\./g, 'Series 2 «地府说我阳寿未尽 · The Underworld Says My Time Isn’t Up»: a 33-episode mystery (HSK 2 → HSK 3), independent of Series 1. The dialogue only uses words learned up to Lesson $1.', 'مجموعهٔ ۲ «地府说我阳寿未尽 · جهان مردگان می‌گوید عمرم به سر نیامده»: داستانی معمایی در ۳۳ قسمت (HSK 2 → HSK 3)، مستقل از مجموعهٔ ۱. گفت‌وگوها فقط از واژه‌های آموخته‌شده تا درس $1 استفاده می‌کنند.']);
I18N_F.push([/ · Bộ 2$/g, " · Series 2", " · مجموعهٔ ۲"]);
/* các tệp nạp sau i18n.js (layout, cloud, series) thêm chữ vào I18N_D: đưa vào bảng dịch đang dùng */
Object.assign(I18N_D, {
  '● Ghi âm & chấm điểm': ['● Record & score', '● ضبط و نمره'], '■ Dừng & chấm điểm': ['■ Stop & score', '■ توقف و نمره'],
  'Máy nghe được:': ['What the machine heard:', 'آنچه دستگاه شنید:'], 'Xuất sắc': ['Excellent', 'عالی'], 'Tốt': ['Good', 'خوب'], 'Khá — luyện thêm vài lần': ['Fair — practise a few more times', 'متوسط — چند بار دیگر تمرین کن'], 'Cần luyện thêm': ['Needs more practice', 'تمرین بیشتر لازم است'],
  'Giọng của bạn:': ['Your voice:', 'صدای شما:'],
  'Cách chấm: điểm dựa trên chữ mà dịch vụ nhận dạng giọng nói viết ra, so với câu gốc từng chữ và theo pinyin (chữ đồng âm vẫn được tính đúng). Đây không phải máy chấm phát âm chuyên dụng: nói nhỏ, ồn hoặc mạng yếu có thể làm điểm thấp hơn thực tế.': ['How it is scored: the score is based on the characters the speech-recognition service writes down, compared with the original sentence character by character and by pinyin (homophones still count as correct). This is not a dedicated pronunciation grader: speaking quietly, noise or a weak connection can make the score lower than it should be.', 'روش نمره‌دهی: نمره بر پایهٔ نویسه‌هایی است که سرویس تشخیص گفتار می‌نویسد و با جملهٔ اصلی، نویسه به نویسه و بر پایهٔ پین‌یین، مقایسه می‌شود (هم‌آواها درست حساب می‌شوند). این یک ارزیاب تخصصی تلفظ نیست: آهسته حرف زدن، سروصدا یا اینترنت ضعیف می‌تواند نمره را کمتر از واقع نشان دهد.'],
});
Object.entries(I18N_D).forEach(([k, v]) => { if (!TRM.has(k)) TRM.set(k, v); });
/* ---- Video 2 · Thuyết minh văn hóa cho Bộ 2 (nội dung ở docs_zh.js) ---- */
Object.entries({
  '2.1.301': 'Địa phủ trong văn hóa Trung Quốc', '2.2.302': 'Quỷ sai đến đón người', '2.3.303': 'Sổ Sinh Tử', '2.4.304': 'Diêm Vương và Thập điện', '2.5.305': 'Ba hồn bảy vía',
  '2.6.306': 'Người Trung Quốc mừng sinh nhật', '2.7.307': 'Ma có bóng không?', '2.8.308': 'Phong Đô «thành phố ma»', '2.9.309': 'Hồ tiên', '2.10.310': 'Đám cưới truyền thống',
  '2.11.311': 'Lương Sơn Bá – Chúc Anh Đài', '2.12.312': 'Đường Hoàng Tuyền và cầu Nại Hà', '2.13.313': 'Canh Mạnh Bà', '2.14.314': 'Phán quan', '2.15.315': 'Cửu vĩ hồ',
  '3.1.316': 'Tết Trung Nguyên', '3.2.317': 'Tiền giấy và vàng mã', '3.3.318': 'Thả đèn hoa đăng', '3.4.319': 'Quỷ Môn Quan', '3.5.320': 'Địa Tạng Bồ Tát',
  '3.6.321': 'Sông Vong Xuyên và hoa bỉ ngạn', '3.7.322': 'Bình phong', '3.8.323': 'Mười tám tầng địa ngục', '3.9.324': 'Lăng Tần Thủy Hoàng và Binh Mã Dũng', '3.10.325': 'Thành Hoàng',
  '3.11.326': 'Bồ Tùng Linh và «Liêu Trai chí dị»', '3.12.327': 'Hắc Bạch Vô Thường', '3.13.328': 'Luân hồi và lục đạo', '3.14.329': 'Nghiệt Kính Đài và gương chiếu yêu', '3.15.330': 'Đá Tam Sinh',
  '3.16.331': 'Trang Chu mộng điệp', '3.17.332': 'Người Trung Quốc và loài mèo', '3.18.333': 'Tôn Ngộ Không đại náo Địa phủ',
  '4.1.334': 'Cao khảo và giấy báo trúng tuyển', '4.2.335': 'Thuê nhà và «hung trạch»', '4.3.336': 'Đất nước quét mã', '4.4.337': 'Tàu điện ngầm và chuyến tàu cuối', '4.5.338': 'Người Trung Quốc mê canh',
  '4.6.339': 'Đi khám bệnh ở Trung Quốc', '4.7.340': 'Công ty công nghệ và «996»', '4.8.341': '«Nằm thẳng» và dưỡng sinh', '4.9.342': 'Gọi hồn', '4.10.343': 'Đông chí và sủi cảo',
  '4.11.344': 'Tôn sư trọng đạo', '4.12.345': 'Chữ Hiếu', '4.13.346': 'Trung thu: trăng và đoàn viên', '4.14.347': 'Chợ ma lúc trời chưa sáng', '4.15.348': 'Tìm việc và «thi công»',
  '4.16.349': 'Tam thập lục kế', '4.17.350': 'Đoan Ngọ và thuyền rồng', '4.18.351': 'Đầu thất: đêm hồn về', '4.19.352': 'Hát ru: bài hát của mẹ', '4.20.353': 'Hàng Châu, Tây Hồ và Bạch Xà truyện'
}).forEach(([k, t]) => { DOCS[k] = { t, era: 7, s: [] }; if (!TRM.has(t)) TRM.set(t, [t, t]); });
const _decorateS = decorate;
decorate = function (root) {
  _decorateS(root);
  const T = TEXTS[S.cur.text];
  if (!root || !root.querySelector || !T || !T.s2) return;
  const b = root.querySelector('[data-a="docOpen"]'); if (b && !b.dataset.s2) { b.dataset.s2 = 1; b.textContent = '🏮 Video 2 · Thuyết minh văn hóa'; }
};
Object.assign(I18N_D, { '🏮 Video 2 · Thuyết minh văn hóa': ['🏮 Video 2 · Culture narration', '🏮 ویدیو ۲ · روایت فرهنگی'] });
TRM.set('🏮 Video 2 · Thuyết minh văn hóa', I18N_D['🏮 Video 2 · Thuyết minh văn hóa']);

/* ---- Ngoại truyện riêng của Bộ 2 (data10.js): cùng 课文, cùng từ mới, nội dung khác ---- */
const S2SIDE = {}, S1SIDE = {};
if (typeof SIDETEXT_S2 !== 'undefined') Object.entries(SIDETEXT_S2).forEach(([tid, a]) => {
  const les = tid.split('.').slice(0, 2).join('.');
  S2SIDE[tid] = { scene: a[0], lines: a[1].map(r => { const f = r.split('|'); return [f[0], f[1], f[2], f[3], f[4].split(' ').join('|'), '', f[5] ? ['g' + les + '-' + f[5]] : []]; }),
    rc: [].concat(a[2]).map(q0 => { const q = q0.split('|'), ev = a[1][+q[4]].split('|'); return { ui: 'single', p: q[0], o: [[q[1], 1, `Căn cứ: «${ev[1]}»`], [q[2], 0, 'Không khớp với nội dung hội thoại.'], [q[3], 0, 'Không khớp với nội dung hội thoại.']], e: `${ev[1]} (${ev[2]}) — ${ev[3]}` }; }) };
});
if (typeof SIDETR_S2 !== 'undefined') Object.entries(SIDETR_S2).forEach(([tid, t]) => { const a = SIDETEXT_S2[tid]; if (!a) return; const tt = a[0].split(' — ')[0], cc = a[0].split(' — ').slice(1).join(' — ').trim();
  TRM.set(tt, t.t); TRM.set(cc, t.c); TRM.set(a[0].trim(), [t.t[0] + ' — ' + t.c[0], t.t[1] + ' — ' + t.c[1]]); a[1].forEach((r, i) => { const vi = r.split('|')[3]; if (t.L[i] && !TRM.has(vi)) TRM.set(vi, t.L[i]); }); });
const mkL = (T, tid, lines) => lines.map((l, i) => ({ id: tid + '#' + i, text: tid, lesson: T.lesson, sp: l[0], zh: l[1], py: l[2], vi: l[3], seg: l[4].split('|'), st: l[5], g: l[6] || [] }));
function serSwap() {
  const two = serCur() === 2;
  Object.keys(S2SIDE).forEach(tid => { const T = TEXTS[tid]; if (!T) return;
    if (!S1SIDE[tid]) S1SIDE[tid] = { scene: T.scene, lines: T.lines, L: T.L, rc: RC[tid] };
    if (T._ser === (two ? 2 : 1)) return;
    const src = two ? S2SIDE[tid] : S1SIDE[tid]; if (!src.L) src.L = mkL(T, tid, src.lines);
    T.scene = src.scene; T.lines = src.lines; T.L = src.L; RC[tid] = src.rc; T._ser = two ? 2 : 1; T.s2side = two;
  });
  const keep = LINES.filter(l => !S2SIDE[l.text]); LINES.length = 0; LINES.push(...keep); Object.keys(S2SIDE).forEach(tid => { if (TEXTS[tid]) LINES.push(...TEXTS[tid].L); });
}
/* cảnh cho ngoại truyện Bộ 2 */
const _sceneAtS2 = sceneAt;
sceneAt = function (T, ttl, i) {
  if (!T || !T.s2side) return _sceneAtS2(T, ttl, i);
  const t = (T.scene || '').toLowerCase();
  return [/cầu nại hà/.test(t) ? 'styx' : /trạm xe|trung tâm thương mại|khách sạn|tiệm|thành phố/.test(t) ? 'hellstreet' : /lớp học/.test(t) ? 'hellgate' : 'hellhall', -1];
};
/* nhân vật của ngoại truyện Bộ 2 */
Object.assign(CAST, {
  '牛头': { vi: 'Đầu Trâu', en: 'Ox-Head', fa: 'سرگاو', bg: '#efe2d6', skin: '#9a6a4a', hair: '#3a2418', st: 'short', acc: ['horns'], shirt: '#5a3a2a', robe: 1, sash: '#e8b84a', pants: '#3a2418' },
  '马面': { vi: 'Mặt Ngựa', en: 'Horse-Face', fa: 'سراسب', bg: '#efe6dc', skin: '#c08a5a', hair: '#2a1a12', st: 'swept', acc: ['horseears'], shirt: '#3a4a6a', robe: 1, sash: '#c0392b', pants: '#2a2a3a' },
  '孟婆': { vi: 'Mạnh Bà', en: 'Granny Meng', fa: 'مادربزرگ منگ', bg: '#f0e6f3', skin: '#f0d6c2', hair: '#d9d6d2', st: 'bun', acc: ['earring'], shirt: '#7a5fa8', robe: 1, sash: '#e8c36a', pants: '#4a3a5a' },
  '新来的鬼': { vi: 'Hồn ma mới đến', en: 'New ghost', fa: 'روح تازه‌وارد', bg: '#e6e8ec', skin: '#e9e8ee', hair: '#5a5466', st: 'short', shirt: '#c8ccd8', pants: '#8a90a0' },
  '女孩儿': { vi: 'Cô gái', en: 'Girl', fa: 'دختر', bg: '#fbe8ef', skin: '#f6dccb', hair: '#1f1a24', st: 'long', hairLong: 1, shirt: '#e8879a', skirt: 1, sash: '#fff' },
  '邻居': { vi: 'Hàng xóm', en: 'Neighbour', fa: 'همسایه', bg: '#eef0e4', skin: '#ebe6dc', hair: '#4a3f36', st: 'short', shirt: '#7a9a6a', pants: '#4a4a3a', acc: [] },
  '画家': { vi: 'Họa sĩ', en: 'Painter', fa: 'نقاش', bg: '#f3ece4', skin: '#ece6e0', hair: '#2b2430', st: 'bun', shirt: '#b0644a', pants: '#3a3440', acc: [] },
  '丈夫': { vi: 'Người chồng', en: 'Husband', fa: 'شوهر', bg: '#e4ebf3', skin: '#f3e2d6', hair: '#c8a46a', st: 'short', shirt: '#4a6a8a', pants: '#2b3440', acc: [] },
  '妻子': { vi: 'Người vợ', en: 'Wife', fa: 'همسر', bg: '#f3e4ec', skin: '#f3e2d6', hair: '#b8864a', st: 'long', hairLong: 1, shirt: '#a05a7a', skirt: 1, acc: [] },
  '游客': { vi: 'Du khách', en: 'Tourist', fa: 'گردشگر', bg: '#eaf0f3', skin: '#f0dccb', hair: '#2b2430', st: 'short', shirt: '#e0a040', pants: '#4a5a6a', acc: [] },
  '老张': { vi: 'Lão Trương', en: 'Lao Zhang', fa: 'لائو جانگ', bg: '#eef0e4', skin: '#ecd8c4', hair: '#b8b4b0', st: 'short', shirt: '#6a7a5a', pants: '#3a3a30', acc: [] },
  '阿姨': { vi: 'Cô', en: 'Auntie', fa: 'خاله', bg: '#f6e8e4', skin: '#f3dccb', hair: '#2b2024', st: 'bun', shirt: '#c0504a', skirt: 1, acc: [] },
  '叔叔': { vi: 'Chú', en: 'Uncle', fa: 'عمو', bg: '#e6ecf3', skin: '#ecd4bf', hair: '#1f1a20', st: 'short', shirt: '#3a5a8a', pants: '#2b2b33', acc: [] },
  '莎拉': { vi: 'Sarah', en: 'Sarah', fa: 'سارا', bg: '#e8f1fb', skin: '#f6e0d2', hair: '#c9873f', st: 'long', hairLong: 1, shirt: '#5a8fd0', pants: '#33415a', acc: [] },
  '林小雨': { vi: 'Lâm Tiểu Vũ', en: 'Lin Xiaoyu', fa: 'لین شیائویو', bg: '#e8eef8', skin: '#f3dccb', hair: '#2b2024', st: 'long', hairLong: 1, shirt: '#7a9ad0', skirt: 1, acc: [] },
  '周梦': { vi: 'Chu Mộng', en: 'Zhou Meng', fa: 'جو مِنگ', bg: '#ece6f3', skin: '#f3dccb', hair: '#1f1a24', st: 'bun', shirt: '#3a3a5a', skirt: 1, acc: [] },
  '员工': { vi: 'Nhân viên', en: 'Employee', fa: 'کارمند', bg: '#e8eef3', skin: '#ecd8c4', hair: '#2b2430', st: 'short', shirt: '#5a7a9a', pants: '#2b3440', acc: [] },
  '男朋友': { vi: 'Bạn trai', en: 'Boyfriend', fa: 'دوست‌پسر', bg: '#eef3e8', skin: '#ecd4bf', hair: '#2b2024', st: 'short', shirt: '#6a8a5a', pants: '#2b2b33', acc: [] },
  '教授': { vi: 'Giáo sư', en: 'Professor', fa: 'استاد', bg: '#eef0e6', skin: '#f0d6c0', hair: '#c9c4bd', st: 'short', shirt: '#6a5a4a', pants: '#3a3430', acc: ['glasses'] },
  '老钱': { vi: 'Lão Tiền', en: 'Old Qian', fa: 'لائو چیان', bg: '#f3eadb', skin: '#e9cdb2', hair: '#3a2e26', st: 'messy', shirt: '#8a6a2a', pants: '#2b2420', acc: [] },
  '广播': { vi: 'Loa phát thanh', en: 'Loudspeaker', fa: 'بلندگو', bg: '#e6eef5', skin: '#e9e2da', hair: '#8a8f99', st: 'short', shirt: '#4a6a8a', pants: '#2b3440', acc: ['headset'] },
  '导游': { vi: 'Hướng dẫn viên', en: 'Tour guide', fa: 'راهنمای تور', bg: '#e8f3ea', skin: '#ecd2b8', hair: '#2b2024', st: 'bob', shirt: '#3a8a6a', skirt: 1, acc: [] },
  '电话': { vi: 'Điện thoại', en: 'Phone', fa: 'تلفن', bg: '#ece9f5', skin: '#e9e2da', hair: '#6a6f7a', st: 'short', shirt: '#5a5a7a', pants: '#2b2b33', acc: ['headset'] },
  '服务员': { vi: 'Nhân viên phục vụ', en: 'Clerk', fa: 'کارمند', bg: '#e6e8ec', skin: '#e9e4df', hair: '#3a3440', st: 'bun', shirt: '#3a4a6a', pants: '#2b2633', acc: [] },
  '医生': { vi: 'Bác sĩ', en: 'Doctor', fa: 'پزشک', bg: '#e8f4f0', skin: '#e9e4df', hair: '#3a3440', st: 'short', shirt: '#ffffff', pants: '#5a7a8a', acc: [] },
  '鬼': { vi: 'Hồn ma', en: 'Ghost', fa: 'روح', bg: '#e6e8ec', skin: '#e9e8ee', hair: '#5a5466', st: 'swept', shirt: '#b8bcc8', pants: '#7a8090' }
});
Object.values(CAST).forEach(c => { if (!c.cat && !c.fox && !c.cat2 && !Array.isArray(c.acc)) c.acc = []; if (c.vi && !TRM.has(c.vi)) TRM.set(c.vi, [c.en, c.fa]); });
const _accS2 = accSVG;
accSVG = function (c, a) {
  if (a === 'horns') return `<path d="M17 20Q8 12 12 4Q16 12 22 16Z" fill="#f4ead7" ${SO}/><path d="M47 20Q56 12 52 4Q48 12 42 16Z" fill="#f4ead7" ${SO}/>`;
  if (a === 'horseears') return `<path d="M19 20L17 6L25 15Z" fill="${c.skin}" ${SO}/><path d="M45 20L47 6L39 15Z" fill="${c.skin}" ${SO}/>`;
  return _accS2(c, a);
};
Object.assign(I18N_D, { 'Ngoại truyện Địa phủ': ['Underworld side story', 'داستان کناری جهان مردگان'] });
I18N_F.unshift([/ · Ngoại truyện Địa phủ · Bộ 2 · AI viết/g, ' · Underworld side story · Series 2 · AI-written', ' · داستان کناری جهان مردگان · مجموعهٔ ۲ · نوشتهٔ هوش مصنوعی'],
  [/Ngoại truyện Địa phủ của Bộ 2 cho Bài (\d+) · 课文 (\d+): chuyện ngắn độc lập, dùng từ mới của 课文 này trong sách \(từ tr\.([\d–-]+)\)\. Tập chính của Bộ 2 nằm cuối bài\./g, 'Series 2 Underworld side story for Lesson $1 · 课文 $2: a standalone short story using this 课文’s new words from the book (from p.$3). The main Series 2 episode is at the end of the lesson.', 'داستان کناری جهان مردگان مجموعهٔ ۲ برای درس $1 · 课文 $2: داستانی کوتاه و مستقل با واژه‌های تازهٔ همین 课文 در کتاب (از ص.$3). قسمت اصلی مجموعهٔ ۲ در پایان درس است.']);
serApply();
(function serRenderGuard() { const rr = render; render = (...a) => { if (serNo1()) serHide1(); return rr(...a); }; })();
