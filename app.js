/* Chinese Learning Hub — logic ứng dụng (một tệp, không cần build). */
'use strict';
const DAY = 864e5, KEY = 'clh-v1';
const $ = (s, r) => (r || document).querySelector(s);
const now = () => Date.now();
const dkey = t => { const d = new Date(t || Date.now()); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const uniqBy = (a, k) => { const s = new Set(); return a.filter(x => !s.has(x[k]) && s.add(x[k])); };
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const fmtDate = t => new Date(t).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });

/* ---------- Dữ liệu dẫn xuất ---------- */
const LESSONS = {}, VOCAB = [], LINES = [], WORD = {}, GLIST = [];
Object.entries(GRAMMAR_AI).forEach(([id, a]) => { GRAMMAR[id] = { lesson: id.slice(1, id.indexOf('-')), vi: a[0], formula: a[1], book: '', pos: '', use: a[2], ex: a[3].map(e => [...e, 'ai']), err: a[4] ? [`✗ ${a[4][0]} → ✓ ${a[4][1]} ${a[4][2]}`] : [], pair: a[4], cmp: '', ai: true }; });
[...Object.entries(AITEXT).map(([k, a]) => [k, k + '.a', a, false]), ...Object.entries(typeof SIDETEXT !== 'undefined' ? SIDETEXT : {}).map(([k, a]) => [k.split('.').slice(0, 2).join('.'), k, a, true])].forEach(([les, tid, a, side]) => { const old = TEXTS[tid] || {};
  TEXTS[tid] = { ai: true, side, p: old.p || '', au: '', wau: '', scene: a[0], lines: a[1].map(r => { const f = r.split('|'); return [f[0], f[1], f[2], f[3], f[4].split(' ').join('|'), '', f[5] ? ['g' + les + '-' + f[5]] : []]; }) };
  RC[tid] = [].concat(a[2]).map(s => { const q = s.split('|'), ev = a[1][+q[4]].split('|'); return { ui: 'single', p: q[0], o: [[q[1], 1, `Căn cứ: «${ev[1]}»`], [q[2], 0, 'Không khớp với nội dung hội thoại.'], [q[3], 0, 'Không khớp với nội dung hội thoại.']], e: `${ev[1]} (${ev[2]}) — ${ev[3]}` }; }); });
const BV = typeof BOOKVOCAB !== 'undefined' ? BOOKVOCAB : {}, TM5 = typeof TEXTMETA !== 'undefined' ? TEXTMETA : {}, GA5 = typeof GAFTER !== 'undefined' ? GAFTER : {};
Object.entries(BV).forEach(([les, txts]) => txts.forEach((rows, k) => { const tid = les + '.' + (k + 1); if (TEXTS[tid]) return; const m = (TM5[les] || [])[k] || [], n = les.split('.')[1];
  TEXTS[tid] = { book: true, nolines: true, p: m[0] || '', scene: m[1] || '', au: `${n}-${2 * k + 1}`, wau: `${n}-${2 * k + 2}`, lines: [], g: ((GA5[les] || [])[k] || []).map(x => 'g' + les + '-' + x) }; }));
if (typeof OBJ2 !== 'undefined') Object.assign(OBJECTIVES, OBJ2);
if (typeof GBOOK !== 'undefined') Object.entries(GBOOK).forEach(([g, t]) => { if (GRAMMAR[g] && !GRAMMAR[g].book) GRAMMAR[g].book = t; });
if (typeof GEXBOOK !== 'undefined') Object.entries(GEXBOOK).forEach(([g, z]) => { if (GRAMMAR[g]) GRAMMAR[g].ex.unshift([z, '', '', 'book']); });
const textKey = t => { const T = TEXTS[t], p = t.split('.'); return [+p[0], +p[1], T.ai && !T.side ? 99 : +p[2]]; };
const ktag = T => T.s2 ? 'Địa phủ' : T.past ? 'Hồi ức Anahita' : '课文 ' + T.n;
const tShort = t => { const T = TEXTS[t]; if (T.s2) return ((T.scene || '').match(/^Địa phủ \d+/) || ['Địa phủ'])[0].replace('Địa phủ', 'Tập') + ' · Bộ 2 «Địa phủ nói tôi chưa hết tuổi thọ»'; if (T.side) return (T.past ? '' : ktag(T) + ' · ') + ((T.scene || '').match(/^(Ngoại truyện|Hồi ức Anahita) \d+/) || ['Ngoại truyện'])[0]; if (!T.ai) return ktag(T); const m = (T.scene || '').match(/^(Tập \d+)/); return (m ? m[1] + ' · ' : '') + 'Bộ 1 «Nhật ký nghìn năm của Tiểu Quất» (AI viết)'; };
const numbered = g => g.ai && !g.book && /（\d+）/.test(g.zh || '');
LEVELS.forEach(lv => lv.lessons.forEach(([n, zh, en, vi, page, gs]) => {
  const id = lv.id + '.' + n;
  const gram = gs ? gs.split(';').map((s, i) => { const [gz, ge] = s.split('='); const gid = 'g' + id + '-' + (i + 1); if (GRAMMAR[gid] && !GRAMMAR[gid].zh) { GRAMMAR[gid].zh = gz; GRAMMAR[gid].p = page + ' trở đi'; } return { id: gid, zh: gz, en: ge || '', lesson: id, detail: !!GRAMMAR[gid] }; }) : [];
  LESSONS[id] = { id, level: lv.id, n, zh, en, vi, page, gram, book: lv.book, texts: Object.keys(TEXTS).filter(t => t.startsWith(id + '.')).sort((a, b) => textKey(a)[2] - textKey(b)[2]) }; LESSONS[id].nbook = LESSONS[id].texts.filter(t => !TEXTS[t].ai).length; LESSONS[id].nfull = LESSONS[id].texts.filter(t => !TEXTS[t].ai && !TEXTS[t].nolines).length;
  GLIST.push(...gram);
}));
let EX_LESSONS = [];
Object.entries(VOCAB_RAW).forEach(([tid, ws]) => ws.forEach((w, i) => {
  const v = { id: 'v' + tid + '-' + (i + 1), zh: w[0], py: w[1], pos: w[2], en: w[3], vi: w[4], use: w[5] || '', text: tid, lesson: tid.slice(0, tid.lastIndexOf('.')), level: tid[0], n: i + 1 };
  VOCAB.push(v); if (!WORD[v.zh]) WORD[v.zh] = v;
}));
Object.entries(TEXTS).forEach(([tid, t]) => { t.id = tid; t.lesson = tid.slice(0, tid.lastIndexOf('.')); t.n = t.ai && !t.side ? 0 : +tid.split('.')[2]; t.past = !!t.side && t.n > 100 && t.n < 300; t.s2 = !!t.side && t.n >= 300;
  t.L = t.lines.map((l, i) => { const o = { id: tid + '#' + i, text: tid, lesson: t.lesson, sp: l[0], zh: l[1], py: l[2], vi: l[3], seg: l[4].split('|'), st: l[5], g: l[6] || [] }; LINES.push(o); return o; }); });
const spy = p => String(p).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ü/g, 'v').toLowerCase().replace(/[\s'’]/g, '');
const IDX = {}, VBY0 = {}; VOCAB.forEach(v => VBY0[v.id] = v);
Object.entries(INDEX).forEach(([lv, str]) => str.split('\n').forEach(row => { let [zh, py, pos, vi, ls] = row.split('|'); const star = zh[0] === '*'; if (star) zh = zh.slice(1); ((IDX[lv] = IDX[lv] || {})[zh] = IDX[lv][zh] || []).push({ zh, py, pos, vi, les: ls.split(',').map(n => lv + '.' + n), star, used: new Set() }); }));
function addWord(lv, o) {
  const old = WORD[o.zh], same = old && spy(old.py) === spy(o.py);
  let id = 'i' + lv + '-' + o.zh + (old && !same ? '-' + spy(o.py) : '');
  if (same || VBY0[id]) id = 'b' + (o.text || o.lesson) + '-' + o.zh; if (VBY0[id]) id += '-' + VOCAB.length;
  const v = Object.assign({ id, level: lv, use: '', en: '', also: [] }, o); if (same) { v.dupOf = old.id; (old.also = old.also || []).push(o.lesson); }
  VOCAB.push(v); VBY0[id] = v; if (!old) WORD[o.zh] = v; return v;
}
LEVELS.forEach(L => L.lessons.forEach(([n]) => { const les = L.id + '.' + n, lv = L.id; if (lv === '1' && n <= 3) return;
  const idxFor = Object.values(IDX[lv] || {}).flat().filter(c => c.les.includes(les));
  if (BV[les]) { let num = 0;
    BV[les].forEach((rows, k) => { const tid = les + '.' + (k + 1); rows.forEach(r => { const [zh, pos, en, py0, vi0] = r.split('|'); num++;
      const ix = IDX[lv] && IDX[lv][zh] || []; let c = ix.find(c => c.les.includes(les) && (!py0 || spy(c.py) === spy(py0))) || ix.find(c => !py0 || spy(c.py) === spy(py0));
      if (!c) for (const l2 of ['1', '2', '3', '4']) { c = (IDX[l2] && IDX[l2][zh] || []).find(c => !py0 || spy(c.py) === spy(py0)); if (c) break; }
      if (c) c.used.add(les);
      addWord(lv, { zh, py: py0 || (c ? c.py : ''), pos: pos || (c ? c.pos : ''), en: en || '', vi: vi0 || (c ? c.vi : ''), text: tid, lesson: les, n: num, star: c ? c.star : false, book: true }); }); });
    idxFor.filter(c => !c.used.has(les)).forEach(c => addWord(lv, { zh: c.zh, py: c.py, pos: c.pos, vi: c.vi, text: null, lesson: les, n: 900, star: c.star, onlyIndex: true }));
  } else idxFor.filter(c => c.les[0] === les).forEach(c => { const old = WORD[c.zh]; if (old && spy(old.py) === spy(c.py)) { old.also = [...new Set([...(old.also || []), ...c.les])].filter(x => x !== old.lesson); return; } addWord(lv, { zh: c.zh, py: c.py, pos: c.pos, vi: c.vi, text: null, lesson: les, n: 0, star: c.star, also: c.les.slice(1) }); });
}));
Object.entries(ALSO).forEach(([z, l]) => { if (WORD[z]) WORD[z].also = l; });
VOCAB.forEach((v, i) => v._i = i); VOCAB.sort((a, b) => a.level - b.level || a.lesson.split('.')[1] - b.lesson.split('.')[1] || (a.text ? +a.text.split('.')[2] || 50 : 60) - (b.text ? +b.text.split('.')[2] || 50 : 60) || a.n - b.n || a._i - b._i);
const TEXT_ORDER = Object.keys(TEXTS).sort((a, b) => { const x = textKey(a), y = textKey(b); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; });
Object.values(LESSONS).forEach(l => l.words = VOCAB.filter(v => v.lesson === l.id).length); EX_LESSONS = Object.values(LESSONS).filter(l => l.words).map(l => l.id);
const vLoc = v => v.text ? textLabel(v.text) : `HSK ${v.level} · Bài ${LESSONS[v.lesson].n}`;
const VBY = {}; VOCAB.forEach(v => VBY[v.id] = v);
GQ.forEach(q => { if (q.g && !q.l) q.l = GRAMMAR[q.g].lesson; if (q.v) q.v = q.v.map(z => WORD[z] ? WORD[z].id : z); q.src = q.src || 'ai'; });
Object.entries(GRAMMAR).filter(([, g]) => g.ai).forEach(([id, g]) => { if (g.pair) GQ.push({ g: id, l: g.lesson, ui: 'single', k: 'mcq1', src: 'ai', p: 'Câu nào đúng ngữ pháp?', zhOpts: 1, o: [[g.pair[1], 1, g.pair[2]], [g.pair[0], 0, g.pair[2]]], e: g.formula });
  g.ex.filter(e => e[2]).forEach(e => { const ds = pick(Object.values(GRAMMAR).filter(x => x !== g).flatMap(x => x.ex).filter(x => x[2] && x[0].length > 4 && x[0] !== e[0]), 3); GQ.push({ g: id, l: g.lesson, ui: 'single', k: 'mcq1', src: 'ai', p: `Câu nào có nghĩa «${e[2]}»?`, zhOpts: 1, o: [[e[0], 1, e[1]], ...ds.map(d => [d[0], 0, `Câu này nghĩa là «${d[2]}».`])], e: `${g.vi}: ${g.formula}` }); }); });
Object.entries(RC).forEach(([tid, qs]) => qs.forEach(q => { q.k = 'rc'; q.t = tid; q.l = TEXTS[tid].lesson; q.src = 'ai'; }));
const gloss = z => WORD[z] ? { py: WORD[z].py, pos: WORD[z].pos, vi: WORD[z].vi } : EXTRA[z] ? { py: EXTRA[z][0], pos: EXTRA[z][1], vi: EXTRA[z][2] } : { py: '', pos: '', vi: '' };
const textLabel = tid => { const t = TEXTS[tid], l = LESSONS[t.lesson]; return `HSK ${l.level} · Bài ${l.n} · ${t.s2 ? ((t.scene || '').match(/^Địa phủ \d+/) || ['Địa phủ'])[0] + ' · Bộ 2' : t.past ? ((t.scene || '').match(/^Hồi ức Anahita \d+/) || ['Hồi ức Anahita'])[0] : t.side ? '课文 ' + t.n + ' · ' + ((t.scene || '').match(/^Ngoại truyện \d+/) || ['Ngoại truyện'])[0] : t.ai ? ((t.scene || '').match(/^Tập \d+/) || ['Phim bộ AI'])[0] : '课文 ' + t.n}`; };
const srcLine = tid => { const t = TEXTS[tid], l = LESSONS[t.lesson]; return t.side ? `Ngoại truyện quán Mèo Cam do AI viết cho Bài ${l.n}, 课文 ${t.n} (dùng từ mới của 课文 này), không phải bài khóa của sách` : t.ai ? `Hội thoại do AI viết cho Bài ${l.n}, không phải bài khóa của sách` : `${l.book}, Bài ${l.n}, 课文 ${t.n}, tr.${t.p}`; };

const KINDS = { seq: 'Sắp xếp lời thoại', write: 'Tập viết', mcq1: 'Trắc nghiệm một đáp án', mcqN: 'Trắc nghiệm nhiều đáp án', blank: 'Điền vào chỗ trống', order: 'Sắp xếp câu', v2z: 'Dịch Việt → Trung', z2v: 'Dịch Trung → Việt', listen: 'Nghe hiểu', dict: 'Chính tả', rc: 'Đọc hiểu', char: 'Nhận diện chữ và pinyin', build: 'Đặt câu', recall: 'Nhớ lại chữ Hán', flash: 'Flashcard', ai: 'Bài tập AI tạo' };
const SKILL = { seq: 'Đọc', write: 'Viết', listen: 'Nghe', dict: 'Nghe', rc: 'Đọc', z2v: 'Đọc', char: 'Đọc', mcq1: 'Đọc', mcqN: 'Đọc', blank: 'Viết', order: 'Viết', v2z: 'Viết', build: 'Viết', recall: 'Viết', flash: 'Từ vựng', ai: 'Tổng hợp' };
const STATES = { new: 'Mới', learning: 'Đang học', reviewing: 'Đang ôn', difficult: 'Khó', mastered: 'Thành thạo' };

/* ---------- Trạng thái (lưu cục bộ trong trình duyệt) ---------- */
const DEF = () => ({ v: 1, settings: { goal: 20, pinyin: false, rate: 0.9, level: '1' }, cur: { lesson: '1.1', text: '1.1.1' }, done: {}, read: {}, favs: {}, srs: {}, attempts: [], sessions: [], mistakes: [], notes: [], days: {}, chat: {}, writing: {} });
let S = DEF(), STORE_OK = true;
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(DEF(), JSON.parse(raw)); S.settings = Object.assign(DEF().settings, S.settings); } catch (e) { STORE_OK = false; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { STORE_OK = false; } }
const U = { wr: { scope: '', ch: '', fallback: false, hideGhost: false, msg: '' }, path: { open: '1', lesson: null }, vocab: { q: '', level: '1', lesson: '', pos: '', fav: false, sel: null }, gram: { q: '', level: '', sel: null, cmp: '' }, rd: { vi: false }, sk: { tab: 'nghe', si: 0, role: '', rtext: '', shown: {} }, lab: { scope: '', kinds: ['mcq1', 'mcqN', 'blank', 'order'], n: 10, timed: false }, rv: { scope: '', n: 10, type: 'vocab' }, tutor: { mode: 'lesson', busy: false, err: '', draft: '' }, nb: { cat: 'fav', q: '', edit: null, form: { title: '', body: '' } }, ses: null, fc: null, heard: '', heardP: '', listening: false, confirm: '' };

/* ---------- SRS ---------- */
function srsUpdate(id, q) {
  const r = S.srs[id] || { reps: 0, int: 0, ease: 2.5, lapses: 0 };
  if (q < 3) { r.reps = 0; r.int = 0; r.lapses++; }
  else { r.reps++; r.int = r.reps === 1 ? 1 : r.reps === 2 ? 3 : Math.round(r.int * r.ease); r.ease = Math.max(1.3, r.ease + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)); }
  r.last = now(); r.next = r.last + r.int * DAY; r.q = q; S.srs[id] = r;
}
const srsState = id => { const r = S.srs[id]; if (!r) return 'new'; if (r.lapses >= 2 && r.int < 7) return 'difficult'; if (r.int >= 21) return 'mastered'; if (r.reps >= 2) return 'reviewing'; return 'learning'; };
const isDue = id => S.srs[id] && S.srs[id].next <= now();
const dueVocab = () => VOCAB.filter(v => isDue(v.id)).sort((a, b) => S.srs[a.id].next - S.srs[b.id].next);
const dueGram = () => Object.keys(GRAMMAR).filter(isDue);
const openMistakes = () => S.mistakes.filter(m => !m.done);
function bump(n) { const k = dkey(); S.days[k] = (S.days[k] || 0) + (n || 1); }
function streak() { let n = 0, t = now(); if (!S.days[dkey(t)]) t -= DAY; while (S.days[dkey(t)]) { n++; t -= DAY; } return n; }
function acc(filter) { const a = S.attempts.filter(filter || (() => true)); return { n: a.length, ok: a.filter(x => x.ok).length }; }

/* ---------- Giọng đọc, AI, nhận dạng giọng nói ---------- */
let TTS = null, AI = null, MIC = null, CAPS = 'wait';
const browserTTS = () => 'speechSynthesis' in window;
const canSpeak = () => !!TTS || browserTTS();
const VOICES = ['buttery', 'airy', 'glassy', 'rounded'];
function speak(text, slow) {
  const rate = Math.max(0.7, Math.min(1.5, (S.settings.rate || 0.9) * (slow ? 0.8 : 1)));
  if (TTS) { TTS.speak(text, { language: 'zh-CN', rate }).catch(() => {}); return; }
  if (browserTTS()) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'zh-CN'; const zv = zhVoice(); if (zv) u.voice = zv; u.rate = rate; speechSynthesis.speak(u); } catch (e) {} }
}
function speakLines(lines) {
  const sp = [...new Set(lines.map(l => l.sp))];
  if (TTS) { TTS.speak(lines.map(l => ({ text: l.zh, voice: VOICES[sp.indexOf(l.sp) % 4], language: 'zh-CN', rate: S.settings.rate }))).catch(() => {}); return; }
  if (browserTTS()) { try { speechSynthesis.cancel(); lines.forEach(l => { const u = new SpeechSynthesisUtterance(l.zh); u.lang = 'zh-CN'; u.rate = S.settings.rate; speechSynthesis.speak(u); }); } catch (e) {} }
}
function initCaps() {
  if (!(window.claude && claude.use)) { CAPS = 'off'; capsChanged(); return; }
  let left = 3; const done = () => { if (--left === 0) { CAPS = 'ready'; capsChanged(); } };
  claude.use('tts').then(t => { TTS = t; if (t) { try { t.onLine(({ id }) => { if (PLAY && id && String(id)[0] === 'L') { PLAY.i = +String(id).slice(1); markLine(PLAY.i); } }); } catch (e) {} } done(); capsChanged(); }, done);
  claude.use('sample').then(a => { AI = a; done(); capsChanged(); }, done);
  claude.use('dictation').then(d => { MIC = d; if (d) { d.onPartial(({ text }) => { U.heardP = text; micPaint(); }); d.onFinal(({ text }) => { U.heard += text; U.heardP = ''; micPaint(); }); d.onState(({ state }) => { U.listening = state === 'listening'; if (!U.listening) recStop(); if (route === 'ky-nang' && !U.ses) render(); }); } done(); capsChanged(); }, done);
}
function micPaint() { const el = $('#heard'); if (el) el.textContent = (U.heard + U.heardP) || '…'; }
function capsChanged() { const el = $('#caps'); if (el) el.innerHTML = capsHTML(); if (!U.ses && !U.fc && ['gia-su', 'cai-dat', 'ky-nang'].includes(route) && !U.tutor.busy && !(document.activeElement && /TEXTAREA|INPUT/.test(document.activeElement.tagName))) render(); }
const dot = on => `<i class="dot ${on ? 'on' : ''}"></i>`;
function capsHTML() {
  return `<div>${dot(STORE_OK)} Lưu cục bộ trên trình duyệt</div><div>${dot(AI)} Gia sư AI ${AI ? 'sẵn sàng' : CAPS === 'wait' ? 'đang kiểm tra' : 'chưa khả dụng'}</div><div>${dot(canSpeak())} Giọng đọc ${TTS ? 'Claude' : browserTTS() ? 'của trình duyệt' : 'chưa khả dụng'}</div><div>${dot(false)} Đám mây: chưa kết nối</div>`;
}

/* ---------- Sinh câu hỏi ---------- */
const TM = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', 'ü': 'ǖǘǚǜ' };
const retone = (py, k) => [...py].map(c => { for (const b in TM) { const i = TM[b].indexOf(c); if (i >= 0) return TM[b][(i + k) % 4]; } return c; }).join('');
const strip = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ü/g, 'u');
const norm = s => String(s).replace(/[\s，。！？、,.!?：:；;“”"'’‘·…—\-]/g, '').toLowerCase();
/* ---------- Chấm điểm phần Nói (dựa trên văn bản máy nhận dạng được) ---------- */
const TONEV = { 'ā': ['a', 1], 'á': ['a', 2], 'ǎ': ['a', 3], 'à': ['a', 4], 'ē': ['e', 1], 'é': ['e', 2], 'ě': ['e', 3], 'è': ['e', 4], 'ī': ['i', 1], 'í': ['i', 2], 'ǐ': ['i', 3], 'ì': ['i', 4], 'ō': ['o', 1], 'ó': ['o', 2], 'ǒ': ['o', 3], 'ò': ['o', 4], 'ū': ['u', 1], 'ú': ['u', 2], 'ǔ': ['u', 3], 'ù': ['u', 4], 'ǖ': ['v', 1], 'ǘ': ['v', 2], 'ǚ': ['v', 3], 'ǜ': ['v', 4], 'ü': ['v', 0] };
const SYLRE = /^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(iang|iong|uang|ueng|ang|eng|ing|ong|uai|uan|ian|iao|van|ai|ei|ao|ou|an|en|in|un|vn|ia|ie|iu|ua|uo|ui|ve|er|a|o|e|i|u|v)/;
function pySyl(py) { // "Wǒmen yìqǐ" → [['wo',3],['men',0],['yi',4],['qi',3]]
  const out = [];
  String(py).toLowerCase().split(/[^a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]+/).filter(Boolean).forEach(ch => {
    let base = '', tones = []; for (const c of ch) { const t = TONEV[c]; base += t ? t[0] : c; tones.push(t ? t[1] : 0); }
    let i = 0; while (i < base.length) {
      const m = base.slice(i).match(SYLRE); if (!m) return;
      let len = m[0].length; const nx = base[i + len];
      if (nx && /[aeiouv]/.test(nx) && /(n|ng|r)$/.test(m[2]) && m[2].length > 1) { len -= 1; } // nǚ'ér, xīān…
      const seg = base.slice(i, i + len); if (!seg) return; let tn = 0; for (let k = i; k < i + len; k++) if (tones[k]) tn = tones[k];
      out.push([seg, tn]); i += len;
    }
  });
  return out;
}
let CHPY = null;
function chpyBuild() {
  CHPY = {}; const add = (zh, py) => { const hz = [...zh].filter(c => /\p{Script=Han}/u.test(c)); let sy = pySyl(py); if (sy.length === hz.length + 0) hz.forEach((c, i) => { (CHPY[c] = CHPY[c] || new Set()).add(sy[i].join('')); }); else if (hz[hz.length - 1] === '儿' && sy.length === hz.length - 1) hz.slice(0, -1).forEach((c, i) => { (CHPY[c] = CHPY[c] || new Set()).add(sy[i].join('')); }); };
  VOCAB.forEach(v => v.py && add(v.zh, v.py)); LINES.forEach(l => l.py && add(l.zh, l.py));
}
const hzOnly = s => [...String(s)].filter(c => /\p{Script=Han}/u.test(c));
function spkCmp(a, b) { // so khớp 1 chữ: 1 đúng, 0.5 đúng âm sai thanh, 0 sai
  if (a === b) return [1, 'ok'];
  const A = CHPY[a], B = CHPY[b]; if (!A || !B) return [0, 'bad'];
  for (const x of A) if (B.has(x)) return [1, 'hom'];
  const bA = new Set([...A].map(x => x.replace(/\d$/, ''))); for (const y of B) if (bA.has(y.replace(/\d$/, ''))) return [0.5, 'tone'];
  return [0, 'bad'];
}
function spkScore(target, heard) {
  if (!CHPY) chpyBuild();
  const T = hzOnly(target), H = hzOnly(heard), n = T.length, m = H.length; if (!n) return null;
  const D = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) D[i][j] = Math.max(D[i - 1][j], D[i][j - 1], D[i - 1][j - 1] + spkCmp(T[i - 1], H[j - 1])[0]);
  const marks = new Array(n).fill(['miss', '']); let i = n, j = m, extra = 0;
  while (i > 0 && j > 0) { const c = spkCmp(T[i - 1], H[j - 1]); if (c[0] > 0 && D[i][j] === D[i - 1][j - 1] + c[0]) { marks[i - 1] = [c[1], H[j - 1]]; i--; j--; } else if (D[i][j] === D[i - 1][j]) i--; else { j--; extra++; } }
  extra += j; const got = D[n][m], pen = Math.min(extra, n) * 0.25, score = Math.max(0, Math.round((got - pen) / n * 100));
  return { score, marks, T, extra };
}
const spkGrade = s => s >= 90 ? ['Xuất sắc', 'ok'] : s >= 75 ? ['Tốt', 'ok'] : s >= 50 ? ['Khá — luyện thêm vài lần', 'warn'] : ['Cần luyện thêm', 'bad'];
let REC = { st: 'idle', url: '', mr: null, off: false };
function recStart() {
  if (REC.off || !(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder)) { REC.off = true; return; }
  if (REC.url) { try { URL.revokeObjectURL(REC.url); } catch (e) {} REC.url = ''; }
  navigator.mediaDevices.getUserMedia({ audio: true }).then(st => { const ch = []; const mr = new MediaRecorder(st); REC.mr = mr; mr.ondataavailable = e => e.data && e.data.size && ch.push(e.data); mr.onstop = () => { st.getTracks().forEach(t => t.stop()); if (ch.length) { REC.url = URL.createObjectURL(new Blob(ch, { type: mr.mimeType || 'audio/webm' })); } REC.mr = null; if (route === 'ky-nang' && !U.ses) render(); }; mr.start(); }).catch(() => { REC.off = true; });
}
function recStop() { try { if (REC.mr && REC.mr.state !== 'inactive') REC.mr.stop(); } catch (e) {} }
function spkBox(l) {
  const heard = U.heard + U.heardP, r = U.heard && !U.listening ? spkScore(l.zh, U.heard) : null, best = (S.speak || {})[l.id];
  if (r && U.scored !== l.id + '|' + U.heard) { U.scored = l.id + '|' + U.heard; S.speak = S.speak || {}; const o = S.speak[l.id] || { best: 0, n: 0 }; o.n++; o.best = Math.max(o.best, r.score); o.last = r.score; o.at = Date.now(); S.speak[l.id] = o; save(); }
  const g = r && spkGrade(r.score);
  const chars = r ? `<div class="spkchars">${r.T.map((c, i) => { const [k, h] = r.marks[i]; return `<span class="sc ${k}" title="${k === 'ok' ? 'Đúng' : k === 'hom' ? 'Máy nghe ra chữ đồng âm «' + esc(h) + '» — cách đọc đúng' : k === 'tone' ? 'Gần đúng: máy nghe ra «' + esc(h) + '», cùng âm nhưng khác thanh' : 'Máy không nghe ra chữ này'}">${esc(c)}</span>`; }).join('')}</div>` : '';
  return `<div class="ex spkbox"><div class="muted small">Máy nghe được:</div><div class="zh" id="heard">${esc(heard) || '…'}</div>
  ${r ? `<div class="spkres"><div class="spkscore ${g[1]}"><b>${r.score}</b><span>/100</span></div><div><div class="fb ${g[1]}">${g[0]}</div>${chars}<div class="muted small">🟩 đúng · 🟦 đúng âm (máy viết ra chữ đồng âm) · 🟧 đúng âm, sai thanh · 🟥 máy không nghe ra${r.extra ? ` · thừa ${r.extra} chữ` : ''}</div></div></div>` : ''}
  ${best ? `<div class="muted small mt">Điểm cao nhất của câu này: <b>${best.best}</b> · đã nói ${best.n} lần</div>` : ''}
  ${REC.url && !U.listening ? `<div class="row mt"><span class="muted small">Giọng của bạn:</span><audio controls src="${REC.url}" style="height:34px;max-width:100%"></audio></div>` : ''}
  <p class="muted small mt">Cách chấm: điểm dựa trên chữ mà dịch vụ nhận dạng giọng nói viết ra, so với câu gốc từng chữ và theo pinyin (chữ đồng âm vẫn được tính đúng). Đây không phải máy chấm phát âm chuyên dụng: nói nhỏ, ồn hoặc mạng yếu có thể làm điểm thấp hơn thực tế.</p></div>`;
}

const inScope = (o, sc) => !sc || o.lesson === sc || o.text === sc || o.l === sc || o.t === sc;
const vocabIn = sc => { if (sc && TEXTS[sc]) { const T = TEXTS[sc], seen = new Set(), out = []; VOCAB.forEach(v => { if (v.text === sc && !seen.has(v.id)) { seen.add(v.id); out.push(v); } }); T.L.forEach(l => l.seg.forEach(z => { const v = WORD[z]; if (v && !seen.has(v.id)) { seen.add(v.id); out.push(v); } })); return out; } return VOCAB.filter(v => inScope(v, sc)); };
const linesIn = sc => LINES.filter(l => inScope(l, sc) && (typeof serVisible !== 'function' || serVisible(l.text)));
const orderable = l => l.seg.length >= 3 && l.seg.length <= 12 && (l.zh.match(/[。！？]/g) || []).length <= 2;
const scopeLabel = sc => !sc ? 'Tất cả bài đã có nội dung' : TEXTS[sc] ? textLabel(sc) : `HSK ${LESSONS[sc].level} · Bài ${LESSONS[sc].n}`;

const lsrc = l => TEXTS[l.text].ai ? 'ai-line' : 'book-line';
function qMeaning(w) { const ds = uniqBy(pick(VOCAB.filter(x => x.vi !== w.vi && x.zh !== w.zh), 8), 'vi').slice(0, 3);
  return { k: 'mcq1', ui: 'single', p: 'Nghĩa của từ này là gì?', zh: w.zh, hint: 'Pinyin: ' + w.py, o: shuffle([[w.vi, 1, `${w.zh} (${w.py}) nghĩa là «${w.vi}».`], ...ds.map(d => [d.vi, 0, `«${d.vi}» là nghĩa của ${d.zh} (${d.py}).`])]), e: `${w.zh} · ${w.py} · ${POS[w.pos]} · ${w.vi}`, v: [w.id], l: w.lesson, src: 'auto' }; }
function qReverse(w) { const ds = pick(VOCAB.filter(x => x.zh !== w.zh && x.vi !== w.vi), 3);
  return { k: 'mcq1', ui: 'single', p: `Từ nào có nghĩa «${w.vi}»?`, hint: 'Pinyin: ' + w.py, o: shuffle([[w.zh, 1, `${w.zh} (${w.py}) = ${w.vi}.`], ...ds.map(d => [d.zh, 0, `${d.zh} (${d.py}) nghĩa là «${d.vi}».`])]), e: `${w.zh} · ${w.py} · ${w.vi}`, v: [w.id], l: w.lesson, src: 'auto', zhOpts: 1 }; }
function qChar(w) { let alts = [1, 2, 3].map(k => retone(w.py, k)).filter(x => x !== w.py); alts = [...new Set(alts)];
  const fill = pick(VOCAB.filter(x => x.py !== w.py && !alts.includes(x.py)), 3).map(x => x.py); const wrong = [...alts, ...fill].slice(0, 3);
  return { k: 'char', ui: 'single', p: 'Chọn pinyin đúng của từ này.', zh: w.zh, audioAfter: w.zh, o: shuffle([[w.py, 1, `${w.zh} đọc là ${w.py}.`], ...wrong.map(x => [x, 0, alts.includes(x) ? `Sai thanh điệu. Đúng là ${w.py}.` : `Đây là pinyin của từ khác.`])]), e: `${w.zh} · ${w.py} · ${w.vi}`, v: [w.id], l: w.lesson, src: 'auto' }; }
function qMulti(pool) { const base = pool.length >= 6 ? pool : VOCAB; const cand = ['pron.', 'n.', 'v.', 'adv.', 'adj.', 'pn', 'num.', 'm.'].filter(p => base.filter(w => w.pos === p).length >= 2 && base.filter(w => w.pos !== p).length >= 2);
  if (!cand.length) return null; const p = pick(cand, 1)[0]; const good = pick(base.filter(w => w.pos === p), 2 + (Math.random() * 2 | 0)), bad = pick(base.filter(w => w.pos !== p), 5 - good.length);
  return { k: 'mcqN', ui: 'multi', p: `Chọn TẤT CẢ các từ là ${POS[p]}.`, zhOpts: 1, o: shuffle([...good.map(w => [w.zh, 1, `${w.zh} (${w.py}): ${POS[w.pos]}, nghĩa «${w.vi}».`]), ...bad.map(w => [w.zh, 0, `${w.zh} (${w.py}) là ${POS[w.pos]}, nghĩa «${w.vi}».`])]), e: 'Từ loại lấy theo bảng 生词 của giáo trình.', v: good.map(w => w.id), l: good[0].lesson, src: 'auto' }; }
function qBlank(l) { const idxs = l.seg.map((t, i) => WORD[t] && WORD[t].pos !== 'pn' ? i : -1).filter(i => i >= 0); if (!idxs.length || l.seg.length < 2) return null;
  const ti = pick(idxs, 1)[0], ans = l.seg[ti], w = WORD[ans]; let pos = 0, at = 0; l.seg.forEach((t, i) => { const ix = l.zh.indexOf(t, pos); if (i === ti) at = ix; pos = ix + t.length; });
  const pool = VOCAB.filter(x => x.zh !== ans && !l.seg.includes(x.zh) && x.pos !== 'pn'); const ds = [...pick(pool.filter(x => x.pos !== w.pos), 3), ...pick(pool.filter(x => x.pos === w.pos), 3)].slice(0, 3);
  return { k: 'blank', ui: 'single', p: 'Chọn từ điền vào chỗ trống để câu có nghĩa:', vi: l.vi, zh: l.zh.slice(0, at) + '____' + l.zh.slice(at + ans.length), full: l.zh, zhOpts: 1, o: shuffle([[ans, 1, `${ans} (${w.py}) = ${w.vi}.`], ...ds.map(d => [d.zh, 0, `${d.zh} (${d.py}) nghĩa là «${d.vi}», không khớp nghĩa của câu.`])]), e: `Câu gốc: ${l.zh} (${l.py})`, v: [w.id], g: l.g[0], l: l.lesson, t: l.text, src: lsrc(l) }; }
function qOrder(l) { return { k: 'order', ui: 'order', p: 'Sắp xếp các từ thành câu có nghĩa:', vi: l.vi, tokens: l.seg, hint: 'Từ đầu tiên: ' + l.seg[0], e: `${l.zh} (${l.py}). ${l.st}`, g: l.g[0], l: l.lesson, t: l.text, src: lsrc(l) }; }
function qBuild(l) { const ex = pick(VOCAB.filter(x => !l.seg.includes(x.zh) && x.pos !== 'pn'), 2).map(x => x.zh);
  return { k: 'build', ui: 'order', p: 'Đặt câu từ các từ cho sẵn (có 2 từ thừa):', vi: l.vi, tokens: l.seg, extra: ex, hint: 'Từ đầu tiên: ' + l.seg[0], e: `${l.zh} (${l.py}). ${l.st}`, g: l.g[0], l: l.lesson, t: l.text, src: lsrc(l) }; }
function qV2Z(l) { return { k: 'v2z', ui: 'type', p: 'Dịch sang tiếng Trung. Gõ chữ Hán, hoặc pinyin (không cần dấu thanh).', vi: l.vi, ans: l.zh, py: l.py, hint: 'Các từ cần dùng: ' + shuffle([...new Set(l.seg)]).join(' · '), e: l.st, g: l.g[0], l: l.lesson, t: l.text, src: lsrc(l) }; }
function qZ2V(l) { const ds = uniqBy(pick(LINES.filter(x => x.vi !== l.vi), 8), 'vi').slice(0, 3);
  return { k: 'z2v', ui: 'single', p: 'Chọn bản dịch tiếng Việt đúng.', zh: l.zh, hint: 'Pinyin: ' + l.py, o: shuffle([[l.vi, 1, 'Khớp với nghĩa của từng từ trong câu.'], ...ds.map(d => [d.vi, 0, `Đây là nghĩa của câu «${d.zh}».`])]), e: `${l.zh} (${l.py}) = ${l.vi}`, l: l.lesson, t: l.text, src: lsrc(l) }; }
function qListenW(w) { const ds = pick(VOCAB.filter(x => x.zh !== w.zh && strip(x.py) !== strip(w.py)), 3);
  return { k: 'listen', ui: 'single', p: 'Nghe và chọn từ bạn nghe được.', audio: w.zh, zhOpts: 1, o: shuffle([[w.zh, 1, `${w.zh} đọc là ${w.py}.`], ...ds.map(d => [d.zh, 0, `${d.zh} đọc là ${d.py}.`])]), e: `${w.zh} · ${w.py} · ${w.vi}`, v: [w.id], l: w.lesson, src: 'auto' }; }
function qListenS(l) { const q = qZ2V(l); return Object.assign(q, { k: 'listen', p: 'Nghe câu và chọn nghĩa đúng.', audio: l.zh, hint: '' }); }
function qDict(o) { return { k: 'dict', ui: 'type', p: 'Nghe và chép lại. Gõ chữ Hán, hoặc pinyin (không cần dấu thanh).', audio: o.zh, ans: o.zh, py: o.py, e: `${o.zh} · ${o.py} · ${o.vi}`, v: o.id && o.id[0] === 'v' ? [o.id] : undefined, l: o.lesson, src: 'auto' }; }
function qRecall(w) { return { k: 'recall', ui: 'type', p: `Viết từ tiếng Trung có nghĩa «${w.vi}». Gõ chữ Hán, hoặc pinyin (không cần dấu thanh).`, ans: w.zh, py: w.py, hint: `Từ có ${[...w.zh].length} chữ, loại từ: ${POS[w.pos]}`, e: `${w.zh} · ${w.py} · ${w.vi}`, v: [w.id], l: w.lesson, src: 'auto' }; }
function gqIn(sc, f) { const gset = TEXTS[sc] ? new Set(TEXTS[sc].L.flatMap(l => l.g)) : null; return GQ.filter(q => (!sc || (gset ? gset.has(q.g) : q.l === sc)) && f(q)).map(q => Object.assign({}, q)); }
function candidates(kind, sc) {
  const W0 = vocabIn(sc), W = W0.length > 60 ? pick(W0, 60) : W0, L = linesIn(sc), ok = x => x;
  switch (kind) {
    case 'mcq1': return [...gqIn(sc, q => q.k === 'mcq1'), ...W.map(qMeaning), ...W.map(qReverse)];
    case 'mcqN': return [...gqIn(sc, q => q.k === 'mcqN'), ...textsIn(sc).map(qPresence).filter(ok), ...[1, 2, 3, 4].map(() => qMulti(W)).filter(ok)];
    case 'blank': return [...gqIn(sc, q => q.k === 'blank'), ...L.map(qBlank).filter(ok)];
    case 'order': return [...gqIn(sc, q => q.k === 'order'), ...L.filter(orderable).map(qOrder)];
    case 'build': return L.filter(orderable).map(qBuild);
    case 'v2z': return L.map(qV2Z);
    case 'z2v': return L.map(qZ2V);
    case 'listen': return [...W.map(qListenW), ...L.map(qListenS)];
    case 'dict': return [...W.map(qDict), ...L.filter(l => l.seg.length <= 5).map(qDict)];
    case 'seq': return textsIn(sc).map(qSeq).filter(ok);
    case 'rc': return [...textsIn(sc).flatMap(t => TEXTS[t].L.map(qSpeaker)).filter(ok), ...Object.entries(RC).filter(([t]) => !sc || t === sc || TEXTS[t].lesson === sc).flatMap(([, qs]) => qs.map(q => Object.assign({}, q)))];
    case 'char': return W.map(qChar);
    case 'recall': return W.map(qRecall);
  } return [];
}
function buildQs(sc, kinds, n) { const lists = kinds.map(k => shuffle(candidates(k, sc))).filter(l => l.length); const out = []; let i = 0;
  while (out.length < n && lists.some(l => l.length)) { const l = lists[i++ % lists.length]; if (l.length) out.push(l.shift()); } return out; }

/* ---------- Phiên luyện tập ---------- */
let TICK = null;
function newCur(q) { return { sel: [], text: '', built: [], pool: q.ui === 'order' ? shuffle(q.tokens.concat(q.extra || []).map((t, i) => ({ t, i }))) : [], hint: false }; }
function startSession(qs, opt) {
  if (!qs.length) { toast('Không có câu hỏi phù hợp với lựa chọn này.'); return; }
  qs.forEach(q => { if (q.o && !q.mid) q.o = shuffle(q.o); }); U.fc = null; U.ses = Object.assign({ qs, i: 0, res: [], phase: 'ask', cur: newCur(qs[0]), t0: now(), title: 'Luyện tập' }, opt || {});
  if (U.ses.timed) { U.ses.deadline = now() + qs.length * 30000; clearInterval(TICK); TICK = setInterval(() => { const s = U.ses; if (!s || !s.deadline || s.phase === 'done') return clearInterval(TICK); const left = Math.max(0, s.deadline - now()); const el = $('#timer'); if (el) el.textContent = Math.floor(left / 60000) + ':' + String(Math.floor(left / 1000) % 60).padStart(2, '0'); if (!left) { finishSession(true); render(); } }, 500); }
  render(); $('#main').scrollTop = 0;
}
function correctText(q) { return q.ui === 'order' ? q.tokens.join(q.long ? ' / ' : '') : q.ui === 'type' ? q.ans : q.o.filter(o => o[1]).map(o => o[0]).join(' ； '); }
function evaluate(q, c) {
  if (q.ui === 'single') return { ok: c.sel.length === 1 && !!q.o[c.sel[0]][1], your: c.sel.map(i => q.o[i][0]).join('') };
  if (q.ui === 'multi') { const good = q.o.map((o, i) => o[1] ? i : -1).filter(i => i >= 0); return { ok: good.length === c.sel.length && good.every(i => c.sel.includes(i)), your: c.sel.slice().sort().map(i => q.o[i][0]).join(' ； ') }; }
  if (q.ui === 'order') { const sep = q.long ? ' / ' : '', y = c.built.map(b => b.t).join(sep); return { ok: y === q.tokens.join(sep), your: y }; }
  const y = c.text.trim(); const hz = norm(y) === norm(q.ans), pyOk = !!q.py && norm(strip(y)) === norm(strip(q.py)); return { ok: hz || pyOk, your: y, via: hz ? '' : pyOk ? 'pinyin' : '' };
}
function submitAnswer() {
  const s = U.ses, q = s.qs[s.i], c = s.cur;
  if ((q.ui === 'single' || q.ui === 'multi') && !c.sel.length || q.ui === 'order' && !c.built.length || q.ui === 'type' && !c.text.trim()) { toast('Hãy trả lời trước khi nộp.'); return; }
  const r = evaluate(q, c); r.hint = c.hint; s.res[s.i] = r; s.phase = 'fb';
  S.attempts.push({ t: now(), k: q.k, ok: r.ok ? 1 : 0, l: q.l || '' }); if (S.attempts.length > 3000) S.attempts.splice(0, 500); bump();
  const quality = r.ok ? (c.hint ? 3 : 4) : 1; (q.v || []).forEach(id => VBY[id] && srsUpdate(id, quality)); if (q.g && GRAMMAR[q.g]) srsUpdate(q.g, quality);
  if (!r.ok) { S.mistakes.unshift({ id: 'm' + now(), t: now(), q: JSON.parse(JSON.stringify(q)), your: r.your, done: false }); if (S.mistakes.length > 300) S.mistakes.length = 300; }
  else if (q.mid) { const m = S.mistakes.find(m => m.id === q.mid); if (m) m.done = true; }
  save();
}
function finishSession(timeout) { const s = U.ses; if (!s || s.phase === 'done') return; clearInterval(TICK); s.phase = 'done'; s.timeout = !!timeout; const n = s.res.filter(Boolean).length, ok = s.res.filter(r => r && r.ok).length;
  if (n) { S.sessions.unshift({ t: now(), title: s.title, n, ok, secs: Math.round((now() - s.t0) / 1000) }); S.sessions.length = Math.min(S.sessions.length, 100); save(); } }

function vSession() {
  const s = U.ses; if (s.phase === 'done') return vSummary(s);
  const q = s.qs[s.i], c = s.cur, fb = s.phase === 'fb', r = s.res[s.i];
  let h = `<div class="ses"><div class="row between"><div><div class="eyebrow">${esc(s.title)}</div><b>Câu ${s.i + 1} / ${s.qs.length}</b> <span class="chip">${KINDS[q.k] || q.k}</span> ${srcChip(q)}</div><div class="row">${s.deadline ? `<span class="chip warn" id="timer">…</span>` : ''}<button class="btn ghost" data-a="quit">Thoát</button></div></div><div class="bar"><i style="width:${pct(s.i + (fb ? 1 : 0), s.qs.length)}%"></i></div><div class="card qcard">`;
  h += `<p class="qp">${esc(q.p)}</p>`;
  if (q.audio) h += `<div class="row">${canSpeak() ? `<button class="btn" data-a="say" data-t="${esc(q.audio)}">▶ Nghe</button><button class="btn ghost" data-a="say" data-slow="1" data-t="${esc(q.audio)}">Nghe chậm</button>` : '<span class="note">Trình xem này không có giọng đọc. Hãy mở bằng Chrome trên máy tính, hoặc bỏ dạng bài nghe.</span>'}</div>`;
  if (q.zh && !q.audio) h += `<div class="hz qzh">${esc(fb && q.full ? q.full : q.zh)}</div>`;
  if (q.audio && fb) h += `<div class="hz qzh">${esc(q.audio)}</div>`;
  if (q.vi) h += `<div class="qvi">«${esc(q.vi)}»</div>`;
  if (c.hint && q.hint && !fb) h += `<div class="note">Gợi ý: ${esc(q.hint)}</div>`;
  if (q.ui === 'single' || q.ui === 'multi') {
    if (q.ui === 'multi') h += `<div class="muted small">Có thể có nhiều đáp án đúng. Phải chọn đủ và không chọn thừa.</div>`;
    h += `<div class="opts">` + q.o.map((o, i) => { const on = c.sel.includes(i); const cls = fb ? (o[1] ? 'ok' : on ? 'bad' : '') : on ? 'on' : '';
      return `<button class="opt ${cls} ${q.zhOpts ? 'zh' : ''}" data-a="optSel" data-i="${i}" ${fb ? 'disabled' : ''} aria-pressed="${on}"><span class="mark">${q.ui === 'multi' ? (on ? '☑' : '☐') : (on ? '●' : '○')}</span><span><span class="ot">${esc(o[0])}</span>${fb ? `<span class="why">${o[1] ? 'Đúng' : 'Sai'}: ${esc(o[2] || '')}</span>` : ''}</span></button>`; }).join('') + `</div>`;
  } else if (q.ui === 'order') {
    h += `<div class="built zh">${c.built.length ? c.built.map((b, i) => `<button class="tok ${q.long ? 'long' : ''}" data-a="tokDel" data-i="${i}" ${fb ? 'disabled' : ''}>${esc(b.t)}</button>`).join('') : '<span class="muted">Bấm vào từ bên dưới để ghép câu</span>'}</div><div class="pool zh">${c.pool.filter(p => !c.built.includes(p)).map(p => `<button class="tok ${q.long ? 'long' : ''}" data-a="tokAdd" data-i="${p.i}" ${fb ? 'disabled' : ''}>${esc(p.t)}</button>`).join('')}</div>`;
  } else {
    h += `<input class="inp zh" id="ans" data-i="ans" value="${esc(c.text)}" placeholder="Câu trả lời của bạn" autocomplete="off" ${fb ? 'disabled' : ''}>`;
  }
  if (!fb) h += `<div class="row mt"><button class="btn pri" data-a="submit">Nộp bài</button>${q.hint && !c.hint ? `<button class="btn ghost" data-a="hint">Xem gợi ý</button>` : ''}<button class="btn ghost" data-a="skip">Bỏ qua</button></div>`;
  else {
    h += `<div class="fb ${r.ok ? 'ok' : 'bad'}">${catSVG(r.ok ? 'happy' : 'sad')}<div><b>${r.ok ? (q.k === 'seq' ? 'Đúng thứ tự rồi, meo!' : 'Chính xác, meo!') : 'Chưa đúng'}</b>${r.via ? ' (chấp nhận theo pinyin)' : ''}${r.hint ? ' · có dùng gợi ý' : ''}</div><div>Bạn trả lời: <span class="zh">${esc(r.your) || '(trống)'}</span></div><div>Đáp án đúng: <span class="zh"><b>${esc(correctText(q))}</b></span>${q.py ? ` <span class="muted">${esc(q.py)}</span>` : ''}</div><div class="mt6">${esc(q.e || '')}</div>`;
    if (q.ui === 'type' && !r.ok) h += `<div class="muted small mt6">Máy chỉ so với đáp án mẫu trong bài khóa. Nếu câu của bạn là một cách nói khác, hãy nhờ gia sư AI kiểm tra.</div>`;
    const refs = [...(q.v || []).map(id => VBY[id]).filter(Boolean).map(v => `<button class="chip link zh" data-a="openVocab" data-id="${v.id}">${esc(v.zh)} · ${esc(v.vi)}</button>`), q.g && GRAMMAR[q.g] ? `<button class="chip link" data-a="openGram" data-id="${q.g}">Ngữ pháp: ${esc(GRAMMAR[q.g].vi)}</button>` : '', q.t ? `<button class="chip link" data-a="openText" data-id="${q.t}">${textLabel(q.t)}</button>` : ''].filter(Boolean).join(' ');
    if (refs) h += `<div class="mt6">Liên quan: ${refs}</div>`;
    if (q.ref) h += `<div class="muted small mt6">Nguồn bài tập: ${esc(q.ref)}. Sách không in đáp án; đáp án và giải thích do AI xác định.</div>`;
    if (!r.ok) h += `<div class="muted small mt6">Đã ghi vào sổ lỗi để ôn lại.</div>`;
    h += `</div><div class="row mt">${(q.audioAfter || q.audio) && canSpeak() ? `<button class="btn ghost" data-a="say" data-t="${esc(q.audioAfter || q.audio)}">▶ Nghe lại</button>` : ''}<button class="btn pri" data-a="next">${s.i + 1 < s.qs.length ? 'Câu tiếp theo' : 'Xem kết quả'}</button><button class="btn ghost" data-a="askTutor">Hỏi gia sư AI về câu này</button></div>`;
  }
  return h + `</div></div>`;
}
const srcChip = q => q.src === 'book' ? '<span class="chip book">Bài tập trong sách</span>' : q.src === 'book-line' ? '<span class="chip book">Câu trong bài khóa</span>' : q.src === 'ai-line' ? '<span class="chip ai">Câu trong hội thoại AI</span>' : q.src === 'ai-live' ? '<span class="chip ai">AI vừa tạo</span>' : q.src === 'auto' ? '<span class="chip">Tạo từ bảng từ vựng</span>' : '<span class="chip ai">AI soạn</span>';
function vSummary(s) {
  const done = s.res.filter(Boolean), ok = done.filter(r => r.ok).length, wrong = s.qs.filter((q, i) => s.res[i] && !s.res[i].ok);
  const wv = [...new Set(wrong.flatMap(q => q.v || []))].map(id => VBY[id]).filter(Boolean), wg = [...new Set(wrong.map(q => q.g).filter(g => GRAMMAR[g]))];
  return `<div class="ses"><div class="eyebrow">${esc(s.title)}</div><div class="row">${catSVG(!done.length ? 'sleep' : ok / done.length >= .8 ? 'happy' : ok / done.length >= .5 ? 'idle' : 'sad', 'sm')}<h2>Kết quả phiên luyện tập</h2></div>${s.timeout ? '<div class="note">Hết giờ. Các câu chưa làm không được tính.</div>' : ''}<div class="grid g3"><div class="card stat"><b>${ok} / ${done.length}</b><span>câu đúng</span></div><div class="card stat"><b>${pct(ok, done.length)}%</b><span>độ chính xác</span></div><div class="card stat"><b>${Math.round((now() - s.t0) / 1000)}s</b><span>thời gian</span></div></div>
  <div class="card mt"><h3>Gợi ý bước tiếp theo</h3>${!done.length ? '<p class="muted">Bạn chưa trả lời câu nào.</p>' : !wrong.length ? '<p>Bạn làm đúng toàn bộ. Hãy thử dạng bài khó hơn (dịch Việt → Trung, chính tả) hoặc học bài tiếp theo.</p>' : `<p>Bạn sai ${wrong.length} câu. Các câu này đã vào sổ lỗi.</p>${wv.length ? `<p>Từ cần xem lại: ${wv.map(v => `<button class="chip link zh" data-a="openVocab" data-id="${v.id}">${esc(v.zh)} · ${esc(v.vi)}</button>`).join(' ')}</p>` : ''}${wg.length ? `<p>Ngữ pháp cần xem lại: ${wg.map(g => `<button class="chip link" data-a="openGram" data-id="${g}">${esc(GRAMMAR[g].vi)}</button>`).join(' ')}</p>` : ''}`}
  <div class="row mt">${wrong.length ? '<button class="btn pri" data-a="rvMistakes">Ôn lại lỗi sai ngay</button>' : ''}<button class="btn" data-a="quit">Đóng</button></div></div>
  <div class="card mt"><h3>Chi tiết</h3><table class="t"><tr><th>#</th><th>Dạng</th><th>Câu hỏi</th><th>Bạn trả lời</th><th>Đáp án</th></tr>${s.qs.map((q, i) => s.res[i] ? `<tr class="${s.res[i].ok ? '' : 'rowbad'}"><td>${i + 1}</td><td>${KINDS[q.k] || ''}</td><td>${esc(q.p)} <span class="zh">${esc(q.zh || q.vi || '')}</span></td><td class="zh">${esc(s.res[i].your)}</td><td class="zh">${esc(correctText(q))}</td></tr>` : '').join('')}</table></div></div>`;
}

/* ---------- Flashcard (nhớ lại chủ động + tự chấm → SRS) ---------- */
function startFlash(ids, dir, title) { if (!ids.length) { toast('Không có thẻ nào trong lựa chọn này.'); return; } U.ses = null; U.fc = { ids, i: 0, dir: dir || 'zv', shown: false, guess: '', title: title || 'Flashcard', rated: [] }; render(); }
function vFlash() {
  const f = U.fc; if (f.i >= f.ids.length) { const good = f.rated.filter(q => q >= 3).length;
    return `<div class="ses"><div class="eyebrow">${esc(f.title)}</div><div class="row">${catSVG('happy')}<h2>Hoàn thành ${f.ids.length} thẻ</h2></div><div class="grid g3"><div class="card stat"><b>${good}</b><span>nhớ được</span></div><div class="card stat"><b>${f.ids.length - good}</b><span>cần ôn lại hôm nay</span></div><div class="card stat"><b>${dueGram().length}</b><span>ngữ pháp đến hạn</span></div></div><div class="row mt"><button class="btn pri" data-a="fcQuit">Đóng</button>${dueGram().length ? '<button class="btn" data-a="rvGram">Ôn ngữ pháp đến hạn</button>' : ''}${openMistakes().length ? '<button class="btn" data-a="rvMistakes">Ôn lỗi sai</button>' : ''}</div></div>`; }
  const w = VBY[f.ids[f.i]], dir = f.dir === 'mix' ? (f.i % 2 ? 'vz' : 'zv') : f.dir, zv = dir === 'zv'; let chk = '';
  if (f.shown && !zv && f.guess.trim()) { const ok = norm(f.guess) === norm(w.zh) || norm(strip(f.guess)) === norm(strip(w.py)); chk = `<div class="fb ${ok ? 'ok' : 'bad'}">Bạn gõ: <span class="zh">${esc(f.guess)}</span> — ${ok ? 'khớp đáp án' : 'chưa khớp đáp án'}</div>`; }
  if (f.shown && zv && f.guess.trim()) chk = `<div class="note">Bạn gõ: ${esc(f.guess)}. Hãy tự so với nghĩa bên trên rồi chấm điểm.</div>`;
  return `<div class="ses"><div class="row between"><div><div class="eyebrow">${esc(f.title)}</div><b>Thẻ ${f.i + 1} / ${f.ids.length}</b> <span class="chip">${zv ? 'Trung → Việt' : 'Việt → Trung'}</span></div><button class="btn ghost" data-a="fcQuit">Thoát</button></div><div class="bar"><i style="width:${pct(f.i, f.ids.length)}%"></i></div>
  <div class="card flash"><div class="${zv ? 'hz fbig' : 'fvi'}">${esc(zv ? w.zh : w.vi)}</div>${zv && canSpeak() ? `<button class="btn ghost" data-a="say" data-t="${esc(w.zh)}">▶ Nghe</button>` : ''}
  ${!f.shown ? `<input class="inp ${zv ? '' : 'zh'}" id="fcg" data-i="fcGuess" value="${esc(f.guess)}" autocomplete="off" placeholder="${zv ? 'Gõ nghĩa tiếng Việt bạn nhớ được' : 'Gõ chữ Hán hoặc pinyin bạn nhớ được'}"><div class="row mt"><button class="btn pri" data-a="fcShow">Lật thẻ</button></div>`
      : `<hr><div class="hz fbig">${esc(w.zh)}</div><div class="fpy">${esc(w.py)}</div><div><span class="chip">${POS[w.pos]}</span> <b>${esc(w.vi)}</b>${w.en ? ` <span class="muted">· ${esc(w.en)}</span>` : ''}</div>${exHTML(w)}${chk}<div class="muted small mt">${vLoc(w)}${w.text ? ' · tr.' + TEXTS[w.text].p : ' · bảng 词语表'}</div><p class="mt"><b>Bạn nhớ từ này ở mức nào?</b></p><div class="row"><button class="btn bad" data-a="fcRate" data-q="1">Quên</button><button class="btn" data-a="fcRate" data-q="3">Khó nhớ</button><button class="btn" data-a="fcRate" data-q="4">Nhớ tốt</button><button class="btn ok" data-a="fcRate" data-q="5">Rất dễ</button></div>`}</div></div>`;
}
const exOf = w => w.text ? (TEXTS[w.text].L.find(l => l.seg.includes(w.zh)) || TEXTS[w.text].L.find(l => l.zh.includes(w.zh))) : null;
function exHTML(w) { const l = exOf(w), al0 = !l && LINES.find(x => x.seg.includes(w.zh)), ge = !l && !al0 && Object.values(GRAMMAR).flatMap(g => g.ex).find(e => e[0].includes(w.zh)); if (ge) return `<div class="ex"><div class="zh">${esc(ge[0])}</div><div class="muted">${esc(ge[1])}</div><div>${esc(ge[2])}</div><div class="muted small">${ge[3] === 'book' ? 'Câu ví dụ trong mục ngữ pháp của sách' : 'Câu ví dụ do AI viết'}</div></div>`; const al = !l && LINES.find(x => x.seg.includes(w.zh)); if (al) return `<div class="ex"><div class="zh">${esc(al.zh)}</div><div class="muted">${esc(al.py)}</div><div>${esc(al.vi)}</div><div class="muted small">${TEXTS[al.text].ai ? 'Câu trong hội thoại luyện tập do AI viết' : 'Câu trong bài khóa'} · ${textLabel(al.text)}</div></div>`; if (!w.text) return `<div class="ex muted">Chưa có câu ví dụ cho từ này. Bạn có thể nhờ gia sư AI đặt câu.</div>`; return l ? `<div class="ex"><div class="zh">${esc(l.zh)}</div><div class="muted">${esc(l.py)}</div><div>${esc(l.vi)}</div><div class="muted small">Câu ví dụ lấy từ bài khóa (${esc(l.sp)})</div></div>` : `<div class="ex muted">Từ này nằm trong bảng 生词 nhưng không xuất hiện trong lời thoại của bài khóa.</div>`; }

/* ---------- Thành phần dùng chung ---------- */
const say = (t, label) => canSpeak() ? `<button class="say" data-a="say" data-t="${esc(t)}" aria-label="Nghe ${esc(label || t)}" title="Nghe">▶</button>` : '';
const sel = (id, c, opts, cur) => `<select id="${id}" data-c="${c}">${opts.map(([v, l]) => `<option value="${esc(v)}" ${String(v) === String(cur) ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
const scopeOpts = () => [['', 'Tất cả bài đã có nội dung'], ...EX_LESSONS.flatMap(id => [[id, `HSK ${LESSONS[id].level} · Bài ${LESSONS[id].n}: ${LESSONS[id].zh}`], ...LESSONS[id].texts.map(t => [t, `　└ ${tShort(t)}`])])];
const stChip = id => { const s = srsState(id); return `<span class="chip st-${s}">${STATES[s]}</span>`; };
const empty = (t, more) => `<div class="empty">${catSVG('sleep')}<p>${t}</p>${more || ''}</div>`;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2600); }
function md(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/^#{1,4}\s*(.+)$/gm, '<b>$1</b>').replace(/^\s*[-*]\s+/gm, '• ').replace(/\n/g, '<br>'); }
const nextLesson = () => EX_LESSONS.find(id => !S.done[id]);

/* ---------- Trang: Tổng quan ---------- */
function vDash() {
  const today = S.days[dkey()] || 0, goal = S.settings.goal, learned = VOCAB.filter(v => S.srs[v.id]).length, gm = Object.keys(GRAMMAR).filter(g => ['reviewing', 'mastered'].includes(srsState(g))).length;
  const due = dueVocab().length + dueGram().length, nl = nextLesson(), cl = LESSONS[S.cur.lesson], a = acc(), lv = LEVELS.find(l => l.id === S.settings.level);
  const weak = Object.keys(KINDS).map(k => ({ k, ...acc(x => x.k === k) })).filter(x => x.n >= 3).sort((x, y) => x.ok / x.n - y.ok / y.n).slice(0, 3);
  const doneN = Object.keys(S.done).length;
  const say1 = due ? `Có ${due} mục đến hạn ôn hôm nay. Ôn trước rồi học bài mới nhé, meo!` : today >= goal ? 'Hôm nay bạn đạt mục tiêu rồi. Giỏi quá, meo!' : nl ? `Mình học tiếp Bài ${LESSONS[nl].n} «${LESSONS[nl].zh}» nhé?` : 'Bạn đã đi hết lộ trình. Cùng ôn lại nào!';
  return `<div class="card hero">${catSVG(today >= goal ? 'happy' : 'idle')}<div><div class="eyebrow">${new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long' })}</div><h1>Xin chào! Hôm nay học gì?</h1><div class="speech"><b>Tiểu Quất:</b> ${esc(say1)}</div></div><svg class="koi" viewBox="0 0 120 60" aria-hidden="true"><use href="#koi"/></svg></div><div class="mt"></div>
  <div class="grid g4">
   <div class="card stat"><b>${lv.name}</b><span>Cấp độ hiện tại · ${lv.book}</span></div>
   <div class="card stat"><b>${streak()} ngày</b><span>Chuỗi ngày học liên tục</span></div>
   <div class="card stat"><b>${today} / ${goal}</b><span>Mục tiêu hôm nay (lượt trả lời)</span><div class="bar"><i style="width:${Math.min(100, pct(today, goal))}%"></i></div></div>
   <div class="card stat"><b>${due}</b><span>Mục cần ôn hôm nay</span>${due ? '<button class="btn pri sm" data-a="rvDaily">Ôn ngay</button>' : ''}</div>
  </div>
  <div class="grid g2 mt">
   <div class="card"><h3>Bài nên học tiếp</h3>${nl ? `<div class="lessonrow"><span class="lnum">${LESSONS[nl].n}</span><div><div class="hz">${esc(LESSONS[nl].zh)}</div><div class="muted">${esc(LESSONS[nl].vi)} · tr.${LESSONS[nl].page}</div></div></div><div class="row mt"><button class="btn pri" data-a="openLesson" data-id="${nl}">Vào bài học</button>${LESSONS[nl].texts.length ? `<button class="btn" data-a="openText" data-id="${LESSONS[nl].texts[0]}">Đọc bài đầu tiên</button>` : ''}</div>` : `<p>Bạn đã hoàn thành cả ${EX_LESSONS.length} bài đang có nội dung.</p><button class="btn" data-a="go" data-r="on-tap">Sang phần ôn tập</button>`}
    <p class="muted small mt">Giai đoạn hiện tại: ${cl ? `Bài ${cl.n} · ${esc(cl.zh)}` : ''} · đã đọc ${Object.keys(S.read).length}/${Object.keys(TEXTS).length} bài khóa.</p></div>
   <div class="card"><h3>Tiến độ</h3><table class="t kv"><tr><td>Bài đã hoàn thành</td><td><b>${doneN}</b> / ${EX_LESSONS.length} bài có nội dung (toàn giáo trình: ${Object.keys(LESSONS).length} bài)</td></tr><tr><td>Từ vựng đã học</td><td><b>${learned}</b> / ${VOCAB.length} từ</td></tr><tr><td>Ngữ pháp đã nắm</td><td><b>${gm}</b> / ${Object.keys(GRAMMAR).length} điểm có nội dung</td></tr><tr><td>Độ chính xác chung</td><td>${a.n ? `<b>${pct(a.ok, a.n)}%</b> trên ${a.n} lượt` : 'Chưa có dữ liệu'}</td></tr></table></div>
   <div class="card"><h3>Điểm các phiên gần đây</h3>${S.sessions.length ? `<table class="t"><tr><th>Ngày</th><th>Phiên</th><th>Kết quả</th></tr>${S.sessions.slice(0, 5).map(x => `<tr><td>${fmtDate(x.t)}</td><td>${esc(x.title)}</td><td><b>${x.ok}/${x.n}</b> (${pct(x.ok, x.n)}%)</td></tr>`).join('')}</table>` : empty('Chưa có phiên luyện tập nào.', '<button class="btn" data-a="go" data-r="luyen-tap">Mở phòng luyện tập</button>')}</div>
   <div class="card"><h3>Phần còn yếu</h3>${weak.length ? weak.map(w => `<div class="meter"><span>${KINDS[w.k]} · ${SKILL[w.k]}</span><div class="bar"><i style="width:${pct(w.ok, w.n)}%"></i></div><b>${pct(w.ok, w.n)}%</b></div>`).join('') + (openMistakes().length ? `<button class="btn mt" data-a="rvMistakes">Ôn ${openMistakes().length} lỗi chưa sửa</button>` : '') : empty('Cần ít nhất 3 lượt trả lời ở một dạng bài để đánh giá.')}</div>
  </div>
  <div class="card mt row between wrap"><div class="row">${catSVG('tutor')}<div><h3>Gia sư mèo Tiểu Quất</h3><p class="muted">${AI ? 'Hỏi ngữ pháp, nhờ sửa câu, hoặc luyện hội thoại theo đúng trình độ của bạn.' : 'Gia sư AI chỉ hoạt động khi trang được mở trong Claude và bạn cho phép.'}</p></div></div><div class="row"><button class="btn" data-a="go" data-r="tap-viet">Tập viết</button><button class="btn pri" data-a="go" data-r="gia-su">Hỏi Tiểu Quất</button></div></div>
  <p class="muted small mt">Nội dung hiện có: ${Object.keys(LESSONS).length} bài của HSK 1–4 (${VOCAB.length} mục từ, ${Object.keys(GRAMMAR).length} điểm ngữ pháp, ${Object.keys(TEXTS).length} bài đọc). HSK 1 Bài 1–3 dùng 9 bài khóa của sách; 45 bài còn lại dùng hội thoại do AI viết. Mọi số liệu trên trang này tính từ hoạt động thật của bạn trên trình duyệt này.</p>`;
}

/* ---------- Trang: Lộ trình ---------- */
function vPath() {
  if (U.path.lesson) return vLesson(LESSONS[U.path.lesson]);
  return `<h1>Lộ trình HSK</h1><p class="muted">Thứ tự bài giữ nguyên theo mục lục giáo trình 新HSK教程 (HSK 3.0).</p>` + LEVELS.map(lv => { const open = U.path.open === lv.id, ex = lv.lessons.filter(l => LESSONS[lv.id + '.' + l[0]].words).length, dn = lv.lessons.filter(l => S.done[lv.id + '.' + l[0]]).length;
    return `<div class="card mt lvl"><button class="lvlhead" data-a="pathOpen" data-id="${lv.id}" aria-expanded="${open}"><span><b>${lv.name}</b> <span class="zh muted">${lv.book}</span></span><span class="muted">${lv.lessons.length} bài · ${ex} bài có nội dung · ${dn} hoàn thành ${open ? '▾' : '▸'}</span></button>${open ? `<div class="lessons">${lv.lessons.map(l => { const L = LESSONS[lv.id + '.' + l[0]]; return `<button class="lessonrow" data-a="openLesson" data-id="${L.id}"><span class="lnum">${L.n}</span><span class="grow"><span class="hz">${esc(L.zh)}</span><span class="muted block">${esc(L.vi)} · tr.${L.page}</span></span>${S.done[L.id] ? '<span class="chip st-mastered">Hoàn thành</span>' : ''}${L.nbook ? '<span class="chip book">Có bài khóa của sách</span>' : L.words ? '<span class="chip">Hội thoại AI</span>' : '<span class="chip">Chưa trích xuất</span>'}</button>`; }).join('')}</div>` : ''}</div>`; }).join('');
}
function vLesson(L) {
  const back = `<button class="btn ghost" data-a="pathBack">← Lộ trình</button>`;
  const gl = L.gram.length ? `<ul class="plain">${L.gram.map(g => `<li>${g.detail ? `<button class="link zh" data-a="openGram" data-id="${g.id}">${esc(g.zh)}</button> — ${esc(GRAMMAR[g.id].vi)} ${stChip(g.id)}` : `<span class="zh">${esc(g.zh)}</span> <span class="muted">${esc(g.en)}</span>`}</li>`).join('')}</ul>` : '<p class="muted">Bài này không có mục 小语讲堂 trong mục lục.</p>';
  if (!L.words) return `${back}<div class="eyebrow">HSK ${L.level} · Bài ${L.n} · tr.${L.page}</div><h1 class="hz">${esc(L.zh)}</h1><p class="muted">${esc(L.vi)} · ${esc(L.en)}</p><div class="note">Bài này chưa được trích xuất từ bản scan. Ứng dụng mới chỉ có tên bài và danh sách ngữ pháp theo mục lục, không có bài khóa, từ mới hay bài tập. Ứng dụng không tự tạo nội dung thay cho sách.</div><div class="card mt"><h3>Ngữ pháp theo mục lục</h3>${gl}</div>`;
  const vs = VOCAB.filter(v => v.lesson === L.id), rd = L.texts.filter(t => S.read[t]).length;
  return `${back}<div class="eyebrow">HSK ${L.level} · Bài ${L.n} · tr.${L.page} · ${L.book}</div><h1 class="hz">${esc(L.zh)}</h1><p class="muted">${esc(L.vi)} · ${esc(L.en)}</p>
  <div class="grid g2">${OBJECTIVES[L.id] ? `<div class="card"><h3>Mục tiêu bài học</h3><ul>${OBJECTIVES[L.id].map(o => `<li>${esc(o)}</li>`).join('')}</ul><p class="muted small">Dịch từ phần 目标 của sách.</p></div>` : `<div class="card"><h3>Nội dung bài trong ứng dụng</h3><ul><li>${vs.length} từ theo bảng 词语表 của sách (nghĩa tiếng Việt do AI dịch).</li><li>${L.gram.length} điểm ngữ pháp, bài giảng do AI viết.</li><li>Bài luyện từ vựng và ngữ pháp, flashcard, ôn tập.</li></ul></div>`}
  <div class="card"><h3>Tiến độ bài</h3><table class="t kv">${L.texts.length ? `<tr><td>Bài khóa đã đọc</td><td><b>${rd}</b> / ${L.texts.length}</td></tr>` : ''}<tr><td>Từ đã học</td><td><b>${vs.filter(v => S.srs[v.id]).length}</b> / ${vs.length}</td></tr><tr><td>Trạng thái</td><td>${S.done[L.id] ? 'Đã hoàn thành ngày ' + fmtDate(S.done[L.id]) : 'Chưa hoàn thành'}</td></tr></table><div class="row mt"><button class="btn ${S.done[L.id] ? '' : 'pri'}" data-a="toggleDone" data-id="${L.id}">${S.done[L.id] ? 'Bỏ đánh dấu hoàn thành' : 'Đánh dấu hoàn thành'}</button></div></div></div>
  <h3 class="mt">Bài đọc</h3><div class="note">Mỗi 课文 là một ngoại truyện ngắn ở quán Mèo Cam, dùng đúng từ mới của 课文 đó; «Tập» ở cuối là phim bộ chính. Tất cả do AI viết, không phải bài khóa của sách.</div><div class="grid g3">${L.texts.map(t => { const T = TEXTS[t]; return `<div class="card"><div class="row between"><b>${T.side ? ktag(T) + ' · ' + esc((T.scene || '').split(' — ')[0].replace(/^(Ngoại truyện|Hồi ức Anahita) \d+ · /, '')) : T.ai ? esc((T.scene || '').split(' — ')[0]) : ktag(T)}</b>${S.read[t] ? '<span class="chip st-reviewing">Đã đọc</span>' : ''}</div><p>${esc(T.scene)}</p><p class="muted small">${T.ai ? T.L.length + ' câu' : `tr.${T.p}${T.nolines ? '' : ' · ' + T.L.length + ' câu'} · ${VOCAB.filter(v => v.text === t).length} từ mới`}</p><button class="btn" data-a="openText" data-id="${t}">Đọc và phân tích</button></div>`; }).join('')}</div>
  <div class="grid g2 mt"><div class="card"><h3>Ngữ pháp</h3>${gl}</div><div class="card"><h3>Luyện tập bài này</h3><div class="row wrap"><button class="btn pri" data-a="labQuick" data-sc="${L.id}" data-k="${L.texts.length ? 'mcq1,mcqN,blank,order' : 'mcq1,mcqN,char,recall'}">Bài tổng hợp 10 câu</button><button class="btn" data-a="fcScope" data-sc="${L.id}">Flashcard ${vs.length} từ</button>${L.texts.length ? `<button class="btn" data-a="labQuick" data-sc="${L.id}" data-k="rc">Đọc hiểu</button>` : `<button class="btn" data-a="labQuick" data-sc="${L.id}" data-k="listen,dict">Nghe và chính tả</button>`}<button class="btn" data-a="vocabLesson" data-id="${L.id}">Xem từ vựng</button></div></div></div>`;
}

/* ---------- Trang: Từ vựng ---------- */
function vocabFiltered() { const f = U.vocab, q = f.q.trim().toLowerCase(); return VOCAB.filter(v => (!f.level || v.level === f.level) && (!f.lesson || v.lesson === f.lesson || v.text === f.lesson) && (!f.pos || (f.pos === '_' ? v.pos === '' : v.pos === f.pos)) && (!f.fav || S.favs[v.id]) && (!q || v.zh.includes(q) || strip(v.py).toLowerCase().includes(strip(q)) || v.vi.toLowerCase().includes(q) || v.en.toLowerCase().includes(q))); }
function vVocab() {
  const f = U.vocab, list = vocabFiltered(), d = f.sel && VBY[f.sel]; let groups = '', last = '';
  list.forEach(v => { const gk = v.text || v.lesson; if (gk !== last) { if (last) groups += '</div>'; last = gk; groups += `<div class="vgroup"><div class="vghead"><b>${vLoc(v)}</b> <span class="muted">${v.text ? `tr.${TEXTS[v.text].p} · track ${TEXTS[v.text].wau}` : `<span class="zh">${esc(LESSONS[v.lesson].zh)}</span> · theo bảng 词语表, chưa gán vào từng 课文`}</span></div>`; }
    groups += `<div class="vrow ${f.sel === v.id ? 'on' : ''}"><button class="vmain" data-a="vocabSel" data-id="${v.id}"><span class="hz vzh">${esc(v.zh)}</span><span class="vinfo"><span class="py">${esc(v.py)}</span><span>${esc(v.vi)}</span><span class="muted small">${POS[v.pos]}${v.en ? ' · ' + esc(v.en) : ''}${v.star ? ' · ngoài đề cương' : ''}</span></span></button>${stChip(v.id)}${say(v.zh)}<button class="star ${S.favs[v.id] ? 'on' : ''}" data-a="fav" data-id="${v.id}" aria-label="Yêu thích" aria-pressed="${!!S.favs[v.id]}">${S.favs[v.id] ? '★' : '☆'}</button></div>`; });
  if (last) groups += '</div>';
  const lvEmpty = empty('Không có từ nào khớp bộ lọc.');
  return `<h1>Trung tâm từ vựng</h1><div class="toolbar"><input class="inp" id="vq" data-i="vq" value="${esc(f.q)}" placeholder="Tìm chữ Hán, pinyin, nghĩa Việt hoặc Anh" aria-label="Tìm từ vựng">${sel('vlv', 'vLevel', [['', 'Mọi cấp'], ['1', 'HSK 1'], ['2', 'HSK 2'], ['3', 'HSK 3'], ['4', 'HSK 4']], f.level)}${sel('vls', 'vLesson', [['', 'Mọi bài và bài khóa'], ...scopeOpts().slice(1)], f.lesson)}${sel('vps', 'vPos', [['', 'Mọi từ loại'], ...Object.entries(POS).map(([k, v]) => [k || '_', v])], f.pos)}<button class="btn ${f.fav ? 'pri' : ''}" data-a="vFav" aria-pressed="${f.fav}">★ Yêu thích</button></div>
  <div class="row wrap"><span class="muted">${list.length} từ</span><button class="btn" data-a="fcList" data-d="zv">Flashcard Trung → Việt</button><button class="btn" data-a="fcList" data-d="vz">Flashcard Việt → Trung</button><button class="btn" data-a="fcList" data-d="mix">Trộn hai chiều</button><button class="btn" data-a="labVocab">Kiểm tra nhanh</button></div>
  <div class="split mt"><div>${list.length ? groups : lvEmpty}</div><div>${d ? vVocabDetail(d) : `<div class="card sticky">${empty('Chọn một từ để xem chi tiết.')}</div>`}</div></div>`;
}
function vVocabDetail(v) { const r = S.srs[v.id], T = v.text && TEXTS[v.text], L = LESSONS[v.lesson], bk = T ? '<span class="chip book">sách</span>' : '<span class="chip ai">AI</span>';
  return `<div class="card sticky"><div class="row between"><div class="hz fbig">${esc(v.zh)}</div><div class="row">${say(v.zh)}<button class="star ${S.favs[v.id] ? 'on' : ''}" data-a="fav" data-id="${v.id}" aria-label="Yêu thích">${S.favs[v.id] ? '★' : '☆'}</button></div></div><div class="fpy">${esc(v.py)}</div>
  <table class="t kv"><tr><td>Từ loại</td><td>${POS[v.pos]}${v.pos && v.pos !== 'pn' ? ` (${esc(v.pos)})` : ''} ${bk}</td></tr><tr><td>Nghĩa tiếng Việt</td><td><b>${esc(v.vi)}</b> <span class="chip ai">AI dịch</span></td></tr><tr><td>Nghĩa tiếng Anh</td><td>${v.en ? esc(v.en) + ' <span class="chip book">sách</span>' : '<span class="muted">Bảng 词语表 không in nghĩa; chưa trích xuất từ bảng 生词 của bài.</span>'}</td></tr>${v.use ? `<tr><td>Cách dùng</td><td>${esc(v.use)}</td></tr>` : ''}${typeof wnRows === 'function' ? wnRows(v.zh) : ''}<tr><td>Vị trí</td><td>HSK ${v.level} · Bài ${L.n}${T ? ` · ${ktag(T)} · từ số ${v.n}` : ' · chưa gán vào 课文 cụ thể'}</td></tr>${v.also && v.also.length ? `<tr><td>Xuất hiện lại</td><td>${v.also.map(a => `HSK ${a[0]} Bài ${LESSONS[a].n}`).join(', ')} (theo bảng 词语表)</td></tr>` : ''}<tr><td>Nguồn</td><td>${T ? esc(srcLine(v.text)) + ', bảng 生词 ' + T.wau : esc(L.book) + ', bảng 词语表 cuối sách (chữ, pinyin, số bài)'}${v.star ? ' · sách đánh dấu * là từ ngoài đề cương cấp này' : ''}</td></tr><tr><td>Âm thanh</td><td>${T ? 'Track ' + T.wau + ' của sách: chưa có tệp. ' : 'Chưa có tệp âm thanh của sách. '}${canSpeak() ? 'Nút ▶ dùng giọng đọc tổng hợp.' : ''}</td></tr><tr><td>Ôn tập</td><td>${stChip(v.id)} ${r ? `· đã ôn ${r.reps} lần liền · lần tới ${r.next <= now() ? 'hôm nay' : fmtDate(r.next)}` : '· chưa học'}</td></tr></table>
  <h4>Ví dụ</h4>${exHTML(v)}<div class="row mt wrap">${T ? `<button class="btn" data-a="openText" data-id="${v.text}">Mở bài khóa</button>` : `<button class="btn" data-a="openLesson" data-id="${v.lesson}">Mở bài học</button>`}<button class="btn jade" data-a="writeWord" data-id="${v.id}">✎ Tập viết</button><button class="btn" data-a="noteFor" data-t="${esc(v.zh + ' ' + v.py + ' — ' + v.vi)}">Thêm ví dụ của tôi</button><button class="btn" data-a="tutorAsk" data-m="vocab" data-t="${esc('Giải thích cách dùng từ ' + v.zh + ' và đặt 3 câu ví dụ trong phạm vi từ tôi đã học.')}">Hỏi gia sư AI</button></div></div>`; }

/* ---------- Trang: Ngữ pháp ---------- */
function vGrammar() {
  const f = U.gram, q = f.q.trim().toLowerCase();
  if (f.sel && GRAMMAR[f.sel]) return vGramDetail(f.sel);
  const list = GLIST.filter(g => (!f.level || g.lesson[0] === f.level) && (!q || g.zh.toLowerCase().includes(q) || g.en.toLowerCase().includes(q) || (GRAMMAR[g.id] && GRAMMAR[g.id].vi.toLowerCase().includes(q))));
  let h = '', last = ''; list.forEach(g => { if (g.lesson !== last) { last = g.lesson; const L = LESSONS[g.lesson]; h += `<div class="vghead mt"><b>HSK ${L.level} · Bài ${L.n}</b> <span class="zh muted">${esc(L.zh)}</span></div>`; }
    h += g.detail ? `<button class="grow-row" data-a="openGram" data-id="${g.id}"><span class="zh"><b>${esc(g.zh)}</b></span><span>${esc(GRAMMAR[g.id].vi)}</span><span class="mono">${esc(GRAMMAR[g.id].formula)}</span>${stChip(g.id)}</button>` : `<div class="grow-row off"><span class="zh">${esc(g.zh)}</span><span class="muted">${esc(g.en)}</span><span class="chip">Chưa trích xuất</span></div>`; });
  return `<h1>Trung tâm ngữ pháp</h1><p class="muted">${GLIST.length} điểm ngữ pháp theo mục lục ba cuốn giáo trình; ${Object.keys(GRAMMAR).length} điểm đã có bài giảng (4 điểm kèm giải thích của sách, còn lại do AI viết theo tên mục trong mục lục).</p><div class="toolbar"><input class="inp" id="gq" data-i="gq" value="${esc(f.q)}" placeholder="Tìm theo chữ Hán, tên tiếng Việt hoặc tiếng Anh" aria-label="Tìm ngữ pháp">${sel('glv', 'gLevel', [['', 'Mọi cấp'], ['1', 'HSK 1'], ['2', 'HSK 2'], ['3', 'HSK 3'], ['4', 'HSK 4']], f.level)}</div>${list.length ? h : empty('Không có điểm ngữ pháp nào khớp.')}`;
}
function vGramDetail(id) { const g = GRAMMAR[id], L = LESSONS[g.lesson], others = Object.keys(GRAMMAR).filter(x => x !== id), c = U.gram.cmp && GRAMMAR[U.gram.cmp];
  const exs = (G, n) => G.ex.slice(0, n || 9).map(e => `<div class="ex"><div class="row between"><span class="zh">${esc(e[0])}</span><span>${say(e[0])}<span class="chip ${e[3] === 'book' ? 'book' : 'ai'}">${e[3] === 'book' ? 'sách' : 'AI'}</span></span></div>${e[1] ? `<div class="py">${esc(e[1])}</div>` : ''}${e[2] ? `<div>${esc(e[2])}</div>` : '<div class="muted small">Câu ví dụ trong trang tổng kết 学习小结 của sách</div>'}</div>`).join('');
  return `<button class="btn ghost" data-a="gramBack">← Danh sách ngữ pháp</button><div class="eyebrow">HSK ${L.level} · Bài ${L.n} · 小语讲堂 · tr.${g.p}</div><h1 class="zh">${esc(g.zh)}</h1><p class="lead">${esc(g.vi)} ${stChip(id)}</p><div class="formula">${esc(g.formula)}</div>
  <div class="grid g2 mt"><div class="card srcbook"><h3>Giải thích của giáo trình <span class="chip book">sách, dịch sang tiếng Việt</span></h3><p>${g.book ? esc(g.book) : 'Lời giải thích của sách cho mục này chưa được trích xuất. Hãy đọc mục 小语讲堂 của bài trong sách; phần bên cạnh do AI viết theo kiến thức ngữ pháp chung và có thể diễn đạt khác sách.'}</p><p class="muted small">${L.book}, tr.${g.p}</p></div>
  <div class="card srcai"><h3>Công thức và cách dùng <span class="chip ai">AI</span></h3>${g.pos ? `<p><b>Vị trí trong câu.</b> ${esc(g.pos)}</p>` : ''}<p><b>Cách dùng.</b> ${esc(g.use)}</p>${numbered(g) ? '<p class="muted small">Sách chia mẫu này thành nhiều mục đánh số. Nội dung gán cho từng số ở đây là cách chia của AI, chưa đối chiếu với sách.</p>' : ''}</div></div>
  <div class="grid g2 mt"><div class="card"><h3>Ví dụ</h3>${exs(g)}<p class="muted small">Câu gắn nhãn «sách» lấy từ giáo trình; pinyin, bản dịch và câu gắn nhãn «AI» do AI bổ sung.</p></div><div>${g.err.length ? `<div class="card"><h3>Lỗi thường gặp <span class="chip ai">AI</span></h3><ul>${g.err.map(e => `<li class="zh">${esc(e)}</li>`).join('')}</ul></div>` : ''}${g.cmp ? `<div class="card mt"><h3>Dễ nhầm với <span class="chip ai">AI</span></h3><p>${esc(g.cmp)}</p></div>` : ''}</div></div>
  <div class="card mt"><div class="row between wrap"><h3>So sánh hai cấu trúc</h3>${sel('gcmp', 'gCmp', [['', 'Chọn cấu trúc để so sánh'], ...others.filter(x => GRAMMAR[x].zh).map(x => [x, GRAMMAR[x].zh + ' — ' + GRAMMAR[x].vi])], U.gram.cmp)}</div>${c ? `<div class="tscroll"><table class="t"><tr><th></th><th class="zh">${esc(g.zh)}</th><th class="zh">${esc(c.zh)}</th></tr><tr><td>Công thức</td><td>${esc(g.formula)}</td><td>${esc(c.formula)}</td></tr><tr><td>Dùng khi</td><td>${esc(g.use)}</td><td>${esc(c.use)}</td></tr><tr><td>Ví dụ</td><td class="zh">${esc(g.ex[0][0])}</td><td class="zh">${esc(c.ex[0][0])}</td></tr></table></div>` : '<p class="muted">Chọn một cấu trúc khác để đặt cạnh nhau.</p>'}</div>
  <div class="row mt"><button class="btn pri" data-a="gramPractice" data-id="${id}">Luyện tập điểm này (${GQ.filter(q => q.g === id).length} câu)</button><button class="btn" data-a="noteFor" data-cat="gram" data-t="${esc(g.zh + ' — ' + g.formula)}">Thêm ghi chú</button><button class="btn" data-a="tutorAsk" data-m="grammar" data-t="${esc('Giải thích thêm về ' + g.zh + ' và cho tôi 3 ví dụ mới trong phạm vi từ vựng đã học.')}">Hỏi gia sư AI</button></div>`; }

/* ---------- Trang: Đọc & phân tích ---------- */
function qTypeGrid(sc, label) {
  const kinds = [['rc', 'Đọc hiểu', 'Câu hỏi nội dung, ai nói câu nào'], ['seq', 'Sắp xếp lời thoại', 'Xếp các câu đúng thứ tự'], ['mcqN', 'Nhiều đáp án', 'Chọn mọi câu đúng'], ['blank', 'Điền từ', 'Chọn từ còn thiếu trong câu'], ['order', 'Sắp xếp câu', 'Ghép từ thành câu'], ['build', 'Đặt câu', 'Ghép câu, có từ thừa'], ['z2v', 'Dịch Trung → Việt', 'Chọn bản dịch đúng'], ['v2z', 'Dịch Việt → Trung', 'Tự gõ câu tiếng Trung'], ['listen', 'Nghe hiểu', 'Nghe từ và câu'], ['dict', 'Chính tả', 'Nghe rồi chép lại'], ['char', 'Nhận diện pinyin', 'Chọn cách đọc đúng'], ['recall', 'Nhớ lại chữ', 'Nhìn nghĩa, gõ chữ'], ['mcq1', 'Trắc nghiệm nghĩa', 'Từ ↔ nghĩa']];
  const n = Object.fromEntries(kinds.map(([k]) => [k, candidates(k, sc).length]));
  const all = kinds.filter(([k]) => n[k]).map(([k]) => k);
  return `<div class="row between wrap"><div class="eyebrow">${label}</div><button class="btn pri" data-a="labQuick" data-sc="${sc}" data-k="${all.join(',')}" data-n="${Math.min(20, all.length * 2)}">Làm tổng hợp ${all.length} dạng</button></div>
  <div class="qtypes mt6">${kinds.map(([k, t, d]) => `<button class="btn" data-a="labQuick" data-sc="${sc}" data-k="${k}" data-n="8" ${n[k] ? '' : 'disabled'}><b>${t}</b><small>${d} · ${n[k]} câu</small></button>`).join('')}</div>`;
}
function vBookText(tid, T, L, ids, ix) {
  const vs = VOCAB.filter(v => v.text === tid).sort((a, b) => a.n - b.n), gs = (T.g || []).filter(g => GRAMMAR[g]), ai = L.texts.find(t => TEXTS[t].ai);
  return `<h1>Đọc và phân tích</h1>${readNav(tid, ids, ix)}
  <div class="srcbar"><span class="chip book">Giáo trình</span> ${esc(L.book)}, Bài ${L.n}, ${ktag(T)}, tr.${T.p}${T.au ? ` · track ${T.au}` : ''}. Ứng dụng không chép nguyên văn lời thoại của sách; hãy đọc bài khóa trong sách ở trang này.</div>
  <div class="card mt textcard"><div class="eyebrow">${ktag(T)} · Text ${T.n}</div><h2 class="hz">${esc(L.zh)}</h2>
   <p><b>Bối cảnh.</b> ${T.scene ? esc(T.scene) : '<span class="muted">Chưa trích được bối cảnh.</span>'} <span class="chip ai">AI dịch</span></p>
   <p class="muted">Nguyên văn: <b>sách tr.${T.p}</b>${T.au ? `, nghe track <b>${T.au}</b>` : ''}${T.wau ? `, từ mới track <b>${T.wau}</b>` : ''}.</p>
   ${ai ? `<div class="row wrap"><button class="btn jade" data-a="openText" data-id="${ai}">Đọc hội thoại luyện tập của bài (AI viết)</button></div>` : ''}</div>
  <div class="grid g2 mt"><div class="card"><div class="eyebrow">Từ mới của ${ktag(T)} · theo thứ tự sách</div>${vs.length ? `<div class="tscroll"><table class="t"><tr><th>#</th><th>Từ</th><th>Pinyin</th><th>Từ loại</th><th>Nghĩa</th></tr>${vs.map(v => `<tr><td>${v.n}</td><td><button class="link hz" data-a="openVocab" data-id="${v.id}">${esc(v.zh)}</button></td><td>${esc(v.py)}</td><td>${esc(v.pos || '')}</td><td>${esc(v.vi)}${v.en ? `<br><span class="muted small">${esc(v.en)}</span>` : ''}</td></tr>`).join('')}</table></div>` : empty('Chưa trích được bảng từ mới của 课文 này.')}
   <div class="row mt">${vs.length ? `<button class="btn" data-a="fcIds" data-ids="${vs.map(v => v.id).join(',')}">Flashcard ${vs.length} từ</button>` : ''}${canSpeak() && vs.length ? `<button class="btn ghost" data-a="sayList" data-t="${esc(vs.map(v => v.zh).join('，'))}">▶ Nghe cả bảng từ</button>` : ''}</div></div>
   <div class="card"><div class="eyebrow">Ngữ pháp đi sau 课文 này</div>${gs.length ? gs.map(g => `<p><button class="link zh" data-a="openGram" data-id="${g}"><b>${esc(GRAMMAR[g].zh)}</b></button><br>${esc(GRAMMAR[g].vi)}<br><span class="mono">${esc(GRAMMAR[g].formula)}</span></p>`).join('') : '<p class="muted">Sách không đặt mục 小语讲堂 ngay sau 课文 này.</p>'}</div></div>
  <div class="card mt">${qTypeGrid(tid, 'Bài tập cho từ mới của 课文 này')}</div>`;
}
function readNav(tid, ids, ix) {
  return `<div class="toolbar">${sel('rdt', 'rdText', ids.map(t => [t, textLabel(t) + (TEXTS[t].ai ? '' : ' · tr.' + TEXTS[t].p)]), tid)}<button class="btn" data-a="openText" data-id="${ids[ix - 1] || ''}" ${ix ? '' : 'disabled'}>← Bài trước</button><button class="btn" data-a="openText" data-id="${ids[ix + 1] || ''}" ${ix < ids.length - 1 ? '' : 'disabled'}>Bài sau →</button></div>`;
}
function vReading() {
  const tid = TEXTS[S.cur.text] ? S.cur.text : '1.1.1', T = TEXTS[tid], L = LESSONS[T.lesson], ids = TEXT_ORDER, ix = ids.indexOf(tid);
  if (!T.L.length) return vBookText(tid, T, L, ids, ix);
  const vs = vocabIn(tid), gs = [...new Set(T.L.flatMap(l => l.g))].filter(g => GRAMMAR[g]), playing = PLAY && PLAY.tid === tid;
  const rate = S.settings.rate;
  return `<h1>Đọc và phân tích</h1>${readNav(tid, ids, ix)}
  <div class="srcbar">${T.s2side ? `<span class="chip ai">AI viết</span> Ngoại truyện Địa phủ của Bộ 2 cho Bài ${L.n} · ${ktag(T)}: chuyện ngắn độc lập, dùng từ mới của 课文 này trong sách (từ tr.${T.p || L.page}). Tập chính của Bộ 2 nằm cuối bài.` : T.s2 ? `<span class="chip ai">AI viết</span> Bộ 2 «地府说我阳寿未尽 · Địa phủ nói tôi chưa hết tuổi thọ»: ${T.n > 333 ? 'Phần 2 «Mã QR về nhà» (HSK 4), tiếp nối Phần 1,' : 'truyện huyền nghi gồm 33 tập (HSK 2 → HSK 3),'} độc lập với Bộ 1. Lời thoại chỉ dùng từ đã học tới Bài ${L.n}.` : T.past ? `<span class="chip ai">AI viết</span> Hồi ức Anahita: ngoại truyện quá khứ của Tiểu Quất (tên thật Anahita), đặt trong một giai đoạn lịch sử có thật. Lời thoại dùng từ HSK 1–3; bối cảnh lịch sử được tóm tắt trong «Video 2 · Thuyết minh lịch sử».` : T.side ? `<span class="chip ai">AI viết</span> Ngoại truyện quán Mèo Cam cho Bài ${L.n} · ${ktag(T)}: chuyện ngắn độc lập, dùng từ mới của 课文 này trong sách (từ tr.${T.p || L.page}). Phim bộ chính nằm ở mục «Tập» cuối bài.` : T.ai ? `<span class="chip ai">AI viết</span> Hội thoại này do AI viết để luyện từ vựng và ngữ pháp của Bài ${L.n}. Nó KHÔNG phải bài khóa của giáo trình; bài khóa gốc nằm trong sách từ tr.${L.page}.` : `<span class="chip book">Giáo trình</span> ${esc(srcLine(tid))} · track ${T.au} · chữ Hán và pinyin chép từ sách; bản dịch và phân tích do AI bổ sung.`}</div>
  <div class="card mt"><div class="row between wrap"><div><div class="eyebrow">A · ${T.s2side ? ktag(T) + ' · Ngoại truyện Địa phủ · Bộ 2 · AI viết' : T.s2 ? 'Bộ 2 «地府说我阳寿未尽» · AI viết' : T.past ? 'Hồi ức Anahita · Bộ 1 · AI viết' : T.side ? ktag(T) + ' · Ngoại truyện quán Mèo Cam · AI viết' : T.ai ? 'Bộ 1 «小橘的千年日常» · AI viết' : 'Bài khóa gốc'}</div><h2 class="hz">${T.ai ? esc((T.scene || '').split(' — ')[0]) : esc(L.zh) + ' · 课文 ' + T.n}</h2></div>
   <div class="row wrap">${canSpeak() ? `<button class="btn ${playing ? '' : 'pri'}" data-a="${playing ? 'stopPlay' : 'playText'}">${playing ? '■ Dừng' : '▶ Nghe cả bài'}</button><span class="speed" role="group" aria-label="Tốc độ đọc">${[[0.7, 'Chậm'], [0.9, 'Vừa'], [1, 'Thường']].map(([r, t]) => `<button class="${rate === r ? 'on' : ''}" data-a="setRate" data-r="${r}">${t}</button>`).join('')}</span>` : ''}<button class="btn" data-a="togglePy" aria-pressed="${S.settings.pinyin}">${S.settings.pinyin ? 'Ẩn pinyin' : 'Hiện pinyin'}</button><button class="btn" data-a="rdVi" aria-pressed="${U.rd.vi}">${U.rd.vi ? 'Ẩn bản dịch' : 'Hiện bản dịch'}</button></div></div><p class="scene">${esc(T.scene)}</p>
   <div class="dialog">${T.L.map((l, i) => `<div class="dl" data-i="${i}"><span class="sp zh">${esc(l.sp)}</span><div class="grow"><div class="py">${esc(l.py)}</div><div class="hz line">${esc(l.zh)}</div>${U.rd.vi ? `<div class="vi">${esc(l.vi)}</div>` : ''}</div>${say(l.zh, 'câu')}<button class="say" data-a="saveSent" data-id="${l.id}" title="Lưu câu vào sổ tay" aria-label="Lưu câu vào sổ tay">＋</button></div>`).join('')}</div>${T.tip ? `<div class="note"><b>小语助力.</b> ${esc(T.tip)}</div>` : ''}
   ${canSpeak() ? '' : '<p class="muted small">Trình xem này không có giọng đọc. Trên điện thoại, hãy bật tiếng và kiểm tra có giọng tiếng Trung trong cài đặt máy.</p>'}<p class="muted small">Âm thanh là giọng đọc tổng hợp; tệp âm thanh gốc của sách chưa có trong ứng dụng.</p></div>
  <div class="card mt"><div class="eyebrow">D · Phân tích từng câu</div> <span class="chip ai">AI</span>${T.L.map((l, i) => { const gr = l.g.map(g => GRAMMAR[g]).filter(Boolean);
    return `<details class="an" ${i === 0 ? 'open' : ''}><summary><span class="lnum sm">${i + 1}</span><span class="hz">${esc(l.zh)}</span></summary><div class="anbody"><div class="row">${say(l.zh)}<span class="muted">${esc(l.py)}</span></div><div><b>${esc(l.vi)}</b></div><div class="tscroll"><table class="t"><tr><th>Từ</th><th>Pinyin</th><th>Từ loại</th><th>Nghĩa</th></tr>${l.seg.map(z => { const g = gloss(z); return `<tr><td class="zh"><b>${esc(z)}</b></td><td>${esc(g.py)}</td><td>${POS[g.pos] || ''}</td><td>${esc(g.vi)}</td></tr>`; }).join('')}</table></div>${l.st ? `<p><b>Cấu trúc câu.</b> ${esc(l.st)}</p>` : ''}${gr.length ? gr.map((G, k) => `<p><b>Ngữ pháp.</b> <button class="link zh" data-a="openGram" data-id="${l.g[k]}">${esc(G.zh)}</button> — ${esc(G.formula)}</p><p><b>Ví dụ thêm.</b> <span class="zh">${esc(G.ex[G.ex.length - 1][0])}</span> <span class="muted">${esc(G.ex[G.ex.length - 1][1])}</span> — ${esc(G.ex[G.ex.length - 1][2])}</p>${G.err[0] ? `<p><b>Lỗi thường gặp.</b> <span class="zh">${esc(G.err[0])}</span></p>` : ''}`).join('') : (T.ai ? '' : '<p class="muted">Câu này là mẫu giao tiếp cố định, sách không gắn điểm ngữ pháp riêng.</p>')}</div></details>`; }).join('')}</div>
  ${T.side ? wordAnalysis(tid, vs) : ''}<div class="grid ${T.side ? '' : 'g2'} mt"><div class="card" ${T.side ? 'hidden' : ''}><div class="eyebrow">E · ${T.ai ? 'Từ vựng dùng trong hội thoại' : 'Từ mới của riêng bài khóa này'}</div><div class="tscroll"><table class="t"><tr><th>#</th><th>Từ</th><th class="pycol">Pinyin</th><th>Từ loại</th><th>Nghĩa</th></tr>${vs.map((v, i) => `<tr><td>${T.ai ? i + 1 : v.n}</td><td><button class="link hz" data-a="openVocab" data-id="${v.id}">${esc(v.zh)}</button></td><td><span class="py">${esc(v.py)}</span></td><td>${POS[v.pos] || ''}</td><td>${esc(v.vi)}</td></tr>`).join('')}</table></div><p class="muted small">${T.ai ? 'Các từ của giáo trình xuất hiện trong hội thoại này.' : `Bảng 生词 track ${T.wau}. Không gộp với từ của bài khóa khác.`}</p></div>
   <div class="card"><div class="eyebrow">F · Ngữ pháp trong bài</div>${gs.length ? gs.map(g => `<p><button class="link zh" data-a="openGram" data-id="${g}"><b>${esc(GRAMMAR[g].zh)}</b></button><br>${esc(GRAMMAR[g].vi)}<br><span class="mono">${esc(GRAMMAR[g].formula)}</span></p>`).join('') : '<p class="muted">Không có điểm ngữ pháp riêng gắn với bài đọc này.</p>'}</div></div>
  <div class="grid g2 mt"><div class="card"><div class="eyebrow">G · Toàn văn</div><div class="full zh">${T.L.map(l => `<p><b>${esc(l.sp)}：</b>${esc(l.zh)}</p>`).join('')}</div></div><div class="card"><div class="eyebrow">H · Bản dịch toàn văn</div> <span class="chip ai">AI dịch</span><div class="full">${T.L.map(l => `<p><b>${esc(gloss(l.sp).vi || l.sp)}:</b> ${esc(l.vi)}</p>`).join('')}</div></div></div>
  <div class="card mt">${qTypeGrid(tid, 'I · J · Mọi dạng bài tập cho bài đọc này')}
   <div class="row wrap mt"><button class="btn" data-a="fcIds" data-ids="${vs.map(v => v.id).join(',')}">Flashcard ${vs.length} từ</button><button class="btn jade" data-a="writeText" data-id="${tid}">✎ Tập viết chữ trong bài</button><button class="btn" data-a="roleText" data-id="${tid}">Đóng vai hội thoại</button></div></div>`;
}

/* ---------- Trang: Bốn kỹ năng ---------- */
function vSkills() {
  const k = U.sk, sc = EX_LESSONS.includes(S.cur.lesson) ? S.cur.lesson : EX_LESSONS[0], L = LESSONS[sc], lines = linesIn(sc), tabs = [['nghe', 'Nghe'], ['noi', 'Nói'], ['doc', 'Đọc'], ['viet', 'Viết']];
  const card = (t, d, btn) => `<div class="card"><h3>${t}</h3><p class="muted">${d}</p>${btn}</div>`, lab = (kinds, label, n) => `<button class="btn pri" data-a="labQuick" data-sc="${sc}" data-k="${kinds}" data-n="${n || 8}">${label}</button>`;
  let body = '';
  if (k.tab === 'nghe') body = (canSpeak() ? '' : '<div class="note">Trình xem này không có giọng đọc, nên các bài nghe chưa dùng được.</div>') + `<div class="note">Giọng đọc là giọng tổng hợp. Tệp âm thanh gốc của giáo trình chưa có trong dự án.</div><div class="grid g2">${card('Nghe từ', 'Nghe một từ và chọn đúng chữ Hán.', lab('listen', 'Bắt đầu'))}${card('Chính tả', 'Nghe rồi chép lại bằng chữ Hán hoặc pinyin.', lab('dict', 'Bắt đầu'))}${card('Nghe hội thoại', 'Nghe cả bài khóa, sau đó trả lời câu hỏi.', L.texts.map(t => `<div class="row mt6"><button class="btn" data-a="sayText" data-id="${t}">▶ ${TEXTS[t].ai ? 'Hội thoại AI' : '课文 ' + TEXTS[t].n}</button><button class="btn ghost" data-a="labQuick" data-sc="${t}" data-k="rc">Câu hỏi</button></div>`).join(''))}${card('Nghe câu', 'Nghe một câu và chọn nghĩa đúng.', lab('listen', 'Bắt đầu', 6))}</div>`;
  if (k.tab === 'noi' && !lines.length) body = `<div class="note">Bài ${L.n} chưa có bài khóa trong ứng dụng, nên phần nhắc lại câu và đóng vai dùng các bài 1–3. Hãy chọn Bài 1–3 ở trên, hoặc luyện các mục dưới đây.</div><div class="grid g2">${card('Nhận diện thanh điệu', 'Xem chữ, chọn pinyin đúng trong các phương án chỉ khác thanh điệu.', lab('char', 'Bắt đầu'))}${card('Hội thoại với AI', 'Trò chuyện bằng tiếng Trung trong phạm vi từ vựng bạn đã học.', '<button class="btn pri" data-a="tutorMode" data-m="talk">Mở hội thoại</button>')}</div>`;
  else if (k.tab === 'noi') { const l = lines[k.si % lines.length], heard = U.heard + U.heardP, match = U.heard && norm(U.heard) === norm(l.zh); const rt = TEXTS[k.rtext] ? k.rtext : L.texts[0], RT = TEXTS[rt], roles = [...new Set(RT.L.map(x => x.sp))], role = roles.includes(k.role) ? k.role : roles[0];
    body = `<div class="grid g2"><div class="card spkcard"><h3>Nhắc lại câu</h3><div class="spkin"><div><p class="muted">Nghe mẫu, bấm ghi âm và nói theo, máy sẽ chấm điểm từng chữ. Câu ${k.si % lines.length + 1}/${lines.length} của Bài ${L.n}.</p><div class="hz line">${esc(l.zh)}</div><div class="py">${esc(l.py)}</div><div>${esc(l.vi)}</div><div class="row wrap mt">${canSpeak() ? `<button class="btn" data-a="say" data-t="${esc(l.zh)}">▶ Nghe mẫu</button><button class="btn ghost" data-a="say" data-slow="1" data-t="${esc(l.zh)}">Chậm</button>` : ''}${MIC ? `<button class="btn ${U.listening ? 'bad' : 'pri'}" data-a="mic">${U.listening ? '■ Dừng & chấm điểm' : '● Ghi âm & chấm điểm'}</button>` : ''}<button class="btn ghost" data-a="skNext">Câu khác</button></div></div><div>${MIC ? spkBox(l) : '<div class="note mt">Nhận dạng giọng nói cần tích hợp: tính năng chỉ có khi mở trang trong Claude trên Chrome hoặc ứng dụng máy tính. Hiện bạn có thể nghe mẫu và tự nhắc lại; ứng dụng không giả lập kết quả chấm phát âm.</div>'}</div></div></div>
    <div class="card spkcard"><h3>Đóng vai</h3><div class="row wrap">${sel('rtx', 'skText', L.texts.map(t => [t, tShort(t)]), rt)}${sel('rrl', 'skRole', roles.map(r => [r, 'Tôi đóng vai ' + r]), role)}</div><div class="dialog mt">${RT.L.map(x => { const mine = x.sp === role, show = !mine || k.shown[x.id]; return `<div class="dl"><span class="sp zh">${esc(x.sp)}</span><div class="grow">${show ? `<div class="hz">${esc(x.zh)}</div><div class="py">${esc(x.py)}</div>` : `<div class="muted">Lượt của bạn: «${esc(x.vi)}»</div>`}</div>${mine ? `<button class="btn ghost sm" data-a="skShow" data-id="${x.id}">${show ? 'Ẩn' : 'Xem câu'}</button>` : say(x.zh)}</div>`; }).join('')}</div></div>
    ${card('Nhận diện thanh điệu', 'Xem chữ, chọn pinyin đúng trong các phương án chỉ khác thanh điệu.', lab('char', 'Bắt đầu'))}${card('Hội thoại với AI', 'Trò chuyện bằng tiếng Trung trong phạm vi từ vựng bạn đã học.', '<button class="btn pri" data-a="tutorMode" data-m="talk">Mở hội thoại</button>')}</div>`; }
  if (k.tab === 'doc') body = `<div class="grid g2">${card('Đọc bài khóa', 'Bài khóa gốc, phân tích từng câu, từ vựng và ngữ pháp.', L.texts.length ? `<button class="btn pri" data-a="openText" data-id="${L.texts[0]}">Mở bài khóa</button>` : `<span class="muted">Bài ${L.n}: đọc bài khóa trong sách, tr.${L.page}.</span>`)}${card('Nhận diện từ', 'Nhìn chữ Hán, chọn nghĩa; nhìn nghĩa, chọn chữ.', lab('mcq1', 'Bắt đầu'))}${card('Nhận diện pinyin', 'Chọn cách đọc đúng của từng từ.', lab('char', 'Bắt đầu'))}${card('Đọc hiểu', 'Câu hỏi về nội dung các bài khóa.', lab('rc', 'Bắt đầu', 6))}${card('Dịch Trung → Việt', 'Chọn bản dịch đúng cho từng câu.', lab('z2v', 'Bắt đầu'))}</div>`;
  if (k.tab === 'viet') body = `<div class="grid g2">${card('Nhớ lại chữ Hán', 'Nhìn nghĩa tiếng Việt, tự gõ từ tiếng Trung.', lab('recall', 'Bắt đầu'))}${card('Điền vào chỗ trống', 'Chọn từ đúng cho câu trong bài khóa và bài tập của sách.', lab('blank', 'Bắt đầu'))}${card('Sắp xếp và đặt câu', 'Ghép từ thành câu đúng trật tự.', lab('order,build', 'Bắt đầu'))}${card('Dịch Việt → Trung', 'Tự gõ câu tiếng Trung.', lab('v2z', 'Bắt đầu', 6))}<div class="card span2"><h3>Viết có hướng dẫn và viết tự do</h3><p class="muted">Gợi ý cho Bài ${L.n}: viết 2–3 câu tự giới thiệu (tên, quốc tịch, giáo viên của bạn). Gia sư AI sẽ chỉ ra từng lỗi trước khi đưa câu đã sửa.</p><textarea class="inp zh" id="wr" rows="3" placeholder="Viết bằng chữ Hán hoặc pinyin…"></textarea><div class="row mt"><button class="btn pri" data-a="wrSend" ${AI ? '' : 'disabled'}>Gửi gia sư AI sửa</button>${AI ? '' : '<span class="muted">Gia sư AI chưa khả dụng trong chế độ xem này.</span>'}</div></div></div>`;
  return `<h1>Luyện bốn kỹ năng</h1><div class="toolbar"><span class="muted">Phạm vi:</span>${sel('skl', 'curLesson', EX_LESSONS.map(id => [id, `HSK ${LESSONS[id].level} · Bài ${LESSONS[id].n}: ${LESSONS[id].zh}`]), sc)}</div><div class="tabs" role="tablist">${tabs.map(([id, n]) => `<button role="tab" aria-selected="${k.tab === id}" class="${k.tab === id ? 'on' : ''}" data-a="skTab" data-id="${id}">${n}</button>`).join('')}</div>${body}`;
}

/* ---------- Trang: Phòng luyện tập ---------- */
function vLab() { const c = U.lab, ks = ['mcq1', 'mcqN', 'blank', 'order', 'v2z', 'z2v', 'listen', 'dict', 'rc', 'char', 'build', 'recall'];
  const nW = vocabIn(c.scope).length, Ls = linesIn(c.scope), nL = Ls.length, nO = Ls.filter(orderable).length, ng = k => gqIn(c.scope, q => q.k === k).length;
  const avail = { mcq1: ng('mcq1') + 2 * nW, mcqN: ng('mcqN') + (nW ? 4 : 0), blank: ng('blank') + nL, order: ng('order') + nO, build: nO, v2z: nL, z2v: nL, listen: nW + nL, dict: nW, rc: candidates('rc', c.scope).length, char: nW, recall: nW };
  return `<h1>Phòng luyện tập</h1><p class="muted">Đáp án chỉ hiện sau khi bạn nộp. Mỗi câu sai được ghi vào sổ lỗi và làm tăng ưu tiên ôn tập.</p>
  <div class="card"><h3>Cấu hình phiên</h3><div class="form"><label for="lsc">Phạm vi (cấp · bài · bài khóa)</label>${sel('lsc', 'labScope', scopeOpts(), c.scope)}
  <label>Dạng bài</label><div class="checks">${ks.map(k => `<label class="check ${avail[k] ? '' : 'off'}"><input type="checkbox" id="lk-${k}" data-c="labKind" value="${k}" ${c.kinds.includes(k) ? 'checked' : ''} ${avail[k] ? '' : 'disabled'}> ${KINDS[k]} <span class="muted small">${SKILL[k]} · ${avail[k]} câu</span></label>`).join('')}</div>
  <label for="ln">Số câu</label>${sel('ln', 'labN', [5, 10, 15, 20].map(n => [n, n + ' câu']), c.n)}
  <label for="ltm">Thời gian</label>${sel('ltm', 'labTimed', [['0', 'Không giới hạn'], ['1', 'Tính giờ: 30 giây mỗi câu']], c.timed ? '1' : '0')}</div>
  <div class="row mt"><button class="btn pri" data-a="labStart">Bắt đầu luyện tập</button><span class="muted">${scopeLabel(c.scope)}</span></div>
  <p class="muted small mt">Dạng dựa trên câu (điền từ, sắp xếp câu, dịch câu, đọc hiểu) lấy câu từ bài khóa của sách ở HSK 1 Bài 1–3 và từ hội thoại do AI viết ở các bài còn lại; mỗi câu hỏi có nhãn nguồn. Dạng nghe và chính tả dùng giọng đọc tổng hợp. Có thể bật gợi ý trong từng câu; câu dùng gợi ý được chấm điểm ôn tập thấp hơn.</p></div>`; }

/* ---------- Trang: Gia sư AI ---------- */
const MODES = { lesson: ['Gia sư bài học', 'Giải đáp về bài đang học: bài khóa, từ mới, cách dùng.', ['Tóm tắt giúp tôi các điểm chính của bài đang học.', 'Cho tôi 5 câu ví dụ mới chỉ dùng từ tôi đã học.']], grammar: ['Giải thích ngữ pháp', 'Giải thích một cấu trúc, so sánh, nêu lỗi hay gặp.', ['Khi nào dùng 是, khi nào dùng 很 trước tính từ?', '吗 khác gì câu hỏi có 什么?']], vocab: ['Gia sư từ vựng', 'Nghĩa, cách dùng, từ dễ nhầm.', ['你 và 您 khác nhau thế nào?', 'Kiểm tra tôi 5 từ của bài đang học, từng từ một.']], fix: ['Sửa câu', 'Dán câu bạn viết; AI nêu từng lỗi rồi mới đưa câu đã sửa.', ['我是很高兴认识你。', '她也泰国人是。']], talk: ['Hội thoại tiếng Trung', 'AI nói tiếng Trung vừa trình độ, chú thích từ lạ bằng tiếng Việt.', ['你好！', '请问，你叫什么名字？']], gen: ['Tạo bài tập cá nhân', 'AI soạn câu hỏi dựa trên lỗi sai và từ bạn đang học.', []] };
function learnerCtx() { const L = LESSONS[S.cur.lesson], known = VOCAB.filter(v => S.srs[v.id]).map(v => v.zh), pool = known.length ? known : VOCAB.filter(v => v.lesson === S.cur.lesson).map(v => v.zh);
  const ms = S.mistakes.slice(0, 8).map(m => `- [${KINDS[m.q.k] || ''}] ${m.q.p} ${m.q.zh || m.q.vi || ''} | trả lời: ${m.your} | đúng: ${correctText(m.q)}`).join('\n');
  return `Hồ sơ người học (dữ liệu thật từ ứng dụng):\n- Trình độ: HSK ${S.settings.level}; bài đang học: Bài ${L.n} «${L.zh}» (${L.book}).\n- Từ ${known.length ? 'đã học' : 'của bài đang học'}: ${pool.slice(0, 80).join('、')}\n- Ngữ pháp tới bài đang học: ${Object.values(GRAMMAR).filter(g => g.lesson[0] < L.level || (g.lesson[0] === L.level && +g.lesson.split('.')[1] <= L.n)).slice(-25).map(g => g.zh + ' (' + g.formula + ')').join('; ')}\n- Lỗi gần đây:\n${ms || '(chưa có)'}`; }
function tutorSystem(mode) { const rule = { lesson: 'Chế độ GIA SƯ BÀI HỌC: trả lời câu hỏi về bài đang học.', grammar: 'Chế độ GIẢI THÍCH NGỮ PHÁP: nêu công thức, vị trí trong câu, điều kiện dùng, 2–3 ví dụ, lỗi thường gặp, cấu trúc dễ nhầm.', vocab: 'Chế độ GIA SƯ TỪ VỰNG: nêu nghĩa, từ loại, cách dùng, ví dụ, từ dễ nhầm.', fix: 'Chế độ SỬA CÂU. Trả lời theo đúng thứ tự: 1) Câu gốc của người học. 2) Từng lỗi một và giải thích vì sao sai (làm việc này TRƯỚC khi đưa câu đã sửa; nếu câu đã đúng thì nói rõ là đúng). 3) Câu đã sửa. 4) Pinyin. 5) Bản dịch tiếng Việt. 6) Phân tích từ vựng. 7) Phân tích ngữ pháp. 8) 2 ví dụ tự nhiên khác. 9) Một bài luyện ngắn để người học làm tiếp.', talk: 'Chế độ HỘI THOẠI: đóng vai bạn trò chuyện. Mỗi lượt viết 1–2 câu tiếng Trung ngắn chỉ dùng từ trong phạm vi người học, rồi một dòng pinyin, một dòng dịch tiếng Việt. Từ ngoài phạm vi phải chú thích bằng tiếng Việt. Nếu câu của người học có lỗi, sửa ngắn gọn bằng tiếng Việt trước khi tiếp tục. Kết thúc bằng một câu hỏi để người học đáp lại.', gen: '' }[mode];
  return `Bạn là Tiểu Quất (小橘), một chú mèo cam làm gia sư tiếng Trung trong ứng dụng Chinese Learning Hub. Giọng thân thiện, thỉnh thoảng thêm «meo» cho vui, nhưng nội dung luôn chính xác và đi thẳng vào việc. Bạn dạy người học nói tiếng Việt theo giáo trình 新HSK教程 (HSK 3.0).\nQuy tắc chung: giải thích bằng tiếng Việt, trừ khi người học yêu cầu chỉ dùng tiếng Trung. Chữ Hán giản thể; mỗi câu tiếng Trung kèm pinyin và bản dịch tiếng Việt. Giữ từ vựng trong phạm vi trình độ của người học. Không bịa nội dung giáo trình: chỉ nói «trong sách» với thông tin có trong hồ sơ dưới đây. Trả lời gọn, không dùng bảng.\n${rule}\n\n${learnerCtx()}`; }
function vTutor() { const m = U.tutor, M = MODES[m.mode], hist = S.chat[m.mode] || [];
  const off = !AI ? `<div class="note"><b>${CAPS === 'wait' ? 'Đang kiểm tra kết nối AI…' : 'Gia sư AI chưa khả dụng trong chế độ xem này.'}</b> ${CAPS === 'wait' ? '' : 'Tính năng dùng Claude trực tiếp khi trang được mở trong Claude và bạn cho phép. Ứng dụng không tạo câu trả lời giả.'}</div><div class="card demo"><span class="chip warn">VÍ DỤ MINH HỌA, không phải phản hồi AI trực tiếp</span><p class="mt6"><b>Chế độ sửa câu trả lời theo cấu trúc này:</b></p><p>Câu gốc: <span class="zh">我是很忙。</span><br>Lỗi: vị ngữ là tính từ 忙 nên không dùng 是.<br>Câu đã sửa: <span class="zh">我很忙。</span> · Wǒ hěn máng. · Tôi rất bận.<br>Ngữ pháp: 是 nối hai danh từ; tính từ làm vị ngữ đi với 很.</p></div>` : '';
  return `<div class="row">${catSVG('tutor')}<div><h1>Gia sư mèo Tiểu Quất</h1></div></div><div class="tabs">${Object.entries(MODES).map(([id, v]) => `<button class="${m.mode === id ? 'on' : ''}" data-a="tutorMode" data-m="${id}">${v[0]}</button>`).join('')}</div><p class="muted">${M[1]} Gia sư biết: HSK ${S.settings.level}, Bài ${LESSONS[S.cur.lesson].n}, ${VOCAB.filter(v => S.srs[v.id]).length} từ đã học, ${S.mistakes.length} lỗi đã ghi.</p>${off}
  ${m.mode === 'gen' ? `<div class="card"><h3>Tạo bài tập từ dữ liệu của bạn</h3><p class="muted">AI soạn 5 câu trắc nghiệm nhắm vào lỗi gần đây (${S.mistakes.length} lỗi) và từ của bài đang học. Câu hỏi được gắn nhãn «AI vừa tạo» và chạy trong cùng bộ máy chấm điểm.</p><button class="btn pri" data-a="tutorGen" ${AI && !m.busy ? '' : 'disabled'}>${m.busy ? 'Đang soạn…' : 'Tạo 5 câu hỏi'}</button>${m.err ? `<div class="fb bad mt">${esc(m.err)}</div>` : ''}</div>`
      : `<div class="chat" id="chat">${hist.length ? hist.map(x => `<div class="msg ${x.role}">${x.role === 'user' ? '' : catSVG('tutor')}<div><div class="who">${x.role === 'user' ? 'Bạn' : 'Tiểu Quất'}</div><div class="bubble zh">${x.role === 'user' ? esc(x.content).replace(/\n/g, '<br>') : md(x.content)}</div></div></div>`).join('') : empty('Tiểu Quất đang chờ câu hỏi của bạn.')}${m.busy ? `<div class="msg assistant">${catSVG('think')}<div><div class="who">Tiểu Quất</div><div class="bubble zh" id="stream">Tiểu Quất đang suy nghĩ…</div></div></div>` : ''}</div>${m.err ? `<div class="fb bad">${esc(m.err)}</div>` : ''}
   <div class="row wrap mt6">${M[2].map(t => `<button class="chip link zh" data-a="tutorQuick" data-t="${esc(t)}" ${AI && !m.busy ? '' : 'disabled'}>${esc(t)}</button>`).join('')}</div>
   <div class="composer"><textarea class="inp zh" id="tin" data-i="tin" rows="2" placeholder="${m.mode === 'fix' ? 'Dán câu tiếng Trung bạn viết…' : 'Nhập câu hỏi hoặc câu tiếng Trung…'}" ${AI ? '' : 'disabled'}>${esc(m.draft)}</textarea><button class="btn pri" data-a="tutorSend" ${AI && !m.busy ? '' : 'disabled'}>Gửi</button></div><div class="row"><button class="btn ghost sm" data-a="tutorClear">Xóa hội thoại này</button></div>`}`; }
async function tutorSend(text) { const m = U.tutor, mode = m.mode; if (!AI || m.busy || !text.trim()) return; const hist = S.chat[mode] = S.chat[mode] || []; hist.push({ role: 'user', content: text.trim() }); m.busy = true; m.err = ''; render(); scrollChat();
  const msgs = hist.slice(-12).map(x => ({ role: x.role, content: x.content })); while (msgs[0].role !== 'user') msgs.shift(); msgs[0] = { role: 'user', content: tutorSystem(mode) + '\n\n--- Tin nhắn của người học ---\n' + msgs[0].content };
  try { const r = await AI(msgs, { cache: false, onText: ({ text }) => { const el = $('#stream'); if (el) { el.innerHTML = md(text); scrollChat(); } } }); hist.push({ role: 'assistant', content: r.text }); bump(); }
  catch (e) { hist.pop(); m.err = aiErr(e); }
  if (hist.length > 40) hist.splice(0, hist.length - 40); m.busy = false; save(); if (route === 'gia-su' && !U.ses) { render(); scrollChat(); } }
const aiErr = e => e && e.code === 'not_granted' ? 'Bạn chưa cho phép trang dùng Claude. Hãy bấm Gửi lại và chọn cho phép.' : e && e.code === 'rate_limited' ? 'Đang bị giới hạn tần suất. Hãy đợi một lúc rồi thử lại.' : 'Không gọi được AI' + (e && e.message ? ': ' + e.message : '.');
function scrollChat() { const c = $('#chat'); if (c) c.scrollTop = c.scrollHeight; }
async function tutorGen() { const m = U.tutor; if (!AI || m.busy) return; m.busy = true; m.err = ''; render();
  const prompt = `${tutorSystem('gen')}\n\nNhiệm vụ: soạn đúng 5 câu trắc nghiệm một đáp án, nhắm vào các lỗi gần đây của người học; nếu chưa có lỗi thì dùng từ của bài đang học. Chỉ dùng từ trong phạm vi đã nêu. Lời dẫn bằng tiếng Việt.\nChỉ trả về một mảng JSON, không thêm chữ nào khác, theo mẫu:\n[{"p":"lời dẫn tiếng Việt","zh":"câu hoặc từ tiếng Trung (có thể rỗng)","o":[{"t":"phương án","ok":true,"why":"vì sao đúng"},{"t":"...","ok":false,"why":"vì sao sai"}],"e":"giải thích chung"}]\nMỗi câu có 4 phương án và đúng 1 phương án ok=true.`;
  try { const r = await AI(prompt, { cache: false }); const a = r.text.indexOf('['), b = r.text.lastIndexOf(']'); const arr = JSON.parse(r.text.slice(a, b + 1));
    const qs = arr.filter(x => x && x.p && Array.isArray(x.o) && x.o.filter(o => o.ok).length === 1).map(x => ({ k: 'ai', ui: 'single', p: String(x.p), zh: x.zh ? String(x.zh) : '', o: shuffle(x.o.map(o => [String(o.t), o.ok ? 1 : 0, String(o.why || '')])), e: String(x.e || ''), src: 'ai-live', zhOpts: 1 }));
    m.busy = false; if (!qs.length) { m.err = 'AI trả về dữ liệu không đúng định dạng. Hãy thử lại.'; render(); return; } startSession(qs, { title: 'Bài tập cá nhân do AI tạo' }); }
  catch (e) { m.busy = false; m.err = e instanceof SyntaxError ? 'AI trả về dữ liệu không đọc được. Hãy thử lại.' : aiErr(e); render(); } }

/* ---------- Trang: Ôn tập ---------- */
function vReview() { const dv = dueVocab(), dg = dueGram(), om = openMistakes(), c = U.rv, newW = VOCAB.filter(v => !S.srs[v.id]);
  const dist = ids => Object.keys(STATES).map(s => `<td><b>${ids.filter(id => srsState(id) === s).length}</b></td>`).join('');
  return `<h1>Trung tâm ôn tập</h1><p class="muted">Lặp lại ngắt quãng: trả lời đúng thì khoảng cách ôn giãn ra (1 → 3 ngày → nhân theo độ dễ); trả lời sai thì mục đó quay lại ngay hôm nay.</p>
  <div class="grid g4"><div class="card stat"><b>${dv.length}</b><span>Từ đến hạn</span></div><div class="card stat"><b>${dg.length}</b><span>Ngữ pháp đến hạn</span></div><div class="card stat"><b>${om.length}</b><span>Lỗi chưa sửa</span></div><div class="card stat"><b>${newW.length}</b><span>Từ chưa học</span></div></div>
  <div class="grid g2 mt"><div class="card"><h3>Ôn hằng ngày</h3><p class="muted">Tất cả từ đến hạn, thêm tối đa 5 từ mới của bài đang học.</p><button class="btn pri" data-a="rvDaily">Bắt đầu</button></div>
  <div class="card"><h3>Ôn từ vựng</h3><p class="muted">${dv.length ? dv.length + ' từ đến hạn, ưu tiên từ quá hạn lâu nhất.' : 'Chưa có từ nào đến hạn.'}</p><button class="btn" data-a="rvVocab" ${dv.length ? '' : 'disabled'}>Ôn từ đến hạn</button></div>
  <div class="card"><h3>Ôn ngữ pháp</h3><p class="muted">${dg.length ? dg.length + ' điểm đến hạn.' : 'Chưa có điểm nào đến hạn. Bạn vẫn có thể luyện toàn bộ.'}</p><div class="row"><button class="btn" data-a="rvGram" ${dg.length ? '' : 'disabled'}>Ôn điểm đến hạn</button><button class="btn ghost" data-a="rvGramAll">Luyện tất cả</button></div></div>
  <div class="card"><h3>Ôn lỗi sai</h3><p class="muted">${om.length ? 'Làm lại các câu đã sai. Trả lời đúng thì lỗi được đánh dấu đã sửa.' : 'Không có lỗi nào đang mở.'}</p><button class="btn" data-a="rvMistakes" ${om.length ? '' : 'disabled'}>Ôn ${om.length} lỗi</button></div></div>
  <div class="card mt"><h3>Phiên ôn tùy chọn</h3><div class="toolbar">${sel('rsc', 'rvScope', scopeOpts(), c.scope)}${sel('rty', 'rvType', [['vocab', 'Từ vựng (flashcard)'], ['gram', 'Ngữ pháp (câu hỏi)']], c.type)}${sel('rn', 'rvN', [5, 10, 20].map(n => [n, n + ' mục']), c.n)}<button class="btn pri" data-a="rvCustom">Bắt đầu</button></div></div>
  <div class="card mt"><h3>Trạng thái ghi nhớ</h3><div class="tscroll"><table class="t"><tr><th></th>${Object.values(STATES).map(s => `<th>${s}</th>`).join('')}</tr><tr><td>Từ vựng (${VOCAB.length})</td>${dist(VOCAB.map(v => v.id))}</tr><tr><td>Ngữ pháp (${Object.keys(GRAMMAR).length})</td>${dist(Object.keys(GRAMMAR))}</tr></table></div><p class="muted small">Mỗi mục lưu: lần ôn cuối, lần ôn tới, điểm nhớ gần nhất, số lần đúng liên tiếp, khoảng cách ôn, độ dễ, số lần quên.</p></div>`; }

/* ---------- Trang: Sổ tay ---------- */
const NCAT = { fav: 'Từ yêu thích', gram: 'Ghi chú ngữ pháp', sent: 'Câu đã lưu', ex: 'Ví dụ của tôi', err: 'Lỗi thường gặp', jour: 'Nhật ký học' };
function vNotebook() { const n = U.nb, q = n.q.trim().toLowerCase(); let body = '';
  if (n.cat === 'fav') { const fs = VOCAB.filter(v => S.favs[v.id] && (!q || v.zh.includes(q) || v.vi.toLowerCase().includes(q))); body = fs.length ? fs.map(v => `<div class="vrow"><button class="vmain" data-a="openVocab" data-id="${v.id}"><span class="hz vzh">${esc(v.zh)}</span><span class="vinfo"><span class="py">${esc(v.py)}</span><span>${esc(v.vi)}</span><span class="muted small">${vLoc(v)}</span></span></button>${say(v.zh)}<button class="star on" data-a="fav" data-id="${v.id}" aria-label="Bỏ yêu thích">★</button></div>`).join('') : empty('Chưa có từ yêu thích. Bấm ☆ ở trung tâm từ vựng để thêm.'); }
  else { const ns = S.notes.filter(x => x.cat === n.cat && (!q || (x.title + ' ' + x.body).toLowerCase().includes(q)));
    const form = n.edit ? `<div class="card"><h3>${n.edit === 'new' ? 'Ghi chú mới' : 'Sửa ghi chú'}</h3><input class="inp zh" id="nt" data-i="nbTitle" value="${esc(n.form.title)}" placeholder="Tiêu đề"><textarea class="inp zh mt6" id="nbb" data-i="nbBody" rows="4" placeholder="Nội dung">${esc(n.form.body)}</textarea><div class="row mt"><button class="btn pri" data-a="nbSave">Lưu</button><button class="btn ghost" data-a="nbCancel">Hủy</button></div></div>` : `<button class="btn pri" data-a="nbNew">＋ Thêm ghi chú</button>`;
    body = form + (ns.length ? ns.map(x => `<div class="card mt"><div class="row between"><b class="zh">${esc(x.title || '(không tiêu đề)')}</b><span class="muted small">${fmtDate(x.t)}</span></div><p class="zh pre">${esc(x.body)}</p><div class="row"><button class="btn ghost sm" data-a="nbEdit" data-id="${x.id}">Sửa</button><button class="btn ghost sm" data-a="nbDel" data-id="${x.id}">${U.confirm === x.id ? 'Bấm lần nữa để xóa' : 'Xóa'}</button></div></div>`).join('') : n.edit ? '' : empty('Chưa có ghi chú trong mục này.'));
    if (n.cat === 'err' && S.mistakes.length) body += `<div class="card mt"><h3>Lỗi ứng dụng đã ghi (${S.mistakes.length})</h3><p class="muted">Danh sách đầy đủ nằm ở trang Thống kê.</p><button class="btn" data-a="go" data-r="thong-ke">Xem lịch sử lỗi</button></div>`; }
  return `<h1>Sổ tay của tôi</h1><p class="muted">Ghi chú cá nhân của bạn, tách riêng khỏi nội dung giáo trình.</p><div class="tabs">${Object.entries(NCAT).map(([id, l]) => `<button class="${n.cat === id ? 'on' : ''}" data-a="nbCat" data-id="${id}">${l} <span class="muted">${id === 'fav' ? Object.keys(S.favs).length : S.notes.filter(x => x.cat === id).length}</span></button>`).join('')}</div><div class="toolbar"><input class="inp" id="nq" data-i="nbQ" value="${esc(n.q)}" placeholder="Tìm trong mục này" aria-label="Tìm ghi chú"></div>${body}`; }

/* ---------- Trang: Thống kê ---------- */
function vStats() { const a = acc(), days = [...Array(14)].map((_, i) => { const t = now() - (13 - i) * DAY; return { d: fmtDate(t), n: S.days[dkey(t)] || 0 }; }), mx = Math.max(1, ...days.map(d => d.n));
  const kinds = Object.keys(KINDS).map(k => ({ k, ...acc(x => x.k === k) })).filter(x => x.n);
  return `<h1>Thống kê học tập</h1><div class="grid g4"><div class="card stat"><b>${a.n}</b><span>Lượt trả lời</span></div><div class="card stat"><b>${a.n ? pct(a.ok, a.n) + '%' : '–'}</b><span>Độ chính xác</span></div><div class="card stat"><b>${S.sessions.length}</b><span>Phiên luyện tập</span></div><div class="card stat"><b>${Object.keys(S.days).length}</b><span>Ngày có học</span></div></div>
  <div class="card mt"><h3>Hoạt động 14 ngày gần nhất</h3><div class="chart" role="img" aria-label="Số lượt trả lời mỗi ngày trong 14 ngày">${days.map(d => `<div class="col"><span class="v">${d.n || ''}</span><i style="height:${Math.round(d.n / mx * 100)}%"></i><span class="d">${d.d}</span></div>`).join('')}</div><p class="muted small">Đường mục tiêu: ${S.settings.goal} lượt mỗi ngày.</p></div>
  <div class="grid g2 mt"><div class="card"><h3>Độ chính xác theo dạng bài</h3>${kinds.length ? kinds.map(w => `<div class="meter"><span>${KINDS[w.k]}</span><div class="bar"><i style="width:${pct(w.ok, w.n)}%"></i></div><b>${pct(w.ok, w.n)}%</b><span class="muted small">${w.ok}/${w.n}</span></div>`).join('') : empty('Chưa có dữ liệu.')}</div>
  <div class="card"><h3>Theo kỹ năng</h3>${['Nghe', 'Đọc', 'Viết', 'Từ vựng'].map(sk => { const x = acc(t => SKILL[t.k] === sk); return `<div class="meter"><span>${sk}</span><div class="bar"><i style="width:${pct(x.ok, x.n)}%"></i></div><b>${x.n ? pct(x.ok, x.n) + '%' : '–'}</b><span class="muted small">${x.n} lượt</span></div>`; }).join('')}<p class="muted small">Kỹ năng Nói chưa có điểm số vì ứng dụng không chấm phát âm.</p></div></div>
  <div class="card mt"><h3>Lịch sử phiên</h3>${S.sessions.length ? `<div class="tscroll"><table class="t"><tr><th>Ngày</th><th>Phiên</th><th>Đúng</th><th>Thời gian</th></tr>${S.sessions.slice(0, 20).map(x => `<tr><td>${fmtDate(x.t)}</td><td>${esc(x.title)}</td><td>${x.ok}/${x.n} (${pct(x.ok, x.n)}%)</td><td>${x.secs}s</td></tr>`).join('')}</table></div>` : empty('Chưa có phiên nào.')}</div>
  <div class="card mt"><div class="row between"><h3>Lịch sử lỗi sai</h3>${openMistakes().length ? `<button class="btn" data-a="rvMistakes">Ôn ${openMistakes().length} lỗi đang mở</button>` : ''}</div>${S.mistakes.length ? `<div class="tscroll"><table class="t"><tr><th>Ngày</th><th>Dạng</th><th>Câu hỏi</th><th>Bạn trả lời</th><th>Đáp án</th><th>Trạng thái</th></tr>${S.mistakes.slice(0, 40).map(m => `<tr><td>${fmtDate(m.t)}</td><td>${KINDS[m.q.k] || ''}</td><td>${esc(m.q.p)} <span class="zh">${esc(m.q.zh || m.q.vi || '')}</span></td><td class="zh">${esc(m.your)}</td><td class="zh">${esc(correctText(m.q))}</td><td>${m.done ? '<span class="chip st-mastered">Đã sửa</span>' : '<span class="chip st-difficult">Đang mở</span>'}</td></tr>`).join('')}</table></div>` : empty('Chưa ghi nhận lỗi nào.')}</div>`; }

/* ---------- Trang: Cài đặt ---------- */
function vSettings() { const s = S.settings, row = (ok, name, d) => `<tr><td>${dot(ok)} ${name}</td><td>${d}</td></tr>`;
  return `<h1>Cài đặt</h1><div class="grid g2"><div class="card"><h3>Học tập</h3><div class="form"><label for="slv">Cấp độ hiện tại</label>${sel('slv', 'setLevel', LEVELS.map(l => [l.id, l.name]), s.level)}<label for="sgl">Mục tiêu mỗi ngày (lượt trả lời)</label>${sel('sgl', 'setGoal', [10, 20, 30, 50].map(n => [n, n]), s.goal)}<label for="spy">Pinyin</label>${sel('spy', 'setPy', [['0', 'Ẩn mặc định'], ['1', 'Luôn hiện']], s.pinyin ? '1' : '0')}<label for="srt">Tốc độ giọng đọc</label>${sel('srt', 'setRate', [['0.7', 'Chậm'], ['0.9', 'Hơi chậm'], ['1', 'Bình thường']], s.rate)}</div></div>
  <div class="card"><h3>Tình trạng tích hợp</h3><table class="t kv">${row(STORE_OK, 'Lưu tiến độ', STORE_OK ? 'Đang lưu trong trình duyệt này. Không đồng bộ sang thiết bị khác.' : 'Trình duyệt chặn bộ nhớ cục bộ; tiến độ sẽ mất khi tải lại trang.')}${row(AI, 'Gia sư AI', AI ? 'Kết nối trực tiếp tới Claude qua trang này.' : 'Chưa khả dụng trong chế độ xem này.')}${row(canSpeak(), 'Giọng đọc', TTS ? 'Giọng Claude (tổng hợp).' : browserTTS() ? 'Giọng tổng hợp của trình duyệt.' : 'Chưa khả dụng.')}${row(MIC, 'Nhận dạng giọng nói', MIC ? 'Có, ở mức thử nghiệm; không chấm phát âm.' : 'Cần tích hợp hoặc mở trong Claude trên Chrome.')}${row(false, 'Âm thanh gốc của giáo trình', 'Chưa có tệp; cần bạn tải lên.')}${row(false, 'Tài khoản và đám mây (Supabase)', 'Chưa kết nối. Đây là chế độ cục bộ, không đăng nhập.')}</table></div></div>
  <div class="card mt"><h3>Nội dung giáo trình</h3><table class="t"><tr><th>Nguồn</th><th>Số bài</th><th>Trong ứng dụng</th></tr>${LEVELS.map(l => `<tr><td><span class="zh">${l.book}</span><br><span class="muted small">${esc(l.file)}</span></td><td>${l.lessons.length}</td><td>${l.lessons.filter(x => LESSONS[l.id + '.' + x[0]].words).length} bài có từ vựng · ${l.lessons.filter(x => LESSONS[l.id + '.' + x[0]].nbook).length} bài có bài khóa của sách · ${l.lessons.filter(x => LESSONS[l.id + '.' + x[0]].texts.some(t => TEXTS[t].ai)).length} bài có hội thoại AI</td></tr>`).join('')}</table></div>
  <div class="card mt"><h3>Sao lưu dữ liệu</h3><p class="muted">Trang không tự tải tệp xuống được. Hãy sao chép đoạn dữ liệu và cất giữ; dán lại vào đây để khôi phục.</p><div class="row wrap"><button class="btn" data-a="exportCopy">Sao chép dữ liệu của tôi</button><button class="btn" data-a="importData">Nhập từ ô bên dưới</button><button class="btn bad" data-a="resetAll">${U.confirm === 'reset' ? 'Bấm lần nữa để xóa toàn bộ' : 'Xóa toàn bộ tiến độ'}</button></div><textarea class="inp mt6" id="imp" rows="3" placeholder="Dán dữ liệu sao lưu vào đây rồi bấm «Nhập từ ô bên dưới»" aria-label="Dữ liệu sao lưu"></textarea></div>`; }

/* ---------- Linh vật mèo cam Tiểu Quất, giấy xuyến, trang trí ---------- */
function catSVG(mood, cls) {
  const M = mood || 'idle', ink = '#2b2118', st = '#c4651f';
  const eyesOpen = (dx, dy) => `<circle cx="47" cy="54" r="5.6" fill="${ink}"/><circle cx="73" cy="54" r="5.6" fill="${ink}"/><circle cx="${49 + dx}" cy="${52 + dy}" r="1.9" fill="#fff"/><circle cx="${75 + dx}" cy="${52 + dy}" r="1.9" fill="#fff"/>`;
  const eyes = M === 'happy' ? `<path d="M41 56 q6 -7 12 0 M67 56 q6 -7 12 0" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`
    : M === 'sad' ? `<path d="M42 55 q5 4 10 0 M68 55 q5 4 10 0" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/><path d="M41 48 l9 3 M79 48 l-9 3" stroke="#8a5a3a" stroke-width="1.6" stroke-linecap="round"/><path d="M81 60 q2.4 5 0 7.4 q-2.4 -2.4 0 -7.4z" fill="#8fc3e0"/>`
    : M === 'sleep' ? `<path d="M42 55 h10 M68 55 h10" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/><text x="92" y="30" font-size="11" fill="#6b8fa8" font-family="serif">z</text><text x="99" y="22" font-size="8" fill="#6b8fa8" font-family="serif">z</text>`
    : M === 'think' ? eyesOpen(1, -2) : eyesOpen(0, 0);
  const mouth = M === 'happy' ? `<path d="M55 66 q5 8 10 0 z" fill="#e0837a" stroke="#7a4a32" stroke-width="1"/>`
    : M === 'sad' ? `<path d="M55 70 q5 -4 10 0" fill="none" stroke="#7a4a32" stroke-width="1.4" stroke-linecap="round"/>`
    : `<path d="M54 67 q3 3 6 0 q3 3 6 0" fill="none" stroke="#7a4a32" stroke-width="1.4" stroke-linecap="round"/>`;
  const glasses = M === 'tutor' ? `<g fill="none" stroke="#3b2a1e" stroke-width="1.5"><circle cx="47" cy="54" r="8.5"/><circle cx="73" cy="54" r="8.5"/><path d="M55.5 53 q4.5 -3 9 0"/></g>` : '';
  return `<svg class="cat ${cls || ''}" viewBox="0 0 120 122" role="img" aria-label="Mèo cam Tiểu Quất"><g>
  <path class="tail" d="M84 104 C104 102 113 86 105 72 C101 66 94 70 98 77 C102 85 96 94 82 96 Z" fill="url(#catBody)" filter="url(#wc)"/>
  <path d="M101 78 l5 -2 M103 88 l5 1" stroke="${st}" stroke-width="2" stroke-linecap="round"/>
  <ellipse cx="60" cy="92" rx="31" ry="25" fill="url(#catBody)" filter="url(#wc)"/>
  <ellipse cx="60" cy="96" rx="17" ry="18" fill="url(#catBelly)" filter="url(#wc)"/>
  <path d="M30 40 L35 11 L55 30 Z M90 40 L85 11 L65 30 Z" fill="url(#catBody)" filter="url(#wc)"/>
  <path d="M35 34 L37 18 L48 30 Z M85 34 L83 18 L72 30 Z" fill="#f2b7b0"/>
  <ellipse cx="60" cy="52" rx="35" ry="29" fill="url(#catBody)" filter="url(#wc)"/>
  <ellipse cx="60" cy="64" rx="15" ry="10" fill="url(#catBelly)" filter="url(#wc)"/>
  <path d="M53 27 q2 6 0 11 M60 25 v12 M67 27 q-2 6 0 11 M27 50 h8 M26 56 h8 M93 50 h-8 M94 56 h-8" stroke="${st}" stroke-width="2.4" stroke-linecap="round" fill="none"/>
  <ellipse cx="38" cy="64" rx="5" ry="3" fill="#f08f86" opacity=".45"/><ellipse cx="82" cy="64" rx="5" ry="3" fill="#f08f86" opacity=".45"/>
  ${eyes}${glasses}
  <path d="M57 61 h6 l-3 3.4z" fill="#e0837a"/>${mouth}
  <path d="M44 66 L24 63 M44 69 L25 71 M76 66 L96 63 M76 69 L95 71" stroke="#8a6a55" stroke-width=".8" opacity=".8"/>
  <ellipse cx="48" cy="114" rx="8.5" ry="5" fill="#fff4e6" stroke="#e1b88f" stroke-width=".8"/><ellipse cx="72" cy="114" rx="8.5" ry="5" fill="#fff4e6" stroke="#e1b88f" stroke-width=".8"/>
  <path d="M45 113 v3 M48 112.5 v3.5 M51 113 v3 M69 113 v3 M72 112.5 v3.5 M75 113 v3" stroke="#e1b88f" stroke-width=".8"/></g></svg>`;
}
const decorHTML = () => `<svg class="decor" viewBox="0 0 220 220" aria-hidden="true"><use href="#leaf" x="70" y="-46" width="170" height="170"/><use href="#lotus" x="40" y="30" width="120" height="120"/><use href="#leaf" x="150" y="96" width="80" height="80" opacity=".6"/></svg>`;
function paperTexture() {
  try {
    const c = document.createElement('canvas'); c.width = c.height = 280; const x = c.getContext('2d');
    for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(110,85,50,${Math.random() * 0.05})`; x.fillRect(Math.random() * 280, Math.random() * 280, 1, 1); }
    x.lineCap = 'round';
    for (let i = 0; i < 70; i++) { x.strokeStyle = `rgba(120,95,60,${0.03 + Math.random() * 0.05})`; x.lineWidth = 0.6 + Math.random() * 0.6; const a = Math.random() * 280, b = Math.random() * 280, l = 8 + Math.random() * 26, t = Math.random() * Math.PI;
      x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + Math.cos(t) * l / 2 + Math.random() * 6, b + Math.sin(t) * l / 2 + Math.random() * 6, a + Math.cos(t) * l, b + Math.sin(t) * l); x.stroke(); }
    document.documentElement.style.setProperty('--paper-tex', `url(${c.toDataURL()})`);
  } catch (e) {}
  const brush = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 12"><path d="M2 7 C20 3 50 4 80 5 C96 5.5 108 4 118 6 C104 9 70 9 40 9.5 C24 10 10 10 2 7Z" fill="#b3362b" opacity=".8"/></svg>`;
  document.documentElement.style.setProperty('--brush', `url("data:image/svg+xml;utf8,${encodeURIComponent(brush)}")`);
}

/* ---------- Âm thanh: đọc cả bài có tô sáng từng câu ---------- */
let PLAY = null, ZHVOICE;
function zhVoice() { if (ZHVOICE !== undefined) return ZHVOICE; try { const vs = speechSynthesis.getVoices(); ZHVOICE = vs.find(v => /zh[-_]CN/i.test(v.lang)) || vs.find(v => /^zh/i.test(v.lang)) || null; if (!vs.length) { ZHVOICE = undefined; return null; } } catch (e) { ZHVOICE = null; } return ZHVOICE; }
function markLine(i) { document.querySelectorAll('.dl.now').forEach(e => e.classList.remove('now')); if (i < 0) return; const el = document.querySelector(`.dl[data-i="${i}"]`); if (el) { el.classList.add('now'); try { el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {} } }
function stopPlay() { PLAY = null; try { if (TTS) TTS.stop(); } catch (e) {} try { if (browserTTS()) speechSynthesis.cancel(); } catch (e) {} markLine(-1); }
function playText(tid) {
  const T = TEXTS[tid]; if (!T || !T.L.length) return; stopPlay(); const tok = PLAY = { tid }; const sp = [...new Set(T.L.map(l => l.sp))];
  if (TTS) { TTS.speak(T.L.map((l, i) => ({ text: l.zh, voice: VOICES[sp.indexOf(l.sp) % 4], language: 'zh-CN', rate: S.settings.rate, id: 'L' + i }))).catch(() => {}).finally(() => { if (PLAY === tok) { PLAY = null; markLine(-1); } }); return; }
  if (!browserTTS()) return;
  try { speechSynthesis.cancel(); T.L.forEach((l, i) => { const u = new SpeechSynthesisUtterance(l.zh); u.lang = 'zh-CN'; const v = zhVoice(); if (v) u.voice = v; u.rate = S.settings.rate; u.onstart = () => { if (PLAY === tok) markLine(i); }; if (i === T.L.length - 1) u.onend = () => { if (PLAY === tok) { PLAY = null; markLine(-1); } }; speechSynthesis.speak(u); }); } catch (e) {}
}

/* ---------- Câu hỏi bổ sung cho từng bài đọc ---------- */
function qSpeaker(l) { const T = TEXTS[l.text], sps = [...new Set(T.L.map(x => x.sp))]; if (sps.length < 2) return null;
  return { k: 'rc', ui: 'single', p: 'Ai nói câu này trong bài đọc?', zh: l.zh, zhOpts: 1, o: sps.map(s => [s, s === l.sp ? 1 : 0, s === l.sp ? `${s} nói: ${l.zh}` : `${s} không nói câu này.`]), e: `${l.sp}：${l.zh} (${l.py}) — ${l.vi}`, l: l.lesson, t: l.text, src: lsrc(l) }; }
function qPresence(tid) { const T = TEXTS[tid]; if (T.L.length < 3) return null; const lv = T.lesson[0];
  const good = pick(T.L, Math.min(3, T.L.length - 1)), bad = pick(LINES.filter(x => x.text !== tid && x.lesson[0] === lv && x.zh.length > 4 && !T.L.some(y => y.zh === x.zh)), 2);
  if (bad.length < 2) return null;
  return { k: 'mcqN', ui: 'multi', p: 'Chọn TẤT CẢ các câu có trong bài đọc này.', zhOpts: 1, o: [...good.map(x => [x.zh, 1, `Có: ${x.sp} nói «${x.vi}».`]), ...bad.map(x => [x.zh, 0, `Không có. Câu này thuộc ${textLabel(x.text)}.`])], e: 'Đọc lại toàn văn để kiểm tra.', l: T.lesson, t: tid, src: T.ai ? 'ai-line' : 'book-line' }; }
function qSeq(tid) { const T = TEXTS[tid]; if (T.L.length < 3) return null; const L = T.L.slice(0, 6);
  return { k: 'seq', ui: 'order', p: 'Sắp xếp các lời thoại theo đúng thứ tự trong bài.', tokens: L.map(x => x.zh), long: 1, hint: 'Câu đầu tiên: ' + L[0].zh, e: L.map(x => `${x.sp}：${x.zh}`).join(' / '), l: T.lesson, t: tid, src: T.ai ? 'ai-line' : 'book-line' }; }
const textsIn = sc => Object.keys(TEXTS).filter(t => TEXTS[t].L.length && (!sc || t === sc || TEXTS[t].lesson === sc));

/* ---------- Tập viết: thứ tự nét và tô chữ ---------- */
const HW_DATA = {}; let HW = null, HW_FAIL = 0, HW_STEP = 0;
function hwLoader(ch, ok, fail) {
  if (HW_DATA[ch]) return ok(HW_DATA[ch]);
  const url = `https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/${encodeURIComponent(ch)}.json`;
  import(url + '/+esm').then(m => { HW_DATA[ch] = m.default; ok(m.default); })
    .catch(() => fetch(url).then(r => { if (!r.ok) throw 0; return r.json(); }).then(d => { HW_DATA[ch] = d; ok(d); }))
    .catch(e => { HW_FAIL++; fail(e); if (route === 'tap-viet') { U.wr.fallback = true; render(); } });
}
const isHan = c => /[㐀-鿿]/.test(c);
function writeChars(sc) { const out = []; vocabIn(sc).forEach(v => [...v.zh].forEach(c => { if (isHan(c) && !out.some(o => o.c === c)) out.push({ c, w: v }); })); return out; }
function vWrite() {
  const w = U.wr, sc = w.scope || S.cur.lesson, list = writeChars(sc), cur = list.find(x => x.c === w.ch) || list[0];
  if (cur) w.ch = cur.c;
  const rec = cur && S.writing[cur.c], hasHW = typeof HanziWriter !== 'undefined' && !w.fallback;
  const words = cur ? VOCAB.filter(v => v.zh.includes(cur.c)).slice(0, 6) : [];
  return `<h1>Tập viết chữ Hán</h1><div class="toolbar"><span class="muted">Phạm vi:</span>${sel('wsc', 'wrScope', [...(TEXTS[sc] ? [[sc, textLabel(sc)]] : []), ...EX_LESSONS.map(id => [id, `HSK ${LESSONS[id].level} · Bài ${LESSONS[id].n}: ${LESSONS[id].zh}`])], sc)}<span class="muted small">${list.length} chữ · ${list.filter(x => S.writing[x.c]).length} chữ đã luyện</span></div>
  <div class="card"><div class="chars zh">${list.map(x => `<button class="${x.c === w.ch ? 'on' : ''} ${S.writing[x.c] ? 'done' : ''}" data-a="wrPick" data-c="${esc(x.c)}" aria-label="Chữ ${esc(x.c)}">${esc(x.c)}</button>`).join('') || empty('Bài này chưa có từ để tập viết.')}</div></div>
  ${cur ? `<div class="writegrid mt"><div><div class="tzg" id="tzg"><svg class="grid" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g stroke="color-mix(in srgb, var(--accent) 45%, transparent)" stroke-width=".35" stroke-dasharray="2 2" fill="none"><path d="M50 0 V100 M0 50 H100 M0 0 L100 100 M100 0 L0 100"/></g></svg>${hasHW ? '<div class="hw" id="hw"></div>' : `<div class="ghost">${esc(cur.c)}</div><canvas id="trace"></canvas>`}</div>
    <div class="row wrap mt">${hasHW ? `<button class="btn pri" data-a="wrAnim">▶ Thứ tự nét</button><button class="btn" data-a="wrStep">Từng nét</button><button class="btn jade" data-a="wrQuiz" data-o="1">✎ Tô theo mẫu</button><button class="btn" data-a="wrQuiz" data-o="0">✎ Viết không mẫu</button>` : `<button class="btn" data-a="wrClear">Xóa nét</button><button class="btn" data-a="wrGhost">${w.hideGhost ? 'Hiện chữ mẫu' : 'Ẩn chữ mẫu'}</button><button class="btn jade" data-a="wrDone">Đã viết xong</button>`}${say(cur.c)}</div>
    <div id="wrmsg" class="muted small mt6">${hasHW ? (w.msg || 'Bấm «Thứ tự nét» để xem cách viết, rồi «Tô theo mẫu» để tự viết từng nét.') : 'Không tải được dữ liệu thứ tự nét trong chế độ xem này, nên đây là chế độ tô tự do: dùng ngón tay hoặc chuột tô theo chữ mẫu.'}</div></div>
    <div class="card"><div class="row between"><div class="hz fbig">${esc(cur.c)}</div>${rec ? `<span class="chip st-reviewing">Đã luyện ${rec.n} lần</span>` : '<span class="chip">Chưa luyện</span>'}</div>
     <table class="t kv"><tr><td>Có trong từ</td><td class="zh">${words.map(v => `<button class="link" data-a="openVocab" data-id="${v.id}">${esc(v.zh)}</button> <span class="muted">${esc(v.py)} · ${esc(v.vi)}</span>`).join('<br>')}</td></tr><tr><td>Số nét</td><td id="nstroke">${HW_DATA[cur.c] ? HW_DATA[cur.c].strokes.length : '—'}</td></tr>${rec ? `<tr><td>Lần gần nhất</td><td>${fmtDate(rec.t)} · ${rec.mis} lỗi nét</td></tr>` : ''}</table>
     <p class="muted small mt">Thứ tự nét lấy từ bộ dữ liệu mở Hanzi Writer (Make Me a Hanzi), không lấy từ giáo trình. Khi tô theo mẫu, nét sai sẽ không được nhận; sau 2 lần sai, nét đúng sẽ nhấp nháy gợi ý.</p></div></div>` : ''}`;
}
function mountWriter() {
  HW = null; const box = $('#tzg'); if (!box) return; const w = U.wr, ch = w.ch; const size = Math.round(box.clientWidth) || 300;
  if ($('#hw') && typeof HanziWriter !== 'undefined') {
    try { HW = HanziWriter.create('hw', ch, { width: size, height: size, padding: Math.round(size * 0.06), showOutline: true, showCharacter: false, strokeAnimationSpeed: 1, delayBetweenStrokes: 280, strokeColor: '#26231f', radicalColor: '#b3362b', outlineColor: 'rgba(120,100,80,.22)', highlightColor: '#e3863b', drawingColor: '#b3362b', drawingWidth: Math.max(14, size / 18), charDataLoader: hwLoader, onLoadCharDataSuccess: d => { const n = $('#nstroke'); if (n) n.textContent = d.strokes.length; } }); HW_STEP = 0; } catch (e) { w.fallback = true; render(); }
    return;
  }
  const cv = $('#trace'); if (!cv) return; const g = box.querySelector('.ghost'); if (g) { g.style.fontSize = Math.round(size * 0.78) + 'px'; g.style.opacity = w.hideGhost ? 0 : 1; }
  const dpr = window.devicePixelRatio || 1; cv.width = size * dpr; cv.height = size * dpr; const x = cv.getContext('2d'); x.scale(dpr, dpr); x.lineCap = x.lineJoin = 'round'; x.strokeStyle = '#b3362b'; x.lineWidth = Math.max(8, size / 22);
  let down = false; const pt = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.onpointerdown = e => { down = true; cv.setPointerCapture(e.pointerId); const [a, b] = pt(e); x.beginPath(); x.moveTo(a, b); };
  cv.onpointermove = e => { if (!down) return; const [a, b] = pt(e); x.lineTo(a, b); x.stroke(); };
  cv.onpointerup = cv.onpointercancel = () => { down = false; };
}
function wrRecord(mis) { const c = U.wr.ch, r = S.writing[c] || { n: 0, mis: 0 }; r.n++; r.mis = mis; r.t = now(); S.writing[c] = r; S.attempts.push({ t: now(), k: 'write', ok: mis <= 2 ? 1 : 0, l: U.wr.scope || S.cur.lesson }); bump(); save(); }

/* ---------- Điều hướng và vẽ lại ---------- */
const ROUTES = [['tong-quan', 'Tổng quan', '总', vDash], ['lo-trinh', 'Lộ trình HSK', '路', vPath], ['tu-vung', 'Từ vựng', '词', vVocab], ['ngu-phap', 'Ngữ pháp', '法', vGrammar], ['bai-doc', 'Đọc và phân tích', '读', vReading], ['ky-nang', 'Bốn kỹ năng', '技', vSkills], ['tap-viet', 'Tập viết', '写', vWrite], ['luyen-tap', 'Phòng luyện tập', '练', vLab], ['gia-su', 'Gia sư Tiểu Quất', '师', vTutor], ['on-tap', 'Ôn tập', '复', vReview], ['so-tay', 'Sổ tay', '记', vNotebook], ['thong-ke', 'Thống kê', '数', vStats], ['cai-dat', 'Cài đặt', '设', vSettings]];
let route = 'tong-quan';
function readHash() { const h = location.hash.slice(1); route = ROUTES.some(r => r[0] === h) ? h : 'tong-quan'; }
let HSKIP = false;
function go(r) { if (U.ses) finishSession(); U.ses = null; U.fc = null; clearInterval(TICK); route = r; if (location.hash.slice(1) !== r) { HSKIP = true; location.hash = r; } document.body.classList.remove('nav-open'); render(); }
function render() {
  const ae = document.activeElement, id = ae && ae.id, pos = id && ae.selectionStart;
  document.body.classList.toggle('show-py', !!S.settings.pinyin);
  const R = ROUTES.find(r => r[0] === route), due = dueVocab().length + dueGram().length;
  $('#nav').innerHTML = ROUTES.map(r => `<a href="#${r[0]}" class="${r[0] === route ? 'on' : ''}" ${r[0] === route ? 'aria-current="page"' : ''}><span class="ico">${typeof navIcon === 'function' ? navIcon(r[0]) : r[2]}</span>${r[1]}${r[0] === 'on-tap' && due ? `<span class="badge">${due}</span>` : ''}</a>`).join('');
  $('#ttl').textContent = R[1]; $('#pybtn').textContent = S.settings.pinyin ? 'Pinyin: hiện' : 'Pinyin: ẩn'; $('#pybtn').setAttribute('aria-pressed', !!S.settings.pinyin);
  if (PLAY && route !== 'bai-doc') stopPlay();
  $('#main').innerHTML = decorHTML() + `<div class="page">${U.ses ? vSession() : U.fc ? vFlash() : R[3]()}</div>`;
  if (route === 'tap-viet' && !U.ses && !U.fc) mountWriter();
  if (PLAY && PLAY.tid === S.cur.text && route === 'bai-doc') markLine(PLAY.i ?? -1);
  if (id) { const n = document.getElementById(id); if (n && n !== document.activeElement) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} } }
}

/* ---------- Hành động ---------- */
const A = {
  playText: () => { playText(S.cur.text); return true; }, stopPlay: () => { stopPlay(); },
  setRate: d => { S.settings.rate = +d.r; save(); if (PLAY) { const t = PLAY.tid; stopPlay(); playText(t); } },
  sayList: d => { speak(d.t, true); return false; },
  writeWord: d => { const v = VBY[d.id]; U.wr.scope = v.lesson; U.wr.ch = [...v.zh].find(isHan) || ''; U.wr.msg = ''; U.wr.fallback = false; go('tap-viet'); return false; },
  writeText: d => { U.wr.scope = d.id; U.wr.ch = ''; U.wr.msg = ''; go('tap-viet'); return false; },
  roleText: d => { const T = TEXTS[d.id]; S.cur.lesson = T.lesson; U.sk.tab = 'noi'; U.sk.rtext = d.id; U.sk.shown = {}; save(); go('ky-nang'); return false; },
  wrPick: d => { U.wr.ch = d.c; U.wr.msg = ''; },
  wrAnim: () => { if (HW) { HW.cancelQuiz && HW.cancelQuiz(); HW.showOutline(); HW.animateCharacter(); } return false; },
  wrStep: () => { if (!HW) return false; const d = HW_DATA[U.wr.ch]; HW.cancelQuiz && HW.cancelQuiz(); if (!d) { HW.animateCharacter(); return false; } if (HW_STEP === 0 || HW_STEP >= d.strokes.length) { HW.hideCharacter(); HW_STEP = 0; } HW.animateStroke(HW_STEP); HW_STEP++; const m = $('#wrmsg'); if (m) m.textContent = `Nét ${HW_STEP} / ${d.strokes.length}`; return false; },
  wrQuiz: d => { if (!HW) return false; const show = d.o === '1'; HW.hideCharacter(); if (show) HW.showOutline(); else HW.hideOutline(); const m = $('#wrmsg'); if (m) m.textContent = show ? 'Tô từng nét theo đúng thứ tự.' : 'Tự viết, không có mẫu. Sai 2 lần thì nét đúng sẽ nhấp nháy.';
    HW.quiz({ showHintAfterMisses: 2, highlightOnComplete: true, onMistake: s => { const m = $('#wrmsg'); if (m) m.textContent = `Nét ${s.strokeNum + 1} chưa đúng (${s.mistakesOnStroke} lần).`; }, onCorrectStroke: s => { const m = $('#wrmsg'); if (m) m.textContent = `Đúng nét ${s.strokeNum + 1}! Còn ${s.strokesRemaining} nét.`; }, onComplete: s => { wrRecord(s.totalMistakes); U.wr.msg = s.totalMistakes ? `Xong chữ ${s.character}, sai ${s.totalMistakes} lần. Tiểu Quất khen bạn chăm chỉ!` : `Hoàn hảo! Viết chữ ${s.character} không sai nét nào, meo!`; const m = $('#wrmsg'); if (m) m.textContent = U.wr.msg; toast(U.wr.msg); } }); return false; },
  wrClear: () => { const cv = $('#trace'); if (cv) cv.getContext('2d').clearRect(0, 0, cv.width, cv.height); return false; },
  wrGhost: () => { U.wr.hideGhost = !U.wr.hideGhost; },
  wrDone: () => { wrRecord(0); A.wrClear(); toast('Đã ghi một lần luyện viết chữ ' + U.wr.ch + '.'); },
  go: d => go(d.r), menu: () => { document.body.classList.toggle('nav-open'); return false; },
  togglePy: () => { S.settings.pinyin = !S.settings.pinyin; save(); },
  say: d => { speak(d.t, d.slow); return false; },
  sayText: d => { speakLines(TEXTS[d.id || S.cur.text].L); return false; },
  pathOpen: d => { U.path.open = U.path.open === d.id ? '' : d.id; }, pathBack: () => { U.path.lesson = null; },
  openLesson: d => { U.path.lesson = d.id; U.path.open = d.id[0]; if (LESSONS[d.id].words) { S.cur.lesson = d.id; save(); } go('lo-trinh'); $('#main').scrollTop = 0; },
  toggleDone: d => { if (S.done[d.id]) delete S.done[d.id]; else S.done[d.id] = now(); save(); },
  openText: d => { if (!TEXTS[d.id]) return false; S.cur.text = d.id; S.cur.lesson = TEXTS[d.id].lesson; S.read[d.id] = S.read[d.id] || now(); save(); go('bai-doc'); $('#main').scrollTop = 0; },
  openVocab: d => { const v = VBY[d.id]; U.vocab = Object.assign(U.vocab, { sel: d.id, q: '', level: v.level, lesson: v.text || v.lesson, pos: '', fav: false }); go('tu-vung'); },
  openGram: d => { U.gram.sel = d.id; U.gram.cmp = ''; go('ngu-phap'); $('#main').scrollTop = 0; }, gramBack: () => { U.gram.sel = null; },
  vocabSel: d => { U.vocab.sel = d.id; }, vocabLesson: d => { Object.assign(U.vocab, { lesson: d.id, level: d.id[0], q: '', pos: '', fav: false, sel: null }); go('tu-vung'); },
  fav: d => { if (S.favs[d.id]) delete S.favs[d.id]; else S.favs[d.id] = now(); save(); }, vFav: () => { U.vocab.fav = !U.vocab.fav; },
  fcList: d => startFlash(shuffle(vocabFiltered().map(v => v.id)).slice(0, 30), d.d, 'Flashcard từ vựng'),
  fcScope: d => startFlash(shuffle(vocabIn(d.sc).map(v => v.id)), 'mix', 'Flashcard · ' + scopeLabel(d.sc)),
  fcIds: d => startFlash(shuffle(d.ids.split(',').filter(Boolean)), 'mix', 'Flashcard · bài đọc'),
  fcShow: () => { U.fc.shown = true; }, fcQuit: () => { U.fc = null; },
  fcRate: d => { const f = U.fc, q = +d.q; srsUpdate(f.ids[f.i], q); S.attempts.push({ t: now(), k: 'flash', ok: q >= 3 ? 1 : 0, l: VBY[f.ids[f.i]].lesson }); bump(); f.rated.push(q); f.i++; f.shown = false; f.guess = ''; save(); },
  labVocab: () => startSession(buildQs(U.vocab.lesson, ['mcq1', 'char', 'blank'], 10), { title: 'Kiểm tra từ vựng' }),
  labQuick: d => startSession(buildQs(d.sc, d.k.split(','), +d.n || 10), { title: d.k.split(',').map(k => KINDS[k]).join(', ') + ' · ' + scopeLabel(d.sc) }),
  labStart: () => { const c = U.lab; if (!c.kinds.length) { toast('Hãy chọn ít nhất một dạng bài.'); return false; } startSession(buildQs(c.scope, c.kinds, +c.n), { title: 'Phòng luyện tập · ' + scopeLabel(c.scope), timed: c.timed }); },
  gramPractice: d => startSession(shuffle(GQ.filter(q => q.g === d.id).map(q => Object.assign({}, q))), { title: 'Ngữ pháp · ' + GRAMMAR[d.id].vi }),
  optSel: d => { const s = U.ses, q = s.qs[s.i], c = s.cur, i = +d.i; if (s.phase !== 'ask') return false; if (q.ui === 'single') c.sel = [i]; else c.sel = c.sel.includes(i) ? c.sel.filter(x => x !== i) : [...c.sel, i]; },
  tokAdd: d => { const c = U.ses.cur; c.built.push(c.pool.find(p => p.i === +d.i)); }, tokDel: d => { U.ses.cur.built.splice(+d.i, 1); },
  hint: () => { U.ses.cur.hint = true; }, submit: () => submitAnswer(),
  skip: () => { const s = U.ses; s.res[s.i] = null; A.next(); },
  next: () => { const s = U.ses; if (s.i + 1 >= s.qs.length) finishSession(); else { s.i++; s.phase = 'ask'; s.cur = newCur(s.qs[s.i]); } $('#main').scrollTop = 0; },
  quit: () => { finishSession(); U.ses = null; },
  askTutor: () => { const s = U.ses, q = s.qs[s.i], r = s.res[s.i]; const t = `Giải thích giúp tôi câu hỏi này. Đề: ${q.p} ${q.zh || q.vi || ''}. Tôi trả lời: ${r.your}. Đáp án: ${correctText(q)}.`; finishSession(); A.tutorAsk({ m: 'lesson', t }); },
  tutorAsk: d => { U.tutor.mode = d.m || 'lesson'; U.tutor.draft = d.t; go('gia-su'); const el = $('#tin'); if (el) el.focus(); return false; },
  tutorMode: d => { U.tutor.mode = d.m; U.tutor.err = ''; if (route !== 'gia-su') go('gia-su'); },
  tutorSend: () => { const t = U.tutor.draft; if (t.trim()) { U.tutor.draft = ''; tutorSend(t); } return false; },
  tutorQuick: d => { tutorSend(d.t); return false; }, tutorGen: () => { tutorGen(); return false; },
  tutorClear: () => { S.chat[U.tutor.mode] = []; U.tutor.err = ''; save(); },
  wrSend: () => { const el = $('#wr'); if (!el || !el.value.trim()) { toast('Hãy viết ít nhất một câu.'); return false; } const t = el.value; U.tutor.mode = 'fix'; go('gia-su'); tutorSend(t); return false; },
  skTab: d => { U.sk.tab = d.id; }, skNext: () => { U.sk.si++; U.heard = ''; U.heardP = ''; U.scored = ''; if (REC.url) { try { URL.revokeObjectURL(REC.url); } catch (e) {} REC.url = ''; } }, skShow: d => { U.sk.shown[d.id] = !U.sk.shown[d.id]; },
  mic: () => { if (!MIC) return false; if (U.listening) { MIC.stop().catch(() => {}); recStop(); } else { U.heard = ''; U.heardP = ''; U.scored = ''; MIC.start().catch(e => { recStop(); toast(e && e.code === 'not_granted' ? 'Bạn chưa cho phép dùng micro.' : 'Không bật được micro.'); }); if (U.sk && U.sk.tab === 'noi' && route === 'ky-nang') recStart(); } return false; },
  rdVi: () => { U.rd.vi = !U.rd.vi; },
  saveSent: d => { const l = LINES.find(x => x.id === d.id); S.notes.unshift({ id: 'n' + now(), cat: 'sent', title: l.zh, body: l.py + '\n' + l.vi + '\n(' + textLabel(l.text) + ')', t: now() }); save(); toast('Đã lưu câu vào sổ tay.'); return false; },
  noteFor: d => { U.nb = { cat: d.cat || 'ex', q: '', edit: 'new', form: { title: d.t, body: '' } }; go('so-tay'); },
  nbCat: d => { U.nb.cat = d.id; U.nb.edit = null; }, nbNew: () => { U.nb.edit = 'new'; U.nb.form = { title: '', body: '' }; },
  nbEdit: d => { const x = S.notes.find(n => n.id === d.id); U.nb.edit = d.id; U.nb.form = { title: x.title, body: x.body }; }, nbCancel: () => { U.nb.edit = null; },
  nbSave: () => { const n = U.nb; if (!n.form.title.trim() && !n.form.body.trim()) { toast('Ghi chú đang trống.'); return false; } if (n.edit === 'new') S.notes.unshift({ id: 'n' + now(), cat: n.cat, title: n.form.title.trim(), body: n.form.body.trim(), t: now() }); else Object.assign(S.notes.find(x => x.id === n.edit), { title: n.form.title.trim(), body: n.form.body.trim(), t: now() }); n.edit = null; save(); },
  nbDel: d => { if (U.confirm !== d.id) { U.confirm = d.id; return; } S.notes = S.notes.filter(x => x.id !== d.id); U.confirm = ''; save(); },
  rvDaily: () => { const nw = VOCAB.filter(v => v.lesson === S.cur.lesson && !S.srs[v.id]).slice(0, 5).map(v => v.id), ids = [...dueVocab().map(v => v.id), ...nw]; if (!ids.length) { toast('Hôm nay chưa có gì cần ôn. Hãy học bài mới.'); return false; } startFlash(ids, 'mix', 'Ôn hằng ngày'); },
  rvVocab: () => startFlash(dueVocab().map(v => v.id), 'mix', 'Ôn từ vựng đến hạn'),
  rvGram: () => startSession(shuffle(GQ.filter(q => dueGram().includes(q.g)).map(q => Object.assign({}, q))), { title: 'Ôn ngữ pháp đến hạn' }),
  rvGramAll: () => startSession(shuffle(GQ.filter(q => q.g).map(q => Object.assign({}, q))).slice(0, 12), { title: 'Luyện ngữ pháp' }),
  rvMistakes: () => startSession(openMistakes().slice(0, 15).map(m => Object.assign(JSON.parse(JSON.stringify(m.q)), { mid: m.id })), { title: 'Ôn lỗi sai' }),
  rvCustom: () => { const c = U.rv; if (c.type === 'vocab') startFlash(shuffle(vocabIn(c.scope).map(v => v.id)).slice(0, +c.n), 'mix', 'Ôn tùy chọn · ' + scopeLabel(c.scope)); else startSession(shuffle(gqIn(c.scope, () => true)).slice(0, +c.n), { title: 'Ôn ngữ pháp · ' + scopeLabel(c.scope) }); },
  exportCopy: () => { const data = JSON.stringify(S); const el = $('#imp'); el.value = data; el.select(); (navigator.clipboard ? navigator.clipboard.writeText(data) : Promise.reject()).then(() => toast('Đã sao chép dữ liệu.'), () => toast('Dữ liệu nằm trong ô bên dưới. Hãy sao chép thủ công.')); return false; },
  importData: () => { try { const o = JSON.parse($('#imp').value); if (!o || o.v !== 1 || !o.settings) throw 0; S = Object.assign(DEF(), o); save(); toast('Đã nhập dữ liệu.'); } catch (e) { toast('Dữ liệu không hợp lệ. Hãy dán đúng đoạn đã sao chép từ ứng dụng.'); return false; } },
  resetAll: () => { if (U.confirm !== 'reset') { U.confirm = 'reset'; return; } S = DEF(); U.confirm = ''; save(); toast('Đã xóa toàn bộ tiến độ.'); }
};
const I = { tin: v => { U.tutor.draft = v; }, vq: v => { U.vocab.q = v; return true; }, gq: v => { U.gram.q = v; return true; }, nbQ: v => { U.nb.q = v; return true; }, ans: v => { U.ses.cur.text = v; }, fcGuess: v => { U.fc.guess = v; }, nbTitle: v => { U.nb.form.title = v; }, nbBody: v => { U.nb.form.body = v; } };
const C = { wrScope: v => { U.wr.scope = v; U.wr.ch = ''; U.wr.msg = ''; }, vLevel: v => { U.vocab.level = v; U.vocab.lesson = ''; }, vLesson: v => { U.vocab.lesson = v; if (v) U.vocab.level = v[0]; }, vPos: v => { U.vocab.pos = v; }, gLevel: v => { U.gram.level = v; }, gCmp: v => { U.gram.cmp = v; },
  rdText: v => A.openText({ id: v }), curLesson: v => { S.cur.lesson = v; S.cur.text = LESSONS[v].texts[0] || S.cur.text; U.sk.si = 0; U.sk.shown = {}; save(); }, skText: v => { U.sk.rtext = v; U.sk.shown = {}; }, skRole: v => { U.sk.role = v; U.sk.shown = {}; },
  labScope: v => { U.lab.scope = v; }, labN: v => { U.lab.n = +v; }, labTimed: v => { U.lab.timed = v === '1'; }, labKind: (v, el) => { U.lab.kinds = el.checked ? [...new Set([...U.lab.kinds, v])] : U.lab.kinds.filter(k => k !== v); },
  rvScope: v => { U.rv.scope = v; }, rvType: v => { U.rv.type = v; }, rvN: v => { U.rv.n = +v; },
  setLevel: v => { S.settings.level = v; save(); }, setGoal: v => { S.settings.goal = +v; save(); }, setPy: v => { S.settings.pinyin = v === '1'; save(); }, setRate: v => { S.settings.rate = +v; save(); } };
document.addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (!el || el.disabled) { if (!e.target.closest('#side') && !e.target.closest('#menu')) document.body.classList.remove('nav-open'); return; } const f = A[el.dataset.a]; if (!f) return; if (el.dataset.a !== 'nbDel' && el.dataset.a !== 'resetAll') U.confirm = ''; if (f(el.dataset, el, e) !== false) render(); });
document.addEventListener('input', e => { const el = e.target.closest('[data-i]'); if (el && I[el.dataset.i] && I[el.dataset.i](el.value, el) === true) render(); });
document.addEventListener('change', e => { const el = e.target.closest('[data-c]'); if (el && C[el.dataset.c]) { C[el.dataset.c](el.value, el); render(); } });
document.addEventListener('keydown', e => { if (e.key !== 'Enter' || e.isComposing) return; const id = e.target.id;
  if (id === 'ans' && U.ses && U.ses.phase === 'ask') { e.preventDefault(); submitAnswer(); render(); } else if (id === 'fcg') { e.preventDefault(); U.fc.shown = true; render(); } else if (id === 'tin' && !e.shiftKey) { e.preventDefault(); A.tutorSend(); } });
window.addEventListener('hashchange', () => { if (HSKIP) { HSKIP = false; return; } readHash(); if (U.ses) finishSession(); U.ses = null; U.fc = null; clearInterval(TICK); document.body.classList.remove('nav-open'); render(); $('#main').scrollTop = 0; });
paperTexture(); $('#brandcat').innerHTML = catSVG('idle'); try { speechSynthesis.onvoiceschanged = () => { ZHVOICE = undefined; }; } catch (e) {}
readHash(); render(); initCaps(); setTimeout(() => { if (CAPS === 'off' && window.claude && claude.use) { CAPS = 'wait'; initCaps(); } }, 1500);
