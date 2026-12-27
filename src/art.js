/* ---------- Drawings: every picture is an SVG string built here ---------- */
const RAINBOW = ['#ff6b8b', '#ffa24d', '#ffd84d', '#5fd08a', '#4fb4f0', '#a97be8'];
const BASE = { mane: RAINBOW, coat: '#ffffff', shade: '#dcd3f2', hoof: '#f5b942', gold: '#ffcb3d', gold2: '#e79a1c', ink: '#4a2c5e' };
const r0 = v => Math.round(v);

// A lock of hair, mane or tail: a curve that tapers to a point
function curvePts(p, n) {
  const out = [];
  for (let i = 0; i < p.length - 1; i += 3) {
    const [a, b, c, d] = p.slice(i, i + 4);
    for (let k = out.length ? 1 : 0; k <= n; k++) {
      const t = k / n, u = 1 - t;
      out.push([0, 1].map(j => u ** 3 * a[j] + 3 * u * u * t * b[j] + 3 * u * t * t * c[j] + t ** 3 * d[j]));
    }
  }
  return out;
}
function lock(p, w, fill, start = .45, off = 0) {
  const c = curvePts(p, 7), L = [], R = [], end = c.length - 1;
  c.forEach(([x, y], i) => {
    const a = c[Math.max(0, i - 1)], b = c[Math.min(end, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1, nx = -dy / m, ny = dx / m, t = i / end;
    const ww = w * (start + (1 - start) * Math.sin(Math.min(1, t / .55) * Math.PI / 2)) * (t < .55 ? 1 : Math.max(0, Math.cos((t - .55) / .45 * Math.PI / 2)) ** .8);
    const o = off * Math.sin(Math.PI * Math.min(1, t * 1.1 + .05));
    L.push([x + nx * (o + ww / 2), y + ny * (o + ww / 2)]);
    R.unshift([x + nx * (o - ww / 2), y + ny * (o - ww / 2)]);
  });
  const q = L.concat(R);
  let s = `M${r0(q[0][0])} ${r0(q[0][1])}`;
  for (let i = 1; i < q.length - 1; i++) s += `Q${r0(q[i][0])} ${r0(q[i][1])} ${r0((q[i][0] + q[i + 1][0]) / 2)} ${r0((q[i][1] + q[i + 1][1]) / 2)}`;
  return `<path d="${s}Z" fill="${fill}"/>`;
}
const locks = (p, w, cols, spread, start) => cols.map((c, i) => lock(p, w, c, start, (i - (cols.length - 1) / 2) * spread)).join('');

function crown(cx, y, c) {
  const g = (x, yy) => `${cx + x} ${y + yy}`;
  return `<path d="M${g(-33, 0)}L${g(-40, -36)}L${g(-19, -17)}L${g(0, -46)}L${g(19, -17)}L${g(40, -36)}L${g(33, 0)}Q${g(0, 11)} ${g(-33, 0)}Z" fill="${c.gold}"/>`
    + `<path d="M${g(-33, 0)}L${g(-35, -10)}Q${g(0, 2)} ${g(35, -10)}L${g(33, 0)}Q${g(0, 11)} ${g(-33, 0)}Z" fill="${c.gold2}"/>`
    + [[-40, -37, '#fff3c4'], [0, -48, '#ff6b8b'], [40, -37, '#fff3c4']].map(([x, yy, f]) => `<circle cx="${cx + x}" cy="${y + yy}" r="5" fill="${f}"/>`).join('');
}
function horn(x0, y0, x1, y1, tx, ty, c) {
  return `<path d="M${x0} ${y0}L${tx} ${ty}L${x1} ${y1}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + 5} ${x0} ${y0}Z" fill="${c.gold}"/>`
    + [.2, .42, .62].map(t => `<path d="M${r0(x0 + (tx - x0) * t)} ${r0(y0 + (ty - y0) * t)}L${r0(x1 + (tx - x1) * (t + .13))} ${r0(y1 + (ty - y1) * (t + .13))}" stroke="${c.gold2}" stroke-width="4.5" stroke-linecap="round"/>`).join('');
}
const scallops = (n, w, h) => `q${w / 2} ${h} ${w} 0`.repeat(n);

// Princess and unicorn seen from behind. ph = 0..1 through one gallop stride. Box 400 x 500, feet at 484.
function rearView(c, ph = 0, wings = false) {
  const a = Math.sin(ph * 2 * Math.PI), b = Math.cos(ph * 2 * Math.PI), sway = 16 * b;
  const legL = r0(-26 * Math.max(0, a)), legR = r0(-26 * Math.max(0, -a));
  let o = '';
  if (wings) for (const flip of ['', 'translate(392 0) scale(-1 1) ']) o += `<g transform="${flip}rotate(${r0(4 + 17 * a)} 150 284)"><path d="M150 268C96 208 40 190-14 196C-6 214 4 224 16 230C4 234-2 238-8 240C6 258 24 266 40 268C32 274 26 278 20 280C44 300 100 306 150 300Z" fill="#fff"/><path d="M150 284C100 262 50 240 16 230C4 234-2 238-8 240C6 258 24 266 40 268C32 274 26 278 20 280C44 300 100 306 150 300Z" fill="#cfd8ff"/></g>`;
  o += locks([[300, 92], [236, 96], [226, 170], [222, 300]], 30, [...c.mane].reverse(), 90 / (c.mane.length + 0), .45);
  o += `<path d="M212 320C214 250 238 196 266 150L326 178C304 214 296 262 294 320Z" fill="${c.coat}"/><path d="M294 320C296 262 304 214 326 178L300 182C284 220 270 262 262 320Z" fill="${c.shade}"/>`;
  o += `<path d="M284 104L276 60Q304 70 308 98Z" fill="${c.coat}"/><path d="M288 98L284 74Q298 80 301 96Z" fill="#ffb3cc"/>` + horn(306, 96, 330, 106, 352, 18, c);
  o += `<path d="M260 152C252 108 288 84 320 96C346 106 370 138 378 160C384 182 362 198 340 190C322 184 304 198 286 192C268 186 262 170 260 152Z" fill="${c.coat}"/><path d="M340 190C322 184 304 198 286 192C278 189 272 184 268 177C296 184 316 170 340 174C356 177 370 174 379 166C380 184 360 197 340 190Z" fill="${c.shade}"/>`;
  o += `<ellipse cx="327" cy="136" rx="8" ry="11" fill="${c.ink}"/><circle cx="330" cy="132" r="3.2" fill="#fff"/><path d="M319 140l-11 3M319 133l-11-2M322 127l-8-7" stroke="${c.ink}" stroke-width="3.5" stroke-linecap="round"/><circle cx="364" cy="160" r="3.5" fill="#b79fd0"/><ellipse cx="312" cy="160" rx="10" ry="6.5" fill="#ffb3cc"/>`;
  o += lock([[318, 98], [300, 82], [276, 96], [272, 138]], 20, c.mane[0]) + lock([[312, 94], [290, 82], [262, 102], [262, 150]], 17, c.mane[2 % c.mane.length]);
  if (c.pet === 'garland') o += garland([[250, 224], [271, 232], [292, 226], [307, 211]], 11);
  for (const [t, y] of [['', legL], ['translate(392 0) scale(-1 1)', legR]])
    o += `<g transform="translate(0 ${y}) ${t}"><path d="M116 352C100 392 112 424 120 462L166 462C168 432 180 412 192 388Z" fill="${c.coat}"/><path d="M120 462L166 462C168 432 180 412 192 388L168 380C150 410 142 436 142 462Z" fill="${c.shade}"/><path d="M118 458H168L174 480Q144 492 112 480Z" fill="${c.hoof}"/>${c.pet === 'socks' ? SOCK_REAR : ''}</g>`;
  o += `<ellipse cx="196" cy="344" rx="94" ry="80" fill="${c.coat}"/><path d="M286 320C304 380 256 426 196 424C150 422 118 398 106 368C150 402 250 402 286 320Z" fill="${c.shade}"/>` + (c.pet === 'blanket' ? BLANKET_REAR : '');
  o += locks([[196, 300], [150 + sway * .4, 340], [250 + sway * .7, 380], [196 + sway, 424], [168 + sway * 1.3, 446], [134 + sway * 1.8, 440], [104 + sway * 2.4, 470 - 6 * a]], 24 * 6 / Math.max(4, c.mane.length) * .85, c.mane, 84 / c.mane.length, .5) + shoesRear(c);
  o += `<path d="M172 226C134 250 96 292 88 330${scallops(6, 36, 24)}C296 292 258 250 220 226Z" fill="${c.trim}"/><path d="M172 218C138 240 104 278 96 314${scallops(5, 40, 24)}C288 278 254 240 220 218Z" fill="${c.dress}"/>`;
  o += `<path d="M196 226C190 262 178 292 176 314q20 24 40 0C214 292 202 262 196 226Z" fill="${c.dress2}"/><path d="M180 224C158 250 140 282 136 314q-20 24-40 0C104 278 138 240 172 218Z" fill="${c.dress2}" opacity=".45"/>` + printRear(c) + (c.pet === 'tailbow' ? moved(192, 362, .8, TAILBOW) : '');
  o += `<path d="M226 186C246 196 262 206 276 214M164 186C150 200 144 216 150 236" stroke="${c.skin}" stroke-width="15" stroke-linecap="round" fill="none"/>`;
  o += `<path d="M166 226C164 196 168 180 178 170H214C224 180 228 196 226 226Z" fill="${c.dress}"/><circle cx="166" cy="184" r="18" fill="${c.dress2}"/><circle cx="226" cy="184" r="18" fill="${c.dress2}"/><path d="M196 232L156 214Q150 234 160 252ZM196 232L236 214Q242 234 232 252Z" fill="${c.gold}"/><circle cx="196" cy="232" r="10" fill="${c.gold2}"/>` + backRear(c);
  o += `<path d="M144 118C142 78 168 60 196 60C226 60 250 80 248 118C250 152 262 176 244 206C236 220 224 208 214 216C204 224 190 224 180 216C168 208 156 222 148 206C130 178 144 152 144 118Z" fill="${c.hair}"/><path d="M176 76C160 104 172 150 160 198M212 74C232 104 218 150 232 196M194 78C192 120 200 160 196 210" stroke="${c.hair2}" stroke-width="9" stroke-linecap="round" fill="none"/>`;
  return o + (c.back === 'teddy' ? moved(196, 226, .84, TEDDY) : '') + headRear(c);
}

// The same pair from the side, for the start, dress-up and finish screens. Box 600 x 560, feet at 538.
function sideView(c, wings = false) {
  const n = c.mane.length, leg = (d, h, f) => `<path d="${d}" fill="${f}"/><path d="${h}" fill="${c.hoof}"/>`;
  let o = trailSide(c) + locks([[150, 316], [60, 240], [10, 330], [60, 400], [84, 440], [60, 480], [20, 492]], 180 / n, c.mane, 102 / n, .4);
  o += leg('M196 380C176 420 190 460 214 500L254 490C240 450 250 420 262 396Z', 'M212 494L256 482L268 508Q242 526 220 522Z', c.shade);
  o += leg('M392 330C430 330 470 338 492 356C504 372 500 400 494 426L456 420C458 400 456 392 446 388C420 388 392 392 372 392Z', 'M454 414L497 420L498 448Q472 456 446 444Z', c.shade);
  if (c.pet === 'socks') o += SOCK_FAR;
  o += locks([[436, 130], [330, 120], [330, 220], [286, 330]], 240 / n, c.mane, 120 / n, .5);
  o += `<path d="M136 350C130 290 180 268 250 276C300 280 340 270 372 214L462 246C452 320 420 420 330 432C240 442 142 430 136 350Z" fill="${c.coat}"/><path d="M136 350C142 430 240 442 330 432C400 424 436 362 452 296C420 360 370 396 290 398C220 400 160 392 136 350Z" fill="${c.shade}"/>`;
  o += leg('M140 356C120 410 130 460 124 512L170 512C176 470 196 440 232 416Z', 'M122 506H172L180 534Q148 546 114 534Z', c.coat) + leg('M352 372C380 410 376 460 384 512L428 512C432 460 440 400 420 340Z', 'M382 506H430L438 534Q408 546 374 534Z', c.coat);
  if (c.pet === 'socks') o += SOCK_NEAR; if (c.pet === 'blanket') o += BLANKET_SIDE; if (c.pet === 'tailbow') o += moved(116, 300, .95, TAILBOW, -35);
  o += `<path d="M424 118L412 66Q448 78 452 112Z" fill="${c.coat}"/><path d="M430 110L424 82Q442 90 444 110Z" fill="#ffb3cc"/>` + horn(452, 110, 484, 122, 520, 14, c);
  o += `<path d="M370 190C364 128 412 98 458 108C504 118 520 154 540 184C562 200 566 234 544 250C520 266 486 258 466 262C420 270 374 246 370 190Z" fill="${c.coat}"/><path d="M544 250C520 266 486 258 466 262C424 268 384 250 373 214C400 244 440 244 470 232C500 222 536 238 557 222C560 234 556 242 544 250Z" fill="${c.shade}"/>`;
  o += `<ellipse cx="472" cy="176" rx="13" ry="18" fill="${c.ink}"/><circle cx="477" cy="169" r="5.5" fill="#fff"/><circle cx="468" cy="184" r="3" fill="#fff"/><path d="M459 183l-15 5M458 173l-16-2M462 163l-13-9M506 236Q522 242 534 232" stroke="${c.ink}" stroke-width="5" stroke-linecap="round" fill="none"/><ellipse cx="452" cy="212" rx="16" ry="10" fill="#ffb3cc"/><ellipse cx="540" cy="208" rx="4" ry="5" fill="#b79fd0"/>`;
  o += lock([[462, 108], [430, 86], [396, 110], [398, 176]], 30, c.mane[1 % n]) + lock([[456, 106], [416, 88], [376, 122], [384, 206]], 28, c.mane[3 % n]) + lock([[450, 104], [404, 90], [358, 140], [366, 236]], 28, c.mane[5 % n]);
  if (wings) o += '<path d="M296 344C214 350 100 304 28 170C58 188 86 194 108 192C90 170 80 146 78 122C114 160 150 182 182 190C226 202 276 250 306 292Z" fill="#fff"/><path d="M296 344C214 350 100 304 28 170C70 214 112 232 150 238C128 222 112 206 108 192C160 236 230 262 302 300Z" fill="#cfd8ff"/>';
  o += `<path d="M520 246C470 280 400 286 336 268M500 126C486 170 494 220 520 256" stroke="${c.dress}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  if (c.pet === 'garland') o += garland([[358, 238], [370, 264], [392, 284], [418, 290], [442, 280], [458, 258]], 14); if (c.back === 'cape') o += capeSide;
  o += lock([[250, 90], [170, 90], [190, 200], [128, 250]], 74, c.hair, .8) + lock([[250, 120], [190, 150], [214, 220], [166, 268]], 44, c.hair2, .6) + backSide(c);
  o += `<path d="M300 372C312 392 318 404 322 416L350 410C346 392 340 376 330 360Z" fill="${c.skin}"/><path d="M318 408L350 400Q374 408 376 422Q346 432 322 426Z" fill="${c.dress}"/>` + (SHOES[c.shoes] ? SHOES[c.shoes].side : '');
  o += `<path d="M282 248C324 276 350 330 354 376${scallops(5, -36, 24)}C178 330 196 280 236 248Z" fill="${c.trim}"/><path d="M282 240C320 266 342 314 346 358${scallops(4, -41, 26)}C186 318 200 270 236 240Z" fill="${c.dress}"/><path d="M262 250C268 290 268 326 264 358q-20 26-41 0C224 318 238 280 250 250Z" fill="${c.dress2}"/>` + printSide(c);
  o += `<path d="M234 250C230 222 232 202 240 190H282C290 204 290 226 286 250Z" fill="${c.dress}"/><path d="M231 240H288V256Q260 264 231 256Z" fill="${c.gold}"/><path d="M284 210C304 236 320 254 338 266" stroke="${c.skin}" stroke-width="17" stroke-linecap="round" fill="none"/><circle cx="284" cy="208" r="19" fill="${c.dress2}"/><circle cx="238" cy="208" r="16" fill="${c.dress2}"/>` + (c.back === 'cape' ? drawn('M240 196Q262 208 286 196', c.gold, 9) : '');
  o += `<path d="M250 176H276V196Q263 206 250 196Z" fill="${c.skin2}"/><ellipse cx="264" cy="128" rx="55" ry="54" fill="${c.skin}"/><path d="M206 142C196 88 228 62 264 62C304 62 330 90 320 138C312 112 296 100 280 92C266 110 232 116 214 112C212 124 210 132 206 142Z" fill="${c.hair}"/><path d="M280 92C262 88 240 92 226 104" stroke="${c.hair2}" stroke-width="6" stroke-linecap="round" fill="none"/>`;
  o += `<ellipse cx="252" cy="136" rx="7" ry="10" fill="${c.ink}"/><ellipse cx="294" cy="136" rx="7" ry="10" fill="${c.ink}"/><circle cx="255" cy="132" r="3" fill="#fff"/><circle cx="297" cy="132" r="3" fill="#fff"/><ellipse cx="238" cy="154" rx="9" ry="6" fill="#ff8fa8" opacity=".7"/><ellipse cx="306" cy="154" rx="8" ry="6" fill="#ff8fa8" opacity=".7"/><path d="M262 156Q275 172 288 156Z" fill="#c2375f"/>`;
  return o + headSide(c);
}

function starShape(x, y, r, f = '#ffcb3d', e = '#e79a1c') {
  const d = dy => 'M' + Array.from({ length: 10 }, (_, i) => { const R = i % 2 ? r * .55 : r, a = i * Math.PI / 5; return `${(x + R * Math.sin(a)).toFixed(1)} ${(y + dy - R * Math.cos(a)).toFixed(1)}`; }).join('L') + 'Z';
  const s = `stroke-width="${(r * .28).toFixed(1)}" stroke-linejoin="round"`;
  return `<path d="${d(r * .12)}" fill="${e}" stroke="${e}" ${s}/><path d="${d(0)}" fill="${f}" stroke="${f}" ${s}/>`;
}
const cloudShape = (x, y, s, f = '#fff', e = '#e0f3fa') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-90 30Q-120 30-120 4Q-120-24-90-24Q-82-60-44-58Q-18-90 20-70Q50-80 62-46Q104-50 108-12Q124 30 84 30Z" fill="${f}"/><path d="M-90 30Q-120 30-120 4Q-100 16-70 8Q-40 20-10 8Q30 18 56 4Q90 10 110-2Q116 30 84 30Z" fill="${e}"/></g>`;
const treeShape = (a, b, c) => `<path d="M-12 0L-8-80H8L12 0Z" fill="#a8683f"/><path d="M-78-88Q-88-140-48-152Q-44-206 4-204Q54-206 54-152Q92-138 78-90Q62-56 0-62Q-62-56-78-88Z" fill="${a}"/><path d="M-78-88Q-40-70 4-82Q56-84 72-130Q90-116 78-90Q62-56 0-62Q-62-56-78-88Z" fill="${b}"/>` + [[-42, -116], [6, -160], [34, -112], [-6, -102]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/>`).join('');
const lollyShape = a => `<path d="M0 0V-110" stroke="#fff" stroke-width="13" stroke-linecap="round"/><circle cy="-150" r="62" fill="${a}"/><path d="M0-150C0-172 32-170 32-146C32-116-18-108-34-138C-50-178-6-206 26-194" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/>`;
const flowerShape = a => `<path d="M0 0V-34" stroke="#3f9a4c" stroke-width="6" stroke-linecap="round"/>` + [0, 1, 2, 3, 4].map(i => `<circle cx="${r0(13 * Math.cos(i * 1.257 - 1.57))}" cy="${r0(-46 + 13 * Math.sin(i * 1.257 - 1.57))}" r="10" fill="${a}"/>`).join('') + '<circle cy="-46" r="8" fill="#ffd84d"/>';
const bunnyShape = (a, b, flag) => `<path d="M58-40L74-150" stroke="#a8683f" stroke-width="7" stroke-linecap="round"/><path d="M74-150Q104-164 134-146L126-108Q98-124 68-110Z" fill="${flag}"/><path d="M-34-120Q-50-196-28-200Q-6-198-10-122ZM34-120Q50-196 28-200Q6-198 10-122Z" fill="${a}"/><path d="M-28-126Q-36-178-26-184Q-16-180-18-126ZM28-126Q36-178 26-184Q16-180 18-126Z" fill="#ffb3cc"/><path d="M-44 0Q-58-66 0-70Q58-66 44 0Q0 10-44 0Z" fill="${a}"/><path d="M-22 0Q-30-46 0-48Q30-46 22 0Z" fill="${b}"/><path d="M34-50L60-66" stroke="${a}" stroke-width="16" stroke-linecap="round"/><ellipse cy="-98" rx="48" ry="42" fill="${a}"/><circle cx="-18" cy="-102" r="6" fill="#4a2c5e"/><circle cx="18" cy="-102" r="6" fill="#4a2c5e"/><ellipse cx="-30" cy="-88" rx="8" ry="5" fill="#ff9db8"/><ellipse cx="30" cy="-88" rx="8" ry="5" fill="#ff9db8"/><path d="M-10-82Q0-70 10-82Z" fill="#c2375f"/>`;
const mushroomShape = `<path d="M-34-50Q-42 0-28 4Q0 12 28 4Q42 0 34-50Z" fill="#fff4e2"/><path d="M14 8Q42 4 34-50H20Q28-10 14 8Z" fill="#ecd9bd"/><path d="M-82-48Q-80-128 0-130Q80-128 82-48Q0-26-82-48Z" fill="#ef4a5f"/><path d="M-82-48Q0-62 78-78Q82-62 82-48Q0-26-82-48Z" fill="#c9304a"/><ellipse cx="-34" cy="-88" rx="15" ry="12" fill="#fff"/><ellipse cx="22" cy="-106" rx="13" ry="10" fill="#fff"/><ellipse cx="48" cy="-72" rx="11" ry="9" fill="#fff"/><path d="M-20-26q6 7 12 0M8-26q6 7 12 0M-6-12q6 6 12 0" stroke="#4a2c5e" stroke-width="4.5" stroke-linecap="round" fill="none"/>`;
const puddleShape = `<path d="M-108-16Q-116-38-66-40Q-30-54 8-44Q70-52 96-34Q126-18 84-6Q40 6-10 0Q-84 6-108-16Z" fill="#4f9fdc"/><path d="M-92-18Q-96-32-56-33Q-24-44 10-36Q60-42 80-29Q98-18 66-11Q30-2-14-6Q-74-2-92-18Z" fill="#8fd0f7"/><path d="M-50-22q16-8 32 0M14-18q16-8 32 0" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>`;
function archShape(kind) {            // 640 wide, road between the feet
  const d = 'M-290 0V-240Q0-440 290-240V0';
  if (kind === 'rainbow') return RAINBOW.map((c, i) => `<path d="M${-330 + i * 17} 0V-190A${330 - i * 17} ${230 - i * 17} 0 0 1 ${330 - i * 17}-190V0" fill="none" stroke="${c}" stroke-width="18"/>`).join('') + `<path d="M-372 6Q-376-34-334-34Q-320-66-282-52Q-236-60-230-20Q-226 8-250 8ZM372 6Q376-34 334-34Q320-66 282-52Q236-60 230-20Q226 8 250 8Z" fill="#fff"/>`;
  let o = `<path d="${d}" fill="none" stroke="#a97be8" stroke-width="42"/><path d="${d}" fill="none" stroke="#fff" stroke-width="42" stroke-dasharray="34 40"/>`;
  if (kind === 'finish') {
    o += '<path d="M-270-262Q0-400 270-262V-172Q0-300-270-172Z" fill="#fff"/>';
    for (let i = 0; i < 18; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) {
      const f = (x, k) => `${x} ${r0(-262 - 68 * (1 - (x / 270) ** 2) + k * 30 + k * (1 - (x / 270) ** 2) * 1.5)}`, x = -270 + i * 30;
      o += `<path d="M${f(x, j)}L${f(x + 30, j)}L${f(x + 30, j + 1)}L${f(x, j + 1)}Z" fill="#4a2c5e"/>`;
    }
  }
  return o + starShape(-290, -262, 40) + starShape(290, -262, 40) + starShape(0, -350, 54);
}
function castleShape(wall = '#fff4fa', side = '#e8d3ec', roof = '#f0407f', dark = '#c22a62', flag = '#7a4fb0') {
  const t = (a, b, h, r) => { const m = (a + b) / 2; return `<path d="M${a} 0V${-h}H${b}V0Z" fill="${wall}"/><path d="M${m + 4} 0V${-h}H${b}V0Z" fill="${side}"/><path d="M${a - 10} ${-h}L${m} ${-h - r}L${b + 10} ${-h}Z" fill="${roof}"/><path d="M${m} ${-h - r}L${b + 10} ${-h}H${m + 4}Z" fill="${dark}"/><path d="M${m} ${-h - r}v-22l22 9l-22 9" fill="${flag}" stroke="${flag}" stroke-width="3"/><path d="M${m - 7} ${-h + 44}v-14q7-12 14 0v14z" fill="${flag}"/>`; };
  return t(-26, 26, 190, 84) + t(-96, -56, 120, 64) + t(56, 96, 136, 68) + `<path d="M-70 0V-86h16v12h16v-12h16v12h16v-12h16v12h16v-12h16v12h16v-12h16V0Z" fill="${wall}"/><path d="M20 0V-86h16v12h16v-12h16V0Z" fill="${side}"/><path d="M-20 0V-32Q0-62 20-32V0Z" fill="${dark}"/>`;
}

/* ---------- Starlight Sky ---------- */
const NIGHT_CASTLE = ['#f3ecff', '#cdbdf2', '#5fd6e8', '#35a9c8', '#ffd84d'];
const LILAC = [['#e6c9f2', '#c9a5e2'], ['#ffffff', '#d9c8f5'], ['#c7a7ea', '#a98be0']];
const ringShape = '<ellipse cy="-150" rx="140" ry="142" fill="#fff" opacity=".13"/><ellipse cy="-147" rx="140" ry="142" fill="none" stroke="#e79a1c" stroke-width="30"/><ellipse cy="-151" rx="140" ry="142" fill="none" stroke="#ffd84d" stroke-width="21"/><path d="M-128-196Q-104-266-44-284" fill="none" stroke="#fff6cf" stroke-width="8" stroke-linecap="round"/>';
const napShape = cloudShape(0, -30, .8, '#a9a3cf', '#8781b5') + '<path d="M-34-44q8 8 16 0M10-44q8 8 16 0M-12-30q8 7 16 0" stroke="#3a2f63" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M58-92h20l-20 20h20M88-122h14l-14 14h14" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
const gemShape = (a, b, c) => `<path d="M-52 0L-66-54L-46-84L-26-54L-30 0Z" fill="${b}"/><path d="M-66-54L-46-84L-46 0H-52Z" fill="${a}"/><path d="M-30 0L-36-96L0-148L36-96L30 0Z" fill="${b}"/><path d="M-30 0L-36-96L0-148V0Z" fill="${a}"/><path d="M-36-96L0-110L36-96L0-148Z" fill="${c}"/><path d="M30 0L26-44L46-72L66-44L54 0Z" fill="${b}"/><path d="M26-44L46-72V0H30Z" fill="${a}"/>` + cloudShape(0, 0, .85, ...LILAC[1]);
const cloudBunny = (a, b, f) => `<g transform="translate(-10 -8)">${bunnyShape(a, b, f)}</g>` + cloudShape(0, 4, .8, ...LILAC[1]);
const balloonShape = '<path d="M-26-34L-44-108M26-34L44-108" stroke="#fff1c9" stroke-width="4"/><path d="M-24-36H24L18 0H-18Z" fill="#c9854a"/><path d="M-24-36H24V-24H-24Z" fill="#e9b06c"/><path d="M0-280C-70-280-96-232-92-190C-88-150-56-120-40-104H40C56-120 88-150 92-190C96-232 70-280 0-280Z" fill="#ff7d9c"/><path d="M0-280C-46-280-62-232-60-190C-58-150-36-120-24-104H24C36-120 58-150 60-190C62-232 46-280 0-280Z" fill="#ffd84d"/><path d="M0-280C-20-280-26-232-26-190C-26-150-14-120-10-104H10C14-120 26-150 26-190C26-232 20-280 0-280Z" fill="#74c8f7"/>';
// Little pictures for the "Pick a track" cards, 320 x 190
function trackPicture(n) {
  const c = (x, y, s, i) => cloudShape(x, y, s, ...(i < 0 ? [] : LILAC[i]));
  if (n === 2) return `<rect width="320" height="190" fill="#ffc6de"/><rect width="320" height="50" fill="#ffadd0"/><g transform="translate(272 38) scale(.36)">${swirlShape}</g>${cloudShape(180, 40, .34, '#fff', '#ffe3ef')}${[14, 58, 104, 150, 196, 242, 290].map((x, i) => circ(x, 104, 30 + i % 3 * 6, '#fff1f6')).join('')}<g transform="translate(72 104) scale(.32)">${candyCastle()}</g><path d="M0 104Q160 88 320 104V190H0Z" fill="#a6e6cf"/><path d="M0 128Q70 118 128 132L118 146Q60 136 0 146Z" fill="#ffb6d0"/><path d="M34 192C104 164 176 146 172 100H186C196 146 250 164 286 192Z" fill="#f3c68a"/><path d="M34 192C104 164 176 146 172 100M186 100C196 146 250 164 286 192" fill="none" stroke="#fff" stroke-width="10"/><path d="M34 192C104 164 176 146 172 100M186 100C196 146 250 164 286 192" fill="none" stroke="#f0407f" stroke-width="10" stroke-dasharray="12 12"/><g transform="translate(40 174) scale(.36)">${cupShape('#fff', '#ffd3e4', '#8f7be8')}</g><g transform="translate(286 158) scale(.36)">${coneShape('#ffe9a8', '#ffd84d', '#ff6b8b')}</g><g transform="translate(236 142) scale(.3)">${gumShape('#4fb4f0', '#2f8fd8')}</g><g transform="translate(172 178) scale(.24)">${jellyShape}</g>${starShape(172, 116, 8)}`;
  if (!n) return `<rect width="320" height="190" fill="#9fdff0"/><circle cx="46" cy="42" r="20" fill="#ffe07a"/>${RAINBOW.map((k, i) => `<circle cx="120" cy="118" r="${92 - i * 6}" fill="none" stroke="${k}" stroke-width="6.5" opacity=".7"/>`).join('')}${c(252, 34, .3, -1)}<path d="M0 104Q70 76 150 98T320 88V190H0Z" fill="#a4dba4"/><g transform="translate(236 96) scale(.3)">${castleShape()}</g><path d="M0 116Q120 92 200 104T320 104V190H0Z" fill="#7bc96d"/><path d="M44 190C110 158 190 146 196 106H204C214 146 246 158 292 190Z" fill="#ffe6bd" stroke="#fff" stroke-width="9"/><path d="M44 190C110 158 190 146 196 106M204 106C214 146 246 158 292 190" fill="none" stroke="#f0407f" stroke-width="9" stroke-dasharray="13 13"/><g transform="translate(52 158) scale(.36)">${treeShape('#ff9ec4', '#f07fae', '#fff')}</g><g transform="translate(284 158) scale(.34)">${lollyShape('#8fd3ff')}</g>${starShape(176, 152, 10)}`;
  const e = (u, up) => up ? `${50 + u * 226} 192C${126 + u * 104} 152 ${196 + u * 38} 134 ${174 + u * 14} 92` : `${174 + u * 14} 92C${196 + u * 38} 134 ${126 + u * 104} 152 ${50 + u * 226} 192`;
  return `<rect width="320" height="190" fill="#28308c"/><rect y="92" width="320" height="98" fill="#6a53bd"/><rect y="140" width="320" height="50" fill="#b27fd0"/>${[[20, 20], [60, 48], [112, 18], [150, 50], [190, 26], [224, 62], [302, 82], [12, 76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join('')}<circle cx="264" cy="44" r="27" fill="#fff1c9"/><circle cx="256" cy="38" r="5" fill="#f6d999"/><circle cx="272" cy="52" r="3.5" fill="#f6d999"/>${c(62, 96, .5, 2)}<g transform="translate(74 94) scale(.3)">${castleShape(...NIGHT_CASTLE)}</g>${c(74, 98, .44, 0)}${c(282, 112, .5, 2)}<path d="M${e(-.03, 1)}L${e(1.03, 0)}Z" fill="#fff"/>${['#ff7d9c', '#ffb066', '#ffe071', '#7fdca0', '#74c8f7', '#bd98f0'].map((k, i) => `<path d="M${e(i / 6, 1)}L${e((i + 1) / 6, 0)}Z" fill="${k}"/>`).join('')}<g transform="translate(184 150) scale(.16)">${ringShape}</g>${c(16, 176, .5, 1)}${c(308, 180, .5, 1)}`;
}
