/* mono2.js — 大富翁 bản mới «Cờ tỷ phú Mèo tiên» và bức tường huy hiệu có bậc đồng / bạc / vàng.
   Nạp sau i18n.js. Thay monoNew, vMono, badgesHTML, checkBadges, paintLv. */
'use strict';
/* ---------- Bàn cờ ---------- */
const REG2 = [
  { zh: '北方', vi: 'Phương Bắc', c: '#7aa2f0', cities: [['北京', 'Bắc Kinh'], ['天津', 'Thiên Tân'], ['青岛', 'Thanh Đảo'], ['哈尔滨', 'Cáp Nhĩ Tân']] },
  { zh: '江南', vi: 'Giang Nam', c: '#4fbf8f', cities: [['上海', 'Thượng Hải'], ['苏州', 'Tô Châu'], ['杭州', 'Hàng Châu'], ['南京', 'Nam Kinh']] },
  { zh: '西南', vi: 'Tây Nam', c: '#ff9f4a', cities: [['成都', 'Thành Đô'], ['重庆', 'Trùng Khánh'], ['桂林', 'Quế Lâm'], ['大理', 'Đại Lý']] },
  { zh: '丝路', vi: 'Con đường Tơ lụa', c: '#b07fd6', cities: [['西安', 'Tây An'], ['兰州', 'Lan Châu'], ['敦煌', 'Đôn Hoàng'], ['喀什', 'Kashgar']] }];
const CORN2 = [{ k: 'start', z: '猫咖', v: 'Quán Mèo Cam · xuất phát' }, { k: 'tea', z: '茶馆', v: 'Trà Ba Tư · nhận thẻ phép' }, { k: 'pearl', z: '灵珠', v: 'Đền Linh Châu · thử thách 3 câu' }, { k: 'fox', z: '黑狐洞', v: 'Hang Hắc Hồ · bị nhốt' }];
const T2 = (() => { const t = []; for (let s = 0; s < 4; s++) { t.push(CORN2[s]); let c = 0; for (let j = 1; j <= 5; j++) { if (j === 3) { t.push(s % 2 ? { k: 'red', z: '红包', v: 'Lì xì · đúng thì gấp đôi' } : { k: 'chance', z: '机会', v: 'Cơ hội' }); continue; } const [z, v] = REG2[s].cities[c], price = 24 + s * 10 + c * 3; t.push({ k: 'city', z, v, r: s, price }); c++; } } return t; })();
const XY2 = i => i <= 6 ? [6, 6 - i] : i <= 12 ? [12 - i, 0] : i <= 18 ? [0, i - 12] : [i - 18, 6];
const RENT_K = [.4, .8, 1.4, 2.2];
const CARDS2 = { step: ['🐾', '猫步', 'Bước mèo', 'Tự chọn số xúc xắc cho lần tung tới.'], shield: ['🛡️', '护身符', 'Bùa hộ mệnh', 'Miễn một lần tiền trọ.'], buy: ['💰', '收购', 'Thu mua', 'Mua lại đất của đối thủ với giá ×1,5 (cần trả lời đúng).'] };
const OPP2 = { '小橘': { buy: .7, up: .45, esc: .6, card: 0, lv: 'Dễ', d: 'Thích ngủ, mua đất tùy hứng.' }, '黑先生': { buy: .93, up: .75, esc: .85, card: 1, lv: 'Khó', d: 'Tính toán kỹ, mua đất dồn vùng.' } };
const MINE2 = ['阿梅', '王浩', '希琳', '白雪', '大卫'];
const SETUP2 = { me: '阿梅', opp: '小橘', rounds: 12 };
const CHANCE2 = [
  ['🍵', 'Hy Lâm mời trà Ba Tư thơm lừng.', '+15', (m, p) => m2Coin(p, 15)],
  ['🌸', 'Nowruz đến rồi! Cả hai người đều được lì xì.', '+20 mỗi người', m => { m2Coin(0, 20); m2Coin(1, 20); }],
  ['☕', 'Đậu Đậu làm đổ cà phê lên bản đồ.', '−10', (m, p) => m2Coin(p, -10)],
  ['🐫', 'Gió Con đường Tơ lụa thổi bạn tới 西安.', 'tới 西安', (m, p) => 'goto:19'],
  ['🦊', 'Hắc Hồ giăng bẫy! Vào thẳng Hang Hắc Hồ.', 'vào 黑狐洞', (m, p) => 'fox'],
  ['🎨', 'Đại Vệ mua một bức tranh của bạn.', '+25', (m, p) => m2Coin(p, 25)],
  ['😴', 'Tiểu Quất ngủ quên trên bản đồ, bạn đi nhầm đường.', 'lùi 2 ô', (m, p) => 'back:2'],
  ['❄️', 'Bạch Tuyết tặng bạn một thẻ phép.', '+1 thẻ', (m, p) => { m2Card(p); }],
  ['🧾', 'Thuế quán cà phê: mỗi chi nhánh trả 5.', '−5 × chi nhánh', (m, p) => m2Coin(p, -5 * m.lvl.reduce((s, l, i) => s + (m.own[i] === p ? l : 0), 0))]];
const M2 = () => G.m;
const who2 = p => p ? M2().opp : M2().me;
const whoN = p => p ? castName(M2().opp) : (LG() === 'vi' ? 'Bạn' : LG() === 'en' ? 'You' : 'تو');
function m2Log(t) { const m = M2(); m.log.unshift(t); m.log.length = Math.min(m.log.length, 40); }
function m2Fx(p, t, bad) { const m = M2(), id = 'fx' + now() + Math.random(); m.fx.push({ id, p, t, bad, i: m.pos[p] }); setTimeout(() => { const k = m.fx.findIndex(f => f.id === id); if (k >= 0) m.fx.splice(k, 1); }, 1400); }
function m2Coin(p, n) { if (!n) return; M2().coins[p] += n; m2Fx(p, (n > 0 ? '+' : '') + n, n < 0); }
function m2Card(p, k) { const m = M2(); if (m.cards[p].length >= 3) return null; k = k || pick(Object.keys(CARDS2), 1)[0]; m.cards[p].push(k); return k; }
const m2Rent = i => { const m = M2(), t = T2[i], o = m.own[i]; let r = Math.round(t.price * RENT_K[m.lvl[i]]); if (o >= 0 && m2Full(o, t.r)) r *= 2; return r; };
const m2Full = (p, r) => T2.every((t, i) => t.k !== 'city' || t.r !== r || M2().own[i] === p);
const m2Worth = p => { const m = M2(); return m.coins[p] + T2.reduce((s, t, i) => s + (m.own[i] === p ? t.price + Math.round(m.lvl[i] * t.price * .5) : 0), 0); };
const upCost = i => Math.round(T2[i].price * .5);

function monoNew() { gLeave(); G.mode = 'mono'; G.m = { v: 2, phase: 'pick', fx: [], log: [] }; gRender(); }
function m2Start() {
  const o = OPP2[SETUP2.opp];
  G.m = { v: 2, me: SETUP2.me, opp: SETUP2.opp, pos: [0, 0], coins: [150, 150], own: Array(24).fill(-1), lvl: Array(24).fill(0), cards: [['step'], o.card ? ['shield'] : []], trap: [0, 0], combo: [0, 0], turn: 0, round: 1, maxRound: SETUP2.rounds, dice: 1, spin: 0, fixed: 0, phase: 'roll', act: null, ev: null, hl: -1, fx: [], log: [] };
  m2Log(`Ván mới với ${castName(SETUP2.opp)}: ${SETUP2.rounds} vòng. Bạn đi trước!`); gPlayed('mono'); gRender();
}
/* trả lời câu hỏi: combo + thưởng nhanh */
function m2Ask(cb) { gAsk(ok => { const m = M2(); if (!m || m.v !== 2) return; if (ok) { m.combo[0]++; let b = 0; if (G.lastMs && G.lastMs < 5000) { b += 5; m2Log('⚡ Nhanh như mèo: +5'); } if (m.combo[0] >= 2) b += m.combo[0] * 2; if (b) m2Coin(0, b); if (m.combo[0] % 3 === 0) { const k = m2Card(0); if (k) m2Log(`🔥 Combo ${m.combo[0]}: nhận thẻ ${CARDS2[k][1]} ${CARDS2[k][2]}!`); }
    const st = S.gstat.mono2 = S.gstat.mono2 || {}; st.combo = Math.max(st.combo || 0, m.combo[0]); } else m.combo[0] = 0; cb(ok); }); }
const _gAsk2 = gAsk; gAsk = function (cb, opt) { _gAsk2(cb, opt); if (G.q) G.q.tAsk = now(); };
const _gRes2 = gResolve; gResolve = function (i) { if (G.q && !G.q.res) G.lastMs = now() - (G.q.tAsk || now()); _gRes2(i); };

/* xúc xắc và di chuyển (cập nhật DOM trực tiếp để có chuyển động mượt) */
const FACE = { 1: [0, 0], 2: [90, 0], 3: [0, -90], 4: [0, 90], 5: [-90, 0], 6: [0, 180] };
const cubeT = m => `rotateX(-18deg) rotateY(24deg) rotateX(${FACE[m.dice][0] + m.spin}deg) rotateY(${FACE[m.dice][1] + m.spin}deg)`;
const tokXY = (m, p) => { const [r, c] = XY2(m.pos[p]), off = m.pos[0] === m.pos[1] ? (p ? 9 : -9) : 0; return [`calc(${(c + .5) / 7 * 100}% + ${off}px)`, `calc(${(r + .5) / 7 * 100}% + ${off * .4}px)`]; };
function m2PaintTok() { const m = M2(); [0, 1].forEach(p => { const el = document.getElementById('tk' + p); if (!el) return; const [x, y] = tokXY(m, p); el.style.left = x; el.style.top = y; el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); }); }
function m2Roll(p, fixed) {
  const m = M2(), tok = G.tok; m.cubeNow = cubeT(m); m.phase = 'moving'; m.ev = null; m.act = null; m.dice = fixed || 1 + (Math.random() * 6 | 0); m.spin += 720; gRender();
  const cubes = document.querySelectorAll('.cube'); requestAnimationFrame(() => { const t = cubeT(m); m.cubeNow = t; cubes.forEach(cube => { cube.style.transition = 'transform .9s cubic-bezier(.2,.9,.3,1.1)'; cube.style.transform = t; }); });
  m2Log(`${whoN(p)} tung được ${m.dice}${fixed ? ' (Bước mèo)' : ''}.`);
  setTimeout(() => { if (G.tok === tok) m2Move(p, m.dice, () => m2Land(p)); }, 1000);
}
function m2Move(p, n, done, back) {
  const m = M2(), tok = G.tok; let k = 0;
  const step = () => { if (G.tok !== tok) return; m.pos[p] = (m.pos[p] + (back ? 23 : 1)) % 24; if (!back && m.pos[p] === 0) { m2Coin(p, 20); m2Log(`${whoN(p)} đi qua 猫咖: +20.`); }
    m2PaintTok(); if (++k < n) setTimeout(step, 230); else setTimeout(() => { if (G.tok === tok) { m.hl = m.pos[p]; done && done(); } }, 280); };
  step();
}
function m2Goto(p, to, done) { const m = M2(); const n = (to - m.pos[p] + 24) % 24; m2Move(p, n, done); }
/* đến ô */
function m2Land(p) {
  const m = M2(), i = m.pos[p], t = T2[i], N = whoN(p);
  if (t.k === 'start') { m2Coin(p, 10); m2Log(`${N} dừng ở 猫咖: thêm +10.`); return m2End(p); }
  if (t.k === 'tea') { const k = m2Card(p); m2Log(k ? `🍵 ${N} uống trà Ba Tư với Hy Lâm, nhận thẻ ${CARDS2[k][1]} ${CARDS2[k][2]}.` : `🍵 ${N} uống trà, nhưng đã đủ 3 thẻ.`); m.ev = { ic: '🍵', t: '茶馆 · Trà Ba Tư', d: k ? `Nhận thẻ ${CARDS2[k][0]} ${CARDS2[k][1]} ${CARDS2[k][2]}` : 'Đã đủ 3 thẻ phép.' }; return m2End(p); }
  if (t.k === 'fox') { m2Coin(p, -10); m.trap[p] = 1; m2Log(`🦊 ${N} rơi vào Hang Hắc Hồ: mất 10 và bị nhốt một lượt.`); m.ev = { ic: '🦊', t: '黑狐洞 · Hang Hắc Hồ', d: 'Mất 10. Lượt sau phải trả lời đúng mới được tung xúc xắc.' }; return m2End(p); }
  if (t.k === 'pearl') { if (p) { const n = 10 * (1 + (Math.random() * 3 | 0)); m2Coin(1, n); m2Log(`💎 ${N} vượt thử thách Linh Châu: +${n}.`); return m2End(1); } m.phase = 'pearl'; m.pearl = 0; m.ev = { ic: '💎', t: '灵珠 · Đền Linh Châu', d: 'Trả lời liên tiếp tối đa 3 câu: mỗi câu đúng +10. Đúng cả 3: thêm +20 và một thẻ phép.' }; gRender(); return m2Pearl(); }
  if (t.k === 'chance') { const c = pick(CHANCE2, 1)[0]; m.ev = { ic: c[0], t: '机会 · Cơ hội', d: c[1], x: c[2] }; m2Log(`${c[0]} ${N}: ${c[1]}`); const r = c[3](m, p);
    if (r === 'fox') { m.pos[p] = 18; m.trap[p] = 1; m2PaintTok(); return m2End(p); }
    if (r && r.startsWith('goto:')) { gRender(); return setTimeout(() => m2Goto(p, +r.slice(5), () => m2Land(p)), 700); }
    if (r && r.startsWith('back:')) { gRender(); return setTimeout(() => m2Move(p, +r.slice(5), () => m2Land(p), true), 700); }
    return m2End(p); }
  if (t.k === 'red') { const n = 8 + (Math.random() * 23 | 0); if (p) { m2Coin(1, n); m2Log(`🧧 ${N} mở 红包: +${n}.`); return m2End(1); }
    m.phase = 'ask'; m.ev = { ic: '🧧', t: '红包 · Lì xì', d: `Bao lì xì có ${n} đồng. Trả lời đúng để nhận gấp đôi!` }; gRender(); return m2Ask(ok => { m2Coin(0, ok ? n * 2 : n); m2Log(`🧧 Bạn nhận ${ok ? n * 2 : n} đồng lì xì.`); m2End(0); }); }
  const o = m.own[i];
  if (p === 0) { m.phase = 'act'; m.act = { t: o === -1 ? 'buy' : o === 0 ? (m.lvl[i] < 3 ? 'up' : 'max') : 'rent', i }; if (m.act.t === 'max') { m2Coin(0, 8); m2Log(`Chi nhánh ở ${t.z} đã tối đa: thu hoạch +8.`); m.act = null; return m2End(0); } return gRender(); }
  m2CatAct(i);
}
function m2Pearl() { const m = M2(); m2Ask(ok => { if (ok) { m.pearl++; m2Coin(0, 10); if (m.pearl < 3) { m2Log(`💎 Linh Châu: đúng ${m.pearl}/3.`); return m2Pearl(); } m2Coin(0, 20); const k = m2Card(0); m2Log(`💎 Hoàn thành thử thách Linh Châu! +20${k ? ' và thẻ ' + CARDS2[k][1] : ''}.`); } else m2Log(`💎 Linh Châu dừng ở ${m.pearl}/3 câu đúng.`); m2End(0); }); }
/* hành động của đối thủ máy */
function m2CatAct(i) {
  const m = M2(), t = T2[i], o = m.own[i], ai = OPP2[m.opp], N = whoN(1);
  if (o === -1) { const want = ai.buy + (T2.some((x, j) => x.r === t.r && m.own[j] === 1) ? .15 : 0); if (m.coins[1] >= t.price + 15 && Math.random() < want) { m.coins[1] -= t.price; m.own[i] = 1; m2Fx(1, '-' + t.price, true); m2Log(`${N} mua ${t.z} ${t.v}.`); if (m2Full(1, t.r)) m2Log(`⚠️ ${N} chiếm trọn vùng ${REG2[t.r].zh}: tiền trọ ×2!`); } else m2Log(`${N} ngắm ${t.z} rồi đi tiếp.`); }
  else if (o === 1) { if (m.lvl[i] < 3 && m.coins[1] >= upCost(i) + 25 && Math.random() < ai.up) { m.coins[1] -= upCost(i); m.lvl[i]++; m2Log(`${N} mở chi nhánh ☕ thứ ${m.lvl[i]} ở ${t.z}.`); } else { m2Coin(1, 6); m2Log(`${N} về đất nhà ở ${t.z}: +6.`); } }
  else { const r = m2Rent(i), sh = m.cards[1].indexOf('shield'); if (sh >= 0) { m.cards[1].splice(sh, 1); m2Log(`${N} dùng 🛡️ 护身符, không trả tiền trọ ở ${t.z}.`); } else { m2Coin(1, -r); m2Coin(0, r); m2Log(`${N} trả bạn ${r} tiền trọ ở ${t.z}.`); } }
  m2End(1);
}
function m2Pay(p, n) { const m = M2(); m2Coin(p, -n); m2Coin(1 - p, n);
  while (m.coins[p] < 0) { const j = T2.map((t, k) => k).filter(k => m.own[k] === p).sort((a, b) => T2[a].price - T2[b].price)[0]; if (j === undefined) break; const back = Math.round((T2[j].price + m.lvl[j] * upCost(j)) * .5); m.own[j] = -1; m.lvl[j] = 0; m.coins[p] += back; m2Log(`${whoN(p)} phải bán ${T2[j].z} lấy ${back}.`); } }
function m2End(p) {
  const m = M2(), tok = G.tok; m.act = null;
  if (m.coins[0] < 0 || m.coins[1] < 0) return m2Over();
  if (p === 0) { m.turn = 1; m.phase = 'cat'; gRender(); setTimeout(() => { if (G.tok === tok) m2CatTurn(); }, 1300); }
  else { m.round++; if (m.round > m.maxRound) return m2Over(); m.turn = 0; m.phase = m.trap[0] ? 'trap' : 'roll'; gRender(); }
}
function m2CatTurn() { const m = M2(), tok = G.tok, N = whoN(1);
  if (m.trap[1]) { m.trap[1] = 0; if (Math.random() > OPP2[m.opp].esc) { m2Log(`🦊 ${N} chưa thoát được Hang Hắc Hồ.`); return m2End(1); } m2Log(`${N} thoát khỏi Hang Hắc Hồ!`); }
  setTimeout(() => { if (G.tok === tok) m2Roll(1); }, 300); }
function m2Over() { const m = M2(), a = m2Worth(0), b = m2Worth(1), win = a > b; m.phase = 'over'; m.result = { a, b, win }; m.ev = null;
  m2Log(win ? `🏆 Bạn thắng! Tài sản ${a} so với ${b}.` : `${castName(m.opp)} thắng ${b} so với ${a}. Chơi lại nhé!`);
  const st = S.gstat.mono, st2 = S.gstat.mono2 = S.gstat.mono2 || {}; if (win) { st.win++; if (m.opp === '黑先生') st2.fox = (st2.fox || 0) + 1; } st.best = Math.max(st.best || 0, a);
  grantXP(win ? (m.opp === '黑先生' ? 90 : 60) : 20, win ? 25 : 5); gRender(); }

/* ---------- Giao diện ---------- */
const CORN_ART = {
  start: `<svg viewBox="0 0 40 40"><path d="M8 18h20v10a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8z" fill="#fff" stroke="${KO}" stroke-width="2"/><path d="M28 21h3a4 4 0 0 1 0 8h-3" fill="none" stroke="${KO}" stroke-width="2"/><path d="M11 18l2-6 4 5M21 17l4-5 2 6" fill="#ffb347" stroke="${KO}" stroke-width="1.6"/><circle cx="15" cy="25" r="1.3" fill="${KO}"/><circle cx="21" cy="25" r="1.3" fill="${KO}"/></svg>`,
  tea: `<svg viewBox="0 0 40 40"><ellipse cx="20" cy="33" rx="13" ry="3" fill="#f0659f" opacity=".3"/><path d="M10 16h18l-2 14a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3z" fill="#fff" stroke="${KO}" stroke-width="2"/><path d="M12 20h14" stroke="#c0392b" stroke-width="3"/><path d="M15 12q2-4 0-7M21 12q2-4 0-7" stroke="#b9a" stroke-width="1.6" fill="none"/></svg>`,
  pearl: `<svg viewBox="0 0 40 40"><circle cx="20" cy="22" r="11" fill="#ff7a8a" stroke="${KO}" stroke-width="2"/><circle cx="16" cy="18" r="3.5" fill="#fff" opacity=".8"/><path d="M20 3l1.6 3.6 3.9.4-2.9 2.6.8 3.8L20 11.5 16.6 13.4l.8-3.8-2.9-2.6 3.9-.4z" fill="#ffd54a" stroke="${KO}" stroke-width="1"/></svg>`,
  fox: `<svg viewBox="0 0 40 40"><path d="M7 15L11 4l7 8q2-.6 4 0l7-8 4 11q1 9-13 18Q6 24 7 15z" fill="#2b2230" stroke="${KO}" stroke-width="1.6"/><path d="M14 20q2-2 4 0q-2 1-4 0zM22 20q2-2 4 0q-2 1-4 0z" fill="#ffcc33"/><path d="M15 26q5 6 10 0q-5 3-10 0z" fill="#f7f1ea"/></svg>`,
  chance: `<svg viewBox="0 0 40 40"><rect x="9" y="6" width="22" height="28" rx="4" fill="#ffe6f1" stroke="${KO}" stroke-width="2" transform="rotate(-8 20 20)"/><text x="20" y="27" text-anchor="middle" font-size="18" font-weight="900" fill="#f0659f" font-family="sans-serif">?</text></svg>`,
  red: `<svg viewBox="0 0 40 40"><rect x="10" y="5" width="20" height="30" rx="4" fill="#e8455d" stroke="${KO}" stroke-width="2"/><path d="M10 13q10 7 20 0" fill="none" stroke="${KO}" stroke-width="2"/><circle cx="20" cy="16" r="4" fill="#ffd54a" stroke="${KO}" stroke-width="1.4"/></svg>` };
const pips = n => ({ 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }[n]).reduce((s, k) => s.replace(`<i data-k="${k}"></i>`, `<i data-k="${k}" class="on"></i>`), [...Array(9)].map((_, k) => `<i data-k="${k}"></i>`).join(''));
const cubeHTML = m => `<div class="cubebox"><div class="cube" style="transform:${m.cubeNow || cubeT(m)}">${[['f', 1], ['bk', 6], ['r', 3], ['l', 4], ['t', 5], ['b', 2]].map(([c, n]) => `<div class="face ${c}">${pips(n)}</div>`).join('')}</div></div>`;
function m2Tile(t, i, m) {
  const [r, c] = XY2(i), o = m.own ? m.own[i] : -1, col = t.k === 'city' ? REG2[t.r].c : '';
  const inner = t.k === 'city' ? `<i class="band" style="background:${col}"></i><b class="zh tz2">${t.z}</b><small class="tv2">${t.v}</small><span class="pr">${COIN}${t.price}</span>${m.lvl && m.lvl[i] ? `<span class="lv">${'☕'.repeat(m.lvl[i])}</span>` : ''}${o >= 0 ? `<span class="flag">${avatar(o ? m.opp : m.me, 'flag')}</span>` : ''}${o >= 0 && m2Full(o, t.r) ? '<span class="crown">👑</span>' : ''}`
    : `<span class="cart">${CORN_ART[t.k]}</span><b class="zh tz2">${t.z}</b><small class="tv2">${t.v}</small>`;
  return `<div class="t2 ${t.k === 'city' ? 'city' : 'sp ' + t.k} ${o >= 0 ? 'own own' + o : ''} ${m.hl === i ? 'hl' : ''}" style="grid-row:${r + 1};grid-column:${c + 1};${col ? '--rc:' + col : ''}" title="${esc(t.v)}">${inner}</div>`;
}
const RULES2 = `<div class="m2rules"><div><b>🏙️ Mua đất</b><span>Đến thành phố trống: trả lời đúng để mua.</span></div><div><b>☕ Mở chi nhánh</b><span>Về đất nhà: trả lời đúng để xây tới 3 chi nhánh, tiền trọ tăng mạnh.</span></div><div><b>👑 Trọn vùng</b><span>Có đủ 4 thành phố cùng màu: tiền trọ ×2.</span></div><div><b>🏠 Tiền trọ</b><span>Đến đất đối thủ: trả lời đúng chỉ trả một nửa.</span></div><div><b>🔥 Combo</b><span>Đúng liên tiếp được thưởng thêm; cứ 3 câu đúng liền nhận một thẻ phép.</span></div><div><b>⚡ Nhanh như mèo</b><span>Trả lời đúng trong 5 giây: +5.</span></div><div><b>🃏 Thẻ phép</b><span>🐾 chọn số xúc xắc · 🛡️ miễn tiền trọ · 💰 thu mua đất đối thủ.</span></div><div><b>🦊 Hang Hắc Hồ</b><span>Bị nhốt: trả lời đúng mới thoát.</span></div><div><b>💎 Đền Linh Châu</b><span>Thử thách 3 câu liên tiếp, thưởng lớn.</span></div></div>`;
function m2Pick() {
  const m = { own: null };
  const ch = MINE2.map(z => `<button class="pk ${SETUP2.me === z ? 'on' : ''}" data-a="m2Me" data-z="${z}">${avatar(z, 'md')}<b class="zh">${z}</b><small data-noi18n>${esc(castName(z))}</small></button>`).join('');
  const op = Object.entries(OPP2).map(([z, o]) => `<button class="pk wide ${SETUP2.opp === z ? 'on' : ''}" data-a="m2Opp" data-z="${z}">${avatar(z, 'md')}<div><b class="zh">${z}</b> <span class="chip">${o.lv}</span><div class="small muted">${o.d}</div></div></button>`).join('');
  return `<div class="card m2pick"><div class="m2head"><span class="brushfont">大富翁</span><div><h2>Cờ tỷ phú Mèo tiên</h2><p class="muted">Đi khắp 16 thành phố của bốn vùng, mở chuỗi quán cà phê mèo. Mỗi quyết định là một câu hỏi tiếng Trung.</p></div></div>
  <h3>1 · Chọn nhân vật của bạn</h3><div class="pkrow">${ch}</div>
  <h3>2 · Chọn đối thủ</h3><div class="pkrow">${op}</div>
  <h3>3 · Số vòng</h3><div class="row">${[8, 12, 16].map(n => `<button class="btn ${SETUP2.rounds === n ? 'pri' : ''}" data-a="m2Rounds" data-n="${n}">${n} vòng</button>`).join('')}</div>
  ${RULES2}
  <div class="row mt"><button class="btn pri big" data-a="m2Go">Bắt đầu ván</button></div></div>`;
}
function m2Actions(m) {
  const t = m.act && T2[m.act.i], has = k => m.cards[0].includes(k), money = m.coins[0];
  if (m.phase === 'over') return `<div class="m2res ${m.result.win ? 'win' : ''}"><div class="big2">${m.result.win ? '🏆 Bạn thắng!' : '😿 ' + esc(castName(m.opp)) + ' thắng'}</div><div>${m.result.a} : ${m.result.b}</div><div class="row mt6"><button class="btn pri" data-a="gNew" data-g="mono">Ván mới</button><button class="btn" data-a="gHub">Về sảnh</button></div></div>`;
  if (m.phase === 'roll') return `<button class="btn pri big" data-a="m2Roll">🎲 Tung xúc xắc</button>${has('step') ? `<div class="stepsel"><span class="small">🐾 Bước mèo:</span>${[1, 2, 3, 4, 5, 6].map(n => `<button class="btn sm" data-a="m2Step" data-n="${n}">${n}</button>`).join('')}</div>` : ''}`;
  if (m.phase === 'trap') return `<p>🦊 Bạn đang bị nhốt trong Hang Hắc Hồ.</p><button class="btn pri" data-a="m2Trap">Trả lời để thoát</button>`;
  if (m.phase === 'cat' || m.phase === 'moving') return `<p class="muted">${m.turn ? esc(castName(m.opp)) + ' đang đi…' : '…'}</p>`;
  if (m.phase === 'act' && t) {
    if (m.act.t === 'buy') return `<p><b class="zh">${t.z}</b> ${t.v} chưa có chủ · giá ${COIN}${t.price} · tiền trọ ${Math.round(t.price * RENT_K[0])}</p><div class="row wrap"><button class="btn pri" data-a="m2Buy" ${money >= t.price ? '' : 'disabled'}>Trả lời để mua</button><button class="btn" data-a="m2Skip">Bỏ qua</button></div>${money < t.price ? '<p class="small muted">Không đủ tiền.</p>' : ''}`;
    if (m.act.t === 'up') return `<p>Đất nhà ở <b class="zh">${t.z}</b>. Mở chi nhánh ☕ thứ ${m.lvl[m.act.i] + 1}: ${COIN}${upCost(m.act.i)} · tiền trọ ${m2Rent(m.act.i)} → ${Math.round(t.price * RENT_K[m.lvl[m.act.i] + 1]) * (m2Full(0, t.r) ? 2 : 1)}</p><div class="row wrap"><button class="btn pri" data-a="m2Up" ${money >= upCost(m.act.i) ? '' : 'disabled'}>Trả lời để xây</button><button class="btn" data-a="m2Skip">Bỏ qua</button></div>`;
    if (m.act.t === 'rent') return `<p><b class="zh">${t.z}</b> là đất của ${esc(castName(m.opp))}. Tiền trọ: <b>${m2Rent(m.act.i)}</b>${m2Full(1, t.r) ? ' (👑 ×2)' : ''}.</p><div class="row wrap"><button class="btn pri" data-a="m2Rent">Trả lời để giảm 50%</button>${has('shield') ? '<button class="btn" data-a="m2Shield">🛡️ Dùng 护身符</button>' : ''}${has('buy') ? `<button class="btn" data-a="m2Take" ${money >= Math.round(t.price * 1.5) + m2Rent(m.act.i) ? '' : 'disabled'}>💰 Thu mua (${Math.round(t.price * 1.5)})</button>` : ''}</div>`;
  }
  return '<p class="muted">Trả lời câu hỏi…</p>';
}
function vMono() {
  let m = M2(); if (!m || m.v !== 2) m = G.m = { v: 2, phase: 'pick', fx: [], log: [] };
  if (m.phase === 'pick') return m2Pick();
  const pl = p => { const z = p ? m.opp : m.me; return `<div class="pl2 ${m.turn === p && m.phase !== 'over' ? 'turn' : ''} p${p}">${avatar(z, 'md')}<div class="grow"><b data-noi18n>${esc(castName(z))}</b>${p ? ` <span class="chip">${OPP2[m.opp].lv}</span>` : ''}<div class="money">${COIN} <b>${m.coins[p]}</b> <span class="muted small">· tài sản ${m2Worth(p)}</span></div><div class="cards2">${m.cards[p].map(k => `<span class="c2" title="${esc(CARDS2[k][2] + ': ' + CARDS2[k][3])}">${CARDS2[k][0]}</span>`).join('') || '<span class="muted small">chưa có thẻ</span>'}${!p && m.combo[0] >= 2 ? `<span class="combo">🔥${m.combo[0]}</span>` : ''}${m.trap[p] ? '<span class="chip st-difficult">🦊 bị nhốt</span>' : ''}</div></div></div>`; };
  const prog = Math.min(m.round, m.maxRound);
  const center = `<div class="c2box"><div class="row between"><span class="brushfont ttl2">大富翁</span><span class="small muted">Vòng ${prog}/${m.maxRound}</span></div><div class="rbar"><i style="width:${pct(prog, m.maxRound)}%"></i></div>
   <div class="pls2">${pl(0)}${pl(1)}</div>
   <div class="act2">${cubeHTML(m)}<div class="grow">${m2Actions(m)}</div></div>
   ${m.ev ? `<div class="evc"><span class="ei">${m.ev.ic}</span><div><b>${esc(m.ev.t)}</b><div class="small">${esc(m.ev.d)}${m.ev.x ? ` <b>${esc(m.ev.x)}</b>` : ''}</div></div></div>` : ''}
   <div class="glog2">${m.log.slice(0, 4).map((l, i) => `<div style="opacity:${1 - i * .2}">${esc(l)}</div>`).join('')}</div></div>`;
  const toks = [0, 1].map(p => { const [x, y] = tokXY(m, p); return `<div class="tk2 p${p}" id="tk${p}" style="left:${x};top:${y}">${avatar(p ? m.opp : m.me, 'tok')}</div>`; }).join('');
  const fx = m.fx.map(f => { const [r, c] = XY2(f.i); return `<span class="fx2 ${f.bad ? 'bad' : ''}" style="left:${(c + .5) / 7 * 100}%;top:${(r + .3) / 7 * 100}%">${esc(f.t)}</span>`; }).join('');
  const q = G.q ? `<div class="qov">${gQHTML()}</div>` : '';
  return `<div class="board2">${T2.map((t, i) => m2Tile(t, i, m)).join('')}<div class="c2logo"><span class="brushfont">大富翁</span><small>Vòng ${prog}/${m.maxRound}</small>${cubeHTML(m).replace('class="cube"', 'class="cube mcube"')}</div>${center}<div class="ring">${toks}${fx}</div>${q}</div>
  <details class="card mt m2help"><summary><b>Luật chơi</b></summary>${RULES2}</details>`;
}
Object.assign(A, {
  m2Me: d => { SETUP2.me = d.z; }, m2Opp: d => { SETUP2.opp = d.z; }, m2Rounds: d => { SETUP2.rounds = +d.n; },
  m2Go: () => { m2Start(); return false; },
  m2Roll: () => { const m = M2(); if (m.phase === 'roll') m2Roll(0); return false; },
  m2Step: d => { const m = M2(), k = m.cards[0].indexOf('step'); if (m.phase !== 'roll' || k < 0) return false; m.cards[0].splice(k, 1); m2Roll(0, +d.n); return false; },
  m2Trap: () => { const m = M2(); m.phase = 'ask'; gRender(); m2Ask(ok => { m.trap[0] = 0; if (ok) { m2Log('Bạn thoát khỏi Hang Hắc Hồ!'); m.phase = 'roll'; gRender(); } else { m2Log('🦊 Chưa thoát được, mất lượt này.'); m2End(0); } }); return false; },
  m2Skip: () => { m2Log('Bạn bỏ qua.'); m2End(0); return false; },
  m2Buy: () => { const m = M2(), i = m.act.i, t = T2[i]; m.phase = 'ask'; gRender(); m2Ask(ok => { if (ok && m.coins[0] >= t.price) { m.coins[0] -= t.price; m.own[i] = 0; m2Fx(0, '-' + t.price, true); m2Log(`🏙️ Bạn mua ${t.z} ${t.v}!`); if (m2Full(0, t.r)) { m2Log(`👑 Bạn chiếm trọn vùng ${REG2[t.r].zh}: tiền trọ ×2!`); const st = S.gstat.mono2 = S.gstat.mono2 || {}; st.region = (st.region || 0) + 1; } } else m2Log(`Chưa mua được ${t.z}.`); m2End(0); }); return false; },
  m2Up: () => { const m = M2(), i = m.act.i, t = T2[i]; m.phase = 'ask'; gRender(); m2Ask(ok => { if (ok && m.coins[0] >= upCost(i)) { m.coins[0] -= upCost(i); m.lvl[i]++; m2Fx(0, '☕+1'); m2Log(`☕ Mở chi nhánh thứ ${m.lvl[i]} ở ${t.z}!`); } else m2Log('Chưa xây được chi nhánh.'); m2End(0); }); return false; },
  m2Rent: () => { const m = M2(), i = m.act.i, r = m2Rent(i); m.phase = 'ask'; gRender(); m2Ask(ok => { const n = ok ? Math.ceil(r / 2) : r; m2Pay(0, n); m2Log(`Bạn trả ${n} tiền trọ${ok ? ' (giảm 50%)' : ''}.`); m2End(0); }); return false; },
  m2Shield: () => { const m = M2(); m.cards[0].splice(m.cards[0].indexOf('shield'), 1); m2Log('🛡️ Bạn dùng 护身符: không phải trả tiền trọ.'); m2End(0); return false; },
  m2Take: () => { const m = M2(), i = m.act.i, t = T2[i], cost = Math.round(t.price * 1.5); m.phase = 'ask'; gRender(); m2Ask(ok => { if (ok) { m.cards[0].splice(m.cards[0].indexOf('buy'), 1); m.coins[0] -= cost; m.coins[1] += cost; m.own[i] = 0; m2Log(`💰 Bạn thu mua ${t.z} với giá ${cost}!`); if (m2Full(0, t.r)) { m2Log(`👑 Trọn vùng ${REG2[t.r].zh}!`); const st = S.gstat.mono2 = S.gstat.mono2 || {}; st.region = (st.region || 0) + 1; } m2End(0); } else { const r = m2Rent(i); m2Pay(0, r); m2Log(`Thu mua thất bại, trả ${r} tiền trọ.`); m2End(0); } }); return false; }
});
const _vHub2 = vHub; vHub = () => _vHub2().replace('Tung xúc xắc đi quanh 16 thành phố Trung Quốc. Trả lời đúng để mua đất, thu tiền trọ của Tiểu Quất.', 'Chọn nhân vật, đấu với Tiểu Quất hoặc Ông Hắc. Mua đất, mở chuỗi cà phê mèo, gom trọn vùng, dùng thẻ phép.');

/* ---------- Huy hiệu có bậc ---------- */
const TIER = [['Đồng', '#e0a06a', '#b06a3a'], ['Bạc', '#dfe6f0', '#8f9db3'], ['Vàng', '#ffd95a', '#d79a12']];
const userMsgs = () => Object.values(S.cchat || {}).reduce((s, h) => s + h.filter(x => x.role === 'user').length, 0);
const BFAM = [
  ['ans', '学', 'Chăm học', 'câu trả lời đúng', () => S.attempts.filter(a => a.ok).length, [10, 100, 500], 'Học tập', '#f0659f'],
  ['str', '恒', 'Bền bỉ', 'ngày học liên tiếp', () => streak(), [3, 7, 30], 'Học tập', '#ff9f4a'],
  ['day', '日', 'Ngày ngày tiến bộ', 'ngày có học', () => Object.keys(S.days).length, [5, 20, 60], 'Học tập', '#7aa2f0'],
  ['wd', '词', 'Kho từ', 'từ đã học', () => VOCAB.filter(v => S.srs[v.id]).length, [30, 150, 500], 'Học tập', '#4fbf8f'],
  ['wr', '书', 'Thư pháp', 'từ đã luyện viết', () => Object.keys(S.wwords || {}).length, [10, 50, 150], 'Học tập', '#8f7ae6'],
  ['lv', '级', 'Thăng cấp', 'cấp', () => lvOf(S.xp), [3, 6, 10], 'Học tập', '#e2498a'],
  ['an', '影', 'Mọt phim', 'tập hoạt hình đã xem hết', () => Object.keys(S.animSeen || {}).length, [3, 15, 48], 'Phim & trò chuyện', '#ff7a8a'],
  ['ch', '聊', 'Bạn của mèo', 'tin nhắn với nhân vật', userMsgs, [5, 30, 100], 'Phim & trò chuyện', '#5fb79a'],
  ['mn', '富', 'Đại phú ông', 'ván cờ tỷ phú thắng', () => (S.gstat.mono || {}).win || 0, [1, 5, 15], 'Trò chơi', '#f5c33b'],
  ['pk', '球', 'Vua sút', 'quả vào trong một loạt', () => (S.gstat.pen || {}).best || 0, [3, 4, 5], 'Trò chơi', '#4a8fe0'],
  ['vb', '排', 'Bãi biển', 'trận bóng chuyền thắng', () => (S.gstat.volley || {}).win || 0, [1, 5, 15], 'Trò chơi', '#ffb347'],
  ['fx', '狐', 'Khắc tinh Hắc Hồ', 'lần thắng Ông Hắc', () => (S.gstat.mono2 || {}).fox || 0, [1, 3, 10], 'Trò chơi', '#3a2f45'],
  ['rg', '霸', 'Bá chủ một vùng', 'lần chiếm trọn vùng', () => (S.gstat.mono2 || {}).region || 0, [1, 5, 15], 'Trò chơi', '#b07fd6'],
  ['cb', '连', 'Combo mèo', 'câu đúng liền trong cờ tỷ phú', () => (S.gstat.mono2 || {}).combo || 0, [3, 6, 10], 'Trò chơi', '#ff5a6e']];
BADGES.length = 0; BFAM.forEach(f => f[5].forEach((g, k) => BADGES.push([f[0] + (k + 1), f[1], f[2] + ' · ' + TIER[k][0], `${g} ${f[3]}`, () => f[4]() >= g, f, k])));
(function migrate() { const map = { first: 'ans1', streak3: 'str1', words50: 'wd1', write10: 'wr1', mono: 'mn1', pen5: 'pk3', volley: 'vb1', lv5: 'lv2' }; let ch = 0; Object.keys(S.badges).forEach(k => { if (map[k]) { S.badges[map[k]] = S.badges[map[k]] || S.badges[k]; delete S.badges[k]; ch = 1; } else if (!BADGES.some(b => b[0] === k)) { delete S.badges[k]; ch = 1; } }); if (ch) save(); })();
function medal(f, k, got, sz) {
  const [n, a, b] = TIER[Math.max(0, k)], id = 'md' + f[0] + k + (got ? 'g' : 'l');
  return `<svg class="medal ${got ? 'got' : 'lock'}" viewBox="0 0 64 72" width="${sz || 58}" aria-hidden="true"><defs><radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient></defs>
  <path d="M18 40L10 68L20 63L26 71L32 46Z" fill="${f[7]}" stroke="${KO}" stroke-width="1.6" stroke-linejoin="round"/><path d="M46 40L54 68L44 63L38 71L32 46Z" fill="${f[7]}" stroke="${KO}" stroke-width="1.6" stroke-linejoin="round" opacity=".85"/>
  <circle cx="32" cy="30" r="24" fill="url(#${id})" stroke="${KO}" stroke-width="2"/><circle cx="32" cy="30" r="18.5" fill="none" stroke="#fff" stroke-width="1.4" stroke-dasharray="2 3" opacity=".8"/>
  <text x="32" y="38.5" text-anchor="middle" font-size="22" font-family="'Ma Shan Zheng','ZCOOL KuaiLe',serif" fill="${KO}">${f[1]}</text>
  ${[...Array(k + 1)].map((_, j) => `<path transform="translate(${32 + (j - k / 2) * 9} 8) scale(.42)" d="M0-9l2.6 5.6 6 .7-4.5 4.1 1.2 6L0 4.4-5.3 7.4l1.2-6L-8.6-2.7l6-.7z" fill="#fff6a8" stroke="${KO}" stroke-width="2.4"/>`).join('')}</svg>`;
}
function famState(f) { const v = f[4](), k = f[5].filter((g, j) => S.badges[f[0] + (j + 1)]).length; return { v, k, next: f[5][k] }; }
function badgesHTML() {
  const groups = [...new Set(BFAM.map(f => f[6]))], total = BADGES.length, got = BADGES.filter(b => S.badges[b[0]]).length;
  return `<div class="bwall"><div class="row between"><span class="small muted">${got}/${total} huy hiệu · ${BFAM.filter(f => S.badges[f[0] + '3']).length} bộ vàng</span><div class="bsum">${TIER.map((t, k) => `<span class="bt" style="--a:${t[1]};--b:${t[2]}">${BADGES.filter(b => b[6] === k && S.badges[b[0]]).length}</span>`).join('')}</div></div>
  ${groups.map(g => `<div class="bgroup"><div class="eyebrow">${g}</div><div class="bgrid">${BFAM.filter(f => f[6] === g).map(f => { const s = famState(f), done = s.k >= 3;
    return `<div class="bfam ${s.k ? 'got' : ''} ${done ? 'gold' : ''}" title="${esc(f[2])}">${medal(f, Math.max(0, s.k - 1), s.k > 0)}<div class="bi"><b>${esc(f[2])}</b><div class="tiers">${[0, 1, 2].map(j => `<span class="${j < s.k ? 'on' : ''}" style="--a:${TIER[j][1]}"></span>`).join('')}</div>
     ${done ? `<div class="small muted">Hoàn thành · ${f[5][2]} ${esc(f[3])}</div>` : `<div class="bbar"><i style="width:${pct(Math.min(s.v, s.next), s.next)}%;background:${f[7]}"></i></div><div class="small muted">${Math.min(s.v, s.next)}/${s.next} ${esc(f[3])} → ${TIER[s.k][0]}</div>`}</div></div>`; }).join('')}</div></div>`).join('')}</div>`;
}
const BQ = [];
function checkBadges() { BADGES.forEach(b => { if (!S.badges[b[0]] && b[4]()) { S.badges[b[0]] = now(); BQ.push(b); } }); if (BQ.length && !$('#bpop')) bPop(); }
function bPop() { const b = BQ.shift(); if (!b) return; const more = BQ.splice(0); const f = b[5], k = b[6], el = document.createElement('div'); el.id = 'bpop'; el.className = 'bpop';
  el.innerHTML = `<div class="bpbox"><div class="conf">${Array.from({ length: 22 }, (_, i) => `<i style="left:${(i * 47) % 100}%;animation-delay:${(i % 7) * .12}s;background:${['#ff8fb8', '#ffd54a', '#7cc6ff', '#7cd8a8'][i % 4]}"></i>`).join('')}</div><div class="eyebrow">Huy hiệu mới!</div><div class="bpm">${medal(f, k, true, 120)}</div><h2>${esc(f[2])}</h2><div class="chip" style="background:${TIER[k][1]}">${TIER[k][0]}</div><p class="muted">${f[5][k]} ${esc(f[3])}</p>${more.length ? `<div class="bmore">${more.map(x => `<span title="${esc(x[5][2] + ' · ' + TIER[x[6]][0])}">${medal(x[5], x[6], true, 34)}</span>`).join('')}</div><p class="small">+${more.length} huy hiệu khác</p>` : ''}<div class="speech small">${catSVG('happy', 'bcat')}<span><b>Tiểu Quất:</b> Giỏi lắm, meo!</span></div><button class="btn pri" data-a="bClose">Tuyệt!</button></div>`;
  if (route === 'tro-choi' && G.mode !== 'hub') { el.classList.add('mini'); setTimeout(() => { if (el.isConnected) A.bClose(); }, 3800); }
  document.body.appendChild(el); }
A.bClose = () => { const el = $('#bpop'); if (el) el.remove(); if (BQ.length) setTimeout(bPop, 150); };
function paintLv() { const el = $('#lv'); if (!el) return; const l = lvOf(S.xp), base = lvNext(l - 1), nx = lvNext(l), got = BADGES.filter(b => S.badges[b[0]]).length;
  el.innerHTML = `<div class="row between"><b>Cấp ${l}</b><span>${COIN} ${S.coins}</span></div><div class="bar"><i style="width:${pct(S.xp - base, nx - base)}%"></i></div><div class="muted small">${S.xp} / ${nx} XP · ${got}/${BADGES.length} huy hiệu</div>`; }
/* ghi nhận tập hoạt hình đã xem hết */
const _paintSt = paintStage; paintStage = function () { _paintSt(); const T = STG.tid && TEXTS[STG.tid]; if (T && STG.i >= T.L.length - 1 && STG.i >= 0 && !(S.animSeen || {})[STG.tid]) { S.animSeen = S.animSeen || {}; S.animSeen[STG.tid] = now(); save(); checkBadges(); } };
const _ccS = ccSend; ccSend = async function (t) { await _ccS(t); checkBadges(); };

/* bản dịch cho chuỗi mới */
[['Cờ tỷ phú Mèo tiên', 'Fairy Cat Tycoon', 'میلیاردر گربهٔ جاودانه'], ['1 · Chọn nhân vật của bạn', '1 · Choose your character', '۱ · شخصیت خود را انتخاب کن'], ['2 · Chọn đối thủ', '2 · Choose your opponent', '۲ · حریف را انتخاب کن'], ['3 · Số vòng', '3 · Rounds', '۳ · تعداد دور'], ['Bắt đầu ván', 'Start game', 'شروع بازی'], ['🎲 Tung xúc xắc', '🎲 Roll the dice', '🎲 انداختن تاس'], ['Trả lời để mua', 'Answer to buy', 'پاسخ بده تا بخری'], ['Trả lời để xây', 'Answer to build', 'پاسخ بده تا بسازی'], ['Trả lời để giảm 50%', 'Answer for 50% off', 'پاسخ بده و ۵۰٪ کمتر بپرداز'], ['Trả lời để thoát', 'Answer to escape', 'پاسخ بده تا فرار کنی'], ['Bỏ qua', 'Skip', 'رد کردن'], ['Ván mới', 'New game', 'بازی تازه'], ['Về sảnh', 'Back to lobby', 'بازگشت به سالن'], ['Luật chơi', 'Rules', 'قوانین'], ['Huy hiệu mới!', 'New badge!', 'نشان تازه!'], ['Tuyệt!', 'Awesome!', 'عالی!'], ['Dễ', 'Easy', 'آسان'], ['Khó', 'Hard', 'سخت'], ['chưa có thẻ', 'no cards', 'بدون کارت'], ['Đồng', 'Bronze', 'برنز'], ['Bạc', 'Silver', 'نقره'], ['Vàng', 'Gold', 'طلا'], ['Học tập', 'Learning', 'یادگیری'], ['Phim & trò chuyện', 'Series & chat', 'مجموعه و گفتگو'], ['Chăm học', 'Diligent', 'کوشا'], ['Ngày ngày tiến bộ', 'Daily progress', 'پیشرفت روزانه'], ['Thăng cấp', 'Level up', 'ارتقای سطح'], ['Mọt phim', 'Binge-watcher', 'فیلم‌باز'], ['Bạn của mèo', "Cat's friend", 'دوست گربه'], ['Khắc tinh Hắc Hồ', 'Black Fox Bane', 'حریف روباه سیاه'], ['Bá chủ một vùng', 'Regional ruler', 'فرمانروای منطقه'], ['Combo mèo', 'Cat combo', 'کمبوی گربه'], ['Giỏi lắm, meo!', 'Well done, meow!', 'آفرین، میو!']].forEach(([v, e, f]) => TRM.set(v, [e, f]));
render();
