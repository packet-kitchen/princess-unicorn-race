/* ---------- Choices ---------- */
const MANES = [
  { name: 'Rainbow mane', mane: RAINBOW },
  { name: 'Pink mane', mane: ['#e0508f', '#ff8fb8', '#ffc2d9', '#ff8fb8', '#e0508f', '#ff6fa5'] },
  { name: 'Sea blue mane', mane: ['#2f9fd8', '#8fdcf5', '#5b7be8', '#8fdcf5', '#2f9fd8', '#5b7be8'] },
  { name: 'Sunshine mane', mane: ['#ff7a59', '#ff9a3d', '#ffd84d', '#ffb84a', '#ff9a3d', '#ff7a59'] }];
const DRESSES = [
  { name: 'Pink dress', dress: '#f0407f', dress2: '#ff86b1', trim: '#ffe0ec' },
  { name: 'Purple dress', dress: '#6a48d7', dress2: '#9d82f2', trim: '#e9e2ff' },
  { name: 'Blue dress', dress: '#2f8fd8', dress2: '#7cc8f5', trim: '#e2f6ff' },
  { name: 'Green dress', dress: '#28a583', dress2: '#74d9b8', trim: '#e0fff2' },
  // from here on they come from the shop
  { id: 'sunny', name: 'Sunshine dress', price: 25, dress: '#ffc629', dress2: '#ffe37d', trim: '#fff6d0' },
  { id: 'cherry', name: 'Cherry dress', price: 25, dress: '#d92c48', dress2: '#ff7d8c', trim: '#ffe3e6' },
  { id: 'dotty', name: 'Dotty dress', price: 40, dress: '#18aeb8', dress2: '#74dfe0', trim: '#e4fdff', print: 'dots' },
  { id: 'starry', name: 'Starry night dress', price: 60, dress: '#2b2f86', dress2: '#4b53b8', trim: '#dfe2ff', print: 'stars' },
  { id: 'rainbow', name: 'Rainbow dress', price: 90, dress: '#ff6b8b', dress2: '#ffa24d', trim: '#fff', print: 'rainbow' }];
const FREE = 4;                       // the first four dresses are hers from the start
const HAIRS = [
  { name: 'Brown hair', hair: '#7a4526', hair2: '#96592f', skin: '#f4c9a4', skin2: '#e3a97f' },
  { name: 'Blonde hair', hair: '#f0b63c', hair2: '#ffd470', skin: '#fbd9bd', skin2: '#edb896' },
  { name: 'Black hair', hair: '#2f2036', hair2: '#54395f', skin: '#9a5d3c', skin2: '#7d472b' },
  { name: 'Red hair', hair: '#b5482c', hair2: '#dc6b45', skin: '#f7cfae', skin2: '#e6ab85' }];
// The shop. She wears one thing from each shelf; prices are in stars
const SHELVES = [
  { slot: 'dress', name: 'Dresses', things: DRESSES.slice(FREE) },
  { slot: 'shoes', name: 'Shoes', things: [{ id: 'ruby', name: 'Ruby slippers', price: 20 }, { id: 'rain', name: 'Rain boots', price: 30 }, { id: 'boots', name: 'Star boots', price: 40 }, { id: 'glass', name: 'Glass slippers', price: 60 }] },
  { slot: 'band', name: 'Hair bands', things: [{ id: 'bow', name: 'Big bow', price: 20 }, { id: 'daisy', name: 'Daisy band', price: 30 }, { id: 'cat', name: 'Cat ears', price: 40 }, { id: 'bunny', name: 'Bunny ears', price: 40 }, { id: 'bopper', name: 'Bouncy stars', price: 60 }] },
  { slot: 'back', name: 'Wings and capes', things: [{ id: 'cape', name: 'Super cape', price: 40 }, { id: 'teddy', name: 'Teddy backpack', price: 50 }, { id: 'butterfly', name: 'Butterfly wings', price: 80 }, { id: 'fairy', name: 'Fairy wings', price: 100 }] },
  { slot: 'pet', name: 'For the unicorn', things: [{ id: 'tailbow', name: 'Tail bow', price: 25 }, { id: 'garland', name: 'Flower garland', price: 40 }, { id: 'socks', name: 'Rainbow socks', price: 50 }, { id: 'blanket', name: 'Star blanket', price: 70 }] },
  { slot: 'trail', name: 'Magic trails', things: [{ id: 'bubbles', name: 'Bubble trail', price: 30 }, { id: 'hearts', name: 'Heart trail', price: 40 }, { id: 'petals', name: 'Flower trail', price: 50 }, { id: 'sparkle', name: 'Rainbow sparkles', price: 80 }] }];
const THINGS = new Map(SHELVES.flatMap(s => s.things.map(t => [t.id, { ...t, slot: s.slot }])));
const look = (m, d, h) => ({ ...BASE, ...MANES[m], ...DRESSES[d], ...HAIRS[h] });
const ORANGE = { ...BASE, ...HAIRS[2], mane: ['#ff9a3d', '#ffd84d', '#ff7a59'], dress: '#f59a1c', dress2: '#ffc55c', trim: '#fff2d4' };

const VERSION = 7;                    // shown on the start screen: add 1 with every update
const RIDERS = ['Amy', 'Roma'];       // who can ride; each keeps her own outfit and best score

const KEY = 'princess-unicorn-race';
// What is kept for each rider: her looks, her most stars on each track (best = Rainbow Meadow), and her shop things.
// got = stars earned, counted for each device, so that two devices can be added together; own = things bought
const whole = (v, max = 99999) => Number.isInteger(v) && v >= 0 && v <= max ? v : 0;
function tidy(o, i) {
  const own = [...THINGS.keys()].filter(id => Array.isArray(o.own) && o.own.includes(id)), got = {}, wear = {}, dress = whole(o.dress, DRESSES.length - 1);
  // versions 3 and 4 had no shop: start her off with the stars of her best races
  const earned = o.got && typeof o.got === 'object' ? { ...o.got } : { gift: whole(o.best) + whole(o.sky) };
  // two devices that could not reach each other may have spent the same stars: let her off, or new stars would seem to vanish
  const short = own.reduce((a, id) => a + THINGS.get(id).price, 0) - Object.values(earned).reduce((a, v) => a + whole(v), 0); if (short > 0) earned.free = whole(earned.free) + short;
  for (const k of Object.keys(earned).sort()) if (whole(earned[k])) got[k] = earned[k];
  for (const { slot } of SHELVES) { const id = o.wear && o.wear[slot]; if (own.includes(id) && THINGS.get(id).slot === slot) wear[slot] = id; }
  return { mane: whole(o.mane, 3), dress: dress < FREE || own.includes(DRESSES[dress].id) ? dress : i, hair: whole(o.hair, 3), best: whole(o.best), sky: whole(o.sky), candy: whole(o.candy), got, own, wear, at: whole(o.at, 1e14) };
}
let save = { who: 0, dev: Math.random().toString(36).slice(2, 8), riders: RIDERS.map((n, i) => tidy({ mane: i, dress: i, hair: i, got: {} }, i)) }, muted = false;
try {
  const old = JSON.parse(localStorage.getItem(KEY) || '{}');
  if (/^[a-z0-9]{1,8}$/.test(old.dev)) save.dev = old.dev;
  if (Array.isArray(old.riders)) { save.who = whole(old.who, RIDERS.length - 1); save.riders = save.riders.map((r, i) => old.riders[i] ? tidy(old.riders[i], i) : r); }
  else if ('dress' in old) save.riders[0] = tidy({ ...old, best: 0, got: {} }, 0);   // versions 1 and 2 had one outfit and no names
  // the first purse of a device counts as that device's own, so that the first purses of two devices add up
  save.riders = save.riders.map((r, i) => { if (!r.got.gift) return r; const got = { ...r.got, ['g' + save.dev]: r.got.gift }; delete got.gift; return tidy({ ...r, got }, i); });
} catch (e) { /* private mode: play on without saving */ }
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { /* same */ } };
const me = () => save.riders[save.who], myName = () => RIDERS[save.who];
const keep = () => { store(); backUpSoon(); }, changed = () => { me().at = Date.now(); keep(); };
const purse = (r = me()) => Math.max(0, Object.values(r.got).reduce((a, b) => a + b, 0) - r.own.reduce((a, id) => a + THINGS.get(id).price, 0));
const mine = (r = me()) => ({ ...look(r.mane, r.dress, r.hair), ...r.wear });

/* ---------- The shared copy of the save, so that every device has the same stars and things. It is on the home server
   that serves the game (server/unicorn_progress.py), or, on claude.ai, in the player's own storage there. The game never waits
   for it, and plays on with the copy in this browser where there is none ---------- */
let far = null, farHome = false, busyFar = false, moreFar = false, farTimer = 0, farLast = 0;
const backUpSoon = (wait = 400) => { if (far) { clearTimeout(farTimer); farTimer = setTimeout(backUp, wait); } };
// Has another device done something? Asked whenever she comes to a screen where it shows
const lookFar = () => { if (far && !document.hidden && Date.now() - farLast > 3000) backUpSoon(30); };
const farSays = text => { $('version').textContent = 'Version ' + VERSION + (text ? ' · ' + text : ''); };
// Two copies of one rider become one: nothing she earned or bought is lost, and the newest outfit wins
function blend(a, b, i) {
  const got = { ...a.got }; for (const k of Object.keys(b.got)) got[k] = Math.max(got[k] || 0, b.got[k]);
  return tidy({ ...(b.at > a.at ? b : a), best: Math.max(a.best, b.best), sky: Math.max(a.sky, b.sky), candy: Math.max(a.candy, b.candy), got, own: [...a.own, ...b.own] }, i);
}
// far(riders) hands over this device's copy and gives back what is stored now, with it added
async function backUp() {
  if (!far) return; if (busyFar) { moreFar = true; return; } busyFar = true; moreFar = false; clearTimeout(farTimer); farLast = Date.now();
  try {
    for (let n = 0; n < 4; n++) {
      const stored = await far(JSON.parse(JSON.stringify(save.riders))), there = RIDERS.map((r, i) => stored[i] ? tidy(stored[i], i) : null);
      const before = JSON.stringify(save.riders); save.riders = save.riders.map((r, i) => there[i] ? blend(r, there[i], i) : r);
      const now = JSON.stringify(save.riders); if (now !== before) { store(); refresh(); }
      if (now === JSON.stringify(there)) break;                    // the same on both sides
    }
    farSays('shared with all devices');
  } catch (e) { farSays('sharing is waiting'); farTimer = setTimeout(backUp, 20000); } finally { busyFar = false; }   // she plays on; it is sent later
  if (moreFar) backUpSoon();
}
const ask = async body => {
  const stop = new AbortController(), t = setTimeout(() => stop.abort(), 8000);
  try {
    const r = await fetch('unicorn-race-progress', { cache: 'no-store', signal: stop.signal, ...body && { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: true } });
    if (r.status === 404 || r.status === 501 || r.ok && !(r.headers.get('Content-Type') || '').includes('json')) return null;   // a web server without the add-on
    if (!r.ok) throw new Error(r.status); const got = await r.json(); if (!Array.isArray(got.riders)) throw new Error('not a save'); return got.riders;
  } finally { clearTimeout(t); }
};
async function findFar() {
  try {
    const c = window.claude;
    if (c && c.use) {
      const [db, user] = await Promise.all([c.use('db'), c.use('user')]), id = db && user && await user.id(); if (!id) return farSays('saved on this device');
      const doc = db.doc(`data/users/${id}/game`);
      far = async riders => {
        const snap = await doc.get(); if (snap.metadata && snap.metadata.fromCache) throw new Error('not sure yet');   // never write over what may be there
        const body = snap.exists ? snap.data() : null, there = riders.map((r, i) => body && Array.isArray(body.riders) && body.riders[i] ? tidy(body.riders[i], i) : null);
        const both = riders.map((r, i) => there[i] ? blend(r, there[i], i) : r);
        if (JSON.stringify(both) !== JSON.stringify(there) && both.some(r => r.at || Object.keys(r.got).length)) await doc.set({ riders: both });
        return both;
      };
    } else if (location.protocol.startsWith('http')) {
      let there; try { there = await ask(); } catch (e) { farSays('sharing is waiting'); setTimeout(findFar, 20000); return; }   // the server is starting, or the Wi-Fi is away
      if (!there) return farSays('saved on this device'); farHome = true; far = async riders => { const now = await ask({ riders }); if (!now) throw new Error('gone'); return now; };
    } else return farSays('saved on this device');
    backUp();
  } catch (e) { farSays('saved on this device'); }
}
// A friend never wears the same dress as the player
const friendsLooks = () => [me().dress === 4 ? { ...ORANGE, ...DRESSES[1] } : ORANGE, me().dress === 2 ? look(1, 0, 1) : look(2, 2, 1), me().dress === 3 ? look(1, 1, 3) : { ...look(0, 3, 3), mane: ['#3fbf8f', '#a5ecc8', '#2a9d8f'] }];

/* ---------- Tuning: change these to make the game easier or harder ---------- */
const SPEED = 6, BOOST = 9.2, STEER = 1.75, STARS_PER_BOOST = 10;
// The race is made for a young child to win. Each friend rides a little ahead of her (LEAD) until this far into the
// race (LET_PAST, 0..1), then lets her by and stays behind. Bigger LET_PAST = the friends hold the lead for longer.
// A good rider can get by sooner, but for good only after two thirds of that distance.
const LEAD = [2, 3.4, 4.8], LET_PAST = [.25, .45, .66];
// What a mistake costs: speed left on the grass, speed left after a bump, and for how many seconds
const GRASS = .88, BUMP = .75, BUMP_TIME = .45;
// How close she must ride to a star, ring or jelly to catch it, and to a mushroom or puddle to bump into it
const CATCH = .42, BUMP_NEAR = .2;
const SEG = .3, VIEW = 130, PLAYER_Z = 1.2;
const RIDER = .00221 * .7;            // how big riders are: road half-widths per drawing unit

// Which track: 0 Rainbow Meadow, 1 Starlight Sky, 2 Candy Kingdom
const TRACKS = [{ name: 'Rainbow Meadow', key: 'best', cls: 'meadow' }, { name: 'Starlight Sky', key: 'sky', cls: 'sky' }, { name: 'Candy Kingdom', key: 'candy', cls: 'candy' }];
let track = 0, sky = false, candy = false;
const choose = n => { track = n; sky = n === 1; candy = n === 2; };

/* ---------- Page pieces ---------- */
const $ = id => document.getElementById(id);
const app = $('app'), cv = $('cv'), g = cv.getContext('2d', { alpha: false });
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let W = 0, H = 0, U = 0, HOR = 0, CAM_H = .93, dpr = 1, quality = 2;
function layout() {
  W = app.clientWidth || 1; H = app.clientHeight || 1;
  const tall = W < H;
  app.classList.toggle('tall', tall);
  app.style.fontSize = 16 * (tall ? Math.min(W / 640, H / 1140) : Math.min(W / 1280, H / 720)) + 'px';
  U = Math.min(H * .6, W * .62); HOR = H * (tall ? .36 : .44); CAM_H = tall ? Math.min(1.5, Math.max(.93, (H * .72 - HOR) * PLAYER_Z / U)) : .93;
  dpr = Math.min(quality, devicePixelRatio || 1);
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  $('startBack').setAttribute('viewBox', tall ? '620 0 560 720' : '0 0 1280 720');
  draw(); if (app.dataset.on === 'end') podium();
}

/* ---------- Sprites: SVG drawings turned into ready-to-draw pictures ---------- */
const SP = {};
// box = [left, top, width, height] in drawing units; k = road half-widths per unit; px = largest height needed on screen
async function sprite(name, svg, box, k, px) {
  const [x, y, w, h] = box, s = Math.max(.1, px / h), img = new Image();
  img.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(w * s)}" height="${Math.ceil(h * s)}" viewBox="${x} ${y} ${w} ${h}">${svg}</svg>`);
  await new Promise((ok, no) => { img.onload = ok; img.onerror = no; });
  const steps = []; let cw = Math.ceil(w * s), ch = Math.ceil(h * s), from = img;
  do {                                 // half-size copies keep far-away things smooth
    const c = document.createElement('canvas'); c.width = Math.max(1, cw); c.height = Math.max(1, ch);
    c.getContext('2d').drawImage(from, 0, 0, c.width, c.height); steps.push(c); from = c; cw >>= 1; ch >>= 1;
  } while (ch > 14 && steps.length < 6);
  SP[name] = { steps, w: w * k, h: h * k, ax: -x / w, ay: -y / h };
}
const FRAMES = 12;
async function riderSprites(name, c, px, wings = false) {
  const box = wings ? [-50, -34, 492, 534] : [-10, -34, 420, 534];   // room above her head for bunny ears
  await Promise.all(Array.from({ length: FRAMES }, (_, i) => sprite(name + i, rearView(c, i / FRAMES, wings), box, RIDER, px * 1.09)));
  // move the anchor to between the hooves
  for (let i = 0; i < FRAMES; i++) { SP[name + i].ax = (196 - box[0]) / box[2]; SP[name + i].ay = (482 - box[1]) / box[3]; }
}
const big = () => Math.min(900, Math.max(260, U * dpr));
async function skySprites() {
  const p = big() * .8, cloud = [-130, -90, 260, 130];
  await Promise.all([...LILAC.map((c, i) => sprite('cl' + i, cloudShape(0, 0, 1, ...c), cloud, .0044, p * .7)),
    sprite('hop0', cloudBunny('#fff', '#ffe0ec', '#ffd84d'), [-110, -220, 250, 260], .0027, p * .7), sprite('hop1', cloudBunny('#d9a878', '#f7e2c8', '#5fd6e8'), [-110, -220, 250, 260], .0027, p * .7),
    sprite('gem0', gemShape('#a5f0f5', '#5fd6e8', '#e0fdff'), [-110, -156, 220, 190], .0036, p * .7), sprite('gem1', gemShape('#ffc2e0', '#ff8fc4', '#ffe6f3'), [-110, -156, 220, 190], .0036, p * .7),
    sprite('balloon', balloonShape, [-100, -286, 200, 290], .0036, p), sprite('nap', napShape, [-110, -130, 220, 140], .0024, p * .5),
    sprite('ring', ringShape, [-160, -312, 320, 326], .0029, p * 1.1), sprite('star', starShape(0, 0, 40), [-54, -54, 108, 112], .0024, p * .4),
    sprite('arch', archShape('start'), [-350, -430, 700, 440], .0042, p * 1.3), sprite('finish', archShape('finish'), [-350, -430, 700, 440], .0042, p * 1.3),
    sprite('castleN', castleShape(...NIGHT_CASTLE), [-130, -310, 260, 312], .0024, Math.min(1100, U * 1.6 * dpr))]);
}
async function candySprites() {
  const p = big() * .8, K = .0050, one = (name, art, box, k, px) => sprite(name, art, box, k, px);
  await Promise.all([
    ...[['#fff', '#ffd3e4', '#8f7be8'], ['#ff9ec4', '#f07fae', '#f5a353'], ['#d3b4f5', '#a97be8', '#ff7fa8']].map((c, i) => one('cup' + i, cupShape(...c), [-96, -230, 192, 240], K, p)),
    ...['#ff7fa8', '#5bbcf2', '#ffc93d'].map((c, i) => one('pop' + i, lollyShape(c), [-100, -216, 200, 226], .0046, p)),
    ...[['#ff6b8b', '#e0456b'], ['#4fb4f0', '#2f8fd8'], ['#ffc93d', '#ef9f1f'], ['#8f7be8', '#6f58d6'], ['#5fd08a', '#38ad68']].map((c, i) => one('gum' + i, gumShape(...c), [-48, -82, 96, 92], .0042, p * .5)),
    ...['#f0407f', '#e5304f', '#8f5be0'].map((c, i) => one('cane' + i, caneShape(c), [-56, -218, 120, 236], .0048, p)),
    one('cone0', coneShape('#ffc2dc', '#ff8fb8', '#8f7be8'), [-76, -212, 152, 222], K, p), one('cone1', coneShape('#fff3c4', '#ffd84d', '#ff6b8b'), [-76, -212, 152, 222], K, p), one('cone2', coneShape('#dccbff', '#b9a6f2', '#ff6b8b'), [-76, -212, 152, 222], K, p),
    one('ginger0', gingerShape('#4fb4f0', '#ff6b8b'), [-82, -166, 224, 176], .0029, p * .6), one('ginger1', gingerShape('#ffd84d', '#4fb4f0'), [-82, -166, 224, 176], .0029, p * .6),
    ...[0, 1, 2].map(i => one('crumb' + i, crumbShape(i), [-44, -26, 90, 36], .0034, p * .2)),
    one('mallow', mallowShape, [-84, -116, 176, 136], .0025, p * .5), one('syrup', syrupShape, [-120, -56, 240, 66], .0026, p * .3), one('jelly', jellyShape, [-110, -182, 220, 202], .0026, p * .7),
    one('star', starShape(0, 0, 40), [-54, -54, 108, 112], .0024, p * .4), one('swirl', swirlShape, [-70, -70, 140, 140], .0024, p * .6),
    one('arch', archShape('start'), [-350, -430, 700, 440], .0042, p * 1.3), one('finish', archShape('finish'), [-350, -430, 700, 440], .0042, p * 1.3), one('donut', donutArch, [-350, -480, 700, 540], .0042, p * 1.4),
    one('castleC', candyCastle(), [-130, -330, 260, 332], .0024, Math.min(1100, U * 1.6 * dpr)), one('puff0', cloudShape(0, 0, 1, '#ffe3ef', '#ffc6dd'), [-130, -90, 260, 130], .0024, p * .5), one('puff1', cloudShape(0, 0, 1, '#ffffff', '#f3dcf5'), [-130, -90, 260, 130], .0024, p * .5)]);
}
async function scenerySprites() {
  const p = big() * .8, K = .0046, box = [-100, -216, 200, 226];
  await Promise.all([
    sprite('tree0', treeShape('#ff9ec4', '#f07fae', '#fff'), box, K, p), sprite('tree1', treeShape('#7ed08a', '#55b56b', '#ff6b8b'), box, K, p), sprite('tree2', treeShape('#ffc27a', '#f5a353', '#fff'), box, K, p),
    sprite('lolly0', lollyShape('#ff7fa8'), box, K, p), sprite('lolly1', lollyShape('#8fd3ff'), box, K, p), sprite('lolly2', lollyShape('#ffd05c'), box, K, p),
    ...['#fff', '#ff9ec4', '#c79bf2', '#ffb35c'].map((c, i) => sprite('flower' + i, flowerShape(c), [-26, -76, 52, 80], .0031, p * .3)),
    sprite('bunny0', bunnyShape('#fff', '#ffe0ec', '#f0407f'), [-60, -206, 200, 214], .0025, p * .6), sprite('bunny1', bunnyShape('#d9a878', '#f7e2c8', '#4fb4f0'), [-60, -206, 200, 214], .0025, p * .6),
    sprite('mushroom', mushroomShape, [-88, -136, 176, 146], .0024, p * .5), sprite('puddle', puddleShape, [-120, -56, 240, 66], .0026, p * .3),
    sprite('star', starShape(0, 0, 40), [-54, -54, 108, 112], .0024, p * .4),
    sprite('arch', archShape('start'), [-350, -430, 700, 440], .0042, p * 1.3), sprite('finish', archShape('finish'), [-350, -430, 700, 440], .0042, p * 1.3), sprite('rainbow', archShape('rainbow'), [-390, -440, 780, 452], .0040, p * 1.3),
    sprite('castle', castleShape(), [-130, -310, 260, 312], .0024, Math.min(1100, U * 1.6 * dpr)), sprite('cloud', cloudShape(0, 0, 1), [-130, -90, 260, 130], .0024, p * .5)]);
}
// Draw a sprite with its foot at x, y; s = pixels per road half-width; clip = hide what is behind a hill
function put(name, x, y, s, clip = 1e9, sx = 1, turn = 0) {
  const q = SP[name]; if (!q) return;
  const w = q.w * s, h = q.h * s; if (h < 1.5) return;
  const l = x - w * q.ax, t = y - h * q.ay;
  if (l > W + 60 || l + w < -60 || t > H + 40) return;
  let i = 0; while (i < q.steps.length - 1 && q.steps[i + 1].height >= h * dpr) i++;
  const c = q.steps[i];
  if (sx !== 1 || turn) {
    g.save(); g.translate(x, y); g.rotate(turn); g.scale(sx, 1); g.drawImage(c, -w * q.ax, -h * q.ay, w, h); g.restore(); return;
  }
  const vis = Math.min(1, (clip - t) / h); if (vis <= 0) return;
  g.drawImage(c, 0, 0, c.width, c.height * vis, l, t, w, h * vis);
}

/* ---------- The track ---------- */
let road = [], FIN = 0;
function buildRoad() {
  road = []; let y = 0;
  const ease = t => t * t * (3 - 2 * t);
  const add = (n, curve, dy) => {
    const y0 = y;
    for (let i = 0; i < n; i++) {
      const t = i / n, e = Math.min(1, t * 4, (1 - t) * 4);
      y = y0 + dy * ease((i + 1) / n);
      road.push({ c: curve * ease(Math.max(0, e)) * SEG * SEG, y, side: [] });
    }
  };
  if (sky) { add(70, 0, 0); for (const [n, c, d] of [[150, .15, 1], [150, -.17, -.9], [90, 0, 1.1], [150, -.13, -1.2], [160, .18, .9], [80, 0, -.8], [150, .12, 1.1], [150, -.18, -1], [130, .16, .8], [110, -.08, -.9], [110, 0, .4]]) add(n, c, d); }
  else if (candy) { add(70, 0, 0); for (const [n, c, d] of [[120, -.15, .5], [70, 0, 1.2], [110, .17, -1], [110, -.16, .4], [60, 0, .9], [130, .18, -.5], [70, 0, -.9], [120, -.14, 1], [120, .15, -.4], [80, 0, .8], [130, -.18, -1], [100, .12, .5], [110, -.1, .6], [120, 0, -.3]]) add(n, c, d); }
  else {
    add(70, 0, 0); add(130, .13, .9); add(60, 0, -.5); add(150, -.15, .3); add(60, .05, -1.1);
    add(120, .16, 0); add(70, 0, 1.3); add(110, -.12, -.9); add(110, -.1, .6); add(90, .15, -.4);
    add(60, 0, .8); add(140, .14, -.6); add(70, -.05, 0); add(140, -.16, .5); add(120, 0, -.4);
  }
  FIN = road.length * SEG; add(160, 0, 0);
  let heading = 0, across = 0; for (const s of road) { s.t = heading; s.X = across; across += heading + s.c / 2; heading += s.c; s.h = s.t; }
  const end = road[Math.round(FIN / SEG)].h; for (const s of road) s.h -= end;
  // things beside the road
  const at = (z, k, l, up = 0) => { const s = road[Math.floor(z / SEG)]; if (s) s.side.push({ k, l, up }); };
  if (candy) for (let i = 130; i < FIN / SEG - 40; i += 170) for (let j = 0; j < 14; j++) road[i + j].milk = j === 0 || j === 13 ? 2 : 1;   // rivers of strawberry milk run under the road
  let n = 0; const any = (a, b) => a + Math.random() * (b - a);
  if (sky) {
    for (let z = 1.5; z < road.length * SEG - 2; z += 1.5, n++) {
      const s = n % 2 ? 1 : -1;
      at(z, 'cl' + n % 3, s * any(1.9, 3), any(-.75, -.2)); at(z + .7, 'cl' + (n + 1) % 3, -s * any(3, 6.5), any(-.9, .5));
      if (n % 4 === 1) at(z + .4, 'hop' + (n >> 2) % 2, -s * any(1.62, 1.8), -.12);
      if (n % 5 === 3) at(z + .5, 'gem' + n % 2, s * any(1.75, 2.3), any(-.3, 0));
      if (n % 11 === 6) at(z, 'balloon', s * any(2.3, 3.6), any(.2, .7));
    }
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) at(FIN - 1 - i * 1.5, 'hop' + i % 2, s * 1.65, -.12);
    return;
  }
  if (candy) {
    const land = (z, k, l) => { const s = road[Math.floor(z / SEG)]; if (s && !s.milk) at(z, k, l); }, big = ['cup', 'pop', 'cane', 'cone', 'cup', 'cone', 'pop'];
    for (let z = 4; z < road.length * SEG - 2; z += 2.1, n++) {
      const s = n % 2 ? 1 : -1; land(z, big[n % 7] + (n * 2 + (n >> 3)) % 3, s * any(1.8, 2.3));
      if (n % 3 === 0) land(z + .9, big[(n + 3) % 7] + n % 3, -s * any(3, 4.8));
      land(z + .5, 'gum' + n % 5, -s * any(1.4, 1.75)); if (n % 2) land(z + 1.3, 'gum' + (n * 3 + 1) % 5, s * any(1.4, 3.2));
      if (n % 5 === 2) land(z + 1, 'ginger' + (n >> 1) % 2, -s * 1.5);
      for (let i = 0; i < 4; i++) land(z + Math.random() * 2, 'crumb' + (n + i) % 3, (i % 2 ? -1 : 1) * any(1.3, 4));
    }
    for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { at(FIN - 1 - i * 1.3, 'ginger' + i % 2, s * 1.5); at(2 + i * 1.4, 'ginger' + (i + 1) % 2, s * 1.5); }
    return;
  }
  for (let z = 4; z < road.length * SEG - 2; z += 2.1, n++) {
    const side = n % 2 ? 1 : -1, l = side * (1.75 + Math.random() * .5);
    at(z, (n >> 1) % 3 ? 'tree' + n % 3 : 'lolly' + n % 3, l);
    if (n % 3 === 0) at(z + .8, (n % 2 ? 'lolly' : 'tree') + (n + 1) % 3, -side * (2.9 + Math.random() * 1.6));
    if (n % 5 === 2) at(z + 1, 'bunny' + (n >> 1) % 2, -side * 1.42);
    for (let i = 0; i < 3; i++) at(z + Math.random() * 2, 'flower' + (n + i) % 4, (Math.random() < .5 ? -1 : 1) * (1.28 + Math.random() * 2.2));
  }
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { at(FIN - 1 - i * 1.3, 'bunny' + i % 2, s * 1.45); at(2 + i * 1.4, 'bunny' + (i + 1) % 2, s * 1.45); }
}
let items = [], pads = [], arches = [];
function buildSkyItems() {
  items = []; pads = []; arches = [{ z: 6.6, k: 'arch' }, { z: FIN, k: 'finish' }];
  const lanes = [-.6, 0, .6], pick = a => a[Math.floor(Math.random() * a.length)], put = (z, l, k) => items.push({ z, l, k });
  let last = 0, n = 0;
  for (let z = 13; z < FIN - 14; z += 16.5, n++) {
    const lane = pick(lanes.filter(l => l !== last)), next = pick(lanes.filter(l => l !== lane)); last = next;
    if (n % 4 === 0) { for (let i = 0; i < 4; i++) put(z + i * 1.1, lane, 'star'); put(z + 5.4, lane, 'ring'); last = lane; }
    else if (n % 4 === 1) { const s = lane || 1; for (let i = 0; i < 6; i++) put(z + i * 1.1, Math.sign(s) * .58 * Math.cos(i / 5 * Math.PI), 'star'); put(z + 8, -Math.sign(s) * .6, 'ring'); last = -Math.sign(s) * .6; }
    else if (n % 4 === 2) { put(z, lane, 'ring'); put(z + 1.6, lane, 'star'); put(z + 4, (lane + next) / 2, 'star'); put(z + 7, next, 'ring'); }
    else { for (const l of lanes) if (l !== lane) put(z + 1.5, l, 'nap'); put(z + 1.5, lane, 'star'); put(z + 3, lane, 'star'); put(z + 6.5, lane, 'ring'); pads.push({ a: z + 4, b: z + 5.5, l: lane - .28, r: lane + .28 }); last = lane; }
  }
  items.sort((a, b) => a.z - b.z); ringsHere = items.filter(i => i.k === 'ring').length;
}
// Candy Kingdom: jellies throw her up to stars that hang in the air (up = how high)
function buildCandyItems() {
  items = []; pads = []; arches = [{ z: 6.6, k: 'arch' }, { z: FIN, k: 'finish' }];
  const lanes = [-.62, 0, .62], pick = a => a[Math.floor(Math.random() * a.length)], put = (z, l, k, up = 0) => items.push({ z, l, k, up }), bump = (z, l) => put(z, l, Math.random() < .55 ? 'mallow' : 'syrup');
  const gates = [1, 2, 3].map(i => FIN * i / 4 + 2);
  for (const z of gates) { arches.push({ z, k: 'donut' }); pads.push({ a: z, b: z + 1.5, l: -.98, r: .98 }); }
  let z = 13, n = 0, last = 0;
  while (z < FIN - 15) {
    const gate = gates.find(q => z < q + 3 && z + 10.5 > q); if (gate) { z = gate + 4; continue; }
    const lane = pick(lanes.filter(l => l !== last)), rest = lanes.filter(l => l !== lane), kind = n % 5; let long = 12;
    if (kind === 1 || kind === 4) {      // jump!
      for (let i = 0; i < 2; i++) put(z + 1 + i * 1.1, lane, 'star'); put(z + 3.6, lane, 'jelly'); if (n > 1) bump(z + 3.6, pick(rest));
      for (let i = 0; i < 4; i++) put(z + 5.2 + i * 1.3, lane, 'star', .5 + .22 * Math.sin((i + .5) / 4 * Math.PI)); long = 15;
    }
    else if (kind === 0) { for (let i = 0; i < 4; i++) put(z + i * 1.1, lane, 'star'); if (n) bump(z + 1.6, pick(rest)); }
    else if (kind === 2) { const s = Math.random() < .5 ? -1 : 1; for (let i = 0; i < 6; i++) put(z + i * 1.05, s * .6 * Math.cos(i / 5 * Math.PI), 'star'); }
    else { for (const l of rest) bump(z + 2, l); for (let i = 0; i < 3; i++) put(z + 2 + i, lane, 'star'); if (n % 2) pads.push({ a: z + 5.4, b: z + 6.9, l: lane - .26, r: lane + .26 }); }
    last = lane; z += long; n++;
  }
  items.sort((a, b) => a.z - b.z);
}
let rings = 0, ringsHere = 0;
function buildItems() {
  ringsHere = 0; if (candy) return buildCandyItems();
  if (sky) return buildSkyItems();
  items = []; pads = []; arches = [{ z: 6.6, k: 'arch' }, { z: FIN, k: 'finish' }];
  const lanes = [-.62, 0, .62], pick = a => a[Math.floor(Math.random() * a.length)];
  const star = (z, l) => items.push({ z, l, k: 'star' }), bump = (z, l) => items.push({ z, l, k: Math.random() < .5 ? 'mushroom' : 'puddle' });
  const gates = [1, 2, 3].map(i => FIN * i / 4 + 2);
  for (const z of gates) { arches.push({ z, k: 'rainbow' }); pads.push({ a: z, b: z + 1.5, l: -.98, r: .98 }); }
  let z = 13, n = 0, last = 0;
  while (z < FIN - 11) {
    const gate = gates.find(q => z < q + 3 && z + 8 > q); if (gate) { z = gate + 4; continue; }
    const others = lanes.filter(l => l !== last), lane = pick(others), easy = z < 42;
    if (n % 4 === 0 || easy) { for (let i = 0; i < 4; i++) star(z + i * 1.1, lane); if (!easy) bump(z + 1.6, pick(lanes.filter(l => l !== lane))); }
    else if (n % 4 === 1) { const s = Math.random() < .5 ? -1 : 1; for (let i = 0; i < 6; i++) star(z + i * 1.05, s * .6 * Math.cos(i / 5 * Math.PI)); }
    else if (n % 4 === 2) { for (const l of lanes) l === lane ? star(z + 2, l) : bump(z + 2, l); star(z + 3, lane); star(z + 4, lane); }
    else { pads.push({ a: z + 2.4, b: z + 3.9, l: lane - .26, r: lane + .26 }); star(z, lane); star(z + 1.1, lane); bump(z + 2.6, pick(lanes.filter(l => l !== lane))); }
    last = lane; z += 12; n++;
  }
  items.sort((a, b) => a.z - b.z);
}
const padAt = (z, x) => pads.find(p => z >= p.a && z <= p.b && x > p.l - .16 && x < p.r + .16);

/* ---------- The race ---------- */
const P = {}; let friends = [], state = 'menu', clock = 0, count = 0, bits = [], stars = 0, place = 4, toast = 0, cam = 0, camX = 0;
function resetRace() {
  buildItems();
  Object.assign(P, { z: PLAYER_Z + .2, x: 0, v: 0, sx: 0, slow: 0, boost: 0, glow: 0, hop: 0, hopV: 0, stride: 0, face: 1, want: 1, held: 0, hit: 0, steered: 0 });
  friends = sky ? [] : [[2, .62], [3.3, -.62], [4.6, .1]].map(([z, x], i) => ({ z: P.z + z, x, vx: 0, to: x, past: false, v: 0, stride: i * .3, i, hug: 0, think: 1 + i }));
  stars = 0; rings = 0; bits = []; cam = P.z - PLAYER_Z; camX = 0; clock = 0; count = 0; hud(true);
}
function step(dt) {
  clock += dt;
  if (toast > 0 && (toast -= dt) <= 0) $('say').className = '';
  if (state === 'count') {
    const c = Math.floor(clock / .9);
    if (c !== count) { count = c; if (c < 4) { say(['', '3', '2', '1'][c], .8, 'num'); sound('tick'); } else { say(`Go, ${myName()}!`, 1.2); sound('go'); state = 'race'; $('hint').hidden = true; music(true); } }
  }
  const racing = state === 'race', gone = state === 'home';
  const dir = racing ? (input.right ? 1 : 0) - (input.left ? 1 : 0) : 0;
  const off = !sky && Math.abs(P.x) > 1.08;
  P.slow = Math.max(0, P.slow - dt); P.boost = Math.max(0, P.boost - dt); P.hit = Math.max(0, P.hit - dt);
  P.glow += ((P.boost > 0 ? 1 : 0) - P.glow) * Math.min(1, dt * 7);
  let goal = racing ? P.boost > 0 ? BOOST : SPEED : gone ? Math.max(0, 5 - clock * 2.4) : 0;
  if (P.slow > 0) goal *= BUMP; if (off && P.boost <= 0) goal *= GRASS;
  P.v += (goal - P.v) * Math.min(1, dt * (goal > P.v ? 2 : 4.5));
  const seg = road[Math.min(road.length - 1, Math.floor(P.z / SEG))], pull = P.v / SPEED;
  P.sx += (dir * STEER - P.sx) * Math.min(1, dt * (dir ? 7 : 9));
  P.x += P.sx * Math.min(1, .35 + pull * .65) * dt * (state === 'race' ? 1 : 0) - (racing ? seg.c / SEG / SEG * pull * dt : 0); P.steered += Math.abs(dir) * dt;
  if (off && !dir) P.x -= Math.sign(P.x) * .9 * dt;       // the grass gently guides her back
  if (gone) P.x *= 1 - Math.min(1, dt * 1.2);
  const edge = sky ? .98 : 1.32;       // up in the sky a soft bumper keeps her on the road
  if (sky && Math.abs(P.x) > edge - .02) { if (dir === Math.sign(P.x) && racing && Math.random() < dt * 18) puff('#fff'); P.sx *= .5; }
  P.x = Math.max(-edge, Math.min(edge, P.x));
  P.held = dir && dir === Math.sign(P.held || dir) ? P.held + dir * dt : dir * dt;
  if (Math.abs(P.held) > .14) P.want = Math.sign(P.held);
  P.face += (P.want - P.face) * Math.min(1, dt * 14);
  if (P.hop > 0 || P.hopV > 0) { P.hop += P.hopV * dt; P.hopV -= (sky ? 3.4 : candy ? 4 : 7.5) * dt; if (P.hop <= 0) { P.hop = 0; P.hopV = 0; } }
  const old = P.z; P.z = Math.min(road.length * SEG - VIEW * SEG * .4, P.z + P.v * dt);
  const beat = Math.floor(P.stride * 2); P.stride += P.v * dt * .36; if (racing && Math.floor(P.stride * 2) !== beat && !P.hop) sound('hoof');
  if (off && racing && Math.random() < dt * 14) puff(candy ? '#fff' : '#8fd06a');
  if ((racing || gone) && P.v > 1.5 && me().wear.trail && Math.random() < dt * (calm.matches ? 4 : 17)) leave(TRAILS[me().wear.trail]);
  if (P.glow > .3 && !calm.matches && Math.random() < dt * 40) spark();
  for (const it of items) {
    if (it.got || it.z > P.z + (it.k === 'ring' ? .05 : .25)) { if (it.z > P.z + 1) break; continue; }
    if (it.z < old - .3) continue;
    const d = Math.abs(it.l - P.x);
    if (it.k === 'star' && d < CATCH && (!it.up || P.hop > .2)) { it.got = 1; stars++; sound('star', stars); burst(6, '#ffd84d'); if (stars % STARS_PER_BOOST === 0) boost(2.2, 'Rainbow boost!'); hud(); }
    else if (it.k === 'ring' && d < CATCH) { it.got = 2; rings++; P.hopV = 1; P.hop += .001; P.boost = Math.max(P.boost, .7); sound('ring', rings); burst(12, '#ffd84d'); hud(); }
    else if (it.k === 'jelly' && d < CATCH && P.hop < .1 && racing) { P.hop += .001; P.hopV = 2.4; sound('jelly'); say('Wheee!', 1); burst(12, '#b98cf5'); }
    else if (it.k !== 'star' && it.k !== 'ring' && it.k !== 'jelly' && d < BUMP_NEAR && P.hop < .2 && P.hit <= 0 && P.boost <= 0 && racing) {
      P.hit = 1.6; P.slow = BUMP_TIME;
      if (it.k === 'mushroom') { P.hopV = 2.1; sound('boing'); say('Boing!', .8); } else if (it.k === 'nap') { sound('poof'); say('Poof!', .8); burst(16, '#e6c9f2'); } else if (it.k === 'mallow') { P.hopV = 1.1; sound('squish'); say('Squish!', .8); burst(14, '#fff'); } else if (it.k === 'syrup') { sound('splash'); say('Splat!', .8); burst(16, '#ea6aa8'); } else { sound('splash'); say('Splash!', .8); burst(16, '#8fd0f7'); }
    }
  }
  if (racing && P.boost < .4 && padAt(P.z, P.x)) boost(1.5, 'Whoosh!');
  for (const f of friends) moveFriend(f, dt, racing || gone);
  const ahead = friends.filter(f => f.z > P.z).length + 1;
  if (racing && ahead !== place) { place = ahead; hud(); }
  if (racing && P.z >= FIN) finish();
  cam = P.z - PLAYER_Z; camX += (P.x * (W < H ? .8 : .62) - camX) * Math.min(1, dt * 9);
  for (const b of bits) { b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vy += b.g * dt; b.r += b.w * dt; }
  bits = bits.filter(b => b.t < b.life && b.y < H + 40);
  if (gone && clock > 2.6) showEnd();
}
function moveFriend(f, dt, go) {
  const gap = f.z - P.z;
  // The last friend waits until she has steered a little, so that doing nothing at all does not win
  const idle = f.i === 2 && P.steered < 4; if (!idle && P.z > FIN * LET_PAST[f.i] * (gap < -.6 ? .67 : 1)) f.past = true;
  let goal = 0;
  if (go && state === 'home') goal = SPEED * .9;
  else if (go && !f.past) goal = Math.max(3, Math.min(SPEED * (idle ? 1.25 : 1.06), P.v + (LEAD[f.i] - gap) * .8));      // just ahead of her, whatever her speed
  else if (go && gap > -.8) goal = Math.min(SPEED * .85, P.v * .8);                                      // let her by
  else if (go) goal = gap > -1.5 - f.i ? Math.min(SPEED * .93, P.v * .95) : gap < -6 - f.i ? Math.max(P.v, SPEED * .93) : SPEED * .93;   // follow, but not past her
  if (goal) goal *= 1 + .03 * Math.sin(clock * .7 + f.i * 2);
  f.v += (goal - f.v) * Math.min(1, dt * 1.6);
  f.z = Math.min(f.z + f.v * dt, FIN + 5 + f.i); f.stride += f.v * dt * .36;
  const lanes = [-.62, 0, .62], busy = l => items.some(i => i.k !== 'star' && i.z > f.z - .3 && i.z < f.z + 6 && Math.abs(i.l - l) < .3);
  if ((f.think -= dt) < 0) { f.think = 2.5 + Math.random() * 3; f.to = lanes[Math.floor(Math.random() * 3)]; }
  if (busy(f.to)) { const free = lanes.filter(l => !busy(l)).sort((a, b) => Math.abs(a - f.x) - Math.abs(b - f.x)); if (free.length) { f.to = free[0]; f.think = Math.max(f.think, 1.5); } }
  let drift = Math.max(-.6, Math.min(.6, (f.to - f.x) * 1.8));       // the sideways speed it would like
  for (const o of friends) if (o !== f) { const dz = Math.abs(o.z - f.z), dx = f.x - o.x; if (dz < 1 && Math.abs(dx) < .4) drift += (Math.sign(dx) || f.i - o.i) * (1 - dz) * (.4 - Math.abs(dx)) * 3; }
  f.hug = Math.max(0, f.hug - dt);
  if (gap < .5 && gap > -.25 && Math.abs(f.x - P.x) < .32) {         // a soft nudge, nobody slows down
    const s = Math.sign(f.x - P.x) || 1; drift = s * 1.1; P.sx -= s * 4 * dt; f.to = Math.max(-.8, Math.min(.8, P.x + s * .5)); f.think = 1.5;
    if (!f.hug && go) { f.hug = 2; sound('hello'); burst(5, '#ff6b8b'); }
  }
  f.vx += (drift - f.vx) * Math.min(1, dt * 5); f.x += f.vx * dt * Math.min(1, f.v / 3);
  f.x = Math.max(-.95, Math.min(.95, f.x));
}
function boost(t, text) { P.boost = Math.max(P.boost, t); sound('boost'); say(text, 1.1); }
function finish() {
  state = 'home'; clock = 0; me().got[save.dev] = (me().got[save.dev] || 0) + stars; changed(); music(false);   // the stars are hers as soon as she crosses the line
  sound('win'); say(sky ? 'Hooray!' : place === 1 ? 'You won!' : 'Finish!', 2.4); hud();
  if (!calm.matches) for (let i = 0; i < 90; i++) bits.push({ x: Math.random() * W, y: -Math.random() * H * .8, vx: 0, vy: H * (.25 + Math.random() * .2), g: 0, r: Math.random() * 6, w: 4 * Math.random() - 2, t: 0, life: 6, s: U * .022, c: RAINBOW[i % 6], k: 'paper' });
}

/* ---------- Little bits: sparkles, splashes, confetti ---------- */
const feet = () => [W / 2 + (P.x - camX) * U / PLAYER_Z, HOR + (CAM_H - P.hop) * U / PLAYER_Z];
function burst(n, c) { const [x, y] = feet(); for (let i = 0; i < n; i++) { const a = Math.PI * (1 + Math.random()); bits.push({ x: x + (Math.random() - .5) * U * .14, y: y - U * .1, vx: Math.cos(a) * U * .7, vy: Math.sin(a) * U * (.6 + Math.random() * .6), g: U * 2.2, r: 0, w: 5, t: 0, life: .7, s: U * .03, c, k: c === '#ffd84d' ? 'star' : 'dot' }); } }
function puff(c) { const [x, y] = feet(); bits.push({ x: x + (Math.random() - .5) * U * .22, y, vx: (Math.random() - .5) * U * .3, vy: -U * .4, g: U * 1.6, r: 0, w: 0, t: 0, life: .5, s: U * .02, c, k: 'dot' }); }
function spark() { const [x, y] = feet(); bits.push({ x: x + (Math.random() - .5) * U * .36, y: y - Math.random() * U * .36, vx: (Math.random() - .5) * U * .5, vy: U * .6, g: 0, r: 0, w: 4, t: 0, life: .6, s: U * .022, c: RAINBOW[Math.floor(Math.random() * 6)], k: 'star' }); }

function leave(t) { const [x, y] = feet(); bits.push({ x: x + (Math.random() - .5) * U * .34, y: y - Math.random() * U * .1, vx: (Math.random() - .5) * U * .5, vy: U * (t.up ? -.22 : .3), g: 0, r: Math.random() * 2 - 1, w: t.up ? 0 : 3 * Math.random() - 1.5, t: 0, life: .95, s: U * (.0021 + Math.random() * .0017), c: t.c[Math.floor(Math.random() * t.c.length)], k: 'trail', from: t }); }

/* ---------- Drawing one frame ---------- */
const shade = (a, b, t) => 'rgb(' + [1, 3, 5].map(i => Math.round(parseInt(a.substr(i, 2), 16) * (1 - t) + parseInt(b.substr(i, 2), 16) * t)) + ')';
const LAND = [['#7fcc66', '#8bd470'], ['#ffe6bd', '#ffdaa3'], ['#ffffff', '#f0407f'], ['#ff8fa8', '#ffb978', '#ffe27c', '#8fdca9', '#84caf5', '#bfa0ee']];   // ground, road, edges, rainbow
const SWEETS = [['#a6e6cf', '#99dec5'], ['#f3c68a', '#ecba79'], LAND[2], LAND[3], ['#ffc4da', '#ffb3cf']];            // the same, and strawberry milk
const tints = (haze, much, colours = LAND) => Array.from({ length: VIEW + 1 }, (_, n) => { const t = Math.min(1, n / VIEW) ** 1.3 * much; return colours.map(p => p.map(c => shade(c, haze, t))); });
const DAY = tints('#c9ebc0', .55), NIGHT = tints('#8f7bd8', .5), SWEET = tints('#ffe3e6', .55, SWEETS); let TINT = DAY;
function hill(y, amp, off, c, k) {
  g.fillStyle = c; g.beginPath(); g.moveTo(0, H);
  for (let i = 0; i <= 40; i++) { const x = W * i / 40, a = (x / U + off) * k; g.lineTo(x, y - amp * (1 + .6 * Math.sin(a) + .4 * Math.sin(a * 2.3 + 1.7))); }
  g.lineTo(W, H); g.fill();
}
// A row of puffy cloud tops along the horizon
function bank(y, r, off, c) {
  const gap = r * 1.35, i0 = Math.floor(off * U / gap) - 1; let q = g.createLinearGradient(0, y - r, 0, y + r * 3); q.addColorStop(0, c); q.addColorStop(.35, c); q.addColorStop(1, c + '00');
  g.fillStyle = c; g.beginPath();
  for (let i = i0; i * gap - off * U < W + r * 2; i++) { const x = i * gap - off * U, k = r * (.8 + .32 * Math.sin(i * 2.4)); g.moveTo(x + k, y); g.arc(x, y, k, Math.PI, 0); }
  g.fill(); g.fillStyle = q; g.fillRect(0, y - .5, W, r * 3);
}
const TWINKLE = Array.from({ length: 110 }, () => [Math.random(), Math.random(), .8 + Math.random() * 1.3, Math.random() * 6]);
function nightSky(turn, t) {
  let q = g.createLinearGradient(0, 0, 0, H); for (const [o, c] of [[0, '#141a5a'], [.4, '#3340a0'], [.68, '#8a63c9'], [1, '#ffa9c6']]) q.addColorStop(o, c); g.fillStyle = q; g.fillRect(0, 0, W, H);
  const time = calm.matches ? 0 : clock, wrap = x => ((x % 1) + 1) % 1; g.fillStyle = '#fff';
  for (const [x, y, r, p] of TWINKLE) { g.globalAlpha = .55 + .45 * Math.sin(time * 1.8 + p); g.beginPath(); g.arc(wrap(x - turn * U * .15 / W) * W, y * HOR * 1.05, r * Math.max(1, U / 400), 0, 7); g.fill(); }
  const f = (time % 8) / .9; if (f > 0 && f < 1) { const x = W * (.15 + .5 * f), y = HOR * (.12 + .4 * f), n = U * .22; g.globalAlpha = Math.sin(f * Math.PI); q = g.createLinearGradient(x - n, y - n * .42, x, y); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(1, '#fff'); g.strokeStyle = q; g.lineWidth = U * .012; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - n, y - n * .42); g.lineTo(x, y); g.stroke(); }
  g.globalAlpha = 1; const mx = W * .8 - turn * U * .25, my = HOR * .58, m = U * .19, disc = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  disc(mx, my, m * 1.35, 'rgba(255,241,201,.18)'); disc(mx, my, m, '#fff1c9'); disc(mx - m * .3, my - m * .22, m * .16, '#f6d999'); disc(mx + m * .1, my + m * .22, m * .1, '#f6d999'); disc(mx + m * .38, my - m * .34, m * .12, '#f6d999');
  bank(HOR + U * .02, U * .15, turn * .8, '#8871cd');
  const cx = W / 2 - turn * U * 1.15, cs = U * (.62 + .95 * t * t * t); put('castleN', cx, HOR - U * .01, cs);
  for (const [x, y, s, k] of [[-.26, .02, .42, 0], [.27, .03, .4, 0], [0, .05, .5, 1]]) put('cl' + k, cx + x * cs, HOR + y * cs, cs * s);
  bank(HOR + U * .09, U * .1, turn * 1.15, '#b094e4');
}
function candySky(turn, t) {
  const q = g.createLinearGradient(0, 0, 0, HOR), time = calm.matches ? 0 : clock; for (const [o, c] of [[0, '#ff93c2'], [.55, '#ffc6de'], [1, '#fff0d2']]) q.addColorStop(o, c); g.fillStyle = q; g.fillRect(0, 0, W, HOR + 2);
  const sx = W * .16 - turn * U * .25, sy = HOR * .62; g.fillStyle = 'rgba(255,246,207,.5)'; g.beginPath(); g.arc(sx, sy, U * .22, 0, 7); g.fill(); put('swirl', sx, sy, U * .95, 1e9, 1.0001, time * .12);
  for (const [x, y, s, k] of [[.2, .86, .6, 1], [.6, .62, .66, 0], [.93, .5, .9, 1], [1.3, .75, .7, 0]]) { const span = 1.5 * W; put('puff' + k, ((x * W - turn * U * .6 + time * 3) % span + span) % span - W * .2, HOR * y, U * s); }
  bank(HOR + U * .02, U * .19, turn * .7, '#ffd0e4'); bank(HOR + U * .05, U * .13, turn * .9, '#fff1f6');
  put('castleC', W / 2 - turn * U * 1.15, HOR + U * .01, U * (.62 + .95 * t * t * t));
  hill(HOR + 1, U * .045, turn * 1.15, '#b5ead6', 2.3);
  g.fillStyle = TINT[VIEW][0][0]; g.fillRect(0, HOR, W, H - HOR);
}
function backdrop() {
  const seg = road[Math.min(road.length - 1, Math.floor(P.z / SEG))] || { h: 0, c: 0 }, turn = (seg.h + seg.c * (P.z / SEG % 1)) * .34, t = Math.min(1, P.z / (FIN || 1));
  if (sky) return nightSky(turn, t); if (candy) return candySky(turn, t);
  let q = g.createLinearGradient(0, 0, 0, HOR); q.addColorStop(0, '#6ccdf0'); q.addColorStop(.75, '#c9f1f3'); q.addColorStop(1, '#fff3d6'); g.fillStyle = q; g.fillRect(0, 0, W, HOR + 2);
  const sx = W * .15 - turn * U * .25, sy = HOR * .6;
  g.fillStyle = 'rgba(255,246,207,.6)'; g.beginPath(); g.arc(sx, sy, U * .21, 0, 7); g.fill(); g.fillStyle = '#ffe07a'; g.beginPath(); g.arc(sx, sy, U * .145, 0, 7); g.fill();
  g.globalAlpha = .55; g.lineWidth = U * .037;
  RAINBOW.forEach((c, i) => { g.strokeStyle = c; g.beginPath(); g.arc(W * .4 - turn * U * .45, HOR * 1.25, U * (.63 - i * .035), Math.PI, 0); g.stroke(); }); g.globalAlpha = 1;
  for (const [x, y, s] of [[.2, .8, .62], [.62, .7, .6], [.93, .55, .9], [1.3, .75, .7]]) { const span = 1.5 * W, d = calm.matches ? 0 : clock * 3; put('cloud', ((x * W - turn * U * .6 + d) % span + span) % span - W * .2, HOR * y, U * s); }
  hill(HOR, U * .1, turn * .8, '#b6e2bd', 1.7);
  put('castle', W / 2 - turn * U * 1.15, HOR - U * .05, U * (.62 + .95 * t * t * t));
  hill(HOR + 1, U * .05, turn * 1.15, '#8ed086', 2.3);
  g.fillStyle = TINT[VIEW][0][0]; g.fillRect(0, HOR, W, H - HOR);
}
const quad = (c, x1, y1, w1, x2, y2, w2) => { g.fillStyle = c; g.beginPath(); g.moveTo(x1 - w1, y1); g.lineTo(x2 - w2, y2); g.lineTo(x2 + w2, y2); g.lineTo(x1 + w1, y1); g.fill(); };
const line = [];
function draw() {
  if (P.z === undefined) return;        // no race has started yet
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); backdrop();
  const near = Math.min(CAM_H * U / (H - HOR) * .9, .95), i0 = Math.floor(P.z / SEG), fz = P.z / SEG - i0;
  const yAt = i => road[Math.max(0, Math.min(road.length - 1, i))].y, py = yAt(i0) + (yAt(i0 + 1) - yAt(i0)) * fz, base = Math.floor((cam + near) / SEG), cy = py + CAM_H;
  // the bend is measured from where she is, so she always stays on the road she sees
  const s0 = road[Math.min(road.length - 1, i0)], slope = s0.t + s0.c * fz, x0 = s0.X + s0.t * fz + s0.c * fz * fz / 2;
  let top = H; line.length = 0;
  for (let n = 0; n <= VIEW; n++) {
    const i = base + n, z = Math.max(near, i * SEG - cam), s = U / z, x = road[Math.min(road.length - 1, Math.max(0, i))].X - x0 - slope * (Math.max(0, i) - i0 - fz);
    line.push({ i, z, s, X: W / 2 + (x - camX) * s, Y: Math.round((HOR + (cy - yAt(i)) * s) * dpr) / dpr, bend: x });
  }
  for (let n = 0; n < VIEW; n++) { const a = line[n], b = line[n + 1]; a.clip = top; a.seen = a.i >= 0 && b.Y < a.Y && (sky || b.Y < top); top = Math.min(top, b.Y); }
  for (let n = VIEW - 1; n >= 0; n--) {
    const a = line[n], b = line[n + 1]; if (!a.seen) continue;
    const k = Math.floor(a.i / 2) & 1, t = TINT[n], cut = Math.min(1, (Math.min(H + 2, sky ? H + 2 : a.clip) - b.Y) / (a.Y - b.Y)), ya = b.Y + (a.Y - b.Y) * cut, ax = b.X + (a.X - b.X) * cut, as = b.s + (a.s - b.s) * cut;
    if (sky) { quad('#5a3fa8', ax, ya + as * .1, as * 1.07, b.X, b.Y + b.s * .1, b.s * 1.07); quad('#ffffff', ax, ya, as * 1.07, b.X, b.Y, b.s * 1.07); }
    else {
      const milk = candy && road[a.i] && road[a.i].milk;
      g.fillStyle = milk === 2 ? '#fff' : t[milk ? 4 : 0][Math.floor(a.i / 4) & 1]; g.fillRect(0, b.Y, W, ya - b.Y);
      quad(t[2][k], ax, ya, as * 1.13, b.X, b.Y, b.s * 1.13); quad(t[1][k], ax, ya, as, b.X, b.Y, b.s);
    }
    const strip = (l, r, al) => { g.globalAlpha = al; const w = (r - l) / 6; for (let j = 5; j >= 0; j--) { const hi = l + w * (j + 1), m = (l + hi) / 2, half = (hi - l) / 2; quad(al === 1 ? RAINBOW[j] : t[3][j], ax + m * as, ya, half * as, b.X + m * b.s, b.Y, half * b.s); } g.globalAlpha = 1; };
    if (sky) {                           // the road is always a rainbow; bands of light race along it, brighter in a boost
      strip(-1, 1, .999); const lit = ((a.i >> 1) % 5 + 5) % 5 === 0 ? .3 : P.glow > .05 && k ? P.glow * .28 : 0;
      if (lit) { g.globalAlpha = lit; quad('#fff', ax, ya, as, b.X, b.Y, b.s); g.globalAlpha = 1; }
    } else if (P.glow > .03 && n < 100) strip(-1, 1, Math.min(.99, P.glow));
    else if (k && n < 60) { const [far, w, c] = candy ? [.87, .034, '#d9995a'] : [.335, .022, '#fff']; for (const l of [-far, far]) quad(c, ax + l * as, ya, as * w, b.X + l * b.s, b.Y, b.s * w); }
    const mid = (a.i + .5) * SEG; for (const p of pads) if (mid > p.a && mid < p.b) strip(p.l, p.r, 1);
    if (Math.abs(mid - FIN) < SEG) for (let j = 0; j < 12; j++) { const m = -1 + (j + .5) / 6; quad((j + a.i) & 1 ? '#4a2c5e' : '#fff', ax + m * as, ya, as / 12, b.X + m * b.s, b.Y, b.s / 12); }
  }
  // everything standing up, from far to near
  const spots = [], where = (z, l) => {
    const d = z - cam; if (d < near || d > (VIEW - 2) * SEG) return null;
    const q = z / SEG - line[0].i, n = Math.floor(q), a = line[n], b = line[n + 1]; if (!a || !b) return null;
    const t = q - n, s = U / d, bx = a.bend + (b.bend - a.bend) * t, wy = yAt(a.i) + (yAt(a.i + 1) - yAt(a.i)) * t;
    return { d, s, x: W / 2 + (bx + l - camX) * s, y: HOR + (cy - wy) * s, clip: a.clip === undefined ? 1e9 : a.clip + 1 };
  };
  const show = (z, l, f) => { const p = where(z, l); if (p) spots.push([p.d, f, p]); };
  for (let n = 0; n < VIEW - 2; n++) { const i = line[n].i, s = road[i]; if (s && i >= 0) for (const o of s.side) show((i + .5) * SEG, o.l, p => { const s = sky ? 1e9 : p.clip; if (sky && p.d < 1.5) g.globalAlpha = Math.max(0, (p.d - .9) / .6); put(o.k, p.x, p.y - o.up * p.s, p.s, s); g.globalAlpha = 1; }); }
  for (const a of arches) show(a.z, 0, p => { g.globalAlpha = Math.max(0, Math.min(1, (p.d - .95) * 3)); put(a.k, p.x, p.y, p.s, p.clip); g.globalAlpha = 1; });
  for (const it of items) { if (it.got === 1 || it.z < cam) continue; if (it.z > cam + VIEW * SEG) break;
    show(it.z, it.l, p => { if (it.k === 'star') { const b = calm.matches ? 0 : Math.sin(clock * 5 + it.z) * .02; blob(p, .075); const h = .17 + (it.up || 0); if (p.y - h * p.s < p.clip) put('star', p.x, p.y - (h + b) * p.s, p.s, it.up ? 1e9 : p.clip); } else if (it.k === 'ring') { g.globalAlpha = Math.max(0, Math.min(1, (p.d - .92) * 5)); blob(p, .3); put('ring', p.x, p.y, p.s, p.clip); g.globalAlpha = 1; } else { if (it.k !== 'puddle' && it.k !== 'syrup') blob(p, .2); put(it.k, p.x, p.y, p.s, p.clip); } }); }
  for (const f of friends) show(f.z, f.x, p => { g.globalAlpha = Math.max(0, Math.min(1, (p.d - .98 - .16 * Math.max(0, 1 - Math.abs(f.x - P.x) / .5)) * 9)); rider('f' + f.i, p, f.stride, 1, 0, f.vx * .05); g.globalAlpha = 1; });
  show(P.z, P.x, p => { const s = Math.abs(P.face) < .6 ? .6 * P.want : P.face; rider('p', p, P.stride, s, P.hop, P.sx * .045); });
  spots.sort((a, b) => b[0] - a[0]); for (const [, f, p] of spots) f(p);
  for (const b of bits) {
    if (b.y < -20) continue; g.save(); g.translate(b.x, b.y); g.rotate(b.r); g.globalAlpha = Math.min(1, (b.life - b.t) * 4); g.fillStyle = b.c;
    if (b.k === 'paper') g.fillRect(-b.s, -b.s / 2, b.s * 2, b.s); else if (b.from) { const f = b.from; g.scale(b.s, b.s); g.fill(f.path ||= new Path2D(f.d)); if (f.d2) { g.fillStyle = f.c2; g.fill(f.path2 ||= new Path2D(f.d2)); } } else if (b.k === 'dot') { g.beginPath(); g.arc(0, 0, b.s * .7, 0, 7); g.fill(); }
    else { g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? b.s * .5 : b.s * 1.1, a = i * Math.PI / 5; g.lineTo(r * Math.sin(a), -r * Math.cos(a)); } g.fill(); }
    g.restore();
  }
}
function blob(p, r) { if (p.y > p.clip) return; g.fillStyle = 'rgba(58,35,80,.2)'; g.beginPath(); g.ellipse(p.x, p.y, r * p.s, r * p.s * .2, 0, 0, 7); g.fill(); }
function rider(name, p, stride, face, hop, lean) {
  const f = stride % 1, bob = calm.matches ? 0 : (1 - Math.cos(f * 4 * Math.PI)) * .011;
  blob(p, .175); const y = p.y - (hop + bob) * p.s, k = name + Math.floor(f * FRAMES) % FRAMES;
  if (p.clip < p.y - 2) put(k, p.x, y, p.s, p.clip); else put(k, p.x, y, p.s, 1e9, face === 1 && !lean ? 1.0001 : face, lean);
}

/* ---------- Steering ---------- */
const input = { left: false, right: false }, keys = {}, fingers = new Map();
function steer() {
  const f = [...fingers.values()], last = f[f.length - 1];
  input.left = !!keys.left || last === -1; input.right = !!keys.right || last === 1;
  $('left').classList.toggle('on', input.left); $('right').classList.toggle('on', input.right);
}
const KEYS = { ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right' };
addEventListener('keydown', e => {
  if (app.dataset.on !== 'race') return;
  if (KEYS[e.key]) { keys[KEYS[e.key]] = true; e.preventDefault(); steer(); }
  else if ((e.key === 'Escape' || e.key === 'p') && !e.repeat) pause(state !== 'paused');
});
addEventListener('keyup', e => { if (KEYS[e.key]) { keys[KEYS[e.key]] = false; steer(); } });
const letGo = () => { keys.left = keys.right = false; fingers.clear(); steer(); };
addEventListener('blur', letGo);
const play = $('play'), sideOf = e => e.clientX - app.getBoundingClientRect().left < W / 2 ? -1 : 1;
play.addEventListener('pointerdown', e => { if (e.target.closest('#pause')) return; e.preventDefault(); fingers.delete(e.pointerId); fingers.set(e.pointerId, sideOf(e)); try { play.setPointerCapture(e.pointerId); } catch (x) { /* already lifted */ } steer(); });
play.addEventListener('pointermove', e => { if (fingers.has(e.pointerId)) { fingers.set(e.pointerId, sideOf(e)); steer(); } });
for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) play.addEventListener(t, e => { fingers.delete(e.pointerId); steer(); });
play.addEventListener('touchstart', e => { if (!e.target.closest('#pause')) e.preventDefault(); }, { passive: false });
app.addEventListener('contextmenu', e => e.preventDefault());

/* ---------- Sound: everything is made by the browser, no files ---------- */
let AC, out, tune = null, beatN = 0, beatT = 0;
const LOUD = 2.2;
// Browsers only allow sound after a touch or key press, and may put it to sleep later (screen lock, another tab,
// a phone call). So every touch and key press checks that it is awake.
function wake() {
  try {
    if (navigator.audioSession) navigator.audioSession.type = 'playback';   // iPad and iPhone: play even with the silent switch on
    if (!AC || AC.state === 'closed') {
      AC = new (window.AudioContext || window.webkitAudioContext)(); out = AC.createGain(); out.gain.value = muted ? 0 : LOUD;
      const soft = AC.createDynamicsCompressor(); out.connect(soft).connect(AC.destination);   // keeps loud moments gentle
    }
    if (AC.state !== 'running') AC.resume().catch(() => {});
  } catch (e) { AC = null; }
}
for (const t of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(t, wake, true);
function tone(f, at, len, type = 'triangle', vol = .2, to = f) {
  const o = AC.createOscillator(), v = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f, at); if (to !== f) o.frequency.exponentialRampToValueAtTime(to, at + len);
  v.gain.setValueAtTime(.0001, at); v.gain.exponentialRampToValueAtTime(vol, at + .012); v.gain.exponentialRampToValueAtTime(.0001, at + len); o.connect(v).connect(out); o.start(at); o.stop(at + len + .02);
}
const hz = n => 440 * 2 ** ((n - 69) / 12);
function sound(k, n = 0) {
  if (!AC || muted) return; const t = AC.currentTime + .02;
  if (k === 'star') { const b = [72, 74, 76, 79, 81, 84][n % 6]; tone(hz(b), t, .18, 'triangle', .22); tone(hz(b + 12), t + .06, .22, 'sine', .14); }
  else if (k === 'tick') tone(523, t, .2, 'triangle', .3); else if (k === 'go') { tone(1047, t, .5, 'triangle', .3); tone(784, t, .5, 'triangle', .2); }
  else if (k === 'boing') { tone(160, t, .16, 'sine', .4, 520); tone(520, t + .16, .22, 'sine', .3, 240); }
  else if (k === 'splash') for (let i = 0; i < 6; i++) tone(300 + Math.random() * 700, t + i * .03, .12, 'sine', .14, 200);
  else if (k === 'boost') [60, 64, 67, 72, 76, 79, 84].forEach((m, i) => tone(hz(m), t + i * .05, .25, 'triangle', .16));
  else if (k === 'ring') [0, 4, 7, 12].forEach((m, i) => tone(hz(72 + [0, 2, 4, 5, 7][n % 5] + m), t + i * .06, .4, 'sine', .2));
  else if (k === 'poof') for (let i = 0; i < 5; i++) tone(420 - i * 50, t + i * .04, .16, 'sine', .14, 140);
  else if (k === 'jelly') { tone(180, t, .3, 'sine', .4, 900); tone(700, t + .22, .12, 'sine', .22, 1100); tone(900, t + .36, .3, 'sine', .16, 1500); }
  else if (k === 'squish') { tone(420, t, .14, 'sine', .3, 130); tone(150, t + .15, .16, 'sine', .3, 360); }
  else if (k === 'buy') [76, 79, 84, 88, 91].forEach((m, i) => { tone(hz(m), t + i * .07, .3, 'triangle', .2); tone(hz(m + 12), t + i * .07 + .03, .2, 'sine', .1); });
  else if (k === 'hello') { tone(hz(79), t, .1, 'sine', .2); tone(hz(83), t + .09, .16, 'sine', .2); }
  else if (k === 'hoof') sky ? tone(660, t, .07, 'sine', .03, 880) : tone(190, t, .05, 'sine', .1, 90); else if (k === 'tap') tone(hz(76), t, .1, 'triangle', .18);
  else if (k === 'win') [[72, 0], [72, .15], [72, .3], [76, .45], [79, .75], [76, .95], [79, 1.1], [84, 1.3]].forEach(([m, d]) => { tone(hz(m), t + d, .35, 'triangle', .24); tone(hz(m - 12), t + d, .35, 'sine', .16); });
}
const TUNE = '76 79 0 76 72 74 76 0|74 0 71 74 79 0 77 74|72 76 81 0 79 76 72 0|69 72 77 0 76 74 72 0|76 79 0 84 83 0 79 0|74 79 0 83 81 0 79 0|81 0 77 81 79 77 76 74|72 0 76 0 79 0 72 0'.split('|').join(' ').split(' ').map(Number);
const CANDY_TUNE = '79 0 83 0 86 0 83 0|84 83 84 88 84 0 79 0|81 0 78 0 74 0 78 81|79 0 74 0 71 0 74 0|76 0 79 0 83 0 79 0|84 0 83 81 79 0 76 0|78 0 81 0 86 84 81 78|79 0 83 0 79 0 0 0'.split('|').join(' ').split(' ').map(Number);
const CANDY_CHORDS = [[43, 62, 67], [48, 64, 67], [50, 62, 66], [43, 62, 67], [40, 59, 64], [48, 60, 64], [50, 62, 66], [43, 62, 67]];
const SKY_TUNE = '84 0 0 79 76 0 79 0|83 0 0 79 74 0 79 0|81 0 0 76 72 0 76 0|77 0 79 0 81 0 84 0|84 0 0 88 86 0 84 0|83 0 0 86 84 0 83 0|81 0 84 0 79 0 77 0|76 0 79 0 84 0 0 0'.split('|').join(' ').split(' ').map(Number);
const SKY_CHORDS = [[48, 60, 64, 67], [43, 59, 62, 67], [45, 57, 60, 64], [41, 57, 60, 65], [48, 60, 64, 67], [43, 59, 62, 67], [41, 57, 60, 65], [48, 60, 64, 67]];
const CHORDS = [[48, 64, 67], [43, 62, 67], [45, 60, 64], [41, 60, 65], [48, 64, 67], [43, 62, 67], [41, 60, 65], [48, 64, 67]];
function music(on) {
  clearInterval(tune); tune = null; if (!on) return; beatT = 0; beatN = 0;
  tune = setInterval(() => {
    if (!AC || muted || AC.state !== 'running') { beatT = 0; return; }
    if (beatT < AC.currentTime || beatT > AC.currentTime + 1) beatT = AC.currentTime + .1;
    while (beatT < AC.currentTime + .25) {
      const i = beatN % 64;
      if (sky) {                         // a slower music-box tune for the night
        const c = SKY_CHORDS[i >> 3], e = i & 7; if (SKY_TUNE[i]) { tone(hz(SKY_TUNE[i]), beatT, .7, 'sine', .1); tone(hz(SKY_TUNE[i] + 12), beatT, .35, 'sine', .025); }
        if (!e) tone(hz(c[0]), beatT, 1.6, 'sine', .13); tone(hz(c[1 + [0, 1, 2, 1][e & 3]]), beatT, .4, 'triangle', .035);
        beatT += .25; beatN++; continue;
      }
      if (candy) {                       // plinky and bouncy
        const c = CANDY_CHORDS[i >> 3], e = i & 3; if (CANDY_TUNE[i]) { tone(hz(CANDY_TUNE[i]), beatT, .13, 'triangle', .1); tone(hz(CANDY_TUNE[i] + 12), beatT, .07, 'sine', .05); }
        if (!e) tone(hz(c[0]), beatT, .16, 'sine', .17); if (e === 2) { tone(hz(c[1]), beatT, .08, 'triangle', .05); tone(hz(c[2]), beatT, .08, 'triangle', .05); }
        beatT += .2; beatN++; continue;
      }
      const c = CHORDS[i >> 3], e = i & 7; if (TUNE[i]) tone(hz(TUNE[i]), beatT, .24, 'triangle', .085);
      if (!(e & 3)) tone(hz(c[0]), beatT, .3, 'sine', .15); if ((e & 3) === 2) { tone(hz(c[1]), beatT, .12, 'triangle', .04); tone(hz(c[2]), beatT, .12, 'triangle', .04); }
      beatT += .215; beatN++;
    }
  }, 80);
}
function mute(m) { muted = m; if (out) out.gain.value = m ? 0 : LOUD; for (const b of document.querySelectorAll('.sound')) { b.setAttribute('aria-pressed', !m); b.setAttribute('aria-label', m ? 'Sound is off' : 'Sound is on'); b.classList.toggle('off', m); } }

/* ---------- Screens ---------- */
const NTH = ['', '1st', '2nd', '3rd', '4th'];
function say(text, t, cls = '') { const e = $('say'); e.textContent = text; e.className = ''; void e.offsetWidth; e.className = 'on ' + cls; toast = t; }
const dots = [0, 1, 2].map(i => $('d' + i));
function hud(all) {
  $('stars').textContent = stars; $('fill').style.width = (stars % STARS_PER_BOOST) / STARS_PER_BOOST * 100 + '%'; $('place').textContent = NTH[place]; $('ringN').textContent = rings;
  play.className = TRACKS[track].cls; if (all) friendsLooks().forEach((c, i) => { dots[i].style.background = c.dress; });
}
function bar() {
  const pc = Math.max(0, Math.min(1, P.z / FIN)) * 100; $('done').style.width = $('me').style.left = pc + '%';
  friends.forEach((f, i) => { const d = f.z - P.z, em = Math.max(-1, Math.min(1, d * 1.5)) * 2 + d * .55; dots[i].style.left = `clamp(0%, calc(${pc}% + ${em}em), 100%)`; });
}
function go(name) { app.dataset.on = name; for (const s of document.querySelectorAll('.screen')) s.hidden = s.id !== name; for (const e of document.querySelectorAll('.purse')) e.textContent = purse(); play.hidden = name !== 'race'; if (name !== 'race') lookFar(); $('menu').hidden = true; letGo(); }
let wearing = ''; const ready = {};
const prepare = n => ready[n] ||= [scenerySprites, skySprites, candySprites][n]().catch(e => { ready[n] = null; throw e; });
// While she chooses a rider and an outfit, get every track ready so that a race starts at once
const prepareAll = async () => { try { for (const n of [0, 2, 1]) await prepare(n); } catch (e) { /* tried again when the race starts */ } };
async function dressUp() {
  const id = [me().mane, me().dress, me().hair, JSON.stringify(me().wear), sky, Math.round(big())].join(); if (id === wearing) return;
  await Promise.all([riderSprites('p', mine(), big() * .7, sky), ...sky ? [] : friendsLooks().map((c, i) => riderSprites('f' + i, c, big() * .55))]); wearing = id;
}
let starting = false;
async function race() {
  if (starting) return; starting = true;
  try { await Promise.all([prepare(track), dressUp()]); TINT = [DAY, NIGHT, SWEET][track]; buildRoad(); place = sky ? 1 : 4; resetRace(); go('race'); $('hint').hidden = false; $('say').className = ''; state = 'count'; } finally { starting = false; }
}
function pause(on) {
  if (on && (state === 'race' || state === 'count')) { pause.was = state; state = 'paused'; music(false); letGo(); $('menu').hidden = false; $('keep').focus(); }
  else if (!on && state === 'paused') { state = pause.was; $('menu').hidden = true; if (state === 'race') music(true); }
}
document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(true); if (farTimer) backUp(); } else lookFar(); });
addEventListener('online', () => backUpSoon(500));
setInterval(() => { if (farHome && app.dataset.on !== 'race') lookFar(); }, 10000);
function home() { state = 'menu'; music(false); $('hero').innerHTML = sideView(mine()); go('start'); }
function tracks() {
  $('places').innerHTML = TRACKS.map((t, i) => `<button type="button" id="track${i}" class="${t.cls}"><svg viewBox="0 0 320 190" aria-hidden="true">${trackPicture(i)}</svg><b>${t.name}</b></button>`).join('');
  TRACKS.forEach((t, i) => { $('track' + i).onclick = () => { if (starting) return; choose(i); $('track' + i).classList.add('busy'); sound('tap'); race(); }; });
  go('where');
}
// Starlight Sky has no other riders: she earns one, two or three big stars for the rings she flew through
const bigStars = () => { const part = rings / (ringsHere || 1); return part >= .5 ? 3 : part >= .25 ? 2 : 1; };
function showEnd() {
  state = 'menu'; const key = TRACKS[track].key, best = stars > me()[key], top = sky ? bigStars() === 3 : place === 1; if (best) { me()[key] = stars; keep(); }
  $('title').textContent = `${top ? sky ? 'Wow' : 'You won' : 'Well done'}, ${myName()}!`;
  $('got').textContent = stars; $('record').textContent = best ? 'New best!' : 'Best ' + me()[key]; $('rank').textContent = sky ? rings + (rings === 1 ? ' ring' : ' rings') : NTH[place] + ' place';
  $('paper').innerHTML = Array.from({ length: 46 }, (_, i) => `<i style="left:${Math.random() * 100}%;top:${Math.random() * 74}%;background:${['#f0407f', '#4fb4f0', '#5fd08a', '#a97be8', '#fff', '#ff8a3d'][i % 6]};transform:rotate(${Math.random() * 180}deg);animation-delay:${-Math.random() * 9}s;animation-duration:${6 + Math.random() * 5}s"></i>`).join('');
  ending(); $('again').focus();
}
function ending() {                      // also after a visit to the shop, to show what she bought
  $('end').className = 'screen ' + TRACKS[track].cls; podium(); go('end');
  $('shopEnd').classList.toggle('treat', [...THINGS.values()].some(t => !owns(t.id) && t.price <= purse()));
}
function podium() {
  const tall = W < H;
  if (sky) {
    const won = bigStars(); $('podium').setAttribute('viewBox', tall ? '300 90 680 560' : '110 128 1060 514');
    $('podium').innerHTML = cloudShape(330, 560, 1.3, ...LILAC[2]) + cloudShape(960, 570, 1.3, ...LILAC[2]) + cloudShape(640, 584, 2.5, ...LILAC[1])
      + `<g transform="translate(${640 - 300 * .68} ${552 - 536 * .68}) scale(.68)">${sideView(mine(), true)}</g>`
      + [[tall ? 370 : 300, tall ? 200 : 330, 46], [tall ? 470 : 380, tall ? 130 : 210, 56], [tall ? 910 : 960, tall ? 200 : 250, 46]].map(([x, y, r], i) => i < won ? starShape(x, y, r) : starShape(x, y, r, '#6f63bd', '#574aa3')).join('');
    return;
  }
  const looks = friendsLooks(), order = friends.map(f => ({ z: f.z, c: looks[f.i] })).sort((a, b) => b.z - a.z); order.splice(place - 1, 0, { c: mine() });
  const spot = tall ? [[640, 104, .64, '#ffcb3d', '#e79a1c', 330], [366, 66, .43, '#8fd3ff', '#5bb2ea', 226], [914, 46, .43, '#a5ecc8', '#63cda0', 226]] : [[640, 104, .72, '#ffcb3d', '#e79a1c', 400], [262, 66, .52, '#8fd3ff', '#5bb2ea', 290], [1018, 46, .52, '#a5ecc8', '#63cda0', 290]];
  $('podium').setAttribute('viewBox', tall ? '236 160 808 482' : '110 128 1060 514');
  $('podium').innerHTML = [1, 2, 0].map(i => { const [x, h, s, a, b, w] = spot[i], y = 640 - h, f = i === 2 ? -1 : 1, size = [62, 40, 26][i]; return `<path d="M${x - w / 2} ${y}H${x + w / 2}V640H${x - w / 2}Z" fill="${a}"/><path d="M${x + w / 2 - 26} ${y}h26V640h-26Z" fill="${b}"/><ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${w * .045}" fill="#fff"/><g transform="translate(${x - 300 * s * f} ${y - 536 * s}) scale(${s * f} ${s})">${sideView(order[i].c)}</g><text x="${x}" y="${640 - h / 2 + size * .5}" text-anchor="middle" font-size="${size}" font-weight="900" fill="#4a2c5e">${i + 1}</text>`; }).join('');
}
function chooser() {
  $('names').innerHTML = RIDERS.map((n, i) => `<button type="button" id="rider${i}"><svg viewBox="-24 0 640 560" aria-hidden="true">${sideView(mine(save.riders[i]))}</svg><b>${n}</b></button>`).join('');
  RIDERS.forEach((n, i) => { $('rider' + i).onclick = () => { save.who = i; keep(); sound('hello'); closet(); go('dress'); prepareAll(); }; });
  go('who');
}
/* ---------- The shop: tap a thing to try it on, then buy it with stars. Things she owns go on and off with a tap ---------- */
const owns = id => me().own.includes(id), dressOf = id => DRESSES.findIndex(d => d.id === id);
const wears = t => t.slot === 'dress' ? me().dress === dressOf(t.id) : me().wear[t.slot] === t.id;
const dressed = (r, t) => t.slot === 'dress' ? { ...r, dress: dressOf(t.id) } : { ...r, wear: { ...r.wear, [t.slot]: t.id } };
const gown = d => `<path d="M30 12H50L48 32Q66 48 70 68Q40 78 10 68Q14 48 32 32Z" fill="${d.dress}"/>` + (d.print === 'rainbow' ? gores(6, [32, 48, 32], [24, 15, 10], [56, 65, 70], 42, 54, 68) : `<path d="M40 34Q48 50 50 71Q40 73 30 71Q32 50 40 34Z" fill="${d.dress2}"/>` + (d.print ? [[26, 48], [40, 46], [54, 48], [20, 62], [33, 61], [47, 61], [60, 62]].map(([x, y]) => d.print === 'stars' ? starShape(x, y, 3.6, '#ffe27c', '#ffe27c') : circ(x, y, 3.4, '#fff')).join('') : '')) + '<path d="M31 28H49V36H31Z" fill="#ffcb3d"/>';
const PETS = { tailbow: ['-60 -44 120 88', () => TAILBOW], garland: ['336 214 144 100', () => garland([[358, 238], [370, 264], [392, 284], [418, 290], [442, 280], [458, 258]], 16)], socks: ['362 440 90 106', () => pathOf('M380 444H434Q430 470 428 512H384Q378 470 380 444Z', '#dcd3f2') + pathOf('M382 506H430L438 534Q408 546 374 534Z', '#f5b942') + SOCK_NEAR], blanket: ['152 258 246 176', () => BLANKET_SIDE] };
function picture(t) {
  const [box, art] = t.slot === 'dress' ? ['4 8 72 68', gown(t)] : t.slot === 'shoes' ? ['286 344 112 104', `<g transform="translate(14 -14)">${SHOES[t.id].side}</g><g transform="translate(-10 6)">${SHOES[t.id].side}</g>`]
    : t.slot === 'band' ? ['-66 -94 132 146', BANDS[t.id]] : t.id === 'cape' ? ['88 166 218 196', CAPE] : t.id === 'teddy' ? ['-48 -58 96 120', TEDDY] : t.slot === 'back' ? ['-128 -106 256 200', both(WINGS[t.id])]
    : t.slot === 'pet' ? [PETS[t.id][0], PETS[t.id][1]()] : ['0 0 80 80', [[27, 28, 1.7, -14], [58, 24, 1.05, 12], [54, 56, 1.55, 16], [22, 62, 1, -10]].map(([x, y, k, a], i) => trailBit(t.id, i, x, y, k, a)).join('')];
  return `<svg viewBox="${box}" aria-hidden="true">${art}</svg>`;
}
const STAR = '<svg viewBox="0 0 56 56" aria-hidden="true"><use href="#i-star"/></svg>';
let shelf = 0, trying = null, seen = null, shopFrom = 'end';
function openShop(from) { shopFrom = from; trying = seen = null; sound('tap'); $('tip').textContent = 'Tap something to try it on'; shop(); go('shop'); }
function shop() {
  const s = SHELVES[shelf], focus = document.activeElement && document.activeElement.id, left = purse();
  $('shopTitle').textContent = `${myName()}’s shop`; $('shelfName').textContent = s.name;
  $('tabs').innerHTML = SHELVES.map((k, i) => `<button type="button" id="shelf${i}" aria-label="${k.name}" aria-pressed="${i === shelf}">${picture({ ...k.things[[4, 2, 0, 2, 1, 1][i]], slot: k.slot })}</button>`).join('');
  SHELVES.forEach((k, i) => { $('shelf' + i).onclick = () => { shelf = i; trying = seen = null; $('tip').textContent = 'Tap something to try it on'; sound('tap'); shop(); }; });
  $('goods').innerHTML = s.things.map(t => { const mineNow = owns(t.id), on = trying ? trying.id === t.id : wears({ ...t, slot: s.slot }); return `<button type="button" id="thing-${t.id}" class="${mineNow ? 'owned' : t.price > left ? 'dear' : ''}" aria-pressed="${on}" aria-label="${t.name}, ${mineNow ? 'yours' : t.price + ' stars'}">${picture({ ...t, slot: s.slot })}<span>${mineNow ? '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M9 21L17 29L32 11" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>' : STAR + t.price}</span></button>`; }).join('');
  s.things.forEach(t => { $('thing-' + t.id).onclick = () => tapThing(THINGS.get(t.id)); });
  $('tryOn').innerHTML = sideView(mine(trying ? dressed(me(), trying) : me()));
  $('tag').hidden = !seen; $('tag').textContent = seen ? seen.name : '';
  const short = trying ? trying.price - left : 0; $('buy').hidden = !trying || short > 0; $('tip').hidden = !$('buy').hidden; if (trying) $('cost').textContent = trying.price;
  if (short > 0) $('tip').textContent = `${short} more ${short === 1 ? 'star' : 'stars'} to go!`;
  for (const e of document.querySelectorAll('.purse')) e.textContent = left;
  if (focus && $(focus) && document.activeElement !== $(focus)) $(focus).focus({ preventScroll: true });
}
function tapThing(t) {
  seen = t; sound('tap');
  if (!owns(t.id)) trying = trying && trying.id === t.id ? null : t, $('tip').textContent = 'Tap something to try it on';
  else {
    const off = wears(t) && !trying; trying = null;
    if (!off) Object.assign(me(), dressed(me(), t)); else if (t.slot === 'dress') me().dress = save.who; else { me().wear = { ...me().wear }; delete me().wear[t.slot]; }
    $('tip').textContent = off ? 'Off it goes!' : 'Tap it again to take it off'; changed();
  }
  if (!trying && !owns(t.id)) seen = null;
  shop();
}
function buy() {
  const t = trying; if (!t || owns(t.id) || t.price > purse()) return;
  me().own.push(t.id); Object.assign(me(), dressed(me(), t)); trying = null; changed(); sound('buy'); $('tip').textContent = 'It’s yours!'; shop(); $('thing-' + t.id).focus({ preventScroll: true });
  const e = $('tryOn'); e.classList.remove('yay'); void e.getBoundingClientRect(); e.classList.add('yay');
  if (!calm.matches) { const p = $('party'); p.innerHTML = Array.from({ length: 22 }, (_, i) => { const a = i / 22 * 6.28, d = 12 + Math.random() * 9; return `<svg viewBox="0 0 56 56" style="--x:${(Math.cos(a) * d).toFixed(1)}em;--y:${(Math.sin(a) * d).toFixed(1)}em"><use href="#i-star"/></svg>`; }).join(''); }
}
function leaveShop() { sound('tap'); trying = null; if (shopFrom === 'end') ending(); else { closet(); go('dress'); } }
// When the second copy of the save brings news, show it on the screen she is looking at
function refresh() { const on = app.dataset.on; if (on === 'start') $('hero').innerHTML = sideView(mine()); else if (on === 'who') chooser(); else if (on === 'dress') closet(); else if (on === 'shop') { if (trying && owns(trying.id)) trying = null; shop(); } else if (on === 'end') podium(); for (const e of document.querySelectorAll('.purse')) e.textContent = purse(); }
function closet() {
  $('ready').textContent = `Get ready, ${myName()}!`;
  $('model').innerHTML = sideView(mine());
  for (const [key, list, icon] of [['mane', MANES, m => (m.mane === RAINBOW ? [0, 2, 4] : [0, 1, 2]).map((j, i) => `<path d="M${16 + i * 15} 70Q${4 + i * 15} 40 ${32 + i * 12} 10" fill="none" stroke="${m.mane[j]}" stroke-width="12" stroke-linecap="round"/>`).join('')],
    ['dress', DRESSES, gown],
    ['hair', HAIRS, h => `<path d="M12 74Q6 10 40 8Q74 10 68 74Q40 80 12 74Z" fill="${h.hair}"/><circle cx="40" cy="42" r="22" fill="${h.skin}"/><path d="M17 40Q20 18 40 18Q60 18 63 40Q52 34 46 26Q36 36 17 40Z" fill="${h.hair}"/><circle cx="32" cy="44" r="3.5" fill="#4a2c5e"/><circle cx="48" cy="44" r="3.5" fill="#4a2c5e"/><path d="M33 53Q40 59 47 53" stroke="#4a2c5e" stroke-width="3" stroke-linecap="round" fill="none"/>`]]) {
    const box = $(key === 'dress' ? 'gown' : key), shown = list.map((o, i) => i).filter(i => !list[i].id || owns(list[i].id));
    if (box.children.length !== shown.length) box.replaceChildren(...shown.map(i => { const b = document.createElement('button'); b.type = 'button'; b.id = key + i; b.setAttribute('aria-label', list[i].name); b.innerHTML = `<svg viewBox="0 0 80 80" aria-hidden="true">${icon(list[i])}</svg>`; b.onclick = () => { me()[key] = i; changed(); sound('tap'); closet(); }; return b; }));
    box.classList.toggle('many', shown.length > 4); $('closet').classList.toggle('full', $('gown').children.length > 5);
    for (const b of box.children) b.setAttribute('aria-pressed', b.id === key + me()[key]);
  }
}

/* ---------- Start up ---------- */
$('playBtn').onclick = () => { sound('tap'); chooser(); prepareAll(); };
farSays('');
$('goBtn').onclick = () => { sound('tap'); tracks(); }; $('others').onclick = tracks; $('backDress').onclick = () => { closet(); go('dress'); };
$('shopEnd').onclick = () => openShop('end'); $('shopDress').onclick = () => openShop('dress'); $('buy').onclick = buy; $('shopDone').onclick = leaveShop;
$('again').onclick = race; $('restart').onclick = race;
$('change').onclick = () => { closet(); go('dress'); };
$('homeMenu').onclick = $('homeWho').onclick = home; $('back').onclick = $('swap').onclick = chooser;
$('pause').onclick = () => pause(true); $('keep').onclick = () => pause(false);
for (const b of document.querySelectorAll('.sound')) b.onclick = () => { mute(!muted); sound('tap'); };
buildRoad(); mute(false);              // every visit starts with the sound on
$('hero').innerHTML = sideView(mine()); findFar();
new ResizeObserver(layout).observe(app); layout();
let then = 0, slowFor = 0;
function loop(now) {
  const dt = Math.min(.05, (now - then) / 1000 || 0); then = now;
  if (app.dataset.on === 'race' && state !== 'paused') {
    // on a slow tablet, draw fewer dots so it keeps moving smoothly
    slowFor = dt > .024 ? slowFor + dt : Math.max(0, slowFor - dt * 2); if (slowFor > 1.5 && quality > 1) { quality -= .5; slowFor = 0; layout(); }
    for (let left = dt; left > 0; left -= 1 / 60) step(Math.min(left, 1 / 60)); if (state !== 'menu') { draw(); bar(); }
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
window.race = { get rings() { return rings; }, get purse() { return purse(); }, get track() { return track; }, get shared() { return !!far && !busyFar; }, get ringsHere() { return ringsHere; }, step, input, P, get items() { return items; }, get pads() { return pads; }, get state() { return state; }, get stars() { return stars; }, get place() { return place; }, get finishLine() { return FIN; }, draw, bar };
