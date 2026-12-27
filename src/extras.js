/* ---------- Things from the shop: each is drawn for the race (from behind) and for the dressing room (from the side) ---------- */
const circ = (x, y, r, f, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${more}/>`;
const moved = (x, y, s, art, turn = 0) => `<g transform="translate(${x} ${y})${turn ? ` rotate(${turn})` : ''} scale(${s})">${art}</g>`;
const flipped = art => `<g transform="scale(-1 1)">${art}</g>`;
const pathOf = (d, f, more = '') => `<path d="${d}" fill="${f}"${more}/>`;
const drawn = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const bloom = (x, y, r, a, b = '#ffd84d') => [0, 1, 2, 3, 4].map(i => circ(r0(x + r * .85 * Math.cos(i * 1.257 - 1.57)), r0(y + r * .85 * Math.sin(i * 1.257 - 1.57)), r0(r * .72), a)).join('') + circ(x, y, r0(r * .55), b);
const bowArt = (a, b) => pathOf('M0 0C-16-26-44-36-52-22C-57-10-57 10-52 22C-44 36-16 26 0 0C16 26 44 36 52 22C57 10 57-10 52-22C44-36 16-26 0 0Z', a) + drawn('M-12-2Q-28-12-42-10M12-2Q28-12 42-10', b, 5) + `<ellipse rx="12" ry="14" fill="${b}"/>`;

// Dress patterns. u = 0..1 across the skirt, from its left edge to its right edge
const STRIPES = ['#ff6b8b', '#ffa24d', '#ffd84d', '#5fd08a', '#4fb4f0', '#a97be8'];
const mix = (a, b, u) => r0(a + (b - a) * u);
function gores(n, top, l, r, y1, y2, y3) {   // panels between two curves that run from the waist to the hem
  const edge = u => [[mix(top[0], top[1], u), top[2]], [mix(l[0], r[0], u), y1], [mix(l[1], r[1], u), y2], [mix(l[2], r[2], u), y3]].map(p => p.join(' '));
  return Array.from({ length: n }, (_, i) => { const a = edge(i / n), b = edge((i + 1) / n), w = (r[2] - l[2]) / n; return `<path d="M${b[0]}C${b[1]} ${b[2]} ${b[3]}q${r0(-w / 2)} ${r0(Math.abs(w) * .62)} ${r0(-w)} 0C${a[2]} ${a[1]} ${a[0]}Z" fill="${STRIPES[i]}"/>`; }).join('');
}
const spots = (list, kind) => list.map(([x, y, r = 1]) => kind === 'stars' ? starShape(x, y, 6.5 * r, '#ffe27c', '#ffe27c') : circ(x, y, 7.5 * r, '#fff')).join('');
const printRear = c => c.print === 'rainbow' ? gores(6, [172, 220, 218], [138, 104, 96], [254, 288, 296], 240, 278, 312)
  : c.print ? spots([[150, 258], [124, 288, .9], [160, 294], [196, 262, .8], [184, 306, .9], [212, 306, .9], [238, 288], [246, 258, .9], [272, 292, .9], [112, 312, .8], [256, 316, .8]], c.print) : '';
const printSide = c => c.print === 'rainbow' ? gores(6, [236, 282, 240], [200, 186, 182], [320, 342, 346], 266, 314, 356)
  : c.print ? spots([[240, 276, .9], [214, 306, .9], [246, 312], [202, 342, .9], [236, 350], [274, 276, .9], [286, 310], [316, 306, .9], [306, 346], [334, 340, .8], [270, 344, .8]], c.print) : '';

// Shoes
const BOOT = 'M302 382Q322 386 339 370L351 400Q378 405 381 423Q351 438 321 431Z';
const SLIPPER = 'M317 407Q334 410 350 397Q375 405 379 421Q349 434 320 427Z';
const SHOES = {
  ruby: { side: pathOf(SLIPPER, '#e5304f') + pathOf('M320 427Q349 434 379 421Q372 412 362 412Q344 422 319 418Z', '#b81f3b') + moved(354, 405, .24, bowArt('#ffd84d', '#e79a1c')) + circ(334, 415, 3.4, '#ffb3c1'), back: ['#e5304f', '#b81f3b', 0] },
  rain: { side: pathOf(BOOT, '#ffcf3a') + drawn('M322 431Q351 438 380 424', '#e08d16', 8) + drawn('M304 385Q322 388 339 373', '#fff3c4', 9) + circ(338, 404, 5, '#fff3c4'), back: ['#ffcf3a', '#e08d16', 1, '#fff3c4'] },
  boots: { side: pathOf(BOOT, '#8f5be0') + drawn('M322 431Q351 438 380 424', '#5d34a8', 8) + drawn('M304 385Q322 388 339 373', '#ffd84d', 8) + starShape(335, 405, 8.5), back: ['#8f5be0', '#5d34a8', 1, '#ffd84d', 1] },
  glass: { side: pathOf(SLIPPER, '#c4f1ff', ' stroke="#4fb9e0" stroke-width="3.5" stroke-linejoin="round"') + pathOf('M320 427L325 442H332L331 430Z', '#4fb9e0') + drawn('M334 417Q350 416 362 412', '#fff', 4) + starShape(352, 400, 5.5, '#fff', '#8fdcf5'), back: ['#c4f1ff', '#4fb9e0', 0] } };
function shoesRear(c) {                      // heels peeping out below the skirt
  const s = SHOES[c.shoes]; if (!s) return ''; const [a, b, tall, cuff, star] = s.back;
  const one = tall ? pathOf('M86 330H122V376Q104 386 86 376Z', a) + pathOf('M84 372Q104 382 124 372V381Q104 392 84 381Z', b) + drawn('M88 346H120', cuff, 8) + (star ? starShape(104, 361, 7) : circ(104, 361, 5, cuff))
    : pathOf('M93 330H115V360H93Z', c.skin) + pathOf('M86 368Q86 352 104 352Q122 352 122 368V376Q104 388 86 376Z', a) + pathOf('M86 372Q104 384 122 372V378Q104 390 86 378Z', b);
  return one + `<g transform="translate(392 0) scale(-1 1)">${one}</g>`;
}

// Hair bands sit where the crown goes. 0,0 = top of the head
const ARC = 'M-50 44C-50 8-28-6 0-6C28-6 50 8 50 44';
const both = art => art + flipped(art);
const BANDS = {
  bow: drawn(ARC, '#ff5f9a', 12) + moved(0, -14, .82, bowArt('#ff5f9a', '#c92f6d')),
  daisy: drawn(ARC, '#4fbf7a', 11) + [[-48, 26], [-32, 2], [0, -9], [32, 2], [48, 26]].map(([x, y]) => bloom(x, y, 13, '#fff')).join(''),
  cat: both(pathOf('M-46 10L-50-40Q-49-48-42-43L-8-9Z', '#4a2c5e') + pathOf('M-39 0L-41-30L-19-9Z', '#ff9cc3')) + drawn(ARC, '#4a2c5e', 11),
  bunny: both(pathOf('M-34 2C-58-34-56-86-36-88C-14-88-10-44-8-6Z', '#fff', ' stroke="#e3d6ee" stroke-width="3"') + pathOf('M-30-10C-44-38-44-72-34-73C-24-72-20-42-18-12Z', '#ffb3cc')) + drawn(ARC, '#ffc2dc', 12),
  bopper: both(drawn('M-16-6Q-34-18-22-28Q-14-38-30-46', '#b9a6f2', 5) + starShape(-32, -60, 17)) + drawn(ARC, '#7a52d8', 12) };
const headRear = c => c.band ? moved(196, 63, 1.02, BANDS[c.band]) : crown(196, 72, c);
const headSide = c => c.band ? moved(264, 67, 1.12, BANDS[c.band]) : crown(262, 74, c);

// On her back
const WINGS = {
  butterfly: pathOf('M0 2C-14-44-64-92-104-80C-128-66-112-20-82 0C-56 14-22 14 0 6Z', '#ff8a3d') + pathOf('M0 4C-30 6-76 18-84 46C-86 74-52 84-32 64C-16 48-4 26 0 10Z', '#ff5f9a') + pathOf('M-14-4C-28-36-62-70-90-64C-104-54-90-22-68-8C-48 4-26 4-14-4Z', '#ffd84d') + circ(-80, -44, 9, '#fff') + circ(-60, -26, 6, '#fff') + circ(-62, 48, 9, '#ffe27c') + circ(-40, 44, 5, '#ffe27c'),
  fairy: pathOf('M0 2C-20-50-74-104-110-92C-130-76-108-26-76-6C-50 10-20 12 0 6Z', '#cfeaff', ' stroke="#7fc4ee" stroke-width="4"') + pathOf('M0 4C-30 8-80 24-88 50C-88 76-54 84-34 64C-16 46-4 26 0 10Z', '#e6d6ff', ' stroke="#a98be0" stroke-width="4"') + drawn('M-14-4C-36-36-66-66-94-74M-26 0C-52-14-74-30-92-48M-16 14C-36 28-54 42-70 56', '#fff', 5) + starShape(-88, -60, 7, '#fff', '#fff') + starShape(-64, 50, 6, '#fff', '#fff') };
const CAPE = pathOf('M160 184Q196 172 232 184C250 232 284 288 294 336Q270 350 245 338Q220 354 196 341Q172 354 147 338Q122 350 98 336C108 288 142 232 160 184Z', '#e5304f') + pathOf('M172 200C152 246 128 292 124 344Q136 344 147 338Q158 346 170 347C168 292 176 244 184 204ZM220 200C240 246 264 292 268 344Q256 344 245 338Q234 346 222 347C224 292 216 244 208 204Z', '#b81f3b') + starShape(196, 278, 25) + drawn('M164 186Q196 178 228 186', '#ffcb3d', 9);
const TEDDY = circ(-24, -36, 13, '#b87840') + circ(24, -36, 13, '#b87840') + circ(-24, -36, 6, '#f0cfa0') + circ(24, -36, 6, '#f0cfa0') + pathOf('M-28 6H28Q38 34 26 52Q0 62-26 52Q-38 34-28 6Z', '#c98b52') + pathOf('M-16 24H16V40Q0 50-16 40Z', '#f0cfa0') + drawn('M-16 26H16', '#b87840', 4) + `<ellipse cy="-14" rx="35" ry="30" fill="#c98b52"/><ellipse cy="-4" rx="16" ry="12" fill="#f0cfa0"/>` + circ(-14, -20, 4.5, '#4a2c5e') + circ(14, -20, 4.5, '#4a2c5e') + `<ellipse cy="-9" rx="6" ry="4.5" fill="#4a2c5e"/>` + drawn('M-6 0Q0 5 6 0', '#4a2c5e', 3);
const backRear = c => c.back === 'cape' ? CAPE : WINGS[c.back] ? moved(192, 224, .96, WINGS[c.back]) + moved(200, 224, .96, flipped(WINGS[c.back])) : '';
const backSide = c => WINGS[c.back] ? moved(246, 214, 1, WINGS[c.back], 26) + moved(240, 220, 1.16, WINGS[c.back]) : c.back === 'teddy' ? moved(204, 226, .84, TEDDY, -8) : '';
const capeSide = pathOf('M246 196C214 232 160 258 104 266C78 292 78 330 66 352C100 368 128 344 152 352C184 352 232 316 262 246Z', '#e5304f') + pathOf('M240 214C212 262 168 300 122 316C108 330 102 344 98 357C122 352 136 347 152 352C184 352 232 316 262 246Z', '#b81f3b') + starShape(136, 306, 20);

// For the unicorn
const TAILBOW = bowArt('#7a52d8', '#ffcb3d');
const BUDS = ['#ff7fa8', '#ffd05c', '#fff', '#a97be8', '#ff7fa8', '#fff'];
const garland = (list, r) => list.map(([x, y], i) => bloom(x, y, r, BUDS[i], i % 6 === 1 ? '#ff8a3d' : '#ffd84d')).join('');
const SOCK = ['#ff6b8b', '#ffd84d', '#5fd08a', '#4fb4f0'];
const socks = rows => rows.slice(1).map((b, i) => { const a = rows[i]; return pathOf(`M${a[0]} ${a[1]}L${a[2]} ${a[3]}L${b[2]} ${b[3]}L${b[0]} ${b[1]}Z`, SOCK[i]); }).join('');
const SOCK_REAR = socks([[119, 460, 167, 460], [116, 446, 168, 446], [113, 432, 171, 432], [110, 418, 176, 418], [107, 404, 182, 404]]);
const SOCK_NEAR = socks([[123, 508, 172, 508], [123, 494, 174, 494], [124, 480, 178, 480], [124, 466, 184, 466], [124, 452, 191, 452]]) + socks([[383, 508, 429, 508], [381, 494, 430, 494], [380, 480, 431, 480], [378, 466, 432, 466], [377, 452, 433, 452]]);
const SOCK_FAR = socks([[213, 498, 254, 488], [207, 488, 251, 478], [201, 476, 249, 467], [195, 464, 247, 457], [190, 450, 247, 446]]) + socks([[455, 416, 496, 421], [457, 407, 498, 411], [456, 399, 500, 400], [451, 391, 501, 388], [440, 387, 500, 376]]);
const BLANKET_REAR = pathOf('M103 318Q98 366 110 392Q152 412 196 408Q240 412 282 392Q294 366 289 318Z', '#4a5bd0') + drawn('M111 390Q152 409 196 405Q240 409 281 390', '#ffcb3d', 9) + starShape(126, 366, 9) + starShape(266, 366, 9);
const BLANKET_SIDE = pathOf('M168 280Q158 346 172 402Q276 424 384 398Q392 334 374 268Z', '#4a5bd0') + drawn('M172 400Q276 421 383 396', '#ffcb3d', 10) + starShape(190, 372, 11) + starShape(362, 366, 11) + starShape(176, 326, 7, '#ffe27c', '#ffe27c');

// Magic trails: shapes that fly from the hooves. The same paths are used on the canvas and in the shop
const ring = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const TRAILS = {
  bubbles: { d: ring(0, 0, 11), d2: ring(-4, -4, 3), c: ['#9fe3ff', '#ffc4e4', '#c9c0ff'], c2: '#fff', up: 1 },
  hearts: { d: 'M0 12C-19-1-15-13-7-13C-3-13 0-10 0-7C0-10 3-13 7-13C15-13 19-1 0 12Z', c: ['#ff4f86', '#ff8fb8', '#f0407f'] },
  petals: { d: [0, 1, 2, 3, 4].map(i => ring(+(7 * Math.cos(i * 1.257 - 1.57)).toFixed(1), +(7 * Math.sin(i * 1.257 - 1.57)).toFixed(1), 5.6)).join(''), d2: ring(0, 0, 4.4), c: ['#fff', '#ff9ec4', '#c79bf2', '#ffb35c'], c2: '#ffd84d' },
  sparkle: { d: 'M0-14L4-4L14 0L4 4L0 14L-4 4L-14 0L-4-4Z', c: RAINBOW } };
const trailBit = (k, i, x, y, s, turn = 0) => { const t = TRAILS[k]; return moved(x, y, s, pathOf(t.d, t.c[i % t.c.length]) + (t.d2 ? pathOf(t.d2, t.c2) : ''), turn); };
const trailSide = c => c.trail ? [[62, 520, 2], [6, 500, 1.6], [34, 456, 1.3], [92, 478, 1.2], [-8, 446, 1.1], [288, 520, 1.6], [326, 478, 1.1], [262, 474, 1]].map(([x, y, s], i) => trailBit(c.trail, i, x, y, s, i * 25 - 60)).join('') : '';

/* ---------- Candy Kingdom ---------- */
const cupShape = (a, b, w) => `<path d="M-70-74L-50 0Q0 14 50 0L70-74Z" fill="${w}"/><path d="M-46-70L-34 4M-16-70L-12 8M16-70L12 8M46-70L34 4" stroke="#fff" stroke-width="7" opacity=".6"/><path d="M-86-80Q-92-116-58-122Q-54-156-20-156Q-12-186 8-196Q18-170 34-156Q60-152 60-122Q94-114 86-80Q0-52-86-80Z" fill="${a}"/><path d="M-86-80Q-40-84 10-92Q56-98 84-104Q92-90 86-80Q0-52-86-80Z" fill="${b}"/><path d="M-58-122Q-10-112 34-128M-20-156Q4-150 24-160" stroke="${b}" stroke-width="7" stroke-linecap="round" fill="none"/>` + circ(8, -206, 19, '#e5304f') + circ(2, -212, 5, '#fff');
const gumShape = (a, b) => `<path d="M-42 0V-34Q-42-76 0-76T42-34V0Q0 14-42 0Z" fill="${a}"/><path d="M14 6V-50Q30-60 30-68Q42-58 42-34V0Q30 5 14 6Z" fill="${b}"/><path d="M-26-30V-38Q-24-56-10-62" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>`;
const caneShape = a => { const d = 'M-34 0V-146Q-34-196 4-196T42-146V-132'; return drawn(d, '#fff', 30) + `<path d="${d}" fill="none" stroke="${a}" stroke-width="30" stroke-dasharray="20 24" stroke-dashoffset="-8"/>`; };
const coneShape = (a, b, e) => pathOf('M-46-104L0 4L46-104Z', '#e9b06c') + drawn('M-30-96L10-24M-6-96L22-48M30-96L-10-24M6-96L-22-48', '#c9854a', 5) + pathOf('M-58-100Q-70-140-34-150Q-26-206 6-206Q44-200 38-150Q70-138 58-100Q40-84 24-98Q8-82-8-98Q-28-82-58-100Z', a) + pathOf('M-58-100Q-20-112 20-116Q50-122 60-130Q64-114 58-100Q40-84 24-98Q8-82-8-98Q-28-82-58-100Z', b) + [[-18, -172], [16, -182], [6, -146], [-34, -130], [34, -140]].map(([x, y], i) => drawn(`M${x - 5} ${y}l10 ${i % 2 ? 6 : -6}`, i % 2 ? '#fff' : e, 6)).join('');
const gingerShape = (f, d) => `<path d="M58-40L74-150" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M74-150Q104-164 134-146L126-108Q98-124 68-110Z" fill="${f}"/>` + drawn('M-20-20L-26-6M20-20L26-6M-26-58L-58-44M26-58L58-68', '#c9854a', 26) + pathOf('M-34-14Q-40-76 0-76T34-14Q0 0-34-14Z', '#c9854a') + `<ellipse cy="-104" rx="46" ry="42" fill="#c9854a"/>` + drawn('M-62-52l8 14M62-76l-6 14M-36-12l18 7M36-12l-18 7M-34-128Q0-150 34-128', '#fff', 5) + circ(-17, -108, 6, '#4a2c5e') + circ(17, -108, 6, '#4a2c5e') + pathOf('M-11-92Q0-78 11-92Z', '#c2375f') + circ(-30, -94, 6, '#ff9db8') + circ(30, -94, 6, '#ff9db8') + circ(0, -56, 6, d) + circ(0, -36, 6, d);
const crumbShape = n => [[-26, -6, 20], [4, -10, 110], [26, -4, 60], [-8, 0, 150]].map(([x, y, a], i) => `<path d="M${x - 7} ${y}h14" stroke="${['#fff', '#ff8fb8', '#ffd84d', '#8f7be8'][(i + n) % 4]}" stroke-width="7" stroke-linecap="round" transform="rotate(${a} ${x} ${y})"/>`).join('');
const mallowShape = '<path d="M-76-44Q-76-84 0-84T76-44V-6Q76 14 0 14T-76-6Z" fill="#fff"/><path d="M28 13Q76 10 76-6V-44Q76-60 54-70Q48-10 28 13Z" fill="#ffd9e8"/><path d="M-76-44Q-76-26 0-26T76-44" fill="none" stroke="#f6e6ef" stroke-width="5"/><path d="M-44-14q12 13 24 0M6-14q12 13 24 0M-14 0q9 8 18 0" stroke="#4a2c5e" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M62-104h18l-18 18h18" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' + circ(-46, 0, 7, '#ffb3cc') + circ(34, 0, 7, '#ffb3cc');
const jellyShape = '<ellipse cy="-2" rx="104" ry="15" fill="#fff"/><ellipse cy="2" rx="104" ry="13" fill="#d8c8ea"/><ellipse cy="-3" rx="98" ry="12" fill="#fff"/><path d="M-78-4Q-88-24-68-66Q-58-98 0-98T68-66Q88-24 78-4Q0 14-78-4Z" fill="#8f5be0"/><path d="M-78-4Q-86-22-74-52Q-40-30 0-30T74-52Q86-22 78-4Q0 14-78-4Z" fill="#6f3cc4"/><path d="M-50-62Q-44-82-14-84" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M0-118V-168M-26-138L0-168L26-138" stroke="#ffd84d" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
const syrupShape = puddleShape.replace('#4f9fdc', '#b92d74').replace('#8fd0f7', '#ea6aa8');
const donutArch = (() => { const d = 'M-290 0V-190A290 230 0 0 1 290-190V0'; let o = drawn(d, '#c9854a', 104) + drawn(d, '#e9b06c', 92) + drawn('M-290-40V-190A290 230 0 0 1 290-190V-40', '#ff8fb8', 64);
  for (let i = 0; i < 27; i++) { const a = Math.PI * (i + .5) / 27, r = i % 3 - 1, x = -Math.cos(a) * (290 + r * 17), y = -190 - Math.sin(a) * (230 + r * 17); o += `<path d="M${r0(x) - 7} ${r0(y)}h14" stroke="${['#fff', '#ffd84d', '#4fb4f0', '#a97be8', '#5fd08a'][i % 5]}" stroke-width="9" stroke-linecap="round" transform="rotate(${i * 67} ${r0(x)} ${r0(y)})"/>`; }
  for (const x of [-300, 278, -282, 296]) o += `<path d="M${x} ${-70 - (x & 1 ? 10 : 60)}h12" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`; return o; })();
const candyCastle = () => castleShape('#ffe3c2', '#f0c48c', '#ff6fa5', '#e0508f', '#8f7be8') + [[-26, 26, 190, 84], [-96, -56, 120, 64], [56, 96, 136, 68]].map(([a, b, h, r]) => { const w = (b - a + 20) / 4; return pathOf(`M${a - 10} ${-h}` + `q${w / 2} 26 ${w} 0`.repeat(4) + 'Z', '#fff') + circ((a + b) / 2, -h - r, 9, '#e5304f'); }).join('') + pathOf('M-70-74' + 'q14 22 28 0'.repeat(5) + 'V-80H-70Z', '#fff');
const swirlShape = circ(0, 0, 64, '#ffe07a') + '<path d="M0 0C0-20 30-18 30 6C30 36-22 42-38 14C-54-20-8-58 28-44" fill="none" stroke="#fff6cf" stroke-width="13" stroke-linecap="round"/>';
