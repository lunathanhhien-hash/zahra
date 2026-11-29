/* write.js — Tập viết theo TỪ: mỗi từ hiện một hàng ô điền (田字格), viết lần lượt từng chữ của từ. */
'use strict';
S.wwords = S.wwords || {};
U.wr.word = U.wr.word || '';
let HWS = [], WR_RUN = 0;
const hanOf = z => [...z].filter(isHan).join('');
function writeWords(sc) { const out = [], seen = new Set(); vocabIn(sc).forEach(v => { const z = hanOf(v.zh); if (z && !seen.has(z)) { seen.add(z); out.push({ z, v }); } }); return out; }
const wrMsg = t => { const m = $('#wrmsg'); if (m) m.textContent = t; };
function wrBox(c, i, hasHW, cur) {
  return `<div class="wcell"><div class="tzg ${i === cur ? 'cur' : ''}" id="tzg${i}"><svg class="grid" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g stroke="color-mix(in srgb, var(--accent) 45%, transparent)" stroke-width=".35" stroke-dasharray="2 2" fill="none"><path d="M50 0 V100 M0 50 H100 M0 0 L100 100 M100 0 L0 100"/></g></svg>${hasHW ? `<div class="hw" id="hw${i}"></div>` : `<div class="ghost">${esc(c)}</div><canvas id="trace${i}"></canvas>`}</div></div>`;
}
vWrite = function () {
  const w = U.wr, sc = w.scope || S.cur.lesson, list = writeWords(sc);
  let cur = list.find(x => x.z === w.word) || list[0]; if (cur) w.word = cur.z;
  const hasHW = typeof HanziWriter !== 'undefined' && !w.fallback, v = cur && cur.v, rec = cur && S.wwords[cur.z], chars = cur ? [...cur.z] : [];
  const recall = w.mode === 'recall';
  return `<h1>Tập viết theo từ</h1><div class="toolbar"><span class="muted">Phạm vi:</span>${sel('wsc', 'wrScope', [...(TEXTS[sc] ? [[sc, textLabel(sc)]] : []), ...EX_LESSONS.map(id => [id, `HSK ${LESSONS[id].level} · Bài ${LESSONS[id].n}: ${LESSONS[id].zh}`])], sc)}<span class="muted small">${list.length} từ · ${list.filter(x => S.wwords[x.z]).length} từ đã luyện</span></div>
  <div class="card"><div class="wwords zh">${list.map(x => `<button class="${x.z === w.word ? 'on' : ''} ${S.wwords[x.z] ? 'done' : ''}" data-a="wrPickW" data-w="${esc(x.z)}" aria-label="Từ ${esc(x.z)}">${esc(x.z)}</button>`).join('') || empty('Bài này chưa có từ để tập viết.')}</div></div>
  ${cur ? `<div class="card mt"><div class="row between wrap"><div>${recall ? `<div class="fvi">${esc(v.vi)}</div><div class="muted">${esc(v.py)} · Hãy tự viết từ này</div>` : `<span class="hz fbig">${esc(cur.z)}</span> <span class="fpy">${esc(v.py)}</span><div>${esc(v.vi)}${v.en ? ` <span class="muted small">· ${esc(v.en)}</span>` : ''}</div>`}</div>
     <div class="row">${say(v.zh)}${rec ? `<span class="chip st-reviewing">Đã viết ${rec.n} lần</span>` : '<span class="chip">Chưa luyện</span>'}</div></div>
    <div class="wrow mt" style="--n:${chars.length}">${chars.map((c, i) => wrBox(c, i, hasHW, w.pos || 0)).join('')}</div>
    <div class="row wrap mt">${hasHW ? `<button class="btn pri" data-a="wrAnimW">▶ Xem cả từ</button><button class="btn jade" data-a="wrQuizW" data-o="1">✎ Tô theo mẫu</button><button class="btn" data-a="wrQuizW" data-o="0">✎ Viết không mẫu</button><button class="btn ${recall ? 'pri' : ''}" data-a="wrRecall">${recall ? 'Hiện chữ mẫu' : '🧠 Nhớ lại từ nghĩa'}</button>` : `<button class="btn" data-a="wrClearW">Xóa nét</button><button class="btn" data-a="wrGhost">${w.hideGhost ? 'Hiện chữ mẫu' : 'Ẩn chữ mẫu'}</button><button class="btn jade" data-a="wrDoneW">Đã viết xong cả từ</button>`}<button class="btn ghost" data-a="wrNextW">Từ tiếp →</button></div>
    <div id="wrmsg" class="muted small mt6">${hasHW ? (w.msg || `Từ này có ${chars.length} chữ. Bấm «Xem cả từ» để xem thứ tự nét, rồi «Tô theo mẫu»: viết xong chữ này sẽ tự chuyển sang chữ tiếp theo.`) : 'Không tải được dữ liệu thứ tự nét trong chế độ xem này, nên đây là chế độ tô tự do: tô lần lượt từng chữ theo mẫu.'}</div>
    <table class="t kv mt"><tr><td>Từ loại</td><td>${esc(POS[v.pos] || v.pos || '—')}</td></tr><tr><td>Bài</td><td>HSK ${v.level} · Bài ${LESSONS[v.lesson] ? LESSONS[v.lesson].n : ''}</td></tr>${rec ? `<tr><td>Lần gần nhất</td><td>${fmtDate(rec.t)} · ${rec.mis} lỗi nét</td></tr>` : ''}<tr><td>Từng chữ</td><td class="zh">${chars.map(c => `${esc(c)} <span class="muted small">${HW_DATA[c] ? HW_DATA[c].strokes.length + ' nét' : ''}</span>`).join(' · ')}</td></tr></table>
    <p class="muted small mt">Thứ tự nét lấy từ bộ dữ liệu mở Hanzi Writer (Make Me a Hanzi), không lấy từ giáo trình. Khi tô, nét sai sẽ không được nhận; sai 2 lần thì nét đúng nhấp nháy gợi ý.</p></div>` : ''}`;
};
ROUTES.find(r => r[0] === 'tap-viet')[3] = vWrite;
mountWriter = function () {
  HWS = []; WR_RUN++; const w = U.wr; if (!w.word) return; const chars = [...w.word], first = $('#tzg0'); if (!first) return;
  const size = Math.round(first.clientWidth) || 200, recall = w.mode === 'recall';
  if ($('#hw0') && typeof HanziWriter !== 'undefined') {
    try { chars.forEach((c, i) => { HWS[i] = HanziWriter.create('hw' + i, c, { width: size, height: size, padding: Math.round(size * 0.06), showOutline: !recall, showCharacter: false, strokeAnimationSpeed: 1.1, delayBetweenStrokes: 220, strokeColor: '#26231f', radicalColor: '#b3362b', outlineColor: 'rgba(120,100,80,.22)', highlightColor: '#e3863b', drawingColor: '#b3362b', drawingWidth: Math.max(12, size / 18), charDataLoader: hwLoader }); }); }
    catch (e) { w.fallback = true; render(); }
    return;
  }
  chars.forEach((c, i) => { const box = $('#tzg' + i), cv = $('#trace' + i); if (!box || !cv) return; const g = box.querySelector('.ghost'); if (g) { g.style.fontSize = Math.round(size * 0.78) + 'px'; g.style.opacity = w.hideGhost ? 0 : 1; }
    const dpr = window.devicePixelRatio || 1; cv.width = size * dpr; cv.height = size * dpr; const x = cv.getContext('2d'); x.scale(dpr, dpr); x.lineCap = x.lineJoin = 'round'; x.strokeStyle = '#b3362b'; x.lineWidth = Math.max(7, size / 22);
    let down = false; const pt = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.onpointerdown = e => { down = true; cv.setPointerCapture(e.pointerId); const [a, b] = pt(e); x.beginPath(); x.moveTo(a, b); };
    cv.onpointermove = e => { if (!down) return; const [a, b] = pt(e); x.lineTo(a, b); x.stroke(); };
    cv.onpointerup = cv.onpointercancel = () => { down = false; }; });
};
function markCur(i) { document.querySelectorAll('.wrow .tzg').forEach((b, k) => { b.classList.toggle('cur', k === i); b.classList.toggle('ok', k < i); }); U.wr.pos = i; }
function wordRecord(mis) { const z = U.wr.word, r = S.wwords[z] || { n: 0, mis: 0 }; r.n++; r.mis = mis; r.t = now(); S.wwords[z] = r; save(); }
function quizFrom(i, outline, run, total) {
  if (run !== WR_RUN || !HWS[i]) return; const chars = [...U.wr.word]; markCur(i);
  const H = HWS[i]; H.hideCharacter(); outline ? H.showOutline() : H.hideOutline();
  wrMsg(`Chữ ${i + 1}/${chars.length}: ${outline ? 'tô theo mẫu' : 'tự viết'} «${U.wr.mode === 'recall' ? '?' : chars[i]}».`);
  H.quiz({ showHintAfterMisses: 2, highlightOnComplete: true,
    onMistake: s => wrMsg(`Chữ ${i + 1}/${chars.length} · nét ${s.strokeNum + 1} chưa đúng (${s.mistakesOnStroke} lần).`),
    onCorrectStroke: s => wrMsg(`Chữ ${i + 1}/${chars.length} · đúng nét ${s.strokeNum + 1}! Còn ${s.strokesRemaining} nét.`),
    onComplete: s => { if (run !== WR_RUN) return; U.wr.ch = chars[i]; wrRecord(s.totalMistakes); const t = total + s.totalMistakes;
      if (i + 1 < chars.length) return setTimeout(() => quizFrom(i + 1, outline, run, t), 450);
      markCur(chars.length); wordRecord(t); U.wr.msg = t ? `Xong từ ${U.wr.word}! Sai ${t} nét. Tiểu Quất khen bạn chăm chỉ!` : `Hoàn hảo! Viết từ ${U.wr.word} không sai nét nào, meo!`; wrMsg(U.wr.msg); toast(U.wr.msg);
      if (U.wr.mode === 'recall') HWS.forEach(h => h.showCharacter()); } });
}
function animFrom(i, run) { if (run !== WR_RUN || !HWS[i]) return; markCur(i); const H = HWS[i]; H.showOutline(); H.animateCharacter({ onComplete: () => setTimeout(() => animFrom(i + 1, run), 250) }); }
Object.assign(A, {
  writeWord: d => { const v = VBY[d.id]; U.wr.scope = v.lesson; U.wr.word = hanOf(v.zh); U.wr.pos = 0; U.wr.msg = ''; U.wr.fallback = false; go('tap-viet'); return false; },
  writeText: d => { U.wr.scope = d.id; U.wr.word = ''; U.wr.pos = 0; U.wr.msg = ''; go('tap-viet'); return false; },
  wrPickW: d => { U.wr.word = d.w; U.wr.pos = 0; U.wr.msg = ''; },
  wrNextW: () => { const L = writeWords(U.wr.scope || S.cur.lesson), i = L.findIndex(x => x.z === U.wr.word); if (L.length) { U.wr.word = L[(i + 1) % L.length].z; U.wr.pos = 0; U.wr.msg = ''; } },
  wrAnimW: () => { if (!HWS.length) return false; const run = ++WR_RUN; HWS.forEach(h => { h.cancelQuiz && h.cancelQuiz(); h.hideCharacter(); }); wrMsg('Xem thứ tự nét từng chữ của từ…'); animFrom(0, run); return false; },
  wrQuizW: d => { if (!HWS.length) return false; const run = ++WR_RUN; HWS.forEach(h => { h.cancelQuiz && h.cancelQuiz(); h.hideCharacter(); }); quizFrom(0, d.o === '1' && U.wr.mode !== 'recall', run, 0); return false; },
  wrRecall: () => { U.wr.mode = U.wr.mode === 'recall' ? '' : 'recall'; U.wr.pos = 0; U.wr.msg = U.wr.mode === 'recall' ? 'Chế độ nhớ lại: chỉ thấy nghĩa và pinyin. Bấm «Viết không mẫu» để viết cả từ.' : ''; },
  wrClearW: () => { document.querySelectorAll('.wrow canvas').forEach(cv => cv.getContext('2d').clearRect(0, 0, cv.width, cv.height)); return false; },
  wrDoneW: () => { [...U.wr.word].forEach(c => { U.wr.ch = c; wrRecord(0); }); wordRecord(0); A.wrClearW(); toast('Đã ghi một lần luyện viết từ ' + U.wr.word + '.'); }
});
C.wrScope = v => { U.wr.scope = v; U.wr.word = ''; U.wr.pos = 0; U.wr.msg = ''; };
