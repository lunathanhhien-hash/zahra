/* mytext.js — bài khóa người học tự nhập từ sách + ẩn hội thoại AI.
   Nội dung bài khóa do người học gõ vào, chỉ lưu trong trình duyệt của họ (localStorage). */
'use strict';
S.mytext = S.mytext || {};
S.settings.showAI2 = true; /* v15: bài khóa = ngoại truyện AI, không còn tùy chọn ẩn */
const MY = { edit: '', busy: '', err: '' };

/* ---- Ẩn hội thoại AI khỏi luồng học (bật lại trong Cài đặt) ---- */
const AI_TIDS = Object.keys(TEXTS).filter(t => TEXTS[t].ai);
if (!S.settings.showAI2) {
  Object.values(LESSONS).forEach(L => { L.texts = L.texts.filter(t => !TEXTS[t].ai); });
  for (let i = TEXT_ORDER.length - 1; i >= 0; i--) if (TEXTS[TEXT_ORDER[i]].ai) TEXT_ORDER.splice(i, 1);
  for (let i = LINES.length - 1; i >= 0; i--) if (TEXTS[LINES[i].text].ai) LINES.splice(i, 1);
  AI_TIDS.forEach(t => { delete RC[t]; });
  AI_TIDS.forEach(t => { TEXTS[t].L = []; });
}

/* ---- Tách từ + pinyin tự động ---- */
const DICT = {}; let DMAX = 1;
[...Object.entries(EXTRA).map(([z, e]) => [z, e[0]]), ...VOCAB.map(v => [v.zh, v.py])].forEach(([z, p]) => { if (!z || !p || /[^㐀-鿿]/.test(z)) return; if (!DICT[z]) DICT[z] = p; DMAX = Math.max(DMAX, z.length); });
// chữ đơn lấy từ dòng sách đã có pinyin theo từng từ
LINES.forEach(l => { if (TEXTS[l.text].ai) return; const ps = l.py.replace(/[，。！？、,.!?；：…“”"]/g, ' ').trim().split(/\s+/); if (ps.length === l.seg.filter(z => /[㐀-鿿]/.test(z)).length) { let k = 0; l.seg.forEach(z => { if (/[㐀-鿿]/.test(z)) { if (!DICT[z]) DICT[z] = ps[k]; k++; } }); } });
const isHz = c => /[㐀-鿿]/.test(c);
function segment(s) { const out = []; let i = 0;
  while (i < s.length) { if (!isHz(s[i])) { let j = i; while (j < s.length && !isHz(s[j])) j++; out.push(s.slice(i, j)); i = j; continue; }
    let n = Math.min(DMAX, s.length - i); while (n > 1 && !DICT[s.substr(i, n)]) n--; out.push(s.substr(i, n)); i += n; }
  return out; }
const segPy = z => isHz(z[0]) ? (DICT[z] || [...z].map(c => DICT[c] || '□').join('')) : z.trim();
function parseMy(raw) {
  return raw.split(/\n/).map(r => r.trim()).filter(Boolean).map(r => {
    let vi = '', zh = r; const bar = r.indexOf('|'); if (bar >= 0) { vi = r.slice(bar + 1).trim(); zh = r.slice(0, bar).trim(); }
    let sp = ''; const m = zh.match(/^([^：:]{1,8})[：:]\s*/); if (m && m[1] !== zh) { sp = m[1].trim(); zh = zh.slice(m[0].length).trim(); }
    return { sp, zh, vi };
  }).filter(x => x.zh); }
function applyMy(tid) {
  const T = TEXTS[tid]; if (!T || T.ai) return;
  for (let i = LINES.length - 1; i >= 0; i--) if (LINES[i].text === tid) LINES.splice(i, 1);
  const m = S.mytext[tid];
  if (!m || !m.raw || !m.raw.trim()) { if (T.mine) { T.L = []; T.mine = false; T.nolines = true; } return; }
  const rows = parseMy(m.raw), gl = (T.g || []).filter(g => GRAMMAR[g]), ai = m.ai || [];
  const keys = g => (GRAMMAR[g].zh || '').split(/[……\.\s·+＋/（）()A-Za-z]+/).filter(k => k && [...k].every(isHz));
  const lines = rows.map((r, i) => { const all = segment(r.zh).filter(z => z.trim()), seg = all.filter(z => isHz(z[0])), py = all.map(segPy).join(' ').replace(/ ([，。！？、；：,.!?;:”」』）)])/g, '$1').replace(/([“「『（(]) /g, '$1');
    const g = gl.filter(g => { const k = keys(g); return k.length && k.every(x => r.zh.includes(x)); });
    return { id: tid + '#' + i, text: tid, lesson: T.lesson, sp: r.sp, zh: r.zh, py, vi: r.vi || (ai[i] && ai[i].vi) || '', seg, st: (ai[i] && ai[i].st) || '', g, auto: 1 }; });
  if (gl.length) { const used = new Set(lines.flatMap(l => l.g)); const rest = gl.filter(g => !used.has(g)); if (rest.length && lines[0]) lines[0].g = [...lines[0].g, ...rest]; }
  T.L = lines; T.mine = true; T.nolines = false; LINES.push(...lines);
}
Object.keys(S.mytext).forEach(applyMy);

/* ---- Khung nhập bài khóa ---- */
function myEditor(tid) { const T = TEXTS[tid], m = S.mytext[tid] || {}, hasAI = CAPS === 'on';
  return `<div class="card mt" id="myed"><div class="eyebrow">Bài khóa của sách · bạn tự nhập</div>
  <h3>${T.mine ? 'Sửa bài khóa' : 'Nhập nguyên văn 课文 ' + T.n + ' (sách tr.' + T.p + ')'}</h3>
  <p class="muted small">Chụp/đọc trang sách bằng nút bên dưới, hoặc dán lời thoại, mỗi câu một dòng. Có thể ghi người nói ở đầu dòng và bản dịch sau dấu <b>|</b>. Ví dụ:<br><span class="zh">大卫：你好！| Xin chào!</span><br>Pinyin được tạo tự động từ bảng từ của sách; chữ đa âm hoặc biến điệu có thể cần bạn kiểm tra lại.</p>
  <textarea id="mytx" class="zh" rows="8" style="width:100%;font-size:18px;line-height:1.7" placeholder="A：……&#10;B：……">${esc(m.raw || '')}</textarea>${typeof ocrBlock === 'function' ? ocrBlock(tid, 'text') : ''}
  <div class="row wrap mt6"><button class="btn pri" data-a="mySave" data-id="${tid}">Lưu bài khóa</button>${T.mine ? `<button class="btn" data-a="myCancel">Đóng</button><button class="btn bad" data-a="myDel" data-id="${tid}">Xóa bài đã nhập</button>` : ''}</div>
  <p class="muted small mt6">Bài bạn nhập chỉ lưu trong trình duyệt này${hasAI ? '' : '. Nút «Nhờ Tiểu Quất dịch và phân tích» sẽ xuất hiện khi gia sư AI sẵn sàng'}. Nhớ dùng «Sao chép dữ liệu của tôi» trong Cài đặt để sao lưu.</p></div>`; }
const _book = vBookText;
vBookText = function (tid, T, L, ids, ix) {
  return _book(tid, T, L, ids, ix).replace('Ứng dụng không chép nguyên văn lời thoại của sách; hãy đọc bài khóa trong sách ở trang này.', 'Chưa có lời thoại: hãy nhập bài khóa từ sách bên dưới để có phân tích từng câu, nghe, đóng vai và bài tập theo câu.')
    .replace('<div class="grid g2 mt"><div class="card"><div class="eyebrow">Từ mới', myEditor(tid) + '<div class="grid g2 mt"><div class="card"><div class="eyebrow">Từ mới');
};
const _read = vReading;
vReading = function () {
  let T = TEXTS[S.cur.text];
  if (T && T.ai && !S.settings.showAI2) { const L = LESSONS[T.lesson]; S.cur.text = L.texts[0] || '1.1.1'; T = TEXTS[S.cur.text]; }
  const tid = TEXTS[S.cur.text] ? S.cur.text : '1.1.1';
  let h = _read(); T = TEXTS[tid];
  if (!T.mine) return h;
  if (MY.edit === tid) h = h.replace('<div class="card mt"><div class="eyebrow">D ·', myEditor(tid) + '<div class="card mt"><div class="eyebrow">D ·');
  const a = h.indexOf('<div class="srcbar">'), b = h.indexOf('</div>', a), L = LESSONS[T.lesson], m = S.mytext[tid], noVi = T.L.some(l => !l.vi);
  const bar = `<div class="srcbar"><span class="chip book">Giáo trình</span> ${esc(L.book)}, Bài ${L.n}, 课文 ${T.n}, tr.${T.p}${T.au ? ' · track ' + T.au : ''}. Lời thoại do bạn nhập từ sách; pinyin tạo tự động${m.ai ? ', bản dịch và phân tích do AI bổ sung' : ''}.
   <div class="row wrap mt6">${MY.edit === tid ? '' : `<button class="btn sm" data-a="myEdit" data-id="${tid}">✎ Sửa bài khóa</button>`}${CAPS === 'on' ? `<button class="btn sm jade" data-a="myAI" data-id="${tid}" ${MY.busy ? 'disabled' : ''}>${MY.busy === tid ? 'Tiểu Quất đang dịch…' : (m.ai ? 'Dịch và phân tích lại' : 'Nhờ Tiểu Quất dịch và phân tích')}</button>` : noVi ? '<span class="muted small">Chưa có bản dịch. Thêm bản dịch sau dấu | trong từng dòng, hoặc dùng gia sư AI khi có kết nối.</span>' : ''}</div>${MY.err ? `<div class="note">${esc(MY.err)}</div>` : ''}</div>`;
  return h.slice(0, a) + bar + h.slice(b + 6);
};
ROUTES.find(r => r[0] === 'bai-doc')[3] = vReading;
Object.assign(A, {
  mySave: d => { const v = ($('#mytx') || {}).value || '', tid = d.id; if (!parseMy(v).length) { toast('Chưa có câu nào để lưu.'); return false; }
    const old = S.mytext[tid]; S.mytext[tid] = { raw: v, t: now(), ai: old && old.raw === v ? old.ai : null }; applyMy(tid); MY.edit = ''; S.cur.text = tid; save(); toast(`Đã lưu ${TEXTS[tid].L.length} câu.`); $('#main').scrollTop = 0; },
  myEdit: d => { MY.edit = d.id; setTimeout(() => { const e = $('#myed'); if (e) e.scrollIntoView({ behavior: 'smooth' }); }, 50); },
  myCancel: () => { MY.edit = ''; },
  myDel: d => { if (MY.del !== d.id) { MY.del = d.id; toast('Bấm «Xóa» lần nữa để xác nhận.'); return false; } MY.del = ''; delete S.mytext[d.id]; applyMy(d.id); MY.edit = ''; save(); toast('Đã xóa.'); },
  myAI: d => { const tid = d.id, T = TEXTS[tid]; if (MY.busy || CAPS !== 'on') return false; MY.busy = tid; MY.err = '';
    const prompt = `Bạn là giáo viên tiếng Trung cho người Việt (trình độ HSK ${T.lesson[0]}). Với từng câu dưới đây, trả về MỘT mảng JSON, mỗi phần tử {"vi": "bản dịch tiếng Việt tự nhiên", "st": "phân tích cấu trúc câu ngắn gọn bằng tiếng Việt, ví dụ: Chủ ngữ + 是 + tân ngữ"}. Đúng ${T.L.length} phần tử, cùng thứ tự. Chỉ trả JSON.\n\n` + T.L.map((l, i) => `${i + 1}. ${l.sp ? l.sp + '：' : ''}${l.zh}`).join('\n');
    AI(prompt, { cache: false }).then(r => { const s = r.text, a = s.indexOf('['), b = s.lastIndexOf(']'); const arr = JSON.parse(s.slice(a, b + 1)); if (!Array.isArray(arr)) throw new Error('bad');
      S.mytext[tid].ai = arr.map(x => ({ vi: String(x.vi || ''), st: String(x.st || '') })); applyMy(tid); save(); toast('Tiểu Quất đã dịch xong!'); })
      .catch(() => { MY.err = 'Gia sư AI chưa trả lời được. Thử lại sau nhé.'; })
      .finally(() => { MY.busy = ''; render(); });
  },
  toggleAIText: () => { S.settings.showAI2 = !S.settings.showAI2; save(); location.reload(); return false; }
});

/* ---- Cài đặt + nội dung trang tổng quan ---- */
const setR = ROUTES.find(r => r[0] === 'cai-dat'), _set = setR[3];
setR[3] = () => _set() + `<div class="card mt"><h3>Bài khóa</h3><p>Mỗi 课文 là một ngoại truyện ngắn ở quán Mèo Cam (như các tập lẻ kiểu Doraemon), viết bằng đúng từ mới của 课文 đó; «Tập» cuối mỗi bài là phim bộ chính «Mèo tiên Tiểu Quất» (48 tập). Tất cả do AI viết; ứng dụng không chứa bài khóa của sách.</p></div>`;
const dR = ROUTES.find(r => r[0] === 'tong-quan'), _d = dR[3];
dR[3] = () => _d().replace(/HSK 1 Bài 1–3 dùng 9 bài khóa của sách; 45 bài còn lại dùng hội thoại do AI viết\./, `Bài khóa: ${Object.values(TEXTS).filter(t => t.side).length} ngoại truyện quán Mèo Cam và 48 tập phim bộ, đều do AI viết.`);
