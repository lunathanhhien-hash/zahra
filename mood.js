/* ---------- Tiểu Quất đổi nét mặt theo độ chăm chỉ hôm nay (kiểu Duolingo) ----------
   Dựa trên S.days (số lượt trả lời mỗi ngày), S.settings.goal và giờ trong ngày.
   Trạng thái: proud · happy · cheer · idle · worried · panic · sad · sleep */
const MOOD_T = {
  proud:   ['Chuỗi {s} ngày! Tiểu Quất tự hào quá!', '{s}-day streak! Xiao Ju is so proud!', 'زنجیرهٔ {s} روزه! شیائو جو خیلی افتخار می‌کند!'],
  happy:   ['Đạt mục tiêu hôm nay rồi, meo!', 'Daily goal done, meow!', 'هدف امروز انجام شد، میو!'],
  cheer:   ['Còn {r} lượt nữa là đạt mục tiêu', '{r} more answers to reach your goal', '{r} پاسخ دیگر تا هدف'],
  idle:    ['Hôm nay mình học gì đây?', 'What shall we study today?', 'امروز چه بخوانیم؟'],
  worried: ['Chưa học hôm nay… chuỗi {s} ngày đang chờ', 'No study yet… your {s}-day streak is waiting', 'هنوز درس نخواندی… زنجیرهٔ {s} روزه منتظر است'],
  panic:   ['Sắp hết ngày! Cứu chuỗi {s} ngày đi!!', 'Day almost over! Save your {s}-day streak!!', 'روز دارد تمام می‌شود! زنجیرهٔ {s} روزه را نجات بده!!'],
  sad:     ['Chuỗi bị đứt rồi… học lại với mình nhé?', 'Streak broken… study with me again?', 'زنجیره قطع شد… دوباره با من درس می‌خوانی؟'],
  sleep:   ['Khuya rồi, mai học tiếp nhé. Zzz', "It's late — let's continue tomorrow. Zzz", 'دیروقت است، فردا ادامه بدهیم. خخخ']
};
function moodState() {
  const t = S.days[dkey()] || 0, goal = S.settings.goal || 20, h = new Date().getHours();
  const yest = S.days[dkey(now() - DAY)] || 0, s = streak(), ever = Object.keys(S.days).length;
  let m;
  if (t >= goal) m = s >= 7 ? 'proud' : 'happy';
  else if (t > 0) m = 'cheer';
  else if (yest > 0) m = h >= 21 ? 'panic' : h >= 15 ? 'worried' : 'idle';
  else if (ever) m = h >= 23 || h < 5 ? 'sleep' : 'sad';
  else m = h >= 23 || h < 5 ? 'sleep' : 'idle';
  return { m, t, goal, s, r: Math.max(0, goal - t) };
}
function moodSVG(st) {
  const base = { proud: 'happy', happy: 'happy', cheer: 'idle', idle: 'idle', worried: 'sad', panic: 'sad', sad: 'sad', sleep: 'sleep' }[st.m];
  const flame = n => `<g transform="translate(92 2)"><path d="M12 2 C16 8 22 11 20 19 C19 25 14 27 11 27 C6 27 2 23 3 17 C4 12 8 11 8 6 C10 8 11 9 11 11 C13 9 13 5 12 2Z" fill="#ff8a3d" stroke="#d9481b" stroke-width="1"/><path d="M11 13 C14 16 16 18 15 22 C14 25 9 25 8 22 C7 19 10 17 11 13Z" fill="#ffd45a"/><text x="11.5" y="24" text-anchor="middle" font-size="8" font-weight="700" fill="#7a2a0a" font-family="sans-serif">${n}</text></g>`;
  const ov = {
    proud: `<path d="M44 14 l5 -9 l6 7 l5 -9 l5 9 l6 -7 l5 9 z" fill="#f3c34a" stroke="#b9852a" stroke-width="1.2"/><circle cx="60" cy="9" r="2" fill="#e0574a"/>${flame(st.s)}<path class="spark" d="M12 26 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2z" fill="#f3c34a"/>`,
    happy: `<path class="heart" d="M100 22 c-3 -6 -11 -3 -8 3 l8 8 l8 -8 c3 -6 -5 -9 -8 -3z" fill="#ef6b7a"/>${st.s > 1 ? flame(st.s).replace('translate(92 2)', 'translate(4 2)') : ''}`,
    cheer: `<rect x="20" y="118" width="80" height="4" rx="2" fill="#f1dcc4"/><rect x="20" y="118" width="${Math.round(80 * Math.min(1, st.t / st.goal))}" height="4" rx="2" fill="#5bb36b"/>`,
    idle: '',
    worried: `<path class="drop" d="M90 30 q4 7 0 10 q-4 -3 0 -10z" fill="#8fc3e0"/>${st.s ? flame(st.s).replace('#ff8a3d', '#ffb98a').replace('#ffd45a', '#ffe6a6') : ''}`,
    panic: `<text class="bang" x="96" y="34" font-size="22" font-weight="800" fill="#e0453a" font-family="sans-serif">!!</text><path d="M86 30 q4 7 0 10 q-4 -3 0 -10z M28 34 q4 7 0 10 q-4 -3 0 -10z" fill="#8fc3e0"/>`,
    sad: `<path d="M98 16 c-3 -6 -11 -3 -8 3 l8 8 l8 -8 c3 -6 -5 -9 -8 -3z" fill="#b9a7a7"/><path d="M98 16 l-2 4 l3 3 l-2 4" stroke="#fff" stroke-width="1.6" fill="none"/>`,
    sleep: `<path d="M18 22 a10 10 0 1 0 12 -12 a8 8 0 1 1 -12 12z" fill="#f3d27a"/>`
  }[st.m];
  return `<i class="moodwrap">${catSVG(base, 'mood-' + st.m)}${ov ? `<svg class="moodov" viewBox="0 0 120 122" aria-hidden="true">${ov}</svg>` : ''}</i>`;
}
function moodText(st) { const L = (S.settings.lang || 'vi'), i = L === 'en' ? 1 : L === 'fa' ? 2 : 0; return MOOD_T[st.m][i].replace('{s}', st.s).replace('{r}', st.r); }
function paintMood() {
  const el = $('#brandcat'); if (!el) return; const st = moodState(), key = st.m + st.s + '|' + Math.round(10 * st.t / st.goal) + (S.settings.lang || '');
  if (el.dataset.mood === key) return; el.dataset.mood = key;
  el.innerHTML = moodSVG(st); el.title = moodText(st); el.setAttribute('role', 'img'); el.setAttribute('aria-label', moodText(st));
  let cap = $('#moodcap'); if (!cap) { cap = document.createElement('div'); cap.id = 'moodcap'; el.closest('.brand').after(cap); }
  cap.className = 'moodcap m-' + st.m; cap.textContent = moodText(st);
  const mt = $('#mtopcat'); if (mt) mt.innerHTML = moodSVG(st);
}
(function () {
  const css = document.createElement('style');
  css.textContent = `#brandcat{cursor:default}
.moodwrap{position:relative;display:inline-block;line-height:0;font-style:normal}.moodwrap .moodov{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
.brand .moodwrap{width:64px;height:64px;flex:none}.wg.photo .moodwrap{width:100%;max-width:120px}.wg.photo .moodwrap .cat{width:100%;height:auto;max-width:120px}.wg.photo .moodcap{margin:2px 4px 4px;padding:3px 8px;font-size:11px;text-align:center}.brand .moodwrap .cat{width:64px;height:64px}
.moodcap{margin:-4px 6px 10px;padding:5px 10px;border-radius:12px;font-size:12px;line-height:1.35;background:#fff6ea;border:1px solid #f0d9bd;color:#6b4a2e}
.moodcap.m-proud,.moodcap.m-happy{background:#eef8ee;border-color:#bfe1c2;color:#2f6b38}
.moodcap.m-worried{background:#fff3e3;border-color:#f3c98f;color:#8a5212}
.moodcap.m-panic{background:#ffe9e6;border-color:#f2a49b;color:#a8291e;font-weight:600}
.moodcap.m-sad{background:#f3eeee;border-color:#ddd0d0;color:#6a5555}
.moodcap.m-sleep{background:#eef1f8;border-color:#cfd6ea;color:#4a5878}
.cat.mood-happy,.cat.mood-proud{animation:moodHop 1.6s ease-in-out infinite}
.cat.mood-panic{animation:moodShake .5s ease-in-out infinite}
.cat.mood-sleep,.cat.mood-sad{animation:moodBreath 4s ease-in-out infinite}
.cat .heart,.cat .spark{animation:moodPulse 1.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.cat .drop{animation:moodDrop 2s ease-in infinite}
@keyframes moodHop{0%,100%{transform:translateY(0)}40%{transform:translateY(-5px)}60%{transform:translateY(0)}}
@keyframes moodShake{0%,100%{transform:rotate(0)}25%{transform:rotate(-4deg)}75%{transform:rotate(4deg)}}
@keyframes moodBreath{0%,100%{transform:scale(1)}50%{transform:scale(.97)}}
@keyframes moodPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.25)}}
@keyframes moodDrop{0%{transform:translateY(0);opacity:1}100%{transform:translateY(8px);opacity:0}}
@media (prefers-reduced-motion: reduce){.cat[class*="mood-"],.cat .heart,.cat .spark,.cat .drop{animation:none}}`;
  document.head.appendChild(css);
  const _r = render; render = function () { _r.apply(this, arguments); paintMood(); };
  const dR = ROUTES.find(r => r[0] === 'tong-quan');
  if (dR) { const _d = dR[3]; dR[3] = () => { let h = _d(); const st = moodState(), sub = (from, cap) => { const i = h.indexOf(from); if (i < 0) return; const a = h.indexOf('<img class="cat', i), b = a < 0 ? -1 : h.indexOf('>', a) + 1; if (a < 0 || a - i > 400) return; h = h.slice(0, a) + moodSVG(st) + (cap ? `<div class="moodcap m-${st.m}">${esc(moodText(st))}</div>` : '') + h.slice(b); };
    sub('<div class="wg photo">', 1); sub('<div class="card hero">', 0); return h; }; }
  setInterval(paintMood, 60000); paintMood();
})();
