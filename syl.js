/* ---------- Trung tâm ngữ pháp › tab «Đề cương HSK 3.0» ----------
   Dữ liệu SYL30 (data14.js): mục ngữ pháp và câu ví dụ lấy từ 新版HSK考试大纲 (2021);
   pinyin, tên tiếng Việt, công thức, giải thích, lỗi thường gặp và bản dịch do AI viết. */
U.syl = { lv: '1', q: '', sel: null };
function sylAll() { return Object.entries(SYL30).flatMap(([lv, L]) => L.map(p => Object.assign({ lv }, p))); }
function sylFind(c) { return sylAll().find(p => p.c === c); }
function sylKeys(p) { const t = p.t.split(/[：:]/).pop(); return t.split(/[、，,；;\/]/).map(s => s.replace(/[（）()\d…⋯“”"＋+—\s]/g, '')).filter(s => s && s.length <= 4 && /[一-鿿]/.test(s)); }
function sylInStory(p) { const ks = sylKeys(p); if (!ks.length) return []; const ser = typeof serVisible === 'function' ? serVisible : () => true;
  const hit = LINES.filter(l => l.zh && l.zh.length <= 36 && ks.some(k => l.zh.includes(k)) && (() => { try { return ser(l.text); } catch (e) { return true; } })());
  const near = hit.filter(l => !l.lesson || +String(l.lesson)[0] <= +p.lv), pool = near.length >= 3 ? near : hit;
  return pool.slice().sort(() => Math.random() - .5).slice(0, 3); }
function sylTabs(on) { return `<div class="tabs sylTabs" role="tablist"><button class="tab ${on === 'book' ? 'on' : ''}" data-a="sylTab" data-t="book" role="tab" aria-selected="${on === 'book'}">📗 Theo giáo trình</button><button class="tab ${on === 'syl' ? 'on' : ''}" data-a="sylTab" data-t="syl" role="tab" aria-selected="${on === 'syl'}">📘 Đề cương HSK 3.0</button></div>`; }
function sylEx(e) { if (e[3]) return `<div class="sylsub">${esc(e[0])}${e[2] ? ` <span class="muted">· ${esc(e[2])}</span>` : ''}</div>`;
  return `<div class="ex"><div class="row between"><span class="zh">${esc(e[0])}</span><span>${say(e[0])}<span class="chip book">đề cương</span></span></div>${e[1] ? `<div class="py">${esc(e[1])}</div>` : ''}${e[2] ? `<div>${esc(e[2])}</div>` : ''}</div>`; }
function vSylDetail(p) { const st = sylInStory(p), all = SYL30[p.lv], i = all.findIndex(x => x.c === p.c), prev = all[i - 1], next = all[i + 1];
  return `${sylTabs('syl')}<button class="btn ghost" data-a="sylBack">← Danh sách HSK ${p.lv}</button>
  <div class="eyebrow">HSK 3.0 · Cấp ${p.lv} · 【${esc(p.c)}】 · ${esc(p.cat)}</div><h1 class="zh">${esc(p.t)}</h1><p class="lead">${esc(p.vi)}</p><div class="formula">${esc(p.f)}</div>
  <div class="grid g2 mt"><div class="card srcai"><h3>Giải thích <span class="chip ai">AI</span></h3><p>${esc(p.use)}</p>${p.err ? `<p><b>Lỗi thường gặp.</b> <span class="zh">${esc(p.err)}</span></p>` : ''}</div>
  <div class="card"><h3>Câu trong truyện của bạn</h3>${st.length ? st.map(l => `<div class="ex"><div class="row between"><span class="zh">${esc(l.zh)}</span>${say(l.zh)}</div><div class="py">${esc(l.py || '')}</div><div>${esc(l.vi || '')}</div></div>`).join('') : '<p class="muted">Chưa tìm thấy câu nào trong các bài đã có dùng mục này.</p>'}</div></div>
  <div class="card mt"><h3>Ví dụ của đề cương</h3>${p.ex.map(sylEx).join('')}<p class="muted small">Câu ví dụ lấy từ đề cương chính thức 新版HSK考试大纲 (bản OCR); pinyin và bản dịch tiếng Việt do AI bổ sung.</p></div>
  <div class="row mt wrap">${prev ? `<button class="btn" data-a="sylOpen" data-c="${prev.c}">← 【${esc(prev.c)}】</button>` : ''}${next ? `<button class="btn" data-a="sylOpen" data-c="${next.c}">【${esc(next.c)}】 →</button>` : ''}
  <button class="btn" data-a="noteFor" data-cat="gram" data-t="${esc('【' + p.c + '】' + p.t + ' — ' + p.f)}">Thêm ghi chú</button><button class="btn" data-a="tutorAsk" data-m="grammar" data-t="${esc('Giải thích thêm mục ngữ pháp HSK 3.0 【' + p.c + '】' + p.t + ' và cho tôi 3 ví dụ mới.')}">Hỏi gia sư AI</button></div>`; }
function vSyl() { const f = U.syl; if (f.sel) { const p = sylFind(f.sel); if (p) return vSylDetail(p); }
  const lvs = Object.keys(SYL30), q = f.q.trim().toLowerCase(), hide1 = typeof serCur === 'function' && serCur() === 2;
  const pool = q ? sylAll().filter(p => [p.t, p.vi, p.f, p.c].some(s => s.toLowerCase().includes(q))) : (SYL30[f.lv] || []).map(p => Object.assign({ lv: f.lv }, p));
  let h = '', last = ''; pool.forEach(p => { const k = p.lv + p.cat.split(' › ')[0]; if (k !== last) { last = k; h += `<div class="vghead mt"><b>HSK ${p.lv} · ${esc(p.cat.split(' › ')[0])}</b></div>`; }
    h += `<button class="grow-row" data-a="sylOpen" data-c="${p.c}"><span class="zh"><b>【${esc(p.c)}】</b> ${esc(p.t.length > 26 ? p.t.slice(0, 26) + '…' : p.t)}</span><span>${esc(p.vi)}</span><span class="mono">${esc(p.f)}</span></button>`; });
  const tot = lvs.reduce((n, l) => n + SYL30[l].length, 0);
  return `<h1>Trung tâm ngữ pháp</h1>${sylTabs('syl')}<p class="muted">Danh mục ngữ pháp chính thức của đề cương HSK 3.0 (2021): ${tot} mục cho cấp ${lvs.join(', ')}. Mỗi mục có ví dụ của đề cương, pinyin, bản dịch và lời giải thích tiếng Việt.</p>
  <div class="toolbar"><input class="inp" id="syq" data-i="syq" value="${esc(f.q)}" placeholder="Tìm: 比, 把, so sánh, bổ ngữ…" aria-label="Tìm ngữ pháp đề cương">${sel('sylv', 'sylLv', lvs.filter(l => !(hide1 && l === '1')).map(l => [l, 'HSK ' + l + ' (' + SYL30[l].length + ' mục)']), f.lv)}</div>${h || '<p class="muted mt">Không có mục nào khớp.</p>'}`; }
(function () {
  if (typeof serCur === 'function' && serCur() === 2) U.syl.lv = '2';
  U.gram.tab = U.gram.tab || 'book';
  const R = ROUTES.find(r => r[0] === 'ngu-phap'), _v = R[3];
  R[3] = () => U.gram.tab === 'syl' ? vSyl() : (h => h.replace('<h1>Trung tâm ngữ pháp</h1>', '<h1>Trung tâm ngữ pháp</h1>' + sylTabs('book')))(_v());
  Object.assign(A, { sylTab: d => { U.gram.tab = d.t; U.gram.sel = null; U.syl.sel = null; $('#main').scrollTop = 0; }, sylOpen: d => { U.gram.tab = 'syl'; U.syl.sel = d.c; if (route !== 'ngu-phap') go('ngu-phap'); $('#main').scrollTop = 0; }, sylBack: () => { U.syl.sel = null; } });
  Object.assign(C, { sylLv: v => { U.syl.lv = v; U.syl.q = ''; } });
  Object.assign(I, { syq: v => { U.syl.q = v; return true; } });
  const css = document.createElement('style');
  css.textContent = `.sylTabs{display:flex;gap:8px;margin:6px 0 12px;flex-wrap:wrap}.sylTabs .tab{border:1px solid var(--line,#e6d6c6);background:#fff;border-radius:999px;padding:6px 14px;font:inherit;cursor:pointer}.sylTabs .tab.on{background:var(--accent,#c4473a);color:#fff;border-color:transparent}
.sylsub{margin:12px 0 4px;font-weight:700;color:var(--accent-2,#8a3a2a)}`;
  document.head.appendChild(css);
})();
