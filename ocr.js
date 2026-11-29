/* ocr.js — nhận dạng chữ từ ảnh chụp hoặc PDF sách của người học (chạy trong trình duyệt),
   điền vào khung nhập bài khóa / câu hỏi. Dữ liệu tiếng Trung: chi_sim.traineddata chisim.js = chi_sim.traineddata (base64) của Tesseract (Apache-2.0). */
'use strict';
S.myq = S.myq || {};
const OCR = { worker: null, pdf: null, pdfName: '', busy: false, msg: '', pct: 0, err: '' };
const PDF_OFF = { 1: 15, 2: 6, 3: 12 };
const loadScript = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('load ' + src)); document.head.appendChild(s); });
function ocrMsg(m, p) { OCR.msg = m; if (p !== undefined) OCR.pct = p; const el = $('#ocrst'); if (el) el.innerHTML = ocrStatus(); }
const ocrStatus = () => OCR.err ? `<span class="bad-t">${esc(OCR.err)}</span>` : OCR.busy ? `${esc(OCR.msg)} <div class="bar"><i style="width:${Math.round(OCR.pct * 100)}%"></i></div>` : esc(OCR.msg);
async function getWorker() {
  if (OCR.worker) return OCR.worker;
  ocrMsg('Đang tải bộ nhận dạng chữ (lần đầu hơi lâu)…', 0);
  if (!window.Tesseract) await loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js');
  ocrMsg('Đang tải dữ liệu chữ Hán (2,4 MB)…', .1);
  if (!window.CHI_SIM_B64) await loadScript('chisim.js');
  const bin = atob(window.CHI_SIM_B64), data = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) data[i] = bin.charCodeAt(i);
  OCR.worker = await Tesseract.createWorker([{ code: 'chi_sim', data }], 1, { gzip: false, cacheMethod: 'none',
    logger: m => { if (m.status === 'recognizing text') ocrMsg('Đang đọc chữ…', m.progress); else if (m.status) ocrMsg('Đang chuẩn bị: ' + m.status, m.progress || 0); } });
  return OCR.worker;
}
async function getPdfjs() {
  if (window.pdfjsLib) return window.pdfjsLib;
  await loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  return pdfjsLib;
}
async function pdfPageCanvas(n) { const pg = await OCR.pdf.getPage(n), vp = pg.getViewport({ scale: 2.4 }), cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height; await pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise; return cv; }
async function imageCanvas(file) { const bmp = await createImageBitmap(file), k = Math.min(2.5, Math.max(1, 2200 / bmp.width)), cv = document.createElement('canvas'); cv.width = bmp.width * k; cv.height = bmp.height * k; const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, cv.width, cv.height); x.drawImage(bmp, 0, 0, cv.width, cv.height); return cv; }
const HZ = /[\u3400-\u9fff]/g, ZP = '\u3400-\u9fff，。！？、：；“”‘’（）《》…—';
function cleanOcr(txt, keepNum) {
  let L = txt.split('\n').map(l => l.replace(new RegExp(`(?<=[${ZP}])\\s+(?=[${ZP}])`, 'g'), '').replace(/\s*\?\s*$/, '？').replace(/\s*!\s*$/, '！').trim())
    .filter(l => { const h = (l.match(HZ) || []).length, n = l.replace(/\s/g, '').length; return h >= 2 && h / n >= (keepNum ? .35 : .5); });
  if (keepNum) return L.join('\n');
  const SP = /^([\u3400-\u9fff]{1,4})\s*[\]】|｜」:：）)]\s*/;
  L = L.map(l => l.replace(/^[^\u3400-\u9fff]+(?=[\u3400-\u9fff]{1,4}\s*[\]】|｜」:：）)])/, '').replace(SP, '$1：').replace(/：\s*[\]】|｜」）)]\s*/, '：'))
    .filter(l => !/^[《〈（(]\s*\d|^[A-DＡ-Ｄ]\s/.test(l));
  const out = []; L.forEach(l => { const prev = out[out.length - 1]; if (prev && !/^[\u3400-\u9fff]{1,4}：/.test(l) && !/[。！？”…]$/.test(prev)) out[out.length - 1] = prev + l; else out.push(l); });
  return out.join('\n'); }
async function runOcr(target, canvases) {
  const sel = target === 'q' ? '#myqx' : '#mytx', pre = ($(sel) || {}).value || '';
  OCR.busy = true; OCR.err = ''; render(); if ($(sel)) $(sel).value = pre; let res = pre;
  try { const w = await getWorker(); let out = [];
    for (let i = 0; i < canvases.length; i++) { ocrMsg(`Đang đọc trang ${i + 1}/${canvases.length}…`, 0); const cv = await canvases[i](); const r = await w.recognize(cv); out.push(cleanOcr(r.data.text, target === 'q')); }
    const add = out.filter(Boolean).join('\n'), cur = ($(sel) || {}).value ?? pre;
    if (!add) { OCR.msg = 'Không nhận ra chữ Hán nào. Thử ảnh rõ hơn, chụp thẳng và đủ sáng.'; res = cur; }
    else { res = (cur.trim() ? cur.trim() + '\n' : '') + add; OCR.msg = `Đã nhận dạng ${add.split('\n').length} dòng. Hãy so với sách, sửa chữ sai rồi bấm Lưu.`; }
  } catch (e) { res = ($(sel) || {}).value ?? pre; OCR.err = 'Không tải hoặc chạy được bộ nhận dạng chữ trong trình xem này (' + (e && e.message || e) + '). Bạn vẫn có thể dán chữ vào ô.'; OCR.worker = null; }
  OCR.busy = false; render(); if ($(sel)) $(sel).value = res;
}
function ocrBlock(tid, target) { const T = TEXTS[tid], off = PDF_OFF[T.lesson[0]] || 0, p0 = (+T.p || 0) + off;
  return `<div class="ocr mt6"><div class="row wrap"><label class="btn jade" ${OCR.busy ? 'aria-disabled="true"' : ''}>📷 Đọc từ ảnh hoặc PDF sách<input type="file" accept="image/*,application/pdf" data-ocr="${target}" data-tid="${tid}" hidden ${OCR.busy ? 'disabled' : ''}></label>
   ${OCR.pdf ? `<span class="small muted">PDF: ${esc(OCR.pdfName)}</span><label class="small">Trang PDF <input class="inp" id="ocrpg-${target}" style="width:90px" value="${target === 'q' ? p0 + 1 : p0}-${target === 'q' ? p0 + 2 : p0 + 1}"></label><button class="btn" data-a="ocrPdf" data-t="${target}" ${OCR.busy ? 'disabled' : ''}>Đọc các trang này</button>` : ''}</div>
   <div class="small muted mt6" id="ocrst">${ocrStatus() || (target === 'q' ? 'Chụp trang bài tập của 课文 này, hoặc mở PDF sách một lần rồi chọn trang.' : `Chụp trang bài khóa (sách tr.${T.p}), hoặc mở file PDF sách một lần, sau đó app tự lấy đúng trang cho từng 课文.`)}</div></div>`; }
document.addEventListener('change', async e => { const inp = e.target.closest('input[data-ocr]'); if (!inp || !inp.files || !inp.files[0]) return; const f = inp.files[0], target = inp.dataset.ocr;
  if (/pdf/i.test(f.type) || /\.pdf$/i.test(f.name)) { const keepT = ($('#mytx') || {}).value, keepQ = ($('#myqx') || {}).value; const restore = () => { if ($('#mytx') && keepT !== undefined) $('#mytx').value = keepT; if ($('#myqx') && keepQ !== undefined) $('#myqx').value = keepQ; }; OCR.busy = true; OCR.err = ''; ocrMsg('Đang mở PDF…', 0); render();
    try { const lib = await getPdfjs(); OCR.pdf = await lib.getDocument({ data: await f.arrayBuffer() }).promise; OCR.pdfName = f.name; OCR.msg = `Đã mở ${f.name} (${OCR.pdf.numPages} trang). Kiểm tra số trang rồi bấm «Đọc các trang này».`; }
    catch (err) { OCR.err = 'Không mở được PDF trong trình xem này. Hãy chụp màn hình trang sách và tải ảnh lên.'; }
    OCR.busy = false; render(); restore(); return; }
  runOcr(target, [() => imageCanvas(f)]); });
Object.assign(A, {
  ocrPdf: d => { const v = ($('#ocrpg-' + d.t) || {}).value || '', m = v.match(/(\d+)\s*(?:[-–]\s*(\d+))?/); if (!m || !OCR.pdf) return false; const a = +m[1], b = Math.min(+(m[2] || m[1]), a + 5, OCR.pdf.numPages);
    const pages = []; for (let n = a; n <= b; n++) pages.push(() => pdfPageCanvas(n)); runOcr(d.t, pages); return false; },
  myqSave: d => { const v = ($('#myqx') || {}).value || ''; if (!v.trim()) { delete S.myq[d.id]; } else S.myq[d.id] = { raw: v, ans: (S.myq[d.id] || {}).ans || {}, fb: (S.myq[d.id] || {}).fb || {}, t: now() }; MYQ.edit = ''; save(); toast('Đã lưu câu hỏi của sách.'); },
  myqEdit: d => { MYQ.edit = d.id; },
  myqCancel: () => { MYQ.edit = ''; },
  myqCheck: d => { const tid = d.id, qs = myQs(tid), m = S.myq[tid]; qs.forEach((q, i) => { const el = $('#myqa-' + i); if (el) m.ans[i] = el.value; }); save();
    if (CAPS !== 'on') { toast('Đã lưu câu trả lời. Gia sư AI chưa sẵn sàng để chấm.'); return; } if (MYQ.busy) return false; MYQ.busy = tid;
    const T = TEXTS[tid], text = T.L.map(l => (l.sp ? l.sp + '：' : '') + l.zh).join('\n');
    const prompt = `Bạn là giáo viên tiếng Trung chấm bài cho người Việt (HSK ${T.lesson[0]}). Bài khóa:\n${text || '(chưa nhập)'}\n\nCâu hỏi và câu trả lời của học viên:\n` + qs.map((q, i) => `${i + 1}. ${q}\nTrả lời: ${m.ans[i] || '(bỏ trống)'}`).join('\n') + `\n\nTrả về MỘT mảng JSON ${qs.length} phần tử, mỗi phần tử {"ok": true/false, "fb": "nhận xét ngắn bằng tiếng Việt, nêu đáp án đúng và vì sao"}. Chỉ trả JSON.`;
    AI(prompt, { cache: false }).then(r => { const s = r.text, arr = JSON.parse(s.slice(s.indexOf('['), s.lastIndexOf(']') + 1)); m.fb = {}; arr.forEach((x, i) => { m.fb[i] = { ok: !!x.ok, fb: String(x.fb || '') }; S.attempts.push({ t: now(), k: 'book', ok: x.ok ? 1 : 0, l: T.lesson }); }); bump(arr.length); save(); })
      .catch(() => toast('Gia sư AI chưa chấm được. Thử lại sau nhé.')).finally(() => { MYQ.busy = ''; render(); });
  }
});
/* ---- Câu hỏi của sách ---- */
const MYQ = { edit: '', busy: '' };
function myQs(tid) { const m = S.myq[tid]; if (!m) return []; const out = [];
  m.raw.split('\n').map(x => x.trim()).filter(Boolean).forEach(l => { if (/^([（(]?\d+[)）.、．]|[一二三四五六七八九十]+[、.．])/.test(l) || !out.length) out.push(l); else out[out.length - 1] += '\n' + l; }); return out; }
function myQCard(tid) { const m = S.myq[tid], qs = myQs(tid);
  if (!m || MYQ.edit === tid) return `<div class="card mt"><div class="eyebrow">Câu hỏi của sách cho 课文 này</div><p class="muted small">Đọc trang bài tập bằng ảnh/PDF, hoặc dán câu hỏi vào ô. Mỗi câu hỏi bắt đầu bằng số thứ tự (1. 2. …); các dòng lựa chọn đi ngay sau câu hỏi.</p>
    <textarea id="myqx" class="zh" rows="6" style="width:100%;font-size:17px;line-height:1.7">${esc(m ? m.raw : '')}</textarea>${ocrBlock(tid, 'q')}
    <div class="row mt6"><button class="btn pri" data-a="myqSave" data-id="${tid}">Lưu câu hỏi</button>${m ? '<button class="btn" data-a="myqCancel">Đóng</button>' : ''}</div></div>`;
  return `<div class="card mt"><div class="row between wrap"><div class="eyebrow">Câu hỏi của sách · ${qs.length} câu</div><button class="btn sm" data-a="myqEdit" data-id="${tid}">✎ Sửa</button></div>
   ${qs.map((q, i) => { const f = (m.fb || {})[i]; return `<div class="bq mt6"><div class="zh" style="white-space:pre-line;font-size:17px">${esc(q)}</div><input class="inp zh" id="myqa-${i}" value="${esc((m.ans || {})[i] || '')}" placeholder="Câu trả lời của bạn" aria-label="Trả lời câu ${i + 1}">${f ? `<div class="small mt6 ${f.ok ? 'ok-t' : 'bad-t'}"><b>${f.ok ? 'Đúng.' : 'Chưa đúng.'}</b> ${esc(f.fb)}</div>` : ''}</div>`; }).join('')}
   <div class="row mt"><button class="btn pri" data-a="myqCheck" data-id="${tid}" ${MYQ.busy ? 'disabled' : ''}>${MYQ.busy === tid ? 'Tiểu Quất đang chấm…' : CAPS === 'on' ? 'Lưu và nhờ Tiểu Quất chấm' : 'Lưu câu trả lời'}</button></div>${CAPS === 'on' ? '' : '<p class="muted small">Gia sư AI chưa kết nối nên chưa chấm tự động được; câu trả lời vẫn được lưu.</p>'}</div>`; }
const insBeforeLastCard = (h, add) => { const i = h.lastIndexOf('<div class="card mt">'); return i < 0 ? h + add : h.slice(0, i) + add + h.slice(i); };
const _rdO = vReading; vReading = function () { const h = _rdO(), T = TEXTS[S.cur.text]; return T && !T.ai && T.L.length ? insBeforeLastCard(h, myQCard(T.id)) : h; };
ROUTES.find(r => r[0] === 'bai-doc')[3] = vReading;
const _bkO = vBookText; vBookText = function (tid, T, L, ids, ix) { return insBeforeLastCard(_bkO(tid, T, L, ids, ix), myQCard(tid)); };
