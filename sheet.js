/* sheet.js — Bảng tập viết (in ra hoặc luyện trực tiếp trên web), v42 */
'use strict';
S.settings.ws = Object.assign({ cols: 12, rows: 2, ghost: 2, model: 1, grid: 'tian', color: 'red', seq: 1, mean: 1, py: 1 }, S.settings.ws || {});
U.wr.mode = U.wr.mode || 'word';
U.ws = { pick: null, custom: '', draft: '', sc: '', loading: 0 };

/* ---- pinyin cho từng chữ ---- */
const WS_MARK = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', v: 'ǖǘǚǜ' };
function wsMarkSyl(base, tone) {
  let b = base; const t = +tone;
  if (!t) return b.replace(/v/g, 'ü');
  let k = b.indexOf('a'); if (k < 0) k = b.indexOf('e'); if (k < 0 && b.includes('ou')) k = b.indexOf('o');
  if (k < 0) { for (let i = b.length - 1; i >= 0; i--) if ('iouv'.includes(b[i])) { k = i; break; } }
  if (k < 0) return b.replace(/v/g, 'ü');
  return (b.slice(0, k) + WS_MARK[b[k]][t - 1] + b.slice(k + 1)).replace(/v/g, 'ü');
}
function wsPy(c, w) {
  const one = WORD[c]; if (one && one.py && [...hanOf(one.zh)].length === 1) return one.py.replace(/\s+/g, '');
  if (w && w.py) { const hz = [...hanOf(w.zh)], sy = pySyl(w.py); const i = hz.indexOf(c); if (sy.length === hz.length && i >= 0) return wsMarkSyl(sy[i][0], sy[i][1]); }
  if (typeof chpyBuild === 'function') { if (!CHPY) chpyBuild(); const s = CHPY[c] && [...CHPY[c]][0]; if (s) { const m = s.match(/^([a-z]+)(\d)$/); if (m) return wsMarkSyl(m[1], m[2]); } }
  return '';
}
function wsMean(c, w) {
  const one = WORD[c]; if (one && [...hanOf(one.zh)].length === 1) return { vi: one.vi, word: '' };
  if (w) return { vi: w.vi, word: w.zh, wpy: w.py };
  const v = VOCAB.find(v => v.zh.includes(c)); return v ? { vi: v.vi, word: v.zh, wpy: v.py } : { vi: '', word: '' };
}

/* ---- danh sách TỪ ---- */
function wsWordPy(z, v) { if (v && hanOf(v.zh) === z && v.py) return v.py; const p = [...z].map(c => wsPy(c, v)); return p.every(Boolean) ? p.join('') : ''; }
function wsItem(z, v, py, vi, own) { v = v || VOCAB.find(x => hanOf(x.zh) === z); return { z, chars: [...z], v, py: py || wsWordPy(z, v), vi: vi || (v && hanOf(v.zh) === z ? v.vi : ''), own }; }
function wsParse(txt) { // mỗi dòng: 词 | pinyin | nghĩa ; hoặc nhiều từ cách nhau bằng dấu cách / phẩy
  const out = [], seen = new Set();
  String(txt).split(/\n+/).forEach(line => {
    if (!line.trim()) return;
    if (line.includes('|')) { const [a, b, c] = line.split('|').map(x => x.trim()); const z = hanOf(a || ''); if (z && !seen.has(z)) { seen.add(z); out.push(wsItem(z, null, b, c, 1)); } return; }
    line.split(/[\s,，、;；。]+/).forEach(t => { const z = hanOf(t); if (z && !seen.has(z)) { seen.add(z); out.push(wsItem(z, null, '', '', 1)); } });
  });
  return out;
}
function wsList() {
  const sc = U.ws.sc || U.wr.scope || S.cur.lesson;
  return { sc, all: writeWords(sc).map(x => wsItem(x.z, x.v)), extra: wsParse(U.ws.custom) };
}
function wsChosen(L) { const p = U.ws.pick, base = p ? L.all.filter(x => p.has(x.z)) : L.all.slice(0, 6), seen = new Set(base.map(x => x.z)); return [...base, ...L.extra.filter(x => !seen.has(x.z))]; }
const wsCharsOf = list => { const o = []; list.forEach(x => x.chars.forEach(c => { if (!o.includes(c)) o.push(c); })); return o; };

/* ---- vẽ chữ bằng dữ liệu nét ---- */
const wsG = (paths, cls) => `<g transform="translate(0,900) scale(1,-1)">${paths.map(([d, k]) => `<path d="${d}" class="${k || cls}"/>`).join('')}</g>`;
function wsCharSVG(c, cls) {
  const d = HW_DATA[c];
  if (!d) return `<svg viewBox="0 0 1024 1024" class="wsch"><text x="512" y="840" text-anchor="middle" font-size="860" class="${cls}" style="font-family:'KaiTi','STKaiti','Kaiti SC','Noto Serif SC',serif">${esc(c)}</text></svg>`;
  return `<svg viewBox="0 0 1024 1024" class="wsch">${wsG(d.strokes.map(s => [s]), cls)}</svg>`;
}
function wsSeq(c) {
  const d = HW_DATA[c]; if (!d) return '';
  return d.strokes.map((_, k) => `<svg viewBox="0 0 1024 1024" class="wsseq">${wsG(d.strokes.slice(0, k + 1).map((s, i) => [s, i === k ? 'sr' : 'sb']))}</svg>`).join('');
}
const WS_COL = { red: '#e0636b', blue: '#5b8bd6', green: '#3e9e73', gray: '#9a9aa3' };
function wsGrid(kind) {
  if (kind === 'none') return '';
  const p = kind === 'mi' ? 'M50 0V100M0 50H100M0 0L100 100M100 0L0 100' : 'M50 0V100M0 50H100';
  return `<svg class="wsgrid" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${p}" fill="none" stroke="var(--wsc)" stroke-width=".7" stroke-dasharray="3 3" vector-effect="non-scaling-stroke"/></svg>`;
}
function wsCell(c, kind, cfg, live, id, endw) {
  const inner = kind === 'model' ? wsCharSVG(c, 'sb') : kind === 'ghost' ? wsCharSVG(c, 'sg') : '';
  return `<div class="wscell${endw ? ' endw' : ''}">${wsGrid(cfg.grid)}${inner}${live ? `<canvas data-ws="${id}"></canvas>` : ''}</div>`;
}
function wsBlock(x, cfg, live, bi) {
  const n = x.chars.length, py = cfg.py ? x.py : '', vi = cfg.mean ? x.vi : '';
  let rows = '';
  for (let r = 0; r < cfg.rows; r++) {
    rows += `<div class="wsrow">`;
    for (let k = 0; k < cfg.cols; k++) {
      const u = Math.floor(k / n), c = x.chars[k % n], whole = (u + 1) * n <= cfg.cols;
      const kind = !whole ? '' : u < cfg.model ? 'model' : u < cfg.model + cfg.ghost ? 'ghost' : '';
      rows += wsCell(c, kind, cfg, live, `${bi}-${r}-${k}`, k % n === n - 1 && n > 1);
    }
    rows += `</div>`;
  }
  const big = `<div class="wsbig n${Math.min(n, 4)}">${x.chars.map(c => `<div class="wsbc">${wsGrid('mi')}${wsCharSVG(c, 'sb')}</div>`).join('')}</div>`;
  const strokes = x.chars.map(c => HW_DATA[c] ? HW_DATA[c].strokes.length : 0);
  return `<section class="wsblock">
  <div class="wsleft">${big}${py ? `<div class="wspy">${esc(py)}</div>` : ''}${vi ? `<div class="wsvi">${esc(vi)}</div>` : ''}</div>
  <div class="wsright"><div class="wshead">${cfg.seq ? `<div class="wsseqs">${x.chars.map(c => `<span class="wsseqc"><b class="zh">${esc(c)}</b>${wsSeq(c)}</span>`).join('')}</div>` : '<div></div>'}<div class="wsinfo"><span class="zh">${esc(x.z)}</span>${py ? ` (${esc(py)})` : ''}${strokes.every(Boolean) ? ` 笔画(${strokes.join('+')})` : ''}</div></div>${rows}</div></section>`;
}
function wsSheet(list, cfg, live) {
  return `<div class="wssheet" style="--cols:${cfg.cols};--wsc:${WS_COL[cfg.color] || WS_COL.red}">${list.map((x, i) => wsBlock(x, cfg, live, i)).join('')}</div>`;
}
const WS_CSS = `
.wssheet{--cell:calc((100% - 0px) / (var(--cols) + 2));display:grid;gap:0;color:#1d1d1f}
.wsblock{display:grid;grid-template-columns:calc(100% * 2 / (var(--cols) + 2)) 1fr;border:1px solid var(--wsc);border-bottom:none;break-inside:avoid;page-break-inside:avoid;background:#fff}
.wsblock:last-child{border-bottom:1px solid var(--wsc)}
.wsleft{border-right:1px solid var(--wsc);padding:6px;display:grid;align-content:center;justify-items:center;gap:2px;text-align:center}
.wsbig{display:grid;gap:3px;width:94%}.wsbig.n1{grid-template-columns:1fr}.wsbig.n2,.wsbig.n4{grid-template-columns:1fr 1fr}.wsbig.n3{grid-template-columns:1fr 1fr 1fr}
.wsbc{position:relative;aspect-ratio:1;border:1px solid var(--wsc)}.wsbc .wsch{position:absolute;inset:7%;width:86%;height:86%}
.wspy{font-size:13px;font-weight:700;color:#333}.wsvi{font-size:11px;line-height:1.3;color:#444}.wsvi .zh{font-weight:700}
.wshead{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:3px 6px;border-bottom:1px solid var(--wsc);min-height:26px}
.wsseqs{display:flex;flex-wrap:wrap;gap:2px 10px}.wsseqc{display:inline-flex;flex-wrap:wrap;align-items:center;gap:1px}.wsseqc b{font-size:11px;color:#888;margin-right:2px}.wsseq{width:19px;height:19px}
.wsinfo{font-size:11px;color:#555;white-space:nowrap}.wsinfo .zh{font-size:12px}
.wsrow{display:grid;grid-template-columns:repeat(var(--cols),1fr)}
.wsrow+.wsrow{border-top:1px solid var(--wsc)}
.wscell{position:relative;aspect-ratio:1;border-right:1px solid var(--wsc)}.wscell.endw{border-right-width:2px}.wscell:last-child{border-right:none}
.wsgrid{position:absolute;inset:0;width:100%;height:100%}
.wscell .wsch{position:absolute;inset:8%;width:84%;height:84%}
.wsch .sb{fill:#1d1d1f}.wsch .sg{fill:#c9c9cf}.wsseq .sb{fill:#333}.wsseq .sr{fill:#e0363f}
.wscell canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}
.wstitle{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;font-size:12px;color:#666;margin:0 0 8px}
.wstt{text-align:right;line-height:1.6}
.wslogo{display:flex;align-items:center;gap:6px;font-size:11px;line-height:1.25;color:#c4651f}.wslogo img{width:38px;height:38px;object-fit:contain}.wslogo b{font-size:12px}
.wsmark{position:absolute;left:50%;top:40%;width:62%;max-width:420px;transform:translate(-50%,-50%);opacity:.07;pointer-events:none;z-index:2}
.wsfoot{display:flex;align-items:center;justify-content:center;gap:10px;margin:14px 0 0;padding:10px;border-top:1px dashed #e7b48a;color:#a2541a;font-size:13px;text-align:left;break-inside:avoid}
.wsfoot img{width:52px;height:52px;object-fit:contain}.wsfoot .zh{font-size:15px}.wsfpy{font-size:11px;color:#999}
@media print{.wsmark{position:fixed;top:50%}}`;

/* ---- tải dữ liệu nét ---- */
function wsLoad(list) {
  const need = list.filter(x => !HW_DATA[x.c] && !(U.ws.fail || new Set()).has(x.c));
  if (!need.length) return;
  U.ws.fail = U.ws.fail || new Set(); U.ws.loading += need.length;
  need.forEach(x => { const url = `https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/${encodeURIComponent(x.c)}.json`;
    import(url + '/+esm').then(m => m.default).catch(() => fetch(url).then(r => { if (!r.ok) throw 0; return r.json(); }))
      .then(d => { HW_DATA[x.c] = d; }, () => { U.ws.fail.add(x.c); }).finally(() => { U.ws.loading--; wsDone(); }); });
}
let WS_T = 0;
function wsDone() { clearTimeout(WS_T); WS_T = setTimeout(() => { if (route === 'tap-viet' && U.wr.mode === 'sheet') render(); }, 120); }

/* ---- trang ---- */
function wsTabs() {
  const m = U.wr.mode;
  return `<div class="tabs mb"><button class="${m !== 'sheet' ? 'on' : ''}" data-a="wsMode" data-m="word">✍️ Tập viết theo từ</button><button class="${m === 'sheet' ? 'on' : ''}" data-a="wsMode" data-m="sheet">📄 Bảng tập viết</button></div>`;
}
function vSheet() {
  const cfg = S.settings.ws, L = wsList(), list = wsChosen(L), live = U.ws.live, sel0 = new Set(list.map(x => x.z));
  wsLoad(wsCharsOf(list).map(c => ({ c })));
  const scs = [...(TEXTS[L.sc] ? [[L.sc, textLabel(L.sc)]] : []), ...EX_LESSONS.map(id => [id, `HSK ${LESSONS[id].level} · Bài ${LESSONS[id].n}: ${LESSONS[id].zh}`])];
  const num = (k, lab, a, b) => `<label class="wsopt"><span>${lab}</span>${sel('ws_' + k, 'wsNum', Array.from({ length: b - a + 1 }, (_, i) => [a + i, a + i]), cfg[k])}</label>`;
  const opt = (k, lab, opts) => `<label class="wsopt"><span>${lab}</span>${sel('ws_' + k, 'wsStr', opts, cfg[k])}</label>`;
  const chk = (k, lab) => `<button class="btn sm ${cfg[k] ? 'pri' : ''}" data-a="wsFlag" data-k="${k}" aria-pressed="${!!cfg[k]}">${cfg[k] ? '☑' : '☐'} ${lab}</button>`;
  return `<h1>Tập viết chữ Hán</h1>${wsTabs()}
  <div class="card"><h3>1 · Chọn từ</h3>
   <div class="toolbar"><span class="muted">Từ trong bài:</span>${sel('wssc', 'wsScope', scs, L.sc)}<button class="btn sm" data-a="wsAll">Chọn hết</button><button class="btn sm" data-a="wsNone">Bỏ hết</button></div>
   <div class="chars zh mt6 wswords">${L.all.map(x => `<button class="${sel0.has(x.z) ? 'on' : ''}" data-a="wsPick" data-z="${esc(x.z)}" aria-pressed="${sel0.has(x.z)}">${esc(x.z)}</button>`).join('') || empty('Bài này chưa có từ để tập viết.')}</div>
   <details class="mt" ${U.ws.open ? 'open' : ''}><summary data-a="wsOpen"><b>＋ Thêm từ ngoài bài để luyện thêm</b>${L.extra.length ? ` <span class="chip">${L.extra.length} từ</span>` : ''}</summary>
    <p class="muted small">Mỗi dòng một từ. Có thể thêm pinyin và nghĩa sau dấu «|», ví dụ <span class="zh">吻别 | wěnbié | hôn tạm biệt</span>. Hoặc gõ nhiều từ trên một dòng, cách nhau bằng dấu cách hay dấu phẩy. Từ có trong từ vựng của ứng dụng sẽ tự có pinyin và nghĩa.</p>
    <textarea class="inp zh" id="wscu" data-i="wsDraft" rows="4" placeholder="吻别 | wěnbié | hôn tạm biệt&#10;锤子&#10;焚烧, 网络">${esc(U.ws.draft)}</textarea>
    <div class="row wrap mt6"><button class="btn pri sm" data-a="wsAdd">Dùng các từ này</button>${U.ws.custom ? '<button class="btn sm" data-a="wsDrop">Bỏ các từ thêm</button>' : ''}</div>
    ${L.extra.length ? `<div class="chars zh mt6 wswords">${L.extra.map(x => `<span class="wsx">${esc(x.z)}<small>${esc(x.py)}${x.vi ? ' · ' + esc(x.vi) : ''}</small></span>`).join('')}</div>` : ''}
   </details>
   <p class="muted small mt6">Đang chọn ${list.length} từ${L.extra.length ? ` (${L.extra.length} từ thêm ngoài bài)` : ''}.</p></div>
  <div class="card mt"><h3>2 · Cách trình bày</h3><div class="wsopts">
   ${num('cols', 'Số ô mỗi dòng', 6, 14)}${num('rows', 'Số dòng mỗi chữ', 1, 6)}${num('model', 'Lần viết mẫu đậm mỗi dòng', 0, 3)}${num('ghost', 'Lần viết mờ để tô mỗi dòng', 0, 6)}
   ${opt('grid', 'Kiểu ô', [['tian', '田 Điền tự cách'], ['mi', '米 Mễ tự cách'], ['none', '□ Ô trơn']])}${opt('color', 'Màu kẻ', [['red', 'Đỏ'], ['blue', 'Xanh dương'], ['green', 'Xanh lá'], ['gray', 'Xám']])}</div>
   <div class="row wrap mt">${chk('seq', 'Thứ tự nét')}${chk('py', 'Pinyin')}${chk('mean', 'Nghĩa tiếng Việt')}</div></div>
  <div class="card mt"><div class="row between wrap"><h3>3 · ${live ? 'Luyện trên web' : 'Xem trước bản in'}</h3><div class="row wrap">
   <button class="btn ${live ? '' : 'pri'}" data-a="wsLive" data-v="0">🖨 Bản in</button><button class="btn ${live ? 'pri' : ''}" data-a="wsLive" data-v="1">✍️ Luyện trên web</button>
   ${live ? '<button class="btn" data-a="wsClear">Xóa hết nét</button>' : `<button class="btn jade" data-a="wsPrint" ${list.length ? '' : 'disabled'}>In ngay</button><button class="btn" data-a="wsSave" ${list.length ? '' : 'disabled'}>⬇ Tải bản in (.html)</button>`}</div></div>
   <p class="muted small">${live ? 'Viết bằng ngón tay, bút cảm ứng hoặc chuột vào từng ô. Ô chữ mờ để tô theo, ô trống để tự viết.' : 'Bản in khổ A4 dọc. Nếu nút «In ngay» không mở được hộp thoại in trong chế độ xem này, hãy dùng «Tải bản in», mở tệp vừa tải rồi in (hoặc lưu thành PDF).'}${U.ws.loading ? ` · Đang tải thứ tự nét (${U.ws.loading} chữ)…` : ''}${U.ws.fail && U.ws.fail.size ? ` · ${U.ws.fail.size} chữ không có dữ liệu thứ tự nét, hiện bằng phông chữ.` : ''}</p>
   <div class="wswrap mt">${list.length ? wsDoc(wsTitle(L.sc) + (L.extra.length ? ' · thêm từ ngoài bài' : ''), list, cfg, live) : empty('Chọn ít nhất một từ để tạo bảng tập viết.')}</div>
   <p class="muted small mt">Thứ tự nét lấy từ bộ dữ liệu mở Hanzi Writer (Make Me a Hanzi), không lấy từ giáo trình. Nghĩa tiếng Việt lấy từ bảng từ vựng của ứng dụng.</p></div>`;
}
const wsCat = m => { try { return typeof catArt === 'function' ? catArt(m) : ''; } catch (e) { return ''; } };
function wsDeco(kind) { // kind: 'head' | 'mark' | 'foot'
  const u = wsCat(kind === 'foot' ? 'happy' : 'idle');
  if (kind === 'mark') return u ? `<img class="wsmark" src="${u}" alt="">` : '';
  if (kind === 'head') return `<span class="wslogo">${u ? `<img src="${u}" alt="Tiểu Quất">` : ''}<span><b>Chinese Learning Hub</b><br><span class="zh">小橘陪你学中文</span></span></span>`;
  return `<div class="wsfoot">${u ? `<img src="${u}" alt="">` : ''}<div><b>Tiểu Quất chúc bạn học tốt! 🐾</b><br><span class="zh">小橘祝你学习进步！</span> <span class="wsfpy">Xiǎo Jú zhù nǐ xuéxí jìnbù!</span></div></div>`;
}
function wsDoc(title, list, cfg, live) {
  return `${live ? '' : wsDeco('mark')}<div class="wstitle">${wsDeco('head')}<span class="wstt">${esc(title)}<br>Họ tên: ____________ &nbsp; Ngày: ________</span></div>${wsSheet(list, cfg, live)}${live ? '' : wsDeco('foot')}`;
}
const wsTitle = sc => TEXTS[sc] ? textLabel(sc) : LESSONS[sc] ? `HSK ${LESSONS[sc].level} · Bài ${LESSONS[sc].n} · ${LESSONS[sc].zh}` : '';
(function () { const st = document.createElement('style'); st.textContent = WS_CSS + `
.wswords button{width:auto;min-width:52px;padding:0 12px;white-space:nowrap;font-size:22px}.wsx{display:inline-grid;padding:4px 10px;border-radius:12px;background:var(--accent-soft,#fde8f1);font-size:18px}.wsx small{font-size:11px;color:var(--muted);font-family:var(--f-body,inherit)}
.wsopts{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px}.wsopt{display:grid;gap:4px;font-size:13px}.wsopt span{color:var(--muted)}
.wswrap{position:relative;background:#fff;border-radius:12px;padding:12px;overflow:auto}.wswrap .wssheet{min-width:520px}
@media print{body *{visibility:hidden!important}.wswrap,.wswrap *{visibility:visible!important}.wswrap{position:absolute;left:0;top:0;width:100%;padding:0;border-radius:0}.wswrap canvas{display:none}}`; document.head.appendChild(st); })();

/* ---- vẽ tay trên web ---- */
U.ws.ink = U.ws.ink || {};
function wsMount() {
  document.querySelectorAll('.wscell canvas[data-ws]').forEach(cv => {
    const r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1; cv.width = Math.max(1, r.width * dpr); cv.height = Math.max(1, r.height * dpr);
    const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr); ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = '#1d1d1f'; ctx.lineWidth = Math.max(2.5, r.width / 16);
    const id = cv.dataset.ws, ink = U.ws.ink[id] = U.ws.ink[id] || [];
    const draw = () => { ctx.clearRect(0, 0, r.width, r.height); ink.forEach(s => { ctx.beginPath(); s.forEach(([x, y], i) => { const X = x * r.width, Y = y * r.height; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); if (s.length === 1) ctx.lineTo(s[0][0] * r.width + .1, s[0][1] * r.height); ctx.stroke(); }); };
    draw(); let cur = null;
    const pt = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]; };
    cv.onpointerdown = e => { e.preventDefault(); cv.setPointerCapture(e.pointerId); cur = [pt(e)]; ink.push(cur); draw(); };
    cv.onpointermove = e => { if (!cur) return; cur.push(pt(e)); draw(); };
    cv.onpointerup = cv.onpointercancel = () => { cur = null; };
  });
}

/* ---- tệp in tải về ---- */
function wsFile() {
  const cfg = S.settings.ws, L = wsList(), list = wsChosen(L), title = wsTitle(L.sc) + (L.extra.length ? ' · thêm từ ngoài bài' : '');
  return `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>Bảng tập viết · ${esc(title)}</title><style>@page{size:A4 portrait;margin:12mm}body{margin:0;font-family:'Segoe UI',Arial,sans-serif}.zh{font-family:'KaiTi','STKaiti','Noto Serif SC',serif}.bar{position:sticky;top:0;background:#fff8f0;padding:8px;text-align:center;font-size:14px}.bar button{font-size:14px;padding:6px 14px}@media print{.bar{display:none}}.page{position:relative;max-width:190mm;margin:0 auto}${WS_CSS}</style></head><body><div class="bar">Bảng tập viết — Chinese Learning Hub <button onclick="print()">In / Lưu PDF</button></div><div class="page">${wsDoc(title, list, cfg, false)}</div></body></html>`;
}
let DLS = null; if (window.claude && claude.use) claude.use('downloads').then(d => { DLS = d; }, () => {});

/* ---- hành động ---- */
Object.assign(A, {
  wsMode: d => { U.wr.mode = d.m; },
  wsLive: d => { U.ws.live = d.v === '1'; },
  wsPick: d => { const L = wsList(); if (!U.ws.pick) U.ws.pick = new Set(L.all.slice(0, 6).map(x => x.z)); U.ws.pick.has(d.z) ? U.ws.pick.delete(d.z) : U.ws.pick.add(d.z); U.ws.ink = {}; },
  wsAdd: () => { U.ws.custom = U.ws.draft; U.ws.open = 1; U.ws.ink = {}; if (!wsParse(U.ws.custom).length) toast('Chưa thấy từ tiếng Trung nào trong ô nhập.'); },
  wsOpen: () => { U.ws.open = U.ws.open ? 0 : 1; },
  wsDrop: () => { U.ws.custom = ''; U.ws.draft = ''; U.ws.ink = {}; },
  wsAll: () => { U.ws.pick = new Set(wsList().all.map(x => x.z)); }, wsNone: () => { U.ws.pick = new Set(); },
  wsFlag: d => { S.settings.ws[d.k] = S.settings.ws[d.k] ? 0 : 1; save(); },
  wsClear: () => { U.ws.ink = {}; },
  wsPrint: () => { try { window.print(); } catch (e) { toast('Chế độ xem này không mở được hộp thoại in. Hãy dùng «Tải bản in».'); } return false; },
  wsSave: () => {
    if (!DLS) { toast('Chế độ xem này không cho tải tệp. Hãy dùng «In ngay».'); return false; }
    const L = wsList(), name = 'tap-viet-' + String(L.sc).replace(/\./g, '-') + '.html';
    DLS.save({ filename: name, data: wsFile() }).then(() => toast('Đã tải bản in. Mở tệp rồi bấm «In / Lưu PDF».'), e => { if (e && e.code !== 'declined') toast('Không tải được tệp.'); });
    return false;
  },
});
Object.assign(C, {
  wsNum: (v, el) => { const k = el.id.slice(3); S.settings.ws[k] = +v; const c = S.settings.ws; if (c.model + c.ghost > c.cols) c.ghost = Math.max(0, c.cols - c.model); U.ws.ink = {}; save(); },
  wsStr: (v, el) => { S.settings.ws[el.id.slice(3)] = v; save(); },
  wsScope: v => { U.ws.sc = v; U.ws.pick = null; U.ws.ink = {}; },
});
I.wsDraft = v => { U.ws.draft = v; };

/* ---- gắn vào trang Tập viết ---- */
(function () {
  const r = ROUTES.find(x => x[0] === 'tap-viet'), g = r[3];
  r[3] = (...a) => { if (U.wr.mode === 'sheet') return vSheet(); const h = g(...a), i = h.indexOf('</h1>'); return i < 0 ? wsTabs() + h : h.slice(0, i + 5) + wsTabs() + h.slice(i + 5); };
  const mw = mountWriter; mountWriter = function () { if (U.wr.mode === 'sheet') { if (U.ws.live) wsMount(); return; } return mw.apply(this, arguments); };
  Object.assign(I18N_D, {
    '✍️ Tập viết theo từ': ['✍️ Write by word', '✍️ نوشتن با واژه'], '📄 Bảng tập viết': ['📄 Writing worksheet', '📄 برگهٔ تمرین نوشتن'],
    '1 · Chọn từ': ['1 · Choose words', '۱ · انتخاب واژه‌ها'], 'Từ trong bài:': ['Words in lesson:', 'واژه‌های درس:'], '＋ Thêm từ ngoài bài để luyện thêm': ['＋ Add extra words from outside the lesson', '＋ افزودن واژه از بیرون درس'], 'Dùng các từ này': ['Use these words', 'استفاده از این واژه‌ها'], 'Bỏ các từ thêm': ['Remove extra words', 'حذف واژه‌های افزوده'], 'Lần viết mẫu đậm mỗi dòng': ['Bold model repeats per row', 'تکرار نمونهٔ پررنگ در هر ردیف'], 'Lần viết mờ để tô mỗi dòng': ['Faded repeats to trace per row', 'تکرار کم‌رنگ برای رونویسی در هر ردیف'], '2 · Cách trình bày': ['2 · Layout', '۲ · چیدمان'], '3 · Xem trước bản in': ['3 · Print preview', '۳ · پیش‌نمایش چاپ'], '3 · Luyện trên web': ['3 · Practise on the web', '۳ · تمرین در وب'],
    'Số ô mỗi dòng': ['Cells per row', 'خانه در هر ردیف'], 'Số dòng mỗi chữ': ['Rows per character', 'ردیف برای هر نویسه'], 'Ô chữ mẫu đậm': ['Bold model cells', 'خانهٔ نمونهٔ پررنگ'], 'Ô chữ mờ để tô': ['Faded cells to trace', 'خانهٔ کم‌رنگ برای رونویسی'], 'Kiểu ô': ['Grid style', 'نوع خانه'], 'Màu kẻ': ['Line colour', 'رنگ خط'],
    'Thứ tự nét': ['Stroke order', 'ترتیب خط‌ها'], 'Pinyin': ['Pinyin', 'پین‌یین'], 'Nghĩa tiếng Việt': ['Vietnamese meaning', 'معنی ویتنامی'],
    '🖨 Bản in': ['🖨 Printable', '🖨 نسخهٔ چاپی'], '✍️ Luyện trên web': ['✍️ Practise on the web', '✍️ تمرین در وب'], 'In ngay': ['Print now', 'چاپ'], '⬇ Tải bản in (.html)': ['⬇ Download printable (.html)', '⬇ دریافت نسخهٔ چاپی (.html)'], 'Xóa hết nét': ['Clear all strokes', 'پاک کردن همه'],
    'Chọn hết': ['Select all', 'انتخاب همه'], 'Bỏ hết': ['Clear selection', 'لغو انتخاب'],
  });
  Object.entries(I18N_D).forEach(([k, v]) => { if (!TRM.has(k)) TRM.set(k, v); });
})();
