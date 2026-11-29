/* layout.js (v28): chọn giao diện Điện thoại / iPad & máy tính / Tự động.
   Cách làm: bật hoặc tắt các khối @media (max-width) của mọi tệp CSS, thay vì viết lại CSS.
   - Điện thoại: mọi khối max-width luôn bật; màn hình rộng thì app nằm trong khung 460px ở giữa.
   - iPad & máy tính: mọi khối max-width luôn tắt; màn hình hẹp hơn 960px thì thu nhỏ cả trang cho vừa. */
const LAYOUTS = [['auto', 'Tự động', '🔄', 'Theo kích thước màn hình'], ['phone', 'Điện thoại', '📱', 'Một cột, thanh lối tắt ở dưới, menu kéo ra'], ['wide', 'iPad & máy tính', '💻', 'Thanh điều hướng bên trái, nhiều cột']];
const LAY_W = 960, LAY_FRAME = 460;
Object.assign(I18N_D, {
  'Giao diện': ['Layout', 'چیدمان'], 'Tự động': ['Automatic', 'خودکار'], 'Điện thoại': ['Phone', 'تلفن'], 'iPad & máy tính': ['iPad & computer', 'آی‌پد و رایانه'],
  'Theo kích thước màn hình': ['Follows screen size', 'بر اساس اندازهٔ صفحه'], 'Một cột, thanh lối tắt ở dưới, menu kéo ra': ['One column, shortcut bar at the bottom, slide-out menu', 'یک ستون، نوار میان‌بر پایین، منوی کشویی'],
  'Thanh điều hướng bên trái, nhiều cột': ['Sidebar on the left, several columns', 'نوار کناری در چپ، چند ستون'],
  'Đổi giao diện': ['Change layout', 'تغییر چیدمان'], 'Đang dùng': ['In use', 'در حال استفاده'],
  'Trên màn hình nhỏ, giao diện iPad & máy tính sẽ thu nhỏ cả trang cho vừa.': ['On a small screen, the iPad & computer layout shrinks the whole page to fit.', 'در صفحهٔ کوچک، چیدمان آی‌پد و رایانه کل صفحه را کوچک می‌کند تا جا شود.'],
  'Trên màn hình lớn, giao diện điện thoại hiện trong một khung hẹp ở giữa.': ['On a large screen, the phone layout appears in a narrow frame in the middle.', 'در صفحهٔ بزرگ، چیدمان تلفن در قابی باریک در میانه نمایش داده می‌شود.']
});
const LAY_RULES = [];
function layCollect() {
  LAY_RULES.length = 0;
  const walk = (list) => { for (const r of list) {
    if (r.media && r.cssRules) { const t = r.__orig || (r.__orig = r.media.mediaText); if (/max-width/.test(t)) LAY_RULES.push(r); walk(r.cssRules); }
    else if (r.style) { for (let i = 0; i < r.style.length; i++) { const p = r.style[i], v = r.style.getPropertyValue(p); if (/100vw/.test(v) && !/--lay-vw/.test(v)) r.style.setProperty(p, v.replace(/100vw/g, 'var(--lay-vw,100vw)'), r.style.getPropertyPriority(p)); } }
  } };
  for (const s of document.styleSheets) { try { walk(s.cssRules); } catch (e) {} }
}
function layMode() { return S.settings.layout || 'auto'; }
function layEffective() { const m = layMode(); return m === 'auto' ? (innerWidth <= 860 ? 'phone' : 'wide') : m; }
function layApply() {
  layCollect();
  const m = layMode(), root = document.documentElement;
  for (const r of LAY_RULES) { const want = m === 'phone' ? 'all' : m === 'wide' ? 'not all' : r.__orig; try { if (r.media.mediaText !== want) r.media.mediaText = want; } catch (e) {} }
  const frame = m === 'phone' && innerWidth > 1000;
  root.classList.toggle('lay-frame', frame);
  root.dataset.layout = layEffective();
  root.style.setProperty('--lay-vw', frame ? LAY_FRAME + 'px' : '100vw');
  const z = m === 'wide' && innerWidth < LAY_W ? Math.max(0.35, innerWidth / LAY_W) : 1;
  root.style.zoom = z === 1 ? '' : String(z);
  if (m !== 'phone' && document.body) document.body.classList.remove('nav-open');
}
(function layStyle() { const st = document.createElement('style'); st.textContent = `
html.lay-frame{background:#efe6ee}
html.lay-frame body{max-width:${LAY_FRAME}px;margin:0 auto;min-height:100vh;box-shadow:0 0 0 1px rgba(0,0,0,.06),0 20px 60px -20px rgba(80,40,90,.35);position:relative}
html.lay-frame #side{left:calc(50% - ${LAY_FRAME / 2}px)!important;right:auto!important}
html.lay-frame[dir=rtl] #side{left:auto!important;right:calc(50% - ${LAY_FRAME / 2}px)!important}
html.lay-frame body:not(.nav-open) #side{visibility:hidden;transition:transform .25s,visibility 0s .25s}
html.lay-frame #toast{max-width:${LAY_FRAME - 40}px}
#laybtn{margin-inline-start:6px;min-width:38px;font-size:16px;line-height:1}
.laygrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:8px}
.layopt{display:grid;justify-items:center;gap:4px;padding:14px 8px;border-radius:16px;border:2px solid var(--line,#eadbe5);background:var(--card,#fff);cursor:pointer;text-align:center;font:inherit;color:inherit}
.layopt .ic{font-size:30px;line-height:1}.layopt b{font-size:15px}.layopt small{color:var(--muted);font-size:12px;line-height:1.35}
.layopt.on{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft,rgba(226,73,138,.2))}
.layopt .now{font-size:11px;font-weight:800;color:var(--accent)}
@media (max-width:420px){.laygrid{grid-template-columns:minmax(0,1fr)}.layopt{grid-template-columns:auto 1fr;justify-items:start;text-align:start;column-gap:12px}.layopt .ic{grid-row:span 3}}
`; document.head.appendChild(st); })();
function layCard() {
  const m = layMode(), eff = layEffective();
  return `<div class="card mb"><h3>Giao diện</h3><div class="laygrid" role="radiogroup" aria-label="Giao diện">${LAYOUTS.map(([id, name, ic, d]) => `<button class="layopt ${m === id ? 'on' : ''}" role="radio" aria-checked="${m === id}" data-a="setLayout" data-l="${id}"><span class="ic" aria-hidden="true">${ic}</span><b>${name}</b><small>${d}</small>${id === 'auto' && m === 'auto' ? `<span class="now"><span>Đang dùng</span> · <span>${eff === 'phone' ? 'Điện thoại' : 'iPad & máy tính'}</span></span>` : ''}</button>`).join('')}</div><p class="muted small mt6">Trên màn hình nhỏ, giao diện iPad & máy tính sẽ thu nhỏ cả trang cho vừa. Trên màn hình lớn, giao diện điện thoại hiện trong một khung hẹp ở giữa.</p></div>`;
}
(function layHook() {
  const r = ROUTES.find(x => x[0] === 'cai-dat');
  if (r) { const f = r[3]; r[3] = (...a) => { const h = f(...a); return h.replace('</h1>', '</h1>' + layCard()); }; }
  const top = $('#top'), py = $('#pybtn');
  if (top && !$('#laybtn')) { const b = document.createElement('button'); b.className = 'btn sm'; b.id = 'laybtn'; b.dataset.a = 'cycleLayout'; top.insertBefore(b, py ? py.nextSibling : null); }
})();
function layBtn() { const b = $('#laybtn'); if (!b) return; const L = LAYOUTS.find(x => x[0] === layMode()); b.textContent = L[2]; b.title = 'Đổi giao diện: ' + L[1]; b.setAttribute('aria-label', 'Đổi giao diện: ' + L[1]); }
A.setLayout = d => { S.settings.layout = d.l; save(); layApply(); typeof toast === 'function' && toast('Giao diện: ' + LAYOUTS.find(x => x[0] === d.l)[1]); };
A.cycleLayout = () => { const i = LAYOUTS.findIndex(x => x[0] === layMode()); A.setLayout({ l: LAYOUTS[(i + 1) % LAYOUTS.length][0] }); };
const _renderLay = render;
render = function (...a) { const r = _renderLay.apply(this, a); layBtn(); return r; };
let layT; addEventListener('resize', () => { clearTimeout(layT); layT = setTimeout(layApply, 120); });
addEventListener('load', () => { layCollect(); layApply(); layBtn(); });
layApply(); layBtn();
