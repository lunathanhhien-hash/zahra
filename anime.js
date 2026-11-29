/* Sân khấu hoạt hình v17 — nhân vật anime toàn thân (đầu, thân, tay, chân), cử động theo lời thoại.
   Ghi đè stageHTML/paintStage của i18n.js; dùng lại dữ liệu CAST, kiểu tóc và phụ kiện của avatar. */
const O2 = `stroke="${KO}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"`;
const FEM = ['long', 'wavy', 'bob', 'bun', 'pig'];
const lightHex = h => { const m = /^#?([0-9a-f]{6})$/i.exec(h || ''); if (!m) return 0; const n = parseInt(m[1], 16); return ((n >> 16) * .3 + ((n >> 8) & 255) * .59 + (n & 255) * .11) / 255; };
const limb = (d, col, w = 9.5) => `<path d="${d}" stroke="${KO}" stroke-width="${w + 3.4}" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;

function eye2(cx, cy, col, s) {
  return `<g class="eye"><ellipse cx="${cx}" cy="${cy}" rx="3.7" ry="4.5" fill="#fff"/>
<g class="iris"><ellipse cx="${cx}" cy="${cy + .5}" rx="3" ry="3.9" fill="${col}"/><ellipse cx="${cx}" cy="${cy - 1.7}" rx="3" ry="1.7" fill="#000" opacity=".25"/><ellipse cx="${cx}" cy="${cy + .9}" rx="1.5" ry="2.1" fill="#1d1420"/><ellipse cx="${cx}" cy="${cy + 2.8}" rx="2" ry=".9" fill="#fff" opacity=".4"/><circle cx="${cx - 1.1}" cy="${cy - 1.4}" r="1.25" fill="#fff"/><circle cx="${cx + 1.2}" cy="${cy + 1.7}" r=".55" fill="#fff"/></g>
<path d="M${cx - 4.3 * s} ${cy - 2.2} Q${cx - .4 * s} ${cy - 6.4} ${cx + 4.2 * s} ${cy - 3.1} L${cx + 5 * s} ${cy - 4.5}" stroke="#2a1a26" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
<path class="eyh" d="M${cx - 3.4} ${cy + 1} Q${cx} ${cy - 3.6} ${cx + 3.4} ${cy + 1}" stroke="#2a1a26" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
}
function mouths(cx, m, sc = 1) {
  const p = (x, y) => `${cx + (x - 32) * sc} ${m + (y) * sc}`;
  return `<path class="mo-c" d="M${p(29.8, 0)} Q${p(32, 1.6)} ${p(34.2, 0)}" stroke="${KO}" stroke-width="1.1" fill="none" stroke-linecap="round"/>
<path class="mo-o" d="M${p(29.5, -.5)} Q${p(32, -1.2)} ${p(34.5, -.5)} Q${p(34.1, 3.8)} ${p(32, 4)} Q${p(29.9, 3.8)} ${p(29.5, -.5)}Z" fill="#a8384f" stroke="${KO}" stroke-width=".9"/>
<ellipse class="mo-s" cx="${cx}" cy="${m + 1.2 * sc}" rx="${1.8 * sc}" ry="${2.5 * sc}" fill="#a8384f" stroke="${KO}" stroke-width=".9"/>
<path class="mo-h" d="M${p(28.6, -.6)} H${cx + 3.4 * sc} Q${p(35.2, 4.2)} ${p(32, 4.4)} Q${p(28.8, 4.2)} ${p(28.6, -.6)}Z" fill="#a8384f" stroke="${KO}" stroke-width=".9"/>`;
}

function figHuman(c, sp) {
  const h = hash(sp), fem = FEM.includes(c.st), ey = c.kid ? 36 : 35, iris = c.eye || ['#5a3628', '#3a2a40', '#6b4a2b'][h % 3], irisL = c.eyeL || iris;
  const brow = lightHex(c.hair) > .7 ? '#8a7a8a' : '#2e2230', acc = c.acc || [], body = new Set(['coat', 'tie', 'necklace']);
  const pants = c.pants || ['#3d3a52', '#4a6aa0', '#5a4a3a', '#2f3b4a', '#6b5b7a'][(h >> 4) % 5], skirt = c.skirt || (c.shirt === '#ffffff' ? '#bcd4ff' : ['#3d3a52', '#c0566e', '#4a6aa0', '#7a5fa8', '#2f6b5d'][(h >> 4) % 5]);
  const shoe = c.shoe || (fem ? ['#c0392b', '#7a4a3a', '#5b3a4a'][h % 3] : '#4a3a3a'), coat = acc.includes('coat') || !!c.robe;
  const HT = `translate(-13.6 -11.9) scale(2.3)`;
  const tail = c.otail ? `<g class="tail" style="transform-origin:70px 172px">${limb('M70 172Q100 180 104 150Q106 132 96 122', c.hair, 10)}<path d="M99 160l-8-3M103 146l-8-1M101 132l-7 2" stroke="#c96a1a" stroke-width="3" stroke-linecap="round"/></g>` : acc.includes('foxears') ? `<g class="tail" style="transform-origin:70px 170px">${limb('M70 170Q100 176 104 146Q106 128 96 118', '#1b1420', 15)}<path d="M96 118Q92 112 98 108Q106 112 102 122Z" fill="#fff" ${O2}/></g>`
    : acc.includes('catears') ? `<g class="tail" style="transform-origin:70px 172px">${limb('M70 172Q98 178 100 150Q101 136 94 128', '#f4f4fa', 9)}</g>` : '';
  const legs = fem
    ? `<g class="lgL" style="transform-origin:52px 170px">${limb('M52 172L50 238', c.skin, 8.5)}<path d="M45.5 222h9l-.4 15h-8.4z" fill="#fff" ${O2} stroke-width="2"/><path d="M43 236h13q4 0 4 5v4H43z" fill="${shoe}" ${O2}/></g>
       <g class="lgR" style="transform-origin:68px 170px">${limb('M68 172L70 238', c.skin, 8.5)}<path d="M65.5 222h9l.3 15h-8.4z" fill="#fff" ${O2} stroke-width="2"/><path d="M64 236h13q4 0 4 5v4H64z" fill="${shoe}" ${O2}/></g>`
    : `<g class="lgL" style="transform-origin:52px 168px"><path d="M44 164L58 164L57 238L46 238Z" fill="${pants}" ${O2}/><path d="M43 236h14q4 0 4 5v4H43z" fill="${shoe}" ${O2}/></g>
       <g class="lgR" style="transform-origin:68px 168px"><path d="M62 164L76 164L74 238L63 238Z" fill="${pants}" ${O2}/><path d="M63 236h14q4 0 4 5v4H63z" fill="${shoe}" ${O2}/></g>`;
  const skirtSVG = fem ? `<path d="M39 160L81 160L91 202Q60 210 29 202Z" fill="${skirt}" ${O2}/><path d="M50 166L46 204M60 166V207M70 166L74 204" stroke="#000" stroke-opacity=".14" stroke-width="2"/>` : '';
  const torsoEnd = coat ? 206 : 170;
  const torso = `<path d="M40 114Q60 105 80 114L${coat ? 88 : 84} ${torsoEnd - 2}Q60 ${torsoEnd + 5} ${coat ? 32 : 36} ${torsoEnd - 2}Z" fill="${c.shirt}" ${O2}/>
<path d="M71 113Q80 115 ${coat ? 88 : 84} ${torsoEnd - 2}Q78 ${torsoEnd + 1} 73 ${torsoEnd + 1}Z" fill="#000" opacity=".09"/>
<path d="M51 110L60 123L69 110" fill="none" ${O2} stroke-width="2.2"/>`
    + (acc.includes('coat') ? `<path d="M60 123V206M53 112L48 150M67 112L72 150" fill="none" ${O2} stroke-width="2"/><rect x="66" y="150" width="11" height="9" rx="2" fill="#dfeaf2" ${O2} stroke-width="1.8"/>` : '')
    + (c.sash ? `<path d="M37 160Q60 166 83 160L84 170Q60 176 36 170Z" fill="${c.sash}" ${O2} stroke-width="2"/>` : '')
    + (c.robe ? `<path d="M34 196Q60 203 86 196" stroke="${c.sash || '#e8c36a'}" stroke-width="4" fill="none"/>` : '')
    + (acc.includes('tie') ? `<path d="M57.5 120h5l-1 4 2.5 18-4 4-4-4 2.5-18z" fill="#c0392b" ${O2} stroke-width="1.6"/>` : '')
    + (acc.includes('necklace') ? `<path d="M50 113Q60 126 70 113" fill="none" stroke="#e8455d" stroke-width="2"/><circle cx="60" cy="122" r="3.2" fill="#e8455d" ${O2} stroke-width="1.4"/>` : '');
  const sleeve = c.shirt, hand = c.skin;
  const armR = `<g class="armR" style="transform-origin:78px 116px"><g class="armRo" style="transform-origin:78px 116px">${limb('M78 116L82 142', sleeve)}
<g class="foreR" style="transform-origin:82px 142px"><g class="foreRo" style="transform-origin:82px 142px">${limb('M82 142L84 162', sleeve)}<circle cx="84.5" cy="167" r="6" fill="${hand}" ${O2} stroke-width="2.4"/></g></g></g></g>`;
  const armL = `<g class="armL" style="transform-origin:42px 116px"><g class="armLo" style="transform-origin:42px 116px">${limb('M42 116L38 142', sleeve)}
<g class="foreL" style="transform-origin:38px 142px"><g class="foreLo" style="transform-origin:38px 142px">${limb('M38 142L36 162', sleeve)}<circle cx="35.5" cy="167" r="6" fill="${hand}" ${O2} stroke-width="2.4"/></g></g></g></g>`;
  const scarf = acc.includes('scarf');
  const headBack = (c.hairLong ? `<g class="headw" style="transform-origin:60px 102px"><path d="M27 66Q18 140 26 200Q40 210 50 196L60 160L70 196Q80 210 94 200Q102 140 93 66Z" fill="${c.hair}" ${O2}/><path d="M36 120Q34 160 38 190M84 120Q86 160 82 190" stroke="#000" stroke-opacity=".12" stroke-width="2.4" fill="none"/></g>` : '') + `<g class="headw" style="transform-origin:60px 102px"><g transform="${HT}">${hairBack(c)}</g></g>`;
  const head = `<g class="headw" style="transform-origin:60px 102px"><g transform="${HT}">
${scarf ? accSVG(c, 'scarf') : ''}<ellipse cx="16.8" cy="36" rx="2.4" ry="3.4" fill="${c.skin}" ${SO}/><ellipse cx="47.2" cy="36" rx="2.4" ry="3.4" fill="${c.skin}" ${SO}/>
<path d="M17 30Q16.5 42 25 47Q29 50 32 50Q35 50 39 47Q47.5 42 47 30Q47 16 32 16Q17 16 17 30Z" fill="${c.skin}" ${SO}/>
<path d="M38 47.5Q45 43 46.6 33" stroke="#000" stroke-opacity=".08" stroke-width="2.4" fill="none"/>
${scarf ? '' : hairFront(c) + (c.st === 'bald' ? '' : `<path d="M22 21.5Q27 17.6 33 18" stroke="#fff" stroke-opacity=".45" stroke-width="1.5" fill="none" stroke-linecap="round"/>`)}
<g class="facef"><path class="brL" d="M22.3 ${ey - 6.6}Q25.4 ${ey - 8.1} 28.6 ${ey - 6.8}" stroke="${brow}" stroke-width="1.2" fill="none" stroke-linecap="round"/><path class="brR" d="M35.4 ${ey - 6.8}Q38.6 ${ey - 8.1} 41.7 ${ey - 6.6}" stroke="${brow}" stroke-width="1.2" fill="none" stroke-linecap="round"/>
${eye2(26, ey, irisL, -1)}${eye2(38, ey, iris, 1)}
<path d="M32.3 ${ey + 4}l-.7 1.3" stroke="#c98a78" stroke-width=".9" stroke-linecap="round"/>
<g class="blush"><ellipse cx="21.6" cy="${ey + 5.2}" rx="3" ry="1.5" fill="#ff8fab" opacity=".42"/><ellipse cx="42.4" cy="${ey + 5.2}" rx="3" ry="1.5" fill="#ff8fab" opacity=".42"/></g>
${mouths(32, ey + 8.6)}</g>
${acc.filter(a => a !== 'scarf' && !body.has(a.split(':')[0])).map(a => accSVG(c, a)).join('')}</g></g>`;
  return `<svg class="fig" viewBox="0 0 120 256" aria-hidden="true"><ellipse cx="60" cy="249" rx="34" ry="5" fill="#000" opacity=".16"/><g class="figw">${tail}${headBack}${legs}${skirtSVG}
<rect x="55" y="96" width="10" height="16" fill="${c.skin}" ${O2}/>${torso}${armL}${armR}${head}</g></svg>`;
}

function figPet(c) {
  const fox = !!c.fox, cat = !!c.cat, [fur, dark] = fox ? ['#2b2230', '#1b1420'] : cat ? ['#f5a54a', '#d9782a'] : c.cat2, belly = fox ? '#f7f1ea' : cat ? '#fff1dc' : '#f4ede6', iris = fox ? '#ffcc33' : cat ? '#3bb27a' : '#c98a2a';
  const ear = fox ? `<path d="M30 46L26 12L50 34Z" fill="${fur}" ${O2}/><path d="M90 46L94 12L70 34Z" fill="${fur}" ${O2}/><path d="M32 38L30 20L43 33Z" fill="#ff9aa8"/><path d="M88 38L90 20L77 33Z" fill="#ff9aa8"/>`
    : `<path d="M30 48L30 20L52 36Z" fill="${fur}" ${O2}/><path d="M90 48L90 20L68 36Z" fill="${fur}" ${O2}/><path d="M33 42L33 27L45 36Z" fill="#ffb3c4"/><path d="M87 42L87 27L75 36Z" fill="#ffb3c4"/>`;
  const E = (x, y) => `<g transform="translate(${x * -0.5} ${y * -0.5}) scale(1.5)">${eye2(x, y, iris, x < 60 ? -1 : 1)}</g>`;
  const tail = `<g class="tail" style="transform-origin:86px 118px">${fox ? limb('M84 120Q114 118 112 88Q110 70 98 64', fur, 16) + `<path d="M98 64Q92 58 99 54Q108 58 105 68Z" fill="#fff" ${O2}/>` : limb('M84 120Q110 114 106 88Q104 74 96 70', fur, 9.5)}</g>`;
  return `<svg class="fig" viewBox="0 0 120 140" aria-hidden="true"><ellipse cx="60" cy="136" rx="34" ry="4" fill="#000" opacity=".16"/><g class="figw">${tail}
<ellipse cx="60" cy="104" rx="30" ry="29" fill="${fur}" ${O2}/><ellipse cx="60" cy="110" rx="16" ry="19" fill="${belly}"/>
<ellipse cx="38" cy="130" rx="11" ry="6" fill="${fur}" ${O2}/><ellipse cx="82" cy="130" rx="11" ry="6" fill="${fur}" ${O2}/>
<g class="armL" style="transform-origin:50px 96px"><path d="M45 96h10v32q0 5-5 5t-5-5z" fill="${fur}" ${O2}/><path d="M48 131v-3M52 131v-3" stroke="${KO}" stroke-width="1.3"/></g>
<g class="armR" style="transform-origin:70px 96px"><path d="M65 96h10v32q0 5-5 5t-5-5z" fill="${fur}" ${O2}/><path d="M68 131v-3M72 131v-3" stroke="${KO}" stroke-width="1.3"/></g>
${cat ? `<path d="M40 80Q60 92 80 80" stroke="#e8455d" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="60" cy="88" r="4.5" fill="#ffd54a" ${O2} stroke-width="1.8"/>` : ''}
<g class="headw" style="transform-origin:60px 80px">${ear}<ellipse cx="60" cy="56" rx="34" ry="28" fill="${fur}" ${O2}/>
${fox ? `<path d="M38 64Q60 92 82 64Q60 74 38 64Z" fill="${belly}"/>` : `<path d="M52 30l3 8M60 28v9M68 30l-3 8" stroke="${dark}" stroke-width="3" stroke-linecap="round"/><ellipse cx="60" cy="70" rx="14" ry="9" fill="${belly}"/>`}
${cat ? `<g transform="translate(34 34) rotate(-20)"><path d="M0 0l-10-7v14zM0 0l10-7v14z" fill="#ff7aa8" ${O2} stroke-width="1.8"/><circle r="3" fill="#ff7aa8" ${O2} stroke-width="1.4"/></g>` : ''}<g class="facef">${E(46, 56)}${E(74, 56)}<path d="M57.5 64.5h5l-2.5 3z" fill="#ff8fab" ${O2} stroke-width="1.2"/>
<g class="blush"><ellipse cx="38" cy="66" rx="5" ry="2.4" fill="#ff8fab" opacity=".45"/><ellipse cx="82" cy="66" rx="5" ry="2.4" fill="#ff8fab" opacity=".45"/></g>
${mouths(60, 69.5, 1.9)}<path d="M30 64h-12M30 68l-11 4M90 64h12M90 68l11 4" stroke="${KO}" stroke-width="1.2" stroke-linecap="round"/></g></g></g></svg>`;
}
const isPet = c => !!(c.cat || c.cat2 || c.fox);
const figOf = sp => { const c = castOf(sp); return isPet(c) ? figPet(c) : figHuman(c, sp); };

/* Tư thế theo câu thoại: [tư thế, nét mặt, dấu cảm xúc] */
function poseOf(l) {
  const z = l.zh || '', end = z.replace(/[」"”）)]+$/, '');
  if (/哈哈|嘻嘻|呵呵|嘿嘿/.test(z)) return ['laugh', 'happy', '♪'];
  if (/对不起|不好意思|抱歉/.test(z)) return ['bow', 'sad', 'drop'];
  if (/谢谢|多谢/.test(z)) return ['bow', 'happy', ''];
  if (/^(你好|您好|大家好|再见|欢迎|拜拜|早上好|晚上好|喂)/.test(z)) return ['wave', 'happy', ''];
  if (/[！!]/.test(z) && /^(啊|哇|什么|天哪|真的|不会吧|糟糕|快)|啊[！!]|吗[！!]/.test(z)) return ['shock', 'shock', '!'];
  if (/喜欢|爱/.test(z) && !/[？?]/.test(end)) return ['love', 'happy', '♥'];
  if (/[？?]$/.test(end) || /吗[。．]?$/.test(end)) return ['ask', '', '?'];
  if (/[！!]$/.test(end)) return ['cheer', 'happy', '✦'];
  if (/…|\.\.\.|嗯/.test(z)) return ['shy', 'sad', 'drop'];
  if (/^(这|那|看)|这儿|那儿|这里|那里|在这/.test(z)) return ['point', '', ''];
  return ['talk', '', ''];
}
/* [tay hướng về người nghe: vai, khuỷu, kiểu lắc] , [tay kia: vai, khuỷu] */
const POSES = {
  rest: [[-6, 4, ''], [6, -4]], talk: [[-45, -45, 'gest'], [8, -6]], wave: [[-150, 0, 'wave'], [8, -6]], point: [[-84, -4, ''], [8, -6]],
  ask: [[19, 147, ''], [8, -6]], cheer: [[-155, -10, ''], [155, 10]], shock: [[-62, -34, ''], [62, 34]], laugh: [[24, 100, ''], [-24, -100]],
  bow: [[14, 30, ''], [-14, -30]], love: [[30, 122, ''], [-30, -122]], shy: [[-160, -118, ''], [8, -6]]
};
const STG2 = { seen: new Set(), mt: 0 };
const xposA = (i, n) => n === 1 ? 50 : n === 2 ? 32 + i * 36 : n > 6 ? 8 + i * (84 / (n - 1)) : 14 + i * (72 / (n - 1));

function ctlHTML(T) {
  return `<button class="btn sm" data-a="animStep" data-k="-1" aria-label="Câu trước">⏮</button>${STG.play ? `<button class="btn pri" data-a="animPause">⏸ Tạm dừng</button>` : STG.i >= T.L.length - 1 && STG.i >= 0 ? `<button class="btn pri" data-a="animReplay">⟲ Xem lại</button>` : `<button class="btn pri" data-a="animPlay">▶ Phát</button>`}<button class="btn sm" data-a="animStep" data-k="1" aria-label="Câu sau">⏭</button>
   <span class="stg-prog">${Math.max(0, STG.i + 1)}/${T.L.length}</span>
   <button class="btn sm ${STG.py ? 'on' : ''}" data-a="animTg" data-k="py">Pinyin</button><button class="btn sm ${STG.tr ? 'on' : ''}" data-a="animTg" data-k="tr">Bản dịch</button>${canSpeak() ? `<button class="btn sm ${STG.sound ? 'on' : ''}" data-a="animTg" data-k="sound">${STG.sound ? 'Có tiếng' : 'Tắt tiếng'}</button>` : ''}`;
}
function stageHTML() {
  const T = TEXTS[STG.tid]; if (!T) return '';
  const sps = [...new Set(T.L.map(l => l.sp))].slice(0, 8), n = sps.length;
  const ttl = T.ai ? (T.scene || '').split(' — ')[0] : (LESSONS[T.lesson].zh + ' · 课文 ' + T.n), wx = weatherOf(T.scene);
  return `<div class="stg-box" role="dialog" aria-label="Hoạt hình"><div class="stg-top"><b class="stg-ttl">${esc(ttl)}</b><button class="btn sm" data-a="animClose" aria-label="Đóng">✕</button></div>
  <div class="stg-view av2"><div class="stg-world"><div class="bgs"></div>
   ${sps.map((sp, i) => { const c = castOf(sp); return `<div class="a2 ${isPet(c) ? 'pet' : ''} ${c.kid ? 'kid' : ''}" data-sp="${esc(sp)}" data-i="${i}" style="left:-20%;--bd:${(i * 1.3) % 4}s"><div class="a2-in">${figOf(sp)}</div><span class="a2-mark"></span><span class="tag" data-noi18n>${esc(castName(sp))}</span></div>`; }).join('')}
   <div class="props"></div></div><div class="fx-burst"></div>${wx ? `<div class="wx wx-${wx}">${Array.from({ length: 24 }, (_, i) => `<i style="left:${(i * 41) % 100}%;animation-delay:${(i * .37) % 4}s;animation-duration:${3 + (i % 5)}s"></i>`).join('')}</div>` : ''}
   <div class="bb-slot"></div></div>
  <div class="stg-sub"></div><div class="stg-ctl"></div></div>`;
}
function setArms(a, pose, dir, pet) {
  const [[ta, tf, osc], [oa, of]] = POSES[pose] || POSES.rest, k = pet ? .55 : 1;
  const R = dir >= 0 ? [ta, tf] : [-oa, -of], L = dir >= 0 ? [oa, of] : [-ta, -tf];
  a.style.setProperty('--aR', R[0] * k + 'deg'); a.style.setProperty('--fR', R[1] + 'deg');
  a.style.setProperty('--aL', L[0] * k + 'deg'); a.style.setProperty('--fL', L[1] + 'deg');
  a.classList.remove('og-R', 'og-L', 'ow-R', 'ow-L');
  if (osc) a.classList.add((osc === 'wave' ? 'ow-' : 'og-') + (dir >= 0 ? 'R' : 'L'));
}
/* Đồ vật, món ăn trong câu → hình. Mục có hình null chỉ để chặn nghĩa khác (马上, 见面…). */
const PROPS = [[/相信|自信|马上|花钱|花了|花时间|水平|见面|面前|前面|后面|里面|外面|上面|下面|对面|方面|一面|专门|门口|电子/, null],
  [/烤鸭/, '🦆'], [/小鱼干/, '🐟'], [/猫粮/, '🥫'], [/生日蛋糕|蛋糕/, '🎂'], [/鸡蛋/, '🥚'], [/面条/, '🍜'], [/面包/, '🍞'], [/包子/, '🥟'], [/饺子/, '🥟'], [/米饭|饭/, '🍚'], [/牛奶/, '🥛'], [/咖啡/, '☕'], [/奶茶|茶/, '🍵'],
  [/饮料|果汁/, '🧃'], [/啤酒/, '🍺'], [/酒店/, '🏨'], [/酒/, '🍷'], [/水果/, '🍇'], [/西瓜/, '🍉'], [/香蕉/, '🍌'], [/苹果/, '🍎'], [/羊肉|牛肉|肉/, '🍖'], [/鸡/, '🍗'], [/鱼/, '🐟'], [/菜单/, '📋'], [/菜/, '🥗'], [/汤/, '🍲'],
  [/冰箱/, '🧊'], [/冰/, '🧊'], [/外卖/, '🛵'], [/盘子/, '🍽️'], [/碗/, '🥣'], [/筷子/, '🥢'], [/勺子/, '🥄'], [/杯子/, '🥤'], [/矿泉水|水/, '💧'],
  [/礼物/, '🎁'], [/红包/, '🧧'], [/花/, '🌸'], [/票/, '🎫'], [/雨伞|伞/, '☂️'], [/钱包/, '👛'], [/信用卡/, '💳'], [/钱|块/, '💰'], [/衣服|衬衫/, '👕'], [/裙子/, '👗'], [/鞋/, '👟'], [/帽子/, '🧢'], [/眼镜/, '👓'], [/手表/, '⌚'],
  [/手机/, '📱'], [/电话/, '📞'], [/电脑/, '💻'], [/电视/, '📺'], [/电影/, '🎬'], [/照片|相机|拍照/, '📷'], [/耳机/, '🎧'], [/充电宝/, '🔋'], [/邮件/, '📧'], [/信/, '✉️'], [/书包/, '🎒'], [/词典|字典/, '📕'], [/书/, '📖'], [/笔/, '✏️'], [/作业|考试|试卷/, '📝'],
  [/地图/, '🗺️'], [/报纸/, '📰'], [/自行车/, '🚲'], [/出租车/, '🚕'], [/公交车|公共汽车/, '🚌'], [/地铁/, '🚇'], [/高铁/, '🚄'], [/火车/, '🚆'], [/飞机|航班/, '✈️'], [/车站/, '🚉'], [/车/, '🚗'], [/船/, '⛵'],
  [/熊猫/, '🐼'], [/狗/, '🐕'], [/马/, '🐎'], [/羊/, '🐑'], [/牛/, '🐄'], [/篮球/, '🏀'], [/网球/, '🎾'], [/羽毛球/, '🏸'], [/足球|球/, '⚽'], [/比赛|第一/, '🏆'], [/跑步/, '🏃'], [/游泳/, '🏊'], [/唱歌|歌|音乐/, '🎵'], [/跳舞/, '💃'], [/画/, '🎨'],
  [/药/, '💊'], [/医院/, '🏥'], [/床/, '🛏️'], [/椅子|沙发/, '🛋️'], [/门/, '🚪'], [/灯/, '💡'], [/空调/, '❄️'], [/洗衣机/, '🧺'], [/箱子|行李/, '🧳'], [/护照/, '🛂'], [/狐狸/, '🦊'], [/树/, '🌳'], [/大海|海/, '🌊'], [/山/, '⛰️'], [/太阳/, '☀️'], [/月亮/, '🌙'], [/雪/, '❄️'], [/下雨|雨/, '🌧️'], [/包/, '👜']];
function propsOf(zh) {
  let s = zh || ''; const out = [];
  for (const [re, e] of PROPS) { const m = s.match(re); if (!m) continue; if (e) out.push([e, m[0], m.index]); s = s.slice(0, m.index) + '□'.repeat(m[0].length) + s.slice(m.index + m[0].length); if (out.length >= 2) break; }
  return out.sort((x, y) => x[2] - y[2]);
}
const IDLE = ['rest', 'hip', 'hands'];
POSES.hip = [[-34, 82, ''], [34, -82]]; POSES.hands = [[14, 42, ''], [-14, -42]];
/* Ai có mặt ở câu i: người nói trong 2 câu trước, câu này và câu ngay sau */
var presentAt = function (T, i) { const k = Math.max(i, 0), P = new Set(); T.L.forEach((z, j) => { if (j >= k - 2 && j <= k + 1) P.add(z.sp); }); return P; }
const slotsA = n => n === 1 ? [50] : n === 2 ? [34, 66] : n === 3 ? [24, 50, 76] : n === 4 ? [16, 38, 62, 84] : Array.from({ length: n }, (_, i) => 10 + i * (80 / (n - 1)));
function walkTo(a, x) {
  const old = parseFloat(a.style.left); if (Math.abs(old - x) < .5 && a.dataset.on === '1') return;
  a.style.left = x + '%'; a.style.setProperty('--wd', x > old ? 1 : -1); a.classList.add('walk'); clearTimeout(a._wt); a._wt = setTimeout(() => a.classList.remove('walk'), 1050);
}
let updateStage = function (el) {
  const T = TEXTS[STG.tid]; if (!T) return;
  const sps = [...new Set(T.L.map(l => l.sp))].slice(0, 8), l = T.L[STG.i] || null, P = presentAt(T, STG.i);
  const on = sps.filter(sp => P.has(sp)), sl = slotsA(on.length), X = {}; on.forEach((sp, j) => X[sp] = sl[j]);
  const view = el.querySelector('.stg-view'); view.classList.toggle('crowd', on.length > 5);
  const [pose, face, mark] = l ? poseOf(l) : ['rest', '', ''], spk = l && X[l.sp] != null ? l.sp : null;
  clearTimeout(STG2.mt);
  el.querySelectorAll('.a2').forEach(a => {
    const sp = a.dataset.sp, pet = a.classList.contains('pet'), here = P.has(sp);
    clearTimeout(a._gt);
    if (here) {
      const x = X[sp];
      if (a.dataset.on !== '1') { a.style.transition = 'none'; a.style.left = (x < 50 ? -14 : 114) + '%'; void a.offsetWidth; a.style.transition = ''; a.classList.add('in'); walkTo(a, x); a.dataset.on = '1'; }
      else walkTo(a, x);
    } else if (a.dataset.on === '1') { const cur = parseFloat(a.style.left); a.dataset.on = '0'; walkTo(a, cur < 50 ? -16 : 116); a._gt = setTimeout(() => a.classList.remove('in'), 1050); }
    const x = here ? X[sp] : parseFloat(a.style.left), others = on.filter(s => s !== sp).map(s => X[s]);
    const tgt = spk && spk !== sp ? X[spk] : others.length ? others.reduce((s, v) => s + v, 0) / others.length : 50;
    const dir = tgt >= x ? 1 : -1; a.style.setProperty('--lk', (Math.abs(tgt - x) < 1 ? 0 : dir * 1.4) + 'px');
    a.classList.remove('talk', 'done', 'jump', 'flinch', 'e-happy', 'e-shock', 'e-sad', ...Object.keys(POSES).map(p => 'p-' + p));
    a.style.translate = '';
    const m = a.querySelector('.a2-mark'); m.className = 'a2-mark'; m.textContent = '';
    if (sp === spk) {
      a.classList.add('talk', 'p-' + pose); if (face) a.classList.add('e-' + face);
      a.style.setProperty('--tilt', (dir * 9) + 'deg'); if (others.length) a.style.translate = (dir * 12) + '% 0';
      setArms(a, pose, dir, pet); void a.offsetWidth;
      if (pose === 'cheer' || pose === 'shock') a.classList.add('jump');
      if (mark) { m.textContent = mark === 'drop' ? '' : mark; m.classList.add('on', mark === 'drop' ? 'mk-drop' : 'mk-' + ({ '!': 'ex', '?': 'q', '♥': 'heart', '♪': 'note', '✦': 'star' }[mark])); }
    } else { setArms(a, here ? IDLE[(hash(sp) + Math.floor(Math.max(STG.i, 0) / 3)) % 3] : 'rest', dir, pet); if (l && pose === 'shock' && here) { void a.offsetWidth; a.classList.add('flinch'); } }
  });
  const sx = spk ? X[spk] : 50, sdir = (() => { const o = on.filter(s => s !== spk).map(s => X[s]); return o.length && o.reduce((s, v) => s + v, 0) / o.length < sx ? -1 : 1; })();
  const world = el.querySelector('.stg-world'); world.style.transform = spk ? `scale(1.04) translateX(${(50 - sx) * .06}%)` : 'none';
  /* đồ vật */
  const layer = el.querySelector('.props'); layer.querySelectorAll('.prop').forEach(p => { p.classList.add('bye'); setTimeout(() => p.remove(), 400); });
  if (l) {
    const pets = spk && el.querySelector(`.a2[data-sp="${CSS.escape(spk)}"]`).classList.contains('pet'), want = /想|要|喜欢|爱|希望|饿|好吃|好喝/.test(l.zh);
    propsOf(l.zh).forEach(([e, w], k) => {
      const think = want && !pets, px = Math.max(6, Math.min(94, sx + sdir * (think ? 5 : pets ? 10 : 13) + k * sdir * 9));
      layer.insertAdjacentHTML('beforeend', `<div class="prop ${think ? 'think' : 'hold'} ${pets ? 'low' : ''}" style="left:${px}%;--pd:${k * .15}s" data-noi18n><span class="pe">${e}</span><b class="pw">${esc(w)}</b></div>`);
    });
  }
  const burst = el.querySelector('.fx-burst'); burst.classList.remove('on'); if (l && (pose === 'shock' || pose === 'cheer')) { burst.style.setProperty('--bx', sx + '%'); void burst.offsetWidth; burst.classList.add('on'); }
  view.classList.remove('shake'); if (l && pose === 'shock') { void view.offsetWidth; view.classList.add('shake'); }
  const slot = el.querySelector('.bb-slot');
  if (l) {
    slot.innerHTML = `<div class="bb2 ${pose === 'shock' ? 'spiky' : ''}" data-noi18n><div class="bwho">${esc(castName(l.sp))}</div><div class="hz">${esc(l.zh)}</div>${STG.py ? `<div class="bpy">${esc(l.py)}</div>` : ''}<i class="bb-tail"></i></div>`;
    const bb = slot.firstChild, vw = view.clientWidth, cx = sx / 100 * vw, w = bb.offsetWidth, left = Math.max(8, Math.min(vw - w - 8, cx - w / 2));
    bb.style.left = left + 'px'; bb.querySelector('.bb-tail').style.left = Math.max(18, Math.min(w - 18, cx - left)) + 'px'; if (!spk) bb.querySelector('.bb-tail').remove();
    const dur = Math.min(9000, 900 + [...l.zh].length * 260); STG2.mt = setTimeout(() => { const t = el.querySelector('.a2.talk'); if (t) t.classList.add('done'); }, dur);
  } else slot.innerHTML = `<div class="stg-start">${T.L.length} ${LG() === 'vi' ? 'câu thoại' : LG() === 'en' ? 'lines' : 'گفته'} · ▶</div>`;
  el.querySelector('.stg-sub').outerHTML = STG.tr && l ? `<div class="stg-sub" data-noi18n><b>${esc(castName(l.sp))}:</b> ${esc(lineTr(l.vi))}</div>` : `<div class="stg-sub muted">${STG.i >= T.L.length - 1 && STG.i >= 0 && !STG.play ? 'Hết tập. Bấm ⟲ để xem lại.' : '&nbsp;'}</div>`;
  el.querySelector('.stg-ctl').innerHTML = ctlHTML(T);
}
function paintStage() {
  let el = $('#stage'); if (!STG.tid) { if (el) el.remove(); clearTimeout(STG2.mt); return; }
  if (!el) { el = document.createElement('div'); el.id = 'stage'; el.className = 'stg'; document.body.appendChild(el); }
  if (el.dataset.tid !== STG.tid || !el.querySelector('.av2')) { el.dataset.tid = STG.tid; el.innerHTML = stageHTML(); }
  updateStage(el);
}
window.addEventListener('resize', () => { const el = $('#stage'); if (el && STG.tid) updateStage(el); });

/* ---------- Chuyển cảnh theo nơi nhân vật đi tới ---------- */
const PLACES = [[/银行/, 'bank'], [/医院/, 'hospital'], [/机场/, 'airport'], [/火车站|车站|地铁站/, 'street'], [/公园|颐和园/, 'park'], [/商店|超市|市场/, 'market'], [/商场/, 'mall'], [/饭馆|饭店|餐厅|烤鸭店/, 'restaurant'], [/学校|教室|大学/, 'class'], [/图书馆/, 'library'], [/动物园/, 'zoo'], [/草原|猫仙山/, 'grass'], [/河边|江边|秦淮河/, 'river'], [/咖啡馆|猫咖|店里|咖啡店/, 'cafe'], [/家/, 'home'], [/办公室/, 'street']];
function destOf(z) {
  if (!z || /[？?]/.test(z)) return null;
  for (const c of z.split(/[，。！；…]+/)) {
    if (!c || /吗|怎么|明天|以后|下次|去年|那天|以前|昨天|每天|晚饭|早上|晚上|想|要|能|会|没|过|如果|把/.test(c) || /^(他|她|它)/.test(c) || /的$/.test(c)) continue;
    for (const [re, k] of PLACES) {
      const m = c.match(re); if (!m) continue; const pre = c.slice(Math.max(0, m.index - 3), m.index);
      const here = /^(这就是|这儿是|这是|欢迎来到|欢迎大家来|到了|我们到了)/.test(c);
      const go = /(去|到|回|进)[^，。！]{0,2}$/.test(pre) && !/收到|找到|看到|听到|想到/.test(pre + m[0]) && /吧|走|我们|咱们|一起|了|！/.test(z);
      if (k === 'home' && !/回家|到家/.test(c)) continue;
      if (go || here) return k;
    }
  }
  return null;
}
const PLACE_NAME = { bank: ['🏦', '银行', 'Ngân hàng', 'Bank', 'بانک'], hospital: ['🏥', '医院', 'Bệnh viện', 'Hospital', 'بیمارستان'], airport: ['✈️', '机场', 'Sân bay', 'Airport', 'فرودگاه'], street: ['🏙️', '街上', 'Ngoài phố', 'Street', 'خیابان'],
  park: ['🌳', '公园', 'Công viên', 'Park', 'پارک'], market: ['🧺', '市场', 'Chợ', 'Market', 'بازار'], mall: ['🛍️', '商场', 'Trung tâm thương mại', 'Mall', 'مرکز خرید'], restaurant: ['🍜', '饭馆', 'Nhà hàng', 'Restaurant', 'رستوران'],
  class: ['🏫', '学校', 'Trường học', 'School', 'مدرسه'], library: ['📚', '图书馆', 'Thư viện', 'Library', 'کتابخانه'], zoo: ['🐼', '动物园', 'Vườn thú', 'Zoo', 'باغ‌وحش'], grass: ['⛰️', '草原', 'Thảo nguyên', 'Grasslands', 'علفزار'],
  river: ['🌊', '河边', 'Bờ sông', 'Riverside', 'کنار رودخانه'], cafe: ['☕', '橘猫咖啡', 'Quán Mèo Cam', 'Orange Cat Café', 'کافه گربه نارنجی'], home: ['🏠', '家', 'Ở nhà', 'Home', 'خانه'], train: ['🚄', '高铁上', 'Trên tàu', 'On the train', 'در قطار'], night: ['🌙', '夜晚', 'Ban đêm', 'Night', 'شب'] };
const _sceneSVG0 = sceneSVG, _sceneKind0 = sceneKind;
sceneKind = function (txt) {
  const t = (txt || '').toLowerCase(), k = _sceneKind0(txt), b = t.indexOf('ngân hàng'); if (b < 0) return k;
  const o = ['khu dân cư', 'văn phòng', 'tàu điện'].map(w => t.indexOf(w)).filter(x => x >= 0);
  return k === 'cafe' || (k === 'street' && !o.some(x => x < b)) ? 'bank' : k;
};
function sceneSVGx(k) {
  if (k !== 'bank') return _sceneSVG0(k);
  const o = `stroke="${KO}" stroke-width="3" stroke-linejoin="round"`;
  return `<svg class="bg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="800" height="450" fill="#e9f1f6"/><rect x="0" y="0" width="800" height="40" fill="#cfdde8"/>
<rect x="250" y="56" width="300" height="64" rx="10" fill="#2f4a6b" ${o}/><text x="400" y="100" text-anchor="middle" font-size="34" fill="#ffd54a" font-family="'Ma Shan Zheng',serif">中国银行 BANK</text>
${[60, 250, 440, 630].map((x, i) => `<rect x="${x}" y="150" width="130" height="120" rx="6" fill="#d6ecff" ${o}/><path d="M${x} 210H${x + 130}" stroke="#fff" stroke-width="4" opacity=".7"/><rect x="${x + 40}" y="132" width="50" height="24" rx="5" fill="#fff" ${o} stroke-width="2"/><text x="${x + 65}" y="150" text-anchor="middle" font-size="16" fill="#2f4a6b" font-family="sans-serif">${i + 1}号</text>`).join('')}
<rect x="30" y="270" width="740" height="70" fill="#b07a4f" ${o}/><rect x="30" y="262" width="740" height="12" fill="#d9b98f" ${o}/>
<rect x="680" y="160" width="70" height="110" rx="8" fill="#5b7fc7" ${o}/><rect x="692" y="174" width="46" height="34" rx="4" fill="#bfe6ff" ${o} stroke-width="2"/><text x="715" y="232" text-anchor="middle" font-size="14" fill="#fff" font-family="sans-serif">ATM</text>
<rect x="0" y="340" width="800" height="110" fill="#cfd6de"/><path d="M0 340H800" ${o}/>${[100, 300, 500, 700].map(x => `<path d="M${x} 340L${x - 60} 450" stroke="#b8c1cc" stroke-width="3"/>`).join('')}</svg>`;
}
function travelSVG() {
  const o = `stroke="${KO}" stroke-width="3" stroke-linejoin="round"`;
  const tile = j => `<g transform="translate(${j * 800} 0)">${[0, 1, 2, 3, 4].map(i => `<rect x="${i * 160 + 10}" y="${120 + (i * 37) % 60}" width="140" height="${220 - (i * 37) % 60}" fill="${['#f7d6c0', '#d6e4f7', '#f7e8b6', '#e2d6f7', '#d6f0e0'][i]}" ${o}/>${[0, 1].map(r => [0, 1].map(q => `<rect x="${i * 160 + 30 + q * 56}" y="${150 + (i * 37) % 60 + r * 60}" width="40" height="36" rx="5" fill="#bfe6ff" ${o} stroke-width="2"/>`).join('')).join('')}`).join('')}</g>`;
  const near = j => `<g transform="translate(${j * 800} 0)">${[0, 1, 2, 3].map(i => `<g transform="translate(${i * 200 + 60} 300)"><rect x="-6" y="0" width="12" height="44" fill="#b07a4f" ${o}/><circle cx="0" cy="-14" r="30" fill="#7fcf9a" ${o}/></g><g><rect x="${i * 200 + 158}" y="236" width="6" height="104" fill="#6d6a7c"/><circle cx="${i * 200 + 161}" cy="234" r="10" fill="#fff3b0" ${o} stroke-width="2"/></g>`).join('')}</g>`;
  return `<svg class="bg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="trsky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#bfe9ff"/><stop offset="1" stroke="none" stop-color="#f3fbff"/></linearGradient></defs><rect width="800" height="450" fill="url(#trsky)"/>
<g class="tr-far">${tile(0)}${tile(1)}</g><rect x="0" y="340" width="800" height="110" fill="#c9c9d4"/><path d="M0 340H800" ${o}/><g class="tr-near">${near(0)}${near(1)}</g>
<g class="tr-road">${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 160}" y="392" width="80" height="8" rx="4" fill="#fff"/>`).join('')}</g></svg>`;
}
function sceneAt(T, ttl, i) { let k = sceneKind(T.scene + ' ' + ttl), at = -1; for (let j = 0; j <= i && j < T.L.length; j++) { const d = destOf(T.L[j].zh); if (d && d !== k) { k = d; at = j; } } return [k, at]; }
function placeCard(el, k) {
  const p = PLACE_NAME[k]; if (!p) return; const lab = LG() === 'en' ? p[3] : LG() === 'fa' ? p[4] : p[2];
  const view = el.querySelector('.stg-view'); view.querySelectorAll('.loc-card').forEach(x => x.remove());
  view.insertAdjacentHTML('beforeend', `<div class="loc-card" data-noi18n><span>${p[0]}</span><b>${p[1]}</b><small>${esc(lab)}</small></div>`);
}
const _updateStage0 = updateStage;
updateStage = function (el) {
  const T = TEXTS[STG.tid]; if (!T) return _updateStage0(el);
  const ttl = T.ai ? (T.scene || '').split(' — ')[0] : '', [k, at] = sceneAt(T, ttl, STG.i), bgs = el.querySelector('.bgs');
  const prev = STG2.prevI, fwd = STG.i === prev + 1; STG2.prevI = STG.i;
  if (bgs && bgs.dataset.k !== k) {
    clearTimeout(STG2.tt1); clearTimeout(STG2.tt2);
    if (fwd && at === STG.i && bgs.dataset.k) {
      const world = el.querySelector('.stg-world'); world.querySelectorAll('.trav').forEach(x => x.remove());
      bgs.insertAdjacentHTML('afterend', `<div class="trav">${travelSVG()}</div>`); world.classList.add('traveling');
      el.querySelectorAll('.a2.in').forEach(a => { a.classList.add('trv'); clearTimeout(a._tv); a._tv = setTimeout(() => a.classList.remove('trv'), 2400); });
      STG2.tt1 = setTimeout(() => { bgs.innerHTML = sceneSVGx(k); bgs.dataset.k = k; }, 1400);
      STG2.tt2 = setTimeout(() => { const t = world.querySelector('.trav'); if (t) { t.classList.add('out'); setTimeout(() => t.remove(), 700); } world.classList.remove('traveling'); placeCard(el, k); }, 2300);
    } else { bgs.innerHTML = sceneSVGx(k); const first = !bgs.dataset.k; bgs.dataset.k = k; el.querySelectorAll('.trav').forEach(x => x.remove()); if (first || !fwd) placeCard(el, k); }
  }
  _updateStage0(el);
};
