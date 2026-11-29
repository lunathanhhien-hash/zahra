/* wordan.js — E · Phân tích từ ngữ cho ngoại truyện (v16).
   Dữ liệu: WNOTE (data9.js, AI viết) + lời thoại của truyện + các truyện/tập khác dùng lại từ. */
const WN_POS = { 'n.': 'Danh từ', 'v.': 'Động từ', 'adj.': 'Tính từ', 'adv.': 'Phó từ', 'pron.': 'Đại từ', 'num.': 'Số từ', 'm.': 'Lượng từ', 'prep.': 'Giới từ', 'conj.': 'Liên từ', 'part.': 'Trợ từ', 'mod.': 'Động từ năng nguyện', 'int.': 'Thán từ', 'onom.': 'Từ tượng thanh', 'pn': 'Danh từ riêng', 'suf.': 'Hậu tố', 'pref.': 'Tiền tố', 'num.-m.': 'Số lượng từ' };
function wnPos(p) { if (!p) return 'Cụm từ'; if (WN_POS[p]) return WN_POS[p]; return p.split('/').map(x => WN_POS[x] || WN_POS[x + '.'] || x).join(' / '); }
function wnHas(l, z) { return l.seg.includes(z) || l.zh.includes(z.replace(/（.*?）/g, '')); }
function wnMark(zh, z) { const k = z.replace(/（.*?）/g, ''); const i = zh.indexOf(k); return i < 0 ? esc(zh) : esc(zh.slice(0, i)) + '<mark class="wmk">' + esc(k) + '</mark>' + esc(zh.slice(i + k.length)); }
function wnAlso(z, tid) { const out = []; for (const t of TEXT_ORDER) { if (t === tid) continue; const T = TEXTS[t]; if (T && T.L.some(l => wnHas(l, z))) { out.push(t); if (out.length >= 4) break; } } return out; }
function wnShort(t) { const T = TEXTS[t], L = LESSONS[T.lesson]; return T.side ? `Bài ${L.n} · 课文 ${T.n}` : `Bài ${L.n} · Tập phim`; }
function wnBody(v, tid) {
  const N = (typeof WNOTE !== 'undefined' && WNOTE[v.zh]) || null, T = tid && TEXTS[tid];
  const inStory = T ? T.L.filter(l => wnHas(l, v.zh)).slice(0, 2) : [];
  const also = wnAlso(v.zh, tid);
  let h = '';
  h += `<p><b>Chức năng.</b> ${N ? esc(N[0]) : (v.pos === 'pn' ? 'Tên riêng (người, nơi chốn) dùng trong truyện; viết hoa khi phiên âm, không cần lượng từ.' : esc(wnPos(v.pos)) + '.')}</p>`;
  if (N && N[1].length) h += `<div class="wcol"><b>Hay đi với.</b> ${N[1].map(c => `<button class="wchip" data-a="say" data-t="${esc(c[0].replace(/[A-Za-z…]/g, ''))}" title="Nghe"><span class="zh">${esc(c[0])}</span><small>${esc(c[1])}</small></button>`).join('')}</div>`;
  if (inStory.length) h += `<div class="wex"><b>Trong truyện.</b>${inStory.map(l => `<div class="wline"><span class="muted small">${esc(l.sp)}:</span> <span class="zh">${wnMark(l.zh, v.zh)}</span><span class="wsay">${say(l.zh, 'câu')}</span><div class="muted small">${esc(l.py)}</div><div class="small">${esc(l.vi)}</div></div>`).join('')}</div>`;
  if (N) h += `<div class="wex"><b>Ví dụ thêm.</b> <span class="chip ai">AI</span><div class="wline"><span class="zh">${wnMark(N[2], v.zh)}</span><span class="wsay">${say(N[2], 'ví dụ')}</span><div class="muted small">${esc(N[3])}</div><div class="small">${esc(N[4])}</div></div></div>`;
  if (N && N[5]) h += `<p class="wnote">⚠️ <b>Chú ý.</b> ${esc(N[5])}</p>`;
  if (also.length) h += `<p class="small"><b>Gặp lại ở.</b> ${also.map(t => `<button class="link" data-a="openText" data-id="${t}">${esc(wnShort(t))}</button>`).join(' · ')}</p>`;
  return h;
}
function wordAnalysis(tid, vs) {
  const news = vs.filter(v => v.text === tid), olds = vs.filter(v => v.text !== tid);
  const cards = news.map((v, i) => `<details class="an wa" ${i < 2 ? 'open' : ''}><summary><span class="lnum sm">${i + 1}</span><span class="hz">${esc(v.zh)}</span> <span class="muted">${esc(v.py)}</span> <span class="chip">${esc(wnPos(v.pos))}</span> <span class="wvi">${esc(v.vi)}</span></summary><div class="anbody"><div class="row">${say(v.zh)} <button class="link small" data-a="openVocab" data-id="${v.id}">Mở thẻ từ, ôn tập</button></div>${wnBody(v, tid)}</div></details>`).join('');
  return `<div class="card mt"><div class="eyebrow">E · Phân tích từ ngữ · ${news.length} từ mới của 课文 này</div> <span class="chip book">từ của sách</span> <span class="chip ai">giải thích AI</span>
  <p class="muted small">Mỗi từ mới trong bảng 生词 của 课文 đều có trong truyện. Bấm vào từ để xem chức năng, cách kết hợp, câu trong truyện, ví dụ thêm và chỗ gặp lại.</p>${cards || empty('Chưa có từ mới cho 课文 này.')}
  ${olds.length ? `<details class="mt"><summary><b>Từ đã học xuất hiện lại (${olds.length})</b></summary><div class="wold">${olds.map(v => `<button class="wchip" data-a="openVocab" data-id="${v.id}"><span class="zh">${esc(v.zh)}</span><small>${esc(v.vi)}</small></button>`).join('')}</div></details>` : ''}</div>`;
}
function wnRows(z) { const N = typeof WNOTE !== 'undefined' && WNOTE[z]; if (!N) return ''; return `<tr><td>Chức năng</td><td>${esc(N[0])} <span class="chip ai">AI</span></td></tr>${N[1].length ? `<tr><td>Hay đi với</td><td class="zh">${N[1].map(c => `${esc(c[0])} <span class="muted small">${esc(c[1])}</span>`).join(' · ')}</td></tr>` : ''}<tr><td>Ví dụ</td><td><span class="zh">${esc(N[2])}</span> ${say(N[2], 'ví dụ')}<br><span class="muted small">${esc(N[3])}</span><br>${esc(N[4])}</td></tr>${N[5] ? `<tr><td>Chú ý</td><td>${esc(N[5])}</td></tr>` : ''}`; }
