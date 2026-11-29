/* cloud.js (v29): đồng bộ tiến độ lên đám mây (capability db + user của Claude).
   Mỗi người học có ngăn riêng data/users/<id>/ mà chỉ chính họ đọc được, kể cả chủ trang cũng không xem được.
   - sync: {rev, at, parts, size, dev}; p0, p1, ...: từng đoạn JSON của S (≤ 60.000 ký tự mỗi đoạn).
   - Bản nào mới hơn thì dùng bản đó; nếu cả máy này lẫn đám mây đều có thay đổi chưa gộp thì hỏi người học. */
const CL = { db: null, uid: null, st: 'init', msg: '', at: 0, busy: false, conflict: null, unsub: null, timer: 0, chain: Promise.resolve() };
const CL_PART = 60000, CL_MAXP = 40;
const CL_DEV = (() => { try { let d = localStorage.getItem('clh-dev'); if (!d) { d = Math.random().toString(36).slice(2, 10); localStorage.setItem('clh-dev', d); } return d; } catch (e) { return 'x' + Math.random().toString(36).slice(2, 8); } })();
Object.assign(I18N_D, {
  'Đang lưu trong trình duyệt này và trên đám mây.': ['Saved in this browser and in the cloud.', 'در این مرورگر و در فضای ابری ذخیره می‌شود.'], 'Đang lưu trong trình duyệt này. Chưa đồng bộ sang thiết bị khác.': ['Saved in this browser. Not synced to other devices yet.', 'در این مرورگر ذخیره می‌شود. هنوز با دستگاه‌های دیگر همگام نشده است.'],
  'Đồng bộ đám mây': ['Cloud sync', 'همگام‌سازی ابری'], 'Đồng bộ ngay': ['Sync now', 'همگام‌سازی اکنون'], 'Lấy bản trên đám mây': ['Load cloud copy', 'دریافت نسخهٔ ابری'],
  'Giữ bản trên máy này': ['Keep this device’s copy', 'نگه داشتن نسخهٔ این دستگاه'], 'Tắt đồng bộ': ['Turn sync off', 'خاموش کردن همگام‌سازی'], 'Bật đồng bộ': ['Turn sync on', 'روشن کردن همگام‌سازی'],
  'Đang kết nối…': ['Connecting…', 'در حال اتصال…'], 'Đang đồng bộ…': ['Syncing…', 'در حال همگام‌سازی…'], 'Đã đồng bộ': ['Synced', 'همگام شد'], 'Đồng bộ đang tắt': ['Sync is off', 'همگام‌سازی خاموش است'],
  'Chưa dùng được đám mây': ['Cloud not available', 'فضای ابری در دسترس نیست'], 'Cần chọn bản': ['Choose a copy', 'یک نسخه را برگزینید'], 'Có thay đổi chưa lưu lên': ['Changes not uploaded yet', 'تغییرات هنوز بارگذاری نشده'],
  'Tiến độ được lưu vào ngăn riêng của tài khoản Claude, chỉ bạn xem được. Mở app trên điện thoại, iPad hay máy tính bằng cùng tài khoản là có cùng tiến độ.': ['Progress is saved in your own private space on your Claude account; only you can see it. Open the app with the same account on phone, iPad or computer to get the same progress.', 'پیشرفت در فضای خصوصی حساب Claude شما ذخیره می‌شود و فقط خودتان آن را می‌بینید. با همان حساب در تلفن، آی‌پد یا رایانه همان پیشرفت را دارید.'],
  'Máy này và đám mây đều có tiến độ khác nhau. Bạn muốn dùng bản nào?': ['This device and the cloud have different progress. Which copy do you want to use?', 'این دستگاه و فضای ابری پیشرفت متفاوتی دارند. کدام نسخه را می‌خواهید؟'],
  'Bản trên máy này': ['This device', 'این دستگاه'], 'Bản trên đám mây': ['Cloud', 'فضای ابری'], 'Lần cuối': ['Last', 'آخرین بار'], 'lượt trả lời': ['answers', 'پاسخ'], 'từ đã học': ['words learned', 'واژهٔ آموخته'],
  'Cài đặt giao diện (điện thoại / máy tính) vẫn giữ riêng cho từng máy.': ['The layout setting (phone / computer) stays separate on each device.', 'تنظیم چیدمان (تلفن / رایانه) برای هر دستگاه جداست.']
});
function clStats(o) { return { a: (o.attempts || []).length, w: Object.keys(o.srs || {}).length }; }
function clHasProgress(o) { const s = clStats(o); return s.a + s.w + (o.notes || []).length + Object.keys(o.done || {}).length > 0; }
function clTime(t) { if (!t) return '—'; const d = new Date(t), now = new Date(); const hm = d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }); return d.toDateString() === now.toDateString() ? hm : d.toLocaleDateString('vi-VN') + ' ' + hm; }
function clSet(st, msg) { CL.st = st; CL.msg = msg || ''; clBadge(); }
function clOn() { return S.settings.cloud !== false; }
/* ---- gói / mở trạng thái ---- */
function clPack() { const o = JSON.parse(JSON.stringify(S)); delete o._sync; if (o.settings) delete o.settings.layout; return JSON.stringify(o); }
function clAdopt(json, meta) {
  const keepLay = S.settings.layout, keepCloud = S.settings.cloud;
  const o = JSON.parse(json);
  S = Object.assign(DEF(), o); S.settings = Object.assign(DEF().settings, o.settings || {});
  if (keepLay) S.settings.layout = keepLay; if (keepCloud === false) S.settings.cloud = false;
  S.updatedAt = meta.at; S._sync = { rev: meta.rev, at: meta.at };
  _clSave();
  try { render(); } catch (e) {} if (typeof layApply === 'function') layApply();
}
/* ---- đọc / ghi ---- */
const clMeta = () => CL.db.doc(`data/users/${CL.uid}/sync`);
const clPartRef = i => CL.db.doc(`data/users/${CL.uid}/p${i}`);
async function clRetry(f) { try { return await f(); } catch (e) { if (e && e.code === 'unavailable') { await new Promise(r => setTimeout(r, 600 + Math.random() * 900)); return f(); } throw e; } }
async function clReadCloud(meta) {
  let s = '';
  for (let i = 0; i < meta.parts; i++) { const d = await clRetry(() => clPartRef(i).get()); if (!d.exists) throw { code: 'missing', message: 'thiếu đoạn ' + i }; s += d.data().s; }
  return s;
}
function clQueue(f) { CL.chain = CL.chain.then(f, f).catch(() => {}); return CL.chain; }
function clPush(force) {
  return clQueue(async () => {
    if (!CL.db || !CL.uid || !clOn() || CL.conflict) return;
    const sy = S._sync || {};
    if (!force && sy.at && (S.updatedAt || 0) <= sy.at) { clSet('ok'); return; }
    clSet('busy');
    try {
      const json = clPack(), parts = Math.ceil(json.length / CL_PART) || 1;
      if (parts > CL_MAXP) { clSet('err', 'Dữ liệu quá lớn để đồng bộ (' + Math.round(json.length / 1000) + ' nghìn ký tự).'); return; }
      const at = Math.max(S.updatedAt || 0, Date.now()), rev = (sy.rev || 0) + 1;
      for (let i = 0; i < parts; i++) { const chunk = json.slice(i * CL_PART, (i + 1) * CL_PART); await clRetry(() => clPartRef(i).set({ s: chunk, rev })); }
      await clRetry(() => clMeta().set({ rev, at, parts, size: json.length, dev: CL_DEV, ...clStats(S) }));
      const old = sy.parts || 0;
      for (let i = parts; i < old; i++) { try { await clPartRef(i).delete(); } catch (e) {} }
      S._sync = { rev, at, parts }; S.updatedAt = at; _clSave(); CL.at = at; clSet('ok');
    } catch (e) { clErr(e); }
  });
}
async function clPull(meta) {
  clSet('busy');
  try { const json = await clReadCloud(meta); clAdopt(json, meta); CL.at = meta.at; CL.conflict = null; clSet('ok'); typeof toast === 'function' && toast('☁️ Đã lấy tiến độ từ đám mây'); }
  catch (e) { clErr(e); }
}
function clErr(e) {
  const c = e && e.code;
  if (c === 'quota_exceeded') clSet('err', 'Kho đám mây đã đầy.');
  else if (c === 'invalid_argument') clSet('off', 'Tài khoản này không được ghi dữ liệu trên trang (chỉ có quyền xem).');
  else if (c === 'revoked' || c === 'not_granted' || c === 'capability_disabled' || c === 'capability_removed') { CL.db = null; clSet('off', 'Đám mây không còn dùng được trong lần mở này.'); }
  else clSet('err', 'Chưa đồng bộ được, sẽ thử lại sau.');
}
/* ---- quyết định khi có bản trên đám mây ---- */
function clDecide(meta) {
  if (!clOn()) return;
  if (!meta) { if (clHasProgress(S) || S.updatedAt) clPush(true); else clSet('ok'); return; }
  CL.at = meta.at;
  const sy = S._sync || {}, local = S.updatedAt || 0;
  if (sy.rev === meta.rev && sy.at === meta.at) { if (local > sy.at) clPush(); else clSet('ok'); return; }
  const localDirty = sy.at ? local > sy.at : clHasProgress(S);
  if (!localDirty) { clPull(meta); return; }
  if (meta.dev === CL_DEV && meta.at <= local) { clPush(); return; }
  CL.conflict = meta; clSet('conflict'); typeof toast === 'function' && toast('☁️ Máy này và đám mây có tiến độ khác nhau: vào Cài đặt để chọn bản');
  try { render(); } catch (e) {}
}
async function clStart() {
  if (CL.unsub) { CL.unsub(); CL.unsub = null; }
  if (!clOn()) { clSet('disabled'); return; }
  clSet('init');
  try {
    const cl = window.claude; if (!cl || !cl.use) { clSet('off', 'Chỉ đồng bộ được khi mở app trên claude.ai (hoặc ứng dụng Claude) và đã đăng nhập.'); return; }
    const [db, user] = await Promise.all([cl.use('db'), cl.use('user')]);
    const uid = user ? await user.id() : null;
    if (!db || !uid) { clSet('off', 'Chưa đăng nhập Claude, hoặc lần xem này không hỗ trợ lưu đám mây.'); return; }
    CL.db = db; CL.uid = uid;
    let first = true; const tm = setTimeout(() => { if (first) clSet('err', 'Chưa kết nối được đám mây, sẽ tiếp tục thử.'); }, 10000);
    CL.unsub = clMeta().onSnapshot(snap => {
      if (snap.metadata && snap.metadata.hasPendingWrites) return;
      if (snap.metadata && snap.metadata.fromCache && first) return;
      const meta = snap.exists ? snap.data() : null;
      if (first) { first = false; clearTimeout(tm); clDecide(meta); return; }
      if (meta && meta.dev !== CL_DEV && CL.st !== 'busy') clDecide(meta);
    }, e => { clearTimeout(tm); clErr(e); });
  } catch (e) { clErr(e); }
}
/* ---- bọc save(): ghi máy này ngay, đẩy lên đám mây sau 4 giây yên lặng ---- */
const _clSave = save;
save = function () { S.updatedAt = Date.now(); _clSave(); if (CL.db && clOn() && !CL.conflict) { clearTimeout(CL.timer); clSet('dirty'); CL.timer = setTimeout(() => clPush(), 4000); } };
addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && CL.st === 'dirty') { clearTimeout(CL.timer); clPush(); } });
/* ---- giao diện ---- */
const CL_LBL = { init: ['⏳', 'Đang kết nối…'], busy: ['🔄', 'Đang đồng bộ…'], ok: ['☁️', 'Đã đồng bộ'], dirty: ['☁️', 'Có thay đổi chưa lưu lên'], err: ['⚠️', 'Chưa dùng được đám mây'], off: ['🚫', 'Chưa dùng được đám mây'], disabled: ['⏸️', 'Đồng bộ đang tắt'], conflict: ['❗', 'Cần chọn bản'] };
(function clMount() {
  const top = $('#top'); if (!top || $('#cloudbtn')) return;
  const b = document.createElement('button'); b.className = 'btn sm'; b.id = 'cloudbtn'; b.dataset.a = 'go'; b.dataset.r = 'cai-dat';
  const lay = $('#laybtn'); top.insertBefore(b, lay || $('#pybtn'));
  const st = document.createElement('style'); st.textContent = `#cloudbtn{min-width:38px;font-size:16px;line-height:1;margin-inline-start:auto}#cloudbtn.busy{animation:clspin 1.2s linear infinite}@keyframes clspin{50%{opacity:.45}}
.cl-pick{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:10px 0}.cl-pick .card{margin:0;padding:12px}.cl-st{display:flex;align-items:center;gap:8px;font-weight:700}.cl-st .ic{font-size:22px}
@media (max-width:420px){.cl-pick{grid-template-columns:minmax(0,1fr)}}`; document.head.appendChild(st);
})();
function clBadge() { const b = $('#cloudbtn'); if (!b) return; const [ic, t] = CL_LBL[CL.st] || CL_LBL.init; b.textContent = ic; b.title = t; b.setAttribute('aria-label', 'Đồng bộ đám mây: ' + t); b.classList.toggle('busy', CL.st === 'busy'); }
function clCard() {
  const [ic, t] = CL_LBL[CL.st] || CL_LBL.init, ls = clStats(S), sy = S._sync || {};
  let body = `<div class="cl-st"><span class="ic" aria-hidden="true">${ic}</span><span>${t}</span></div>`;
  if (CL.msg) body += `<p class="muted small">${esc(CL.msg)}</p>`;
  if (CL.st === 'ok' || CL.st === 'dirty') body += `<p class="muted small"><span>Lần cuối</span>: ${clTime(sy.at || CL.at)}</p>`;
  if (CL.conflict) { const m = CL.conflict;
    body += `<p>Máy này và đám mây đều có tiến độ khác nhau. Bạn muốn dùng bản nào?</p><div class="cl-pick"><div class="card"><b>Bản trên máy này</b><p class="muted small">${ls.a} <span>lượt trả lời</span> · ${ls.w} <span>từ đã học</span><br><span>Lần cuối</span>: ${clTime(S.updatedAt)}</p><button class="btn pri" data-a="clKeepLocal">Giữ bản trên máy này</button></div><div class="card"><b>Bản trên đám mây</b><p class="muted small">${m.a ?? '?'} <span>lượt trả lời</span> · ${m.w ?? '?'} <span>từ đã học</span><br><span>Lần cuối</span>: ${clTime(m.at)}</p><button class="btn pri" data-a="clTakeCloud">Lấy bản trên đám mây</button></div></div>`; }
  const btns = [];
  if (clOn() && CL.db && !CL.conflict) btns.push(`<button class="btn" data-a="clSyncNow">Đồng bộ ngay</button>`);
  btns.push(`<button class="btn" data-a="clToggle">${clOn() ? 'Tắt đồng bộ' : 'Bật đồng bộ'}</button>`);
  return `<div class="card mb"><h3>Đồng bộ đám mây</h3>${body}<p class="muted small">Tiến độ được lưu vào ngăn riêng của tài khoản Claude, chỉ bạn xem được. Mở app trên điện thoại, iPad hay máy tính bằng cùng tài khoản là có cùng tiến độ.</p><p class="muted small">Cài đặt giao diện (điện thoại / máy tính) vẫn giữ riêng cho từng máy.</p><div class="row wrap">${btns.join('')}</div></div>`;
}
(function clHook() {
  const r = ROUTES.find(x => x[0] === 'cai-dat');
  if (r) { const f = r[3]; r[3] = (...a) => { const h = f(...a).replace('Đang lưu trong trình duyệt này. Không đồng bộ sang thiết bị khác.', CL.db && clOn() ? 'Đang lưu trong trình duyệt này và trên đám mây.' : 'Đang lưu trong trình duyệt này. Chưa đồng bộ sang thiết bị khác.'), i = h.indexOf('</h1>'); return i < 0 ? clCard() + h : h.slice(0, i + 5) + clCard() + h.slice(i + 5); }; }
})();
A.clSyncNow = () => { clearTimeout(CL.timer); clPush(true); };
A.clKeepLocal = () => { const m = CL.conflict; CL.conflict = null; S._sync = { rev: m.rev, at: m.at, parts: m.parts }; S.updatedAt = Math.max(Date.now(), m.at + 1); _clSave(); clPush(true); };
A.clTakeCloud = () => { const m = CL.conflict; if (m) clPull(m); };
A.clToggle = () => { S.settings.cloud = !clOn(); _clSave(); if (clOn()) clStart(); else { if (CL.unsub) CL.unsub(); CL.unsub = null; clearTimeout(CL.timer); clSet('disabled'); } };
const _renderCl = render;
render = function (...a) { const r = _renderCl.apply(this, a); clBadge(); return r; };
clBadge();
setTimeout(clStart, 0);
