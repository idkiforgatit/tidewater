// Wool Whales: one story in four parts. Gali loses her mum behind a big ship; a capsule of scent is built, leads her to the bay, out to sea and, last of all her friends, to her mum.
// Plain canvas, no libraries. Nothing is drawn by code: every surface is one of Qwen's pictures (../cut.py) or cut from the wool, wood and brass in them (../parts.py, ../capsule.py, ../gali.py, ../sad.py).
// The sounds are real recordings (../sound.py). What it says about the capsule is what the book says (website_roboticaa/components/book/pages.tsx).
// Lengths are in U, a hundredth of the square root of the screen's area, so a phone and a computer hold the same amount of sea.
const $ = (s) => document.querySelector(s), cv = $('#c'), c = cv.getContext('2d');
const T = {
  he: { title: 'גלי מחפשת את אמא', start: 'מתחילים!', more: 'ממשיכים!', fresh: 'מההתחלה', again: 'עוד פעם!', retry: 'מנסים שוב!', lost: 'כמעט הצלחנו!', won: 'גלי ואמא ביחד!', lang: 'EN', sound: 'סאונד', home: 'חזרה', skip: 'הלאה', gram: 'גרם',
    with: 'גלי שוחה עם אמא.', ship: 'ספינה גדולה עוברת ביניהן!', gone: 'ועכשיו גלי לבד. איפה אמא?', idea: 'הסירה הצהובה באה לעזור. בונים לגלי קפסולה עם ריח!',
    parts: 'גוררים כל חלק לטבעת שלו', fan: 'המאוורר שואב מי ים פנימה', lime: '60 גרם DMS: הריח שמושך לווייתנים', door: 'הדלת נפתחת רק החוצה, ומי הים לא חוזרים', hold: 'לוחצים ומחזיקים כדי להפעיל!', refill: 'זה עובד! גלי באה. ממלאים עוד 60 גרם', ready: 'הקפסולה מלאה. יוצאים לים!',
    launch: 'המשגר יורה את הקפסולה לים!', lead: 'מובילים את גלי והחברים אל המפרץ', empty: 'הריח נגמר! חוזרים למפרץ למלא.', only: 'רק גלי נשארה!',
    bay: 'כולם במפרץ! אבל אמא לא כאן.', call: 'מרחוק שומעים קול. זאת אמא!', out: 'הקפסולה יוצאת לים, וגלי אחריה.',
    dive: 'לוחצים כדי לצלול, עוזבים כדי לקפוץ', magnet: 'תפסתם קפסולה! הכול נמשך אל הריח.',
    see: 'הנה אמא! אבל יש ספינות באמצע.', first: 'גם החברים מחפשים את אמא. גלי נותנת להם לעבור קודם.', pull: 'גוררים קפסולה מכל גור לאמא שלו', last: 'עכשיו תורה של גלי!',
    together: 'גלי מצאה את אמא!', reel: 'הגלגלת מושכת את הקפסולה בחזרה לסירה.',
    facts: ['בתוך הקפסולה שלנו יש מאוורר קטן. הוא שואב מי ים.', 'בכל קפסולה יש 60 גרם של ריח. קוראים לו DMS.', 'פלנקטון מייצר את הריח שבקפסולה, ולווייתנים אוכלים פלנקטון.', 'לקפסולה יש דלת שנפתחת רק החוצה.', 'המשגר יורה את הקפסולה למרחק של כ־500 מטר.', 'גלגלת מושכת את הקפסולה בחזרה לסירה, ושם ממלאים אותה.', 'הקפסולה יוצאת רק כשיש לווייתן בדרך של הספינה.'] },
  en: { title: 'Gali looks for mum', start: 'Let’s go!', more: 'Carry on!', fresh: 'From the start', again: 'Again!', retry: 'Try again!', lost: 'So close!', won: 'Gali and mum, together!', lang: 'עב', sound: 'Sound', home: 'Back', skip: 'Next', gram: 'grams',
    with: 'Gali swims with her mum.', ship: 'A big ship goes between them!', gone: 'Now Gali is alone. Where is mum?', idea: 'The yellow boat comes to help. Let’s build Gali a capsule with a smell!',
    parts: 'Drag each part to its ring', fan: 'The fan pulls seawater in', lime: '60 grams of DMS: the smell that draws whales', door: 'The door only opens outwards, so no sea gets back in', hold: 'Press and hold to run it!', refill: 'It works! Gali is here. Fill in 60 grams more', ready: 'The capsule is full. Off to sea!',
    launch: 'The launcher shoots the capsule into the sea!', lead: 'Lead Gali and her friends to the bay', empty: 'No smell left! Back to the bay to fill up.', only: 'Only Gali is left!',
    bay: 'Everyone is in the bay! But mum is not here.', call: 'A voice, far away. It’s mum!', out: 'The capsule goes out to sea, and Gali goes after it.',
    dive: 'Hold to dive, let go to jump', magnet: 'You caught a capsule! Everything comes to the smell.',
    see: 'There is mum! But there are ships in between.', first: 'Her friends want their mums too. Gali lets them go first.', pull: 'Pull a capsule from each baby to its mum', last: 'Now it’s Gali’s turn!',
    together: 'Gali found her mum!', reel: 'The reel pulls the capsule back to the boat.',
    facts: ['There is a little fan inside our capsule. It pulls seawater in.', 'Each capsule holds 60 grams of smell. It is called DMS.', 'Plankton make the smell in the capsule, and whales eat plankton.', 'The capsule has a door that only opens outwards.', 'The launcher shoots the capsule about 500 metres.', 'A reel pulls the capsule back to the boat, and there it is filled again.', 'The capsule only goes out when a whale is in the ship’s way.'] },
};
const keep = (k, v) => { try { return v === undefined ? localStorage[k] : (localStorage[k] = v); } catch {} };
let lang = new URLSearchParams(location.search).get('lang') || keep('lang') || (navigator.languages.some((l) => /^(he|iw)/i.test(l)) ? 'he' : 'en');
const FRIENDS = ['coral', 'yellow', 'lilac', 'mint', 'orange'];
const PALS = FRIENDS.map((x) => 'w-' + x), HERS = ['w-gali-1', 'w-gali-2', 'w-gali-3', 'cardwide', 'heart'], FLEET = ['s-cargo', 's-tug', 's-cruise', 's-fish'], TRY = ['star', 'splash', 'deep', 'whole'], TWO = ['m-coral', 'm-yellow', 'w-coral', 'w-yellow'];
/** The pictures: the title's, which are all it takes to begin, and what each part of the story needs besides. The rest comes in while she plays. */
const TITLE = ['sea', 'w-gali', 'm-blue', 'capsule', 'blades', 'shade', 'p-lime', 'puff', 'felt-cream', 'felt-navy', 'pill', 'round'], NEED = [
  [...HERS, 'm-blue-3', 's-cargo', 's-tug', 'tear', 'pillpale'],
  [...HERS, ...PALS, 'inside', 'hull', 'fan', 'lime', 'glass', 'door', 'p-blue', ...Array.from({ length: 10 }, (_, i) => 'd' + i)],
  [...HERS, ...PALS, ...PALS.map((x) => x + '-3'), ...FLEET, ...TRY, 'pool', 'bay', 'island', 'bang'],
  [...HERS, ...PALS, 'pool', 'bay', 'tear', 'bang'],
  [...HERS, ...FLEET, ...TRY, 'sky', 'floor', 'rock', 'cloud', 'lime', 'w-coral', 'w-yellow'],
  [...HERS, ...FLEET, ...TWO],
  [...HERS, ...FLEET, ...TRY, ...TWO, 'w-coral-3', 'w-yellow-3', 'pool', 'p-coral', 'p-yellow', 'p-blue'],
  [...HERS, ...TWO, 's-tug', 'whole'],
];
const rnd = (a = 1, b = 0) => b + Math.random() * (a - b), pick = (a) => a[Math.floor(Math.random() * a.length)], clamp = (x, a, b) => Math.max(a, Math.min(b, x)), TAU = Math.PI * 2;

// ---------- screen and pictures ----------
let W, H, U, dpr, seaTile, seaW, seaH;
const IMG = {}, asked = {}, made = new Map();
/** Fetches pictures, each one once; one that fails is asked for again. Gali's mum and thread are the blue ones. */
const load = (names) => Promise.all(names.map((n) => (asked[n] ||= new Promise((ok) => { const i = new Image(); i.onload = () => i.decode().catch(() => {}).then(() => { IMG[n] = IMG[n.replace('blue', 'gali')] = i; ok(); }); i.onerror = () => setTimeout(() => (i.src = i.src), 2000); i.src = `img/${n}.webp`; }))));
/** A picture at the size it is shown, kept: shrinking a big picture every frame is slow and rough. */
function sprite(name, w) {
  const px = Math.max(12, Math.round((w * dpr) / 12) * 12), key = name + px;
  if (made.has(key)) return made.get(key);
  let src = IMG[name], sw = src.width, sh = src.height;
  while (sw / 2 > px) { const h = document.createElement('canvas'); h.width = sw >> 1; h.height = sh >> 1; h.getContext('2d').drawImage(src, 0, 0, h.width, h.height); src = h; sw = h.width; sh = h.height; }
  const o = document.createElement('canvas'); o.width = px; o.height = Math.round((px * IMG[name].height) / IMG[name].width);
  const g = o.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, o.width, o.height);
  if (made.size > 160) made.clear();
  made.set(key, o); return o;
}
function put(name, x, y, w, { rot = 0, a = 1, flip = 1, sy = 1, base = 0 } = {}) { // base: 0 middle, 1 standing on y
  const s = sprite(name, w), h = (w * s.height) / s.width;
  c.save(); c.globalAlpha = a; c.translate(x, y); if (rot) c.rotate(rot); c.scale(flip, sy); c.drawImage(s, -w / 2, -h / 2 - (base * h) / 2, w, h); c.restore();
}
/** A whale that swims: her picture in twelve upright strips, each a little behind the one in front, the tail most. */
function whale(name, x, y, w, { heading = 0, face = 1, phase = 0, amp = 0.05, a = 1, squash = 0, spin = 0 } = {}) {
  const s = sprite(name, w), h = (w * s.height) / s.width, n = 12, k = s.width / n;
  c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(heading + spin); c.scale(face * (1 + squash), 1 - squash);
  for (let i = 0; i < n; i++) { const t = 1 - i / (n - 1); c.drawImage(s, i * k, 0, Math.min(k + 1, s.width - i * k), s.height, -w / 2 + (i * w) / n, -h / 2 + Math.sin(phase + t * 2.4) * amp * w * t ** 1.5, w / n + 1 / dpr, h); }
  c.restore();
}
/** How Gali feels, 0 glad to 1 sad: whoever draws her says what is wanted, and her face goes there in a third of a second. Tears only when she is all alone (`cry`). */
let low = 0, tick = 0;
function gali(sad, x, y, w, { cry = 0, ...o } = {}) {
  if (at === 'over' && !G.finale) sad = 1; low = clamp(low + (sad ? 1 : -1) * tick * 3, 0, 1); const s = Math.round(low * 3), f = o.face ?? 1, turn = (o.heading || 0) + low * 0.17 * f; y += low * 0.05 * w; whale(her = s ? 'w-gali-' + s : 'w-gali', x, y, w, { ...o, heading: turn, amp: 0.05 - 0.025 * low });
  if (cry && low === 1) { c.save(); c.translate(x, y); c.rotate(turn + (o.spin || 0)); c.scale(f, 1); for (const d of [0, 0.5]) { const k = (now * 0.62 + d) % 1; put('tear', w * (0.185 - 0.03 * k), w * (0.115 + 0.25 * k * k), w * 0.075 * Math.min(1, k * 5), { a: Math.min(1, (1 - k) * 4) }); } c.restore(); }
}
let her = 'w-gali';
/** The capsule, its propeller turning: blades seen from the side grow and shrink as they go round. */
function capsule(x, y, w, { flip = 1, rot = 0, a = 1, turn = now * 16 } = {}) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(flip, 1); put('blades', -0.418 * w, 0, 0.0602 * w, { sy: Math.cos(turn), a }); put('capsule', 0, 0, w, { a }); c.restore(); }
function shadow(x, y, w, a = 0.3) { c.globalAlpha = a * 1.6; c.drawImage(IMG.shade, x - w * 0.62, y - w * 0.2, w * 1.24, w * 0.4); c.globalAlpha = 1; }
/** A row of wool pompoms laid along a way: the thread between a baby and her mum, the ring round her. */
function pompoms(name, pts, gap, w, a = 1) { let left = 0; for (let i = 1; i < pts.length; i++) { const p = pts[i - 1], q = pts[i], d = Math.hypot(q.x - p.x, q.y - p.y); for (; left < d; left += gap) put(name, p.x + ((q.x - p.x) * left) / d, p.y + ((q.y - p.y) * left) / d, w, { a }); left -= d; } }
const ring = (x, y, r, a) => { for (let i = 0; i < 12; i++) { const k = (i / 12) * TAU + now * 0.8; put('puff', x + Math.cos(k) * r, y + Math.sin(k) * r, 2.3 * U, { a }); } };
/** The mirrored strip of a picture, sliding: sky, deep water, sand. */
function strip(name, x, y, w, h) { for (let i = Math.floor(x / w), px = i * w - x; px < W; i++, px += w) { c.save(); c.translate(px + w / 2, y); c.scale(i & 1 ? -1 : 1, 1); c.drawImage(IMG[name], -w / 2 - 0.5, 0, w + 1, h); c.restore(); } }
function size() {
  dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; U = Math.sqrt(W * H) / 100;
  cv.width = W * dpr; cv.height = H * dpr; made.clear();
  if (!IMG.sea) return;
  seaW = Math.max(W, H * 1.2) * 0.8; seaH = (seaW * IMG.sea.height) / IMG.sea.width;
  const o = (seaTile = document.createElement('canvas')); o.width = Math.round(seaW * 2 * dpr * 0.75); o.height = Math.round(seaH * 2 * dpr * 0.75); const g = o.getContext('2d'), hw = o.width / 2, hh = o.height / 2;
  for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { g.save(); g.translate(hw, hh); g.scale(sx, sy); g.drawImage(IMG.sea, -hw, -hh, hw + 0.5, hh + 0.5); g.restore(); }
}
function sea(t) { // drifting for ever: the tile meets its own mirror
  const ox = (t * U * 1.2) % (seaW * 2), oy = (Math.sin(t * 0.2) + 1) * U * 2;
  for (let x = -ox; x < W; x += seaW * 2) for (let y = -oy; y < H; y += seaH * 2) c.drawImage(seaTile, x, y, seaW * 2, seaH * 2);
}

// ---------- sound: real recordings only (../sound.py) ----------
let ac, out, band, piece, motor, loud = keep('woolsound') !== 'off'; const SND = {};
const CUT = {p0:[0.07,1.35],p1:[1.56,1.35],p2:[3.05,1.35],p3:[4.54,1.35],p4:[6.03,1.35],p5:[7.52,1.35],p6:[9.01,1.35],p7:[10.5,1.35],p8:[11.99,1.35],splash:[13.48,1.1],lap0:[14.72,0.75],lap1:[15.61,0.75],lap2:[16.5,0.75],blow:[17.39,0.95],horn:[18.48,1.5],pat0:[20.12,0.3],pat1:[20.56,0.3],pat2:[21.0,0.3],bump:[21.44,0.5],knock:[22.08,0.3],up:[22.52,1.0],down:[23.66,2.4],mum:[26.2,2.6],hey:[28.94,0.8],fan:[29.88,2.6],sea:[32.62,5.6]}; // where each effect lies in fx.mp3, [from, seconds]: ../sound.py writes this line
const LONG = { theme: 1920 / 80, sad: 960 / 58, play: 1920 / 92, sea: 1920 / 104, home: 1920 / 78 }; // the pieces, all in G or its E minor: seconds in the loop, from the tempo
/** What plays in each part of the story, `t` seconds into it. */
const MUSIC = [(t) => (t > 5.4 && t < 14.6 ? 'sad' : 'theme'), () => 'theme', () => 'play', (t) => (t < 4.8 ? 'sad' : 'theme'), () => 'sea', () => 'theme', () => 'play', () => 'home'];
const LADDER = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const wake = () => ac.state !== 'running' && !document.hidden && ac.resume(), buzz = (ms) => navigator.vibrate?.(ms);
function sounds() {
  ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createDynamicsCompressor(); out.threshold.value = -9; out.knee.value = 8; out.ratio.value = 10; out.release.value = 0.2; // only holds the loudest moments back
  const m = (out.master = ac.createGain()); m.gain.value = loud ? 1 : 0; out.connect(m).connect(ac.destination); band = ac.createGain(); band.gain.value = BAND; band.connect(out);
}
const BAND = 0.75, get = (n) => fetch(`snd/${n}.mp3`).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject())).catch(() => new Promise((ok) => setTimeout(ok, 3000)).then(() => get(n)));
const hear = (n) => (asked['snd ' + n] ||= get(n).then((b) => ac.decodeAudioData(b)).then((b) => { SND[n] = b; if (n === 'fx') { motor = round('fan', 0); round('sea', 0.14); } }).catch(() => {}));
/** An effect that goes round for ever. It runs on a little past its loop, so the seam is never heard. */
function round(n, v) { const s = ac.createBufferSource(), g = ac.createGain(), [from, secs] = CUT[n]; s.buffer = SND.fx; s.loop = true; s.loopStart = from + 0.05; s.loopEnd = from + secs - 0.05; g.gain.value = v; s.connect(g).connect(out); s.start(0, from + 0.05); return g.gain; }
/** The piece for this moment, from its first bar, while the one before dies away. A piece that has not arrived yet is waited for. */
function music(n) {
  if (piece?.n === n || !SND[n]) return; const t = ac.currentTime, s = ac.createBufferSource(), g = ac.createGain(), at = t + (piece ? 0.3 : 0); if (piece) { piece.g.gain.setTargetAtTime(0, t, 0.3); piece.s.stop(t + 2.4); }
  s.buffer = SND[n]; s.loop = true; s.loopStart = 0.1; s.loopEnd = 0.1 + LONG[n]; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(1, at + 0.03); s.connect(g).connect(band); s.start(at, 0.19); piece = { n, s, g };
}
/** The band plays softly for a moment: someone is calling. */
const hush = (secs) => { const t = ac.currentTime; band.gain.cancelScheduledValues(t); band.gain.setTargetAtTime(BAND * 0.4, t, 0.12); band.gain.setTargetAtTime(BAND, t + secs, 0.5); };
/** An effect, heard from where it happens on the screen. */
function play(n, v = 0.6, rate = 1, late = 0, x = W / 2) { if (!SND.fx) return; const s = ac.createBufferSource(), g = ac.createGain(), p = ac.createStereoPanner(); s.buffer = SND.fx; s.playbackRate.value = rate; g.gain.value = v; p.pan.value = clamp(x / W - 0.5, -0.5, 0.5) * 1.3; s.connect(g).connect(p).connect(out); s.start(ac.currentTime + late, ...CUT[n]); }
/** A piano key: nine were recorded, three half steps apart, and the nearest is used. */
const note = (step, v = 0.5, late = 0, x) => { const up = 1 + LADDER[clamp(step, 0, LADDER.length - 1)], i = Math.min(8, Math.round(up / 3)); play('p' + i, v, 2 ** ((up - 3 * i) / 12), late, x); }, hum = (v) => motor && motor.setTargetAtTime(v, ac.currentTime, 0.12);
const one = (n, k = 3) => n + Math.floor(rnd(k)), splash = (v = 0.5, x) => play(v < 0.45 ? one('lap') : 'splash', v, rnd(1.3, 1), 0, x), knock = (v = 0.7, x) => play('knock', v, rnd(1.1, 0.95), 0, x), bonk = (x) => { play('bump', 0.9, rnd(1.1, 0.95), 0, x); knock(0.5, x); splash(0.4, x); }, click = (x) => { play(one('pat'), 0.6, rnd(1.35, 1.2), 0, x); buzz(8); };
/** The whales, all from one humpback's song: a baby is glad, or sad (falling), or says no; and a mum far away. */
const squeak = (x) => (Math.random() < 0.6 ? play('up', 0.34, rnd(1.6, 1.25), 0, x) : play('hey', 0.42, rnd(2.9, 2.3), 0, x)), sigh = (v = 0.4, x) => { play('down', v, rnd(1.1, 1), 0, x); hush(1.6); }, nope = (x) => play('hey', 0.5, 1.6, 0, x), mumCalls = (v = 0.5, late = 0, x) => { play('mum', v, 0.9, late, x); hush(late + 2); };
document.addEventListener('visibilitychange', () => (document.hidden ? ac.suspend() : ac.resume())); for (const n of ['pointerdown', 'pointerup', 'click', 'keydown']) addEventListener(n, wake, true); // a phone lets sound start on letting go, not on touching

// ---------- shared by the games ----------
let G, at = 'pick', now = 0, bits = [], shake = 0, veil = 1;
const finger = { x: 0, y: 0, down: false, touch: false, used: false };
/** A line on the sign at the top, for `secs` seconds (0: until the next one). */
let sign = 0; const say = (k, secs = 3.4) => { $('#say').textContent = k ? T[lang][k] : ''; $('#say').hidden = !k; $('#say').dataset.k = k || ''; sign = secs || 1e9; };
function bit(name, x, y, o = {}) { bits.push({ name, x, y, vx: 0, vy: 0, w: 4 * U, life: 1, t: 0, rot: 0, vr: 0, g: 0, ...o }); }
function burst(name, x, y, n, o = {}) { for (let i = 0; i < n; i++) { const a = rnd(TAU), v = rnd(22, 9) * U; bit(name, x, y, { vx: Math.cos(a) * v, vy: Math.sin(a) * v - 8 * U, g: 40 * U, w: rnd(4.6, 2.4) * U, life: rnd(0.9, 0.5), vr: rnd(5, -5), ...o }); } }
function drawBits(dt) {
  bits = bits.filter((b) => (b.t += dt) < b.life);
  for (const b of bits) { b.vy += b.g * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vr * dt; const k = b.t / b.life; put(b.name, b.x, b.y, b.w * (b.grow ? 0.5 + k : 1) * Math.min(1, b.t * 14 + 0.3), { rot: b.rot, a: (b.a ?? 1) * Math.min(1, (1 - k) * 2.2) }); }
}
const angle = (a) => Math.atan2(Math.sin(a), Math.cos(a));
/** Turns a whale's picture to the way she is going: mirrored for left, tilted for up and down. */
function face(w, vx, vy, dt) {
  const sp = Math.hypot(vx, vy); w.phase = (w.phase ?? rnd(TAU)) + dt * (5 + sp / U / 4);
  if (sp > 1.5 * U) { w.dir = Math.abs(vx) > sp * 0.18 ? Math.sign(vx) : w.dir || 1; const a = Math.atan2(vy, vx); w.want = clamp(w.dir > 0 ? a : angle(a - Math.PI), -0.75, 0.75); }
  w.face = (w.face ?? 1) + ((w.dir || 1) - (w.face ?? 1)) * Math.min(1, dt * 12); w.tilt = (w.tilt ?? 0) + ((w.want ?? 0) - (w.tilt ?? 0)) * Math.min(1, dt * 8);
}
const drawBaby = (w, size = w.color === 'gali' ? 17 : 15) => { const y = w.y + Math.sin(w.phase * 0.5) * 0.5 * U, o = { heading: w.tilt, face: w.face, phase: w.phase, spin: w.spin || 0, a: w.a ?? 1 }; shadow(w.x, w.y + size * 0.3 * U, size * 0.95 * U); if (w.color === 'gali') gali(w.sad || w.dizzy > 0, w.x, y, size * U, { ...o, cry: w.cry }); else whale('w-' + w.color + (w.dizzy > 0 ? '-3' : ''), w.x, y, size * U, o); };
const SHIPS = { cargo: 36, cruise: 32, tug: 18, fish: 17 };
/** Lanes of ships going across, one way in each: more often and faster as the round goes on. */
function lanes(y0, y1, n) { return Array.from({ length: n }, (_, i) => ({ y: y0 + ((i + 0.5) * (y1 - y0)) / n, dir: i % 2 ? -1 : 1, wait: 0.4 + i * 0.9 })); }
function sail(g, dt, slow = 1) {
  const hard = Math.min(1, g.t / 120);
  for (const l of g.lanes) {
    if ((l.wait -= dt) > 0) continue;
    const kind = g.t < 9 ? pick(['tug', 'fish']) : pick(['cargo', 'cruise', 'tug', 'fish', 'cargo']), len = SHIPS[kind] * U, v = (rnd(13, 10) + hard * 11) * U * slow;
    l.v = Math.max(v, 0); g.ships.push({ kind, len, v: l.dir * l.v, dir: l.dir, x: l.dir > 0 ? -len / 2 : W + len / 2, y: l.y, p: rnd(TAU), foam: 0 });
    l.wait = (len + (rnd(78, 52) - hard * 26) * U) / l.v; if (Math.random() < 0.2) play('horn', 0.14, 9 / Math.sqrt(SHIPS[kind]) / 1.7, 0, l.dir > 0 ? 0 : W);
  }
  // a faster ship never sails through the one ahead in its lane
  for (const s of g.ships) { for (const o of g.ships) if (o !== s && o.y === s.y && (o.x - s.x) * s.dir > 0 && (o.x - s.x) * s.dir < (o.len + s.len) / 2 + 5 * U) s.v = s.dir * Math.min(Math.abs(s.v), Math.abs(o.v)); s.x += s.v * dt; if ((s.foam -= dt) < 0) { s.foam = 0.13; bit('puff', s.x - (s.dir * s.len) / 2, s.y + rnd(4.5, 2.5) * U, { w: 4 * U, life: 1.1, grow: 1, a: 0.55, vx: -s.v * 0.1 }); } }
  g.ships = g.ships.filter((s) => Math.abs(s.x - W / 2) < W / 2 + s.len);
}
function drawShip(s) { shadow(s.x, s.y + 4 * U, s.len * 1.08, 0.42); put('s-' + s.kind, s.x, s.y + 5 * U + Math.sin(now * 2 + s.p) * 0.35 * U, s.len, { flip: s.dir, rot: Math.sin(now * 1.7 + s.p) * 0.018, base: 1 }); }
const bumps = (s, w) => Math.abs(w.x - s.x) < s.len * 0.44 + 2.5 * U && Math.abs(w.y - s.y) < 4.6 * U; // kinder than it looks
function hurt(g, x, y) { if (g.won) return; g.hearts--; shake = 1; bonk(x); buzz(35); burst('puff', x, y, 7); burst('star', x, y, 4, { w: 3.4 * U }); if (g.hearts <= 0) g.done = 0.9; }
/** The part is done: a moment to be glad (the sea goes on), then the story. */
function win(g, x, y, secs = 2.2) { if (g.won) return; g.won = 1; g.done = secs; buzz(20); [2, 4, 5, 7, 9].forEach((n, i) => note(n, 0.45, i * 0.11)); burst('heart', x, y, 9, { w: 5 * U, life: 1.3 }); burst('p-lime', x, y, 8, { w: 3 * U }); }
function hud(g) {
  if (g.plain) return;
  const s = clamp(W * 0.047, 18, 5.4 * U), top = Math.max(38, 6 * U);
  for (let i = 0; i < g.max; i++) put('heart', W - s * 0.9 - i * s * 1.08, top, s, { a: i < g.hearts ? 1 : 0.22 });
  if (g.tank !== undefined) for (let i = 0; i < 6; i++) put('p-lime', W - s * 0.9 - i * s * 0.9, top + s * 1.15, s * (i < Math.ceil(g.tank * 6) ? 0.8 : 0.5), { a: i < Math.ceil(g.tank * 6) ? 1 : 0.28 }); // the smell left in the capsule, ten grams each
  // how far she has come: Gali swims along eight balls of wool to where she is going
  const x0 = Math.max(innerWidth > 560 ? 170 : 84, W / 2 - 34 * U), x1 = Math.min(W - s * (g.max * 1.08 + 0.9), W / 2 + 34 * U), icon = Math.min(9 * U, (x1 - x0) * 0.21), a = x0 + icon * 0.5, b = x1 - icon * 0.85, want = Math.min(1, g.saved / g.goal); g.way = (g.way ?? want) + (want - (g.way ?? want)) * 0.06; g.pop = Math.max(0, (g.pop || 0) - 0.04);
  for (let i = 1; i < 8; i++) { const lit = i / 8 <= g.way + 0.01; put(lit ? 'p-lime' : 'puff', a + ((b - a) * i) / 8, top, Math.min(3.4 * U, (b - a) / 9) * (lit ? 1.1 : 0.85), { a: lit ? 1 : 0.6 }); }
  put(g.to, b + icon * 0.1, top - (g.to === 'island' ? 0.1 * icon : 0), icon * (g.to === 'island' ? 0.95 : 1.5) * (1 + 0.15 * g.pop), { flip: g.to === 'island' ? 1 : -1 }); whale(her, a + (b - a) * g.way * 0.86, top - icon * 0.08, icon * (1 + 0.3 * g.pop), { phase: now * 7 });
}
const hand = (x, y, press) => { put('shade', x, y + U, 11 * U, { a: 0.45 }); put('puff', x, y, (press ? 5.4 : 8) * U, { a: 0.95 }); };

// ---------- 2. To the bay: the capsule leads, everyone who has smelled it follows in a line. `from`: what a try before this one has already brought home ----------
function follow(from = {}) {
  const tall = H > W, bw = Math.min(54 * U, W * 0.84), bh = bw * 0.718, by = bh / 2 - (tall ? 9 : 14) * U, mouth = by + bh / 2;
  const g = { t: 0, hearts: 5, max: 5, saved: from.saved || 0, goal: 8, to: 'island', gali: from.gali, free: [], train: [], home: [], ships: [], trail: [], next: 3.2, tank: 1, fly: 1.2, tug: { kind: 'tug', dir: -1, len: 20 * U, x: 13 * U, y: H - 15 * U, p: 0 }, bay: { x: W / 2, y: by - bh * 0.02, r: bw * 0.27 } };
  const y1 = H - (tall ? 25 : 17) * U; g.lanes = lanes(mouth + 3 * U, y1, Math.max(2, Math.floor((y1 - mouth - 3 * U) / (24 * U))));
  g.cap = { x: W / 2, y: H - 12 * U, vx: 0, vy: 0, face: 1, tilt: 0, foam: 0 };
  const baby = (x, y, color = pick(FRIENDS)) => g.free.push({ face: 1, tilt: 0, phase: rnd(TAU), x, y, color, to: { x: rnd(W - 12 * U, 12 * U), y: y1 + rnd(12, 4) * U }, age: 0, rest: 0, safe: 0, sad: 1 });
  baby(W * 0.27, H - 11 * U, g.gali ? undefined : 'gali'); baby(W * 0.76, H - 14 * U); g.trail.push({ x: g.cap.x, y: g.cap.y + 1, d: -1 }, { x: g.cap.x, y: g.cap.y, d: 0 });
  /** The spot `back` behind the capsule, along the way it came. */
  const behind = (back) => { const want = g.trail.at(-1).d - back; for (let i = g.trail.length - 1; i > 0; i--) { const a = g.trail[i - 1], b = g.trail[i]; if (a.d <= want) { const k = (want - a.d) / (b.d - a.d || 1); return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k }; } } return g.trail[0]; };
  const scatter = (i) => { for (const w of g.train.splice(i)) g.free.push(Object.assign(w, { sad: 1, age: -2, safe: 1.6, dizzy: 1.2, to: { x: clamp(w.x + rnd(20, -20) * U, 8 * U, W - 8 * U), y: y1 + rnd(12, 4) * U } })); };
  g.step = (dt) => {
    const k = g.cap; let tx = k.x, ty = k.y;
    if (g.fly === 1.2) { say('launch'); play('horn', 0.22, 1.5, 0, g.tug.x); play('bump', 0.9, 1.3, 0, g.tug.x); }
    if (g.fly > 0) { g.fly -= dt; const e = 1 - Math.max(0, g.fly) / 1.2; k.x = g.tug.x + (W / 2 - g.tug.x) * e; k.y = g.tug.y - 9 * U + (H - 12 * U - g.tug.y + 9 * U) * e - Math.sin(e * Math.PI) * 20 * U; k.turn = -0.9 + e * 1.9; if (g.fly <= 0) { k.turn = 0; splash(0.7, k.x); bit('splash', k.x, k.y - 2 * U, { w: 17 * U, life: 0.4 }); burst('puff', k.x, k.y, 6, { w: 3 * U }); } return; } // the tug's launcher
    if (!g.led) { g.led = 1; g.lead = 0.9; } if (g.lead && (g.lead -= dt) <= 0) { g.lead = 0; say('lead', 4.5); }
    if (g.t > 2) g.tug.x -= 13 * U * dt;
    if (finger.down) { tx = clamp(finger.x, 4 * U, W - 4 * U); ty = clamp(finger.y - (finger.touch ? 9 * U : 0), 5 * U, H - 5 * U); }
    let vx = (tx - k.x) * 10, vy = (ty - k.y) * 10; const v = Math.hypot(vx, vy), top = 66 * U; if (v > top) { vx *= top / v; vy *= top / v; }
    k.x += vx * dt; k.y += vy * dt; face(k, vx, vy, dt); const last = g.trail.at(-1), d = Math.hypot(k.x - last.x, k.y - last.y); if (d > 0.6 * U) { g.trail.push({ x: k.x, y: k.y, d: last.d + d }); if (g.trail.length > 900) g.trail.shift(); }
    hum(Math.min(0.16, (v / top) * 0.22));
    if (Math.hypot(k.x - g.bay.x, k.y - g.bay.y) < g.bay.r * 1.15) { if (g.tank < 0.96) { g.tank = Math.min(1, g.tank + dt * 1.5); const n = Math.floor(g.tank * 6); if (n !== g.lit) { g.lit = n; note(n, 0.3); } const a = rnd(TAU); bit('p-lime', k.x + Math.cos(a) * 12 * U, k.y + Math.sin(a) * 12 * U, { vx: -Math.cos(a) * 40 * U, vy: -Math.sin(a) * 40 * U, w: 3.4 * U, life: 0.3 }); } }
    else if (g.met && g.tank > 0) { g.tank = Math.max(0, g.tank - dt / 32); if (!g.tank) { say('empty'); play('bump', 0.5, 0.85); } } // 60 grams last half a minute; the bay fills her again
    if ((k.foam -= dt) < 0 && g.tank > 0) { k.foam = v > 4 * U ? 0.05 : 0.22; g.scent = (g.scent || []).filter((s) => now - s.t < 1.5); g.scent.push({ x: k.x - k.face * 6 * U, y: k.y + rnd(1.4, -1.4) * U, t: now }); }
    sail(g, dt);
    if ((g.next -= dt) < 0 && g.free.length < 8) { g.next = Math.max(1.3, 3.4 - g.t * 0.022); const s = Math.random() < 0.5; baby(s ? -8 * U : W + 8 * U, y1 + rnd(14, 4) * U); }
    for (const w of [...g.free]) {
      w.age += dt; w.safe -= dt; w.dizzy = Math.max(0, (w.dizzy || 0) - dt); w.spin = w.dizzy ? Math.sin(w.dizzy * 14) * 0.5 * w.dizzy : 0;
      const dx = w.to.x - w.x, dy = w.to.y - w.y, far = Math.hypot(dx, dy) || 1, sp = (w.dizzy ? 2 : 9) * U; w.x += (dx / far) * sp * dt; w.y += (dy / far) * sp * dt; face(w, dx, dy * 0.5, dt);
      if (far < 3 * U) w.to = { x: rnd(W - 10 * U, 10 * U), y: w.age > 7 ? pick(g.lanes).y + rnd(4, -4) * U : y1 + rnd(12, 3) * U }; // left alone, she drifts to where the ships are
      if (!w.dizzy && g.tank > 0 && Math.hypot(k.x - w.x, k.y - w.y) < 11 * U) { g.free.splice(g.free.indexOf(w), 1); w.sad = 0; g.train.push(w); note(g.train.length - 1, 0.35, 0, w.x); squeak(w.x); bit('heart', w.x, w.y - 6 * U, { vy: -14 * U, w: 5 * U, life: 0.8 }); g.met = 1; }
    }
    g.train.forEach((w, i) => { const p = behind((i + 1) * 9.6 * U + 2 * U), ox = w.x, oy = w.y, q = Math.min(1, dt * 9); w.x += (p.x - w.x) * q; w.y += (p.y - w.y) * q; w.safe -= dt; w.spin = 0; face(w, (w.x - ox) / dt, (w.y - oy) / dt, dt); });
    for (const s of g.ships) {
      const i = g.train.findIndex((w) => w.safe < 0 && bumps(s, w)); if (i >= 0) { hurt(g, g.train[i].x, g.train[i].y); scatter(i); }
      const f = g.free.find((w) => w.safe < 0 && bumps(s, w)); if (f) { hurt(g, f.x, f.y); Object.assign(f, { safe: 2.2, dizzy: 1.4, age: -3, to: { x: f.x, y: y1 + 8 * U } }); }
    }
    g.run = Math.max(0, (g.run || 0) - dt); if (!g.run) g.row = 0;
    while (g.train[0] && Math.hypot(g.train[0].x - g.bay.x, g.train[0].y - g.bay.y) < g.bay.r) {
      const w = g.train.shift(); w.to = { x: g.bay.x + rnd(0.75, -0.75) * g.bay.r, y: g.bay.y + rnd(0.6, -0.5) * g.bay.r }; g.home.push(w); if (g.home.length > 6) g.home.shift();
      if (w.color === 'gali') g.gali = 1; g.saved = Math.min(g.saved + 1, g.gali ? g.goal : g.goal - 1); g.pop = 1; g.row = (g.row || 0) + 1; g.run = 1.6; note(g.row + 1, 0.55); splash(0.3, w.x); if (g.saved === g.goal) win(g, g.bay.x, g.bay.y); else if (g.saved === g.goal - 1 && !g.gali) say('only', 5); burst('puff', w.x, w.y, 4, { w: 3 * U }); bit('heart', w.x, w.y - 5 * U, { vy: -16 * U, w: 6 * U, life: 0.9 });
      if (g.row === 5 && g.hearts < g.max) { g.hearts++; for (const n of [4, 6, 8]) note(n, 0.4, 0.1 + n * 0.05); burst('heart', g.bay.x, g.bay.y, 6, { w: 5 * U }); }
    }
    for (const w of g.home) { const dx = w.to.x - w.x, dy = w.to.y - w.y, f = Math.hypot(dx, dy) || 1; w.x += (dx / f) * 7 * U * dt; w.y += (dy / f) * 7 * U * dt; face(w, dx, dy * 0.4, dt); if (f < 2 * U) w.to = { x: g.bay.x + rnd(0.75, -0.75) * g.bay.r, y: g.bay.y + rnd(0.6, -0.5) * g.bay.r }; }
  };
  g.draw = () => {
    put('pool', g.bay.x, g.bay.y + 2 * U, g.bay.r * 2.75, { sy: 0.94 }); put('bay', W / 2, by, bw);
    if (!g.tank && now % 0.7 < 0.5) pompoms('p-lime', [g.cap, g.bay], 5 * U, 2.6 * U, 0.8);
    for (const s of g.scent || []) { const a = (now - s.t) / 1.5; put('p-lime', s.x, s.y - a * 2 * U, (2 + a * 5) * U, { a: 0.85 * (1 - a), rot: s.t * 9 }); }
    for (const w of g.home) drawBaby(w, 12);
    const all = [[g.tug.y, () => drawShip(g.tug)], ...g.ships.map((s) => [s.y + 2 * U, () => drawShip(s)]), ...[...g.free, ...g.train].map((w) => [w.y, () => { drawBaby(w); if (g.ships.some((s) => Math.abs(s.y - w.y) < 7 * U && (w.x - s.x) * s.dir > 0 && (w.x - s.x) * s.dir < s.len / 2 + 22 * U) && !w.dizzy) put('bang', w.x, w.y - 11 * U, 4.4 * U); }]),
      [g.fly > 0 ? H : g.cap.y, () => { shadow(g.cap.x, g.cap.y + 4 * U, 13 * U); capsule(g.cap.x, g.cap.y, 17 * U, { flip: g.cap.face, rot: g.cap.turn || g.cap.tilt * 0.6 }); }]].sort((a, b) => a[0] - b[0]);
    for (const [, f] of all) f();
    if (!g.met && g.fly <= 0 && g.free[0]) { const k = (now * 0.55) % 1, e = k < 0.2 ? 0 : Math.min(1, (k - 0.2) / 0.55), w = g.free[0]; hand(g.cap.x + (w.x - g.cap.x) * e, g.cap.y + (w.y - g.cap.y) * e, k > 0.12 && k < 0.85); }
  };
  return g;
}

// ---------- 3. Out to sea: hold to dive, let go to shoot up and out ----------
function leap(from = {}) {
  const tall = H > W, sky = H * (tall ? 0.42 : 0.4), bed = H - (tall ? 15 : 11) * U, px = tall ? 19 * U : 34 * U;
  const g = { t: 0, hearts: 4, max: 4, saved: from.saved || 0, goal: 70, to: 'm-blue', x: 0, y: sky, vy: 0, things: [], train: [], hist: [], next: 40 * U, safe: 0, me: {}, clouds: Array.from({ length: 4 }, (_, i) => ({ x: (i + rnd(0.6)) * W * 0.4, y: rnd(sky * 0.5, sky * 0.18), w: rnd(26, 14) * U })) };
  const add = (kind, x, y, o = {}) => g.things.push({ kind, x, y, ...o }), edge = () => g.x + W + 24 * U;
  // every row of smell has a capsule at its end: it swims the safe way first, and whoever catches it has the babies coming to her
  const lime = (x, y) => add('lime', edge() + x * U, sky + y * U), cap = (x, y) => add('cap', edge() + x * U, sky + y * U), child = (x, y) => add('baby', edge() + x * U, sky + y * U, { color: pick(['coral', 'yellow']) }); // the friends who are looking for their mums too
  const PARTS = [
    () => { ship(pick(['cargo', 'cruise']), 0); lime(-18, 9); lime(-10, 15); child(3, 19); lime(15, 16); lime(23, 11); return 66; },
    () => { cairn(0, 0.72); for (let i = 0; i < 3; i++) lime((i - 1) * 8, -10); cap(20, 15); return 58; },
    () => { ship(pick(['tug', 'fish']), 0); for (let i = 0; i < 5; i++) { const a = (i / 4) * Math.PI; lime(-Math.cos(a) * 16, -7 - Math.sin(a) * 15); } cap(27, -13); return 66; },
    () => { for (let i = 0; i < 6; i++) lime(i * 7, 12 + Math.sin((i / 5) * Math.PI) * 14); cap(46, 16); return 72; },
    () => { cairn(0, 0.5); child(0, 6); ship('tug', 52); lime(42, 12); lime(50, 16); lime(58, 16); return 104; },
    () => { child(0, 1); ship(pick(['tug', 'cargo']), 46); lime(30, 8); lime(38, 14); cap(50, 18); return 100; },
    () => { ship('tug', 0); ship('fish', 40); child(20, 15); return 92; },
  ];
  const ship = (kind, on) => add('ship', edge() + on * U, sky, { ship: kind, len: SHIPS[kind] * 1.15 * U, v: rnd(7, 3) * U, p: rnd(TAU) });
  const cairn = (on, tall) => add('rocks', edge() + on * U, bed, { h: Math.min(bed - sky - 14 * U, (bed - sky) * tall) }); let last = -1;
  g.step = (dt) => {
    if (!g.told) { g.told = 1; say('dive', 4.5); }
    const S = (30 + Math.min(18, g.t * 0.22)) * U; g.x += S * dt; g.safe -= dt; const depth = (g.y - sky) / U, wet = g.y >= sky, hold = finger.down;
    if (hold) g.held = (g.held || 0) + dt;
    if (wet) { const want = hold ? 50 * U : -Math.min(74, 10 + depth * 1.9) * U; g.vy += (want - g.vy) * Math.min(1, dt * 9); } else g.vy += (hold ? 260 : 118) * U * dt;
    const was = g.y; g.y += g.vy * dt; if (g.y > bed - 4 * U) { g.y = bed - 4 * U; g.vy = Math.min(g.vy, 0); }
    if (was >= sky && g.y < sky) { if (g.vy > -20 * U && !hold) { g.y = sky; g.vy = 0; } else { splash(0.4, px); if (g.vy < -45 * U) play('blow', 0.3, 1.25, 0, px); foam(); } } else if (was < sky && g.y >= sky) { splash(0.5, px); foam(); if (!hold) g.vy *= 0.35; }
    function foam() { bit('splash', px, sky - 2 * U, { w: 15 * U, life: 0.35, vx: -S * 0.7, a: 0.95 }); burst('puff', px, sky, 6, { w: 2.6 * U, vx: -S * 0.4 }); }
    g.hist.unshift({ x: g.x, y: g.y, vy: g.vy }); if (g.hist.length > 700) g.hist.pop(); face(g.me, S, g.vy * 0.9, dt);
    g.next -= S * dt; if (g.next < 0 && !g.won) { g.next = (g.t < 3 ? PARTS[3]() : PARTS[(last = (last + 1 + Math.floor(rnd(PARTS.length - 1))) % PARTS.length)]()) * U * (1.12 - Math.min(0.25, g.t * 0.003)); }
    const lose = () => { const n = Math.min(6, g.saved); g.saved -= n; burst('p-lime', px, g.y, n, { w: 3.4 * U }); for (const w of g.train.splice(0)) bit('w-' + w.color, w.sx ?? px, w.sy ?? g.y, { w: 11 * U, vx: rnd(-10, -40) * U, vy: rnd(30, 10) * U, life: 1.2, vr: 3 }); };
    if ((g.smell = Math.max(0, (g.smell || 0) - dt))) {
      if ((g.puff = (g.puff || 0) - dt) < 0) { g.puff = 0.07; bit('p-lime', px + rnd(12, 4) * U, g.y + rnd(3, -3) * U, { vx: -S * 0.8, vy: rnd(5, -5) * U, w: 4 * U, life: 0.9, grow: 1, a: 0.7 }); }
      for (const o of g.things) if (o.kind === 'baby' || o.kind === 'lime') { const dx = g.x + px - o.x, dy = g.y - o.y, f = Math.hypot(dx, dy) || 1; if (f < 56 * U) { o.x += (dx / f) * 30 * U * dt; o.y += (dy / f) * 48 * U * dt; } }
    }
    for (const o of g.things) {
      if (o.v) o.x -= o.v * dt; const x = o.x - g.x, dx = Math.abs(x - px), dy = Math.abs(o.y - g.y);
      if (o.kind === 'ship') { if (g.safe < 0 && dx < o.len * 0.42 + 4 * U && g.y > sky - o.len * 0.24 && g.y < sky + 8 * U) { hurt(g, px + 6 * U, g.y); g.safe = 1.8; lose(); } }
      else if (o.kind === 'rocks') { if (g.safe < 0 && dx < 8.5 * U && g.y > o.y - o.h) { hurt(g, px + 5 * U, g.y); g.safe = 1.8; g.vy = -40 * U; lose(); } }
      else if (dx < 9 * U && dy < 9 * U) { o.gone = 1; const was = g.saved; g.saved += o.kind === 'baby' ? 3 : 1; if (Math.floor((was / g.goal) * 8) < Math.floor((g.saved / g.goal) * 8)) g.pop = 1; if (g.saved >= g.goal && !g.won) { win(g, px + 8 * U, g.y, 2.4); mumCalls(0.5, 0.5, W); } if (o.kind === 'lime') { note(g.saved % 8, 0.28); burst('p-lime', x, o.y, 3, { w: 2 * U }); } else if (o.kind === 'cap') { if (g.told < 2) say('magnet'); g.told = 2; g.smell = 7; click(px); [2, 4, 5, 7].forEach((n, i) => note(n, 0.35, i * 0.07)); burst('p-lime', x, o.y, 9, { w: 3.4 * U }); } else { g.train.push({ color: o.color }); squeak(px); note(4 + g.train.length, 0.45); bit('heart', x, o.y - 6 * U, { vy: -14 * U, w: 5.5 * U, life: 0.8 }); } }
    }
    g.things = g.things.filter((o) => !o.gone && o.x - g.x > -40 * U);
  };
  g.draw = () => {
    strip('sky', g.x * 0.04, 0, Math.max(W * 0.8, sky * 2.2), sky + 3 * U);
    for (const k of g.clouds) { const x = ((((k.x - g.x * 0.12) % (W + 60 * U)) + W + 60 * U) % (W + 60 * U)) - 30 * U; put('cloud', x, k.y, k.w); }
    const front = [];
    for (const o of g.things) { const x = o.x - g.x; if (x < -45 * U || x > W + 45 * U) continue;
      if (o.kind !== 'rocks' && o.kind !== 'ship') front.push([o, x]); }
    // the water: its top edge is a swell of white wool
    const swell = (x) => sky + Math.sin((x + g.x) / U / 7) * 0.7 * U + Math.sin((x + g.x * 1.3) / U / 3.1) * 0.25 * U;
    c.save(); c.beginPath(); c.moveTo(-8, H); for (let x = -8; x <= W + 8; x += 8) c.lineTo(x, swell(x)); c.lineTo(W + 8, H); c.clip(); c.globalAlpha = 0.93; strip('deep', g.x * 0.5, sky - 2 * U, Math.max(W * 0.9, (H - sky) * 1.75), H - sky + 2 * U); c.restore();
    for (const o of g.things) if (o.kind === 'ship') { const x = o.x - g.x; put('s-' + o.ship, x, sky + 5.5 * U + Math.sin(now * 2 + o.p) * 0.4 * U, o.len, { flip: -1, rot: Math.sin(now * 1.6 + o.p) * 0.02, base: 1 }); }
    for (let i = Math.floor(g.x / (2.1 * U)) - 1; ; i++) { const x = i * 2.1 * U - g.x; if (x > W + 3 * U) break; put('puff', x, swell(x) + 0.2 * U, (2.5 + ((i * 7919) % 5) * 0.28) * U, { rot: i }); }
    const fw = Math.max(W * 0.9, 110 * U), fh = (fw * IMG.floor.height) / IMG.floor.width;
    for (const o of g.things) if (o.kind === 'rocks') { const x = o.x - g.x, n = Math.max(1, Math.round(o.h / (12 * U))), top = 13 * U, gap = n > 1 ? (o.h + 4 * U - top) / (n - 1) : 0; for (let i = 0; i < n; i++) put('rock', x + Math.sin(i * 2.4 + o.h) * 1.2 * U, bed + 4 * U - i * gap, top + (n - 1 - i) * 3 * U, { base: 1, rot: Math.sin(i * 5 + o.h) * 0.2 }); }
    strip('floor', g.x, H - fh * 0.82, fw, fh);
    for (const [o, x] of front) {
      if (o.kind === 'lime') put('lime', x, o.y + Math.sin(now * 4 + o.x) * 0.5 * U, 5 * U, { rot: Math.sin(now * 2 + o.x) * 0.3 });
      else if (o.kind === 'cap') { const y = o.y + Math.sin(now * 3) * U; ring(x, y, 11 * U, 0.75); capsule(x, y, 17 * U, { rot: Math.sin(now * 3) * 0.08 }); }
      else if (o.kind === 'baby') { whale('w-' + o.color, x, o.y + Math.sin(now * 2.4) * U, 12 * U, { phase: now * 6, face: -1 }); ring(x, o.y, 9.5 * U, 0.75); }
    }
    const S = (30 + Math.min(18, g.t * 0.22)) * U; g.train.forEach((w, i) => { const back = (i + 1) * 10.5 * U, h = g.hist.find((q) => g.x - q.x >= back) || { y: sky, vy: 0 }; w.sx = px - back; w.sy = h.y; face(w, S, h.vy * 0.9, 0.016); if (w.sx > -10 * U) whale('w-' + w.color, w.sx, h.y, 12 * U, { heading: w.tilt, phase: w.phase }); });
    gali(g.safe > 0 && !g.won, px, g.y - 1.6 * U, 18 * U, { heading: g.me.tilt, phase: g.me.phase, a: g.safe > 0 && Math.sin(now * 30) > 0 ? 0.45 : 1 });
    if (g.smell && (g.smell > 1.5 || Math.sin(now * 24) > 0)) capsule(px + 18 * U, g.y + Math.sin(now * 5) * 0.8 * U, 14 * U, { rot: g.me.tilt });
    if ((g.held || 0) < 0.6) hand(tall ? W / 2 : W * 0.5, H * 0.74, (now * 0.8) % 1 > 0.45);
  };
  return g;
}

// ---------- 4. To the mums: a drawn way for every baby, to the mum of its colour. Gali lets seven friends go first ----------
function mums(from = {}) {
  const tall = H > W, mw = Math.min(25 * U, W * 0.3), my = tall ? 23 * U : 17 * U, y0 = my + 7 * U, y1 = H - (tall ? 24 : 15) * U;
  const g = { t: 0, hearts: 5, max: 5, saved: Math.min(from.saved || 0, 7), goal: 8, to: 'm-blue', kids: [], ships: [], next: 3.5, mums: ['coral', 'gali', 'yellow'].map((color, i) => ({ color, x: W * [0.18, 0.5, 0.82][i], y: my, joy: 0 })) };
  g.lanes = lanes(y0, y1, Math.max(2, Math.floor((y1 - y0) / (21 * U))));
  const baby = (x = rnd(W - 12 * U, 12 * U), color = pick(['coral', 'yellow'])) => g.kids.push({ x, y: H + 7 * U, color, age: 0, vx: rnd(6, -6) * U, vy: -10 * U, way: [], safe: 1 });
  const left = () => g.goal - 1 - g.saved - g.kids.filter((k) => k.color !== 'gali' && !k.home).length; if (left()) { baby(W * 0.74, 'coral'); g.kids[0].y = H - 13 * U; }
  const gali = { x: W * 0.26, y: H - 10 * U, color: 'gali', age: 0, vx: 1, vy: 0, way: [], safe: 1, wait: 1 }; g.kids.push(gali);
  /** A baby's own capsule: beside her while she waits, at the end of the way once it is pulled. */
  const cap = (k) => { const w = k.way, e = w.at(-1); if (!e) return { x: clamp(k.x + (k.x > W - 20 * U ? -1 : k.x < 20 * U ? 1 : k.dir || 1) * 12 * U, 7 * U, W - 7 * U), y: k.y - U, flip: k.x > W - 20 * U ? -1 : k.x < 20 * U ? 1 : k.dir || 1, rot: 0 }; const f = w.at(-5) || k, flip = e.x < f.x ? -1 : 1; return { x: e.x, y: e.y, flip, rot: clamp(Math.atan2(e.y - f.y, Math.abs(e.x - f.x)), -0.8, 0.8) * flip }; };
  let held; g.press = () => { held = g.kids.filter((k) => !k.home).map((k) => { const q = cap(k); return [Math.min(Math.hypot(k.x - finger.x, k.y - finger.y), k.way.length ? 1e9 : Math.hypot(q.x - finger.x, q.y - finger.y)), k]; }).sort((a, b) => a[0] - b[0])[0]; held = held && held[0] < 13 * U ? held[1] : 0; if (held?.wait) { squeak(held.x); buzz(8); held.nod = 1; for (const k of g.kids) if (k !== gali) bit('heart', k.x, k.y - 7 * U, { vy: -12 * U, w: 5 * U, life: 0.9 }); held = 0; } if (held) { held.way = [{ x: finger.x, y: finger.y }]; click(finger.x); } };
  g.step = (dt) => {
    if (held && finger.down) { const l = held.way.at(-1) || held; if (Math.hypot(finger.x - l.x, finger.y - l.y) > 1.6 * U) { held.way.push({ x: finger.x, y: finger.y }); if (held.way.length % 3 === 0) bit('p-lime', finger.x, finger.y, { vx: rnd(6, -6) * U, vy: rnd(6, -6) * U, w: 4 * U, life: 0.9, grow: 1, a: 0.75 }); } } else held = 0; hum(held ? 0.12 : 0);
    sail(g, dt, tall ? 0.62 : 0.8); if ((g.next -= dt) < 0 && left() > 0 && g.kids.length < 6) { g.next = Math.max(1.7, 4.6 - g.t * 0.03); baby(); }
    if (g.t < 0.1) say(gali.wait && g.saved < 7 ? 'pull' : '', 4.5); for (const m of g.mums) m.joy = Math.max(0, m.joy - dt);
    if (gali.wait && g.saved === 7) { gali.wait = gali.sad = 0; gali.vx = 5 * U; say('last', 5); [4, 5, 7].forEach((n, i) => note(n, 0.4, 0.3 + i * 0.12)); burst('p-lime', gali.x, gali.y, 8, { w: 3 * U }); }
    for (const k of g.kids) {
      if (k.wait) { k.sad = !(k.nod > 0) && !g.mums.some((m) => m.joy > 0); k.nod = Math.max(0, (k.nod || 0) - dt * 1.6); k.spin = Math.sin(k.nod * 12) * 0.25 * k.nod; face(k, 0, 0, dt); continue; }
      k.safe -= dt; k.dizzy = Math.max(0, (k.dizzy || 0) - dt); k.spin = k.dizzy ? Math.sin(k.dizzy * 14) * 0.5 * k.dizzy : 0; const mum = g.mums.find((m) => m.color === k.color);
      if (k.way.length && !k.dizzy) { const p = k.way[0], dx = p.x - k.x, dy = p.y - k.y, f = Math.hypot(dx, dy) || 1, sp = 27 * U; k.vx = (dx / f) * sp; k.vy = (dy / f) * sp; if (f < 1.8 * U) k.way.shift(); } else if (k !== held) { const f = Math.hypot(k.vx, k.vy) || 1, sp = (k.dizzy ? 1 : 6.5) * U; k.vx = (k.vx / f) * sp; k.vy = (k.vy / f) * sp; }
      k.x += k.vx * dt; k.y += k.vy * dt; if ((k.x < 7 * U && k.vx < 0) || (k.x > W - 7 * U && k.vx > 0)) k.vx *= -1; if (k.y > H - 6 * U && k.vy > 0) k.vy *= -1; if (k.y < my - 4 * U && k.vy < 0) k.vy *= -1;
      if (!k.way.length && (k.age += dt) < 16 && k.y < y1 + 6 * U && k.vy < 0) k.vy *= -1;
      face(k, k.vx, k.vy, dt);
      for (const m of g.mums) if (Math.hypot(k.x - m.x, (k.y - m.y - 3 * U) * 1.2) < 10.5 * U) { if (m === mum) { k.home = 1; m.joy = 1; g.saved++; g.pop = 1; g.row = (g.last && g.t - g.last < 4 ? g.row : 0) + 1; g.last = g.t; note(g.row + 1, 0.55); note(g.row + 3, 0.4, 0.1); burst('heart', m.x, m.y, 5, { w: 4.6 * U }); burst('p-lime', m.x, m.y, 5, { w: 2.6 * U }); squeak(m.x); if (k === gali) win(g, m.x, m.y, 2.4); if (g.row === 4 && g.hearts < g.max) { g.hearts++; note(9, 0.4, 0.25); } } else { k.vy = 12 * U; k.vx = rnd(8, -8) * U; k.way = []; m.no = now; nope(m.x); } }
      for (const s of g.ships) if (k.safe < 0 && !k.home && bumps(s, k)) { hurt(g, k.x, k.y); k.safe = 2.4; k.dizzy = 1.2; k.way = []; k.vy = 9 * U; k.vx = 0; }
    }
    g.kids = g.kids.filter((k) => !k.home); if (held && held.home) held = 0;
  };
  g.draw = () => {
    for (const m of g.mums) { const no = now - (m.no || -9) < 0.5 ? Math.sin(now * 40) * 0.8 * U : 0; put('pool', m.x, m.y + 2 * U, mw * 1.22, { sy: 0.66 }); shadow(m.x, m.y + 5 * U, mw * 0.95); whale('m-' + m.color, m.x + no, m.y - Math.abs(Math.sin(m.joy * 9)) * 4 * U * m.joy, mw, { phase: now * 3 + m.x, amp: 0.035, face: m.x > W * 0.6 ? -1 : 1 }); }
    for (const k of g.kids) if (k.way.length) pompoms('p-' + k.color, [k, ...k.way], 2.5 * U, 2.7 * U);
    const all = [...g.ships.map((s) => [s.y + 2 * U, () => drawShip(s)]), ...g.kids.map((k) => [k.y, () => { drawBaby(k, k === gali ? 17 : 14); }]), ...g.kids.filter((k) => !k.wait).map((k) => { const q = cap(k); return [q.y + 3 * U, () => { if (!k.way.length) ring(q.x, q.y, 9 * U, 0.6); shadow(q.x, q.y + 3.4 * U, 11 * U); capsule(q.x, q.y, 14 * U, { flip: q.flip, rot: q.rot, turn: k.way.length ? undefined : now * 3 }); }]; })].sort((a, b) => a[0] - b[0]); for (const [, f] of all) f();
    const w = !g.saved ? g.kids[0] : g.saved === 7 && !gali.home ? gali : 0; if (w && !w.wait && !w.way.length) { const m = g.mums.find((q) => q.color === w.color), k = (now * 0.4) % 1, e = k < 0.2 ? 0 : Math.min(1, (k - 0.2) / 0.6); hand(w.x + (m.x - w.x) * e, w.y + (m.y - w.y) * e, k > 0.12 && k < 0.85); }
  };
  return g;
}

// ---------- 1. Build the capsule: three parts into their rings, hold to run it till the sixty grams are gone, fill it again and it is ready to go. The hull's picture is 930 x 375, and so are the places in it ----------
function build() {
  const tall = H > W, k = Math.min((W * (tall ? 0.96 : 0.7)) / 930, (H * 0.44) / 375), ox = W / 2 - 465 * k, oy = H * (tall ? 0.39 : 0.43) - 187 * k, X = (x) => ox + x * k, Y = (y) => oy + y * k, RING = { door: 265, lime: 490, fan: 715 }, big = 132 * k, tray = H * (tall ? 0.72 : 0.83);
  const g = { t: 0, hearts: 1, max: 0, plain: 1, saved: 0, left: 60, tanks: 0, speed: 0, turn: 0, drops: [], pod: [], wait: 0, emit: 0 };
  g.parts = ['fan', 'lime', 'door'].map((n, i) => ({ n, x: W * (0.22 + i * 0.28), y: H + 12 * U, hx: W * (0.22 + i * 0.28), hy: tray }));
  const next = () => g.parts.every((p) => p.in);
  let held; g.press = () => { const q = g.parts.filter((p) => !p.in).map((p) => [Math.hypot(p.x - finger.x, p.y - finger.y), p]).sort((a, b) => a[0] - b[0])[0]; held = q && q[0] < Math.max(big, 13 * U) ? q[1] : 0; if (held) click(held.x); };
  const fit = (p) => { p.in = 1; held = 0; p.x = X(RING[p.n]); p.y = Y(183); knock(0.8, p.x); play('pat2', 0.7, 0.9, 0, p.x); buzz(18); note(3 + g.parts.filter((q) => q.in).length, 0.5, 0.08); burst('puff', p.x, p.y, 7, { w: 3 * U }); if (p.n === 'lime') g.left = 60; if (g.tanks) { say('ready', 0); win(g, p.x, p.y, 2.6); } else { say(p.n, 0); g.wait = 2.6; } };
  g.step = (dt) => {
    if (g.t < 0.1) say('parts', 0);
    for (const p of g.parts) {
      if (p.in) continue; const d = Math.hypot(p.x - X(RING[p.n]), p.y - Y(183));
      if (p === held && finger.down) { const q = Math.min(1, dt * 22); p.x += (finger.x - p.x) * q; p.y += (finger.y - (finger.touch ? 4 * U : 0) - p.y) * q; if (d < 40 * k + U) fit(p); }
      else if (p === held) { held = 0; if (d < 120 * k + 3 * U) fit(p); } else { const q = Math.min(1, dt * 6); p.x += (p.hx - p.x) * q; p.y += (p.hy + Math.sin(now * 2 + p.hx) * U - p.y) * q; }
    }
    if (next() && !g.won && (g.wait -= dt) <= 0 && !g.on) { g.on = 1; say('hold', 0); }
    const run = g.on && next() && finger.down && g.left > 0; g.speed += ((run ? 1 : 0) - g.speed) * Math.min(1, dt * 7); g.turn += g.speed * 15 * dt; hum(g.speed * 0.5);
    if (run) {
      if ((g.ran = (g.ran || 0) + dt) > 0.7 && $('#say').dataset.k === 'hold') say('');
      const was = g.left; g.left = Math.max(0, g.left - dt * 7.5); if (Math.ceil(was / 10) !== Math.ceil(g.left / 10)) { const i = g.saved++; note(i % 9, 0.5); squeak(0); g.pod.push({ color: ['gali', ...FRIENDS][i % 6], x: -9 * U, y: Y(183) + rnd(14, -14) * U, to: tall ? { x: W * (0.14 + (0.72 * ((i * 5) % 12)) / 11), y: H * (0.81 + 0.065 * (i % 3)) } : { x: W * (0.07 + 0.056 * (i >> 1) + (i % 2 ? 0.58 : 0)), y: H * (0.79 + 0.065 * ((i >> 1) % 3)) } }); }
      if ((g.emit -= dt) < 0) { g.emit = 0.045; g.drops.push({ x: 1090 + rnd(40), o: rnd(1, -1), r: rnd(1.2, 0.8) }); }
      if (!g.left) { g.on = 0; g.tanks = 1; say('refill', 0); Object.assign(g.parts[1], { in: 0, x: W / 2, y: H + 10 * U, hx: W / 2, hy: tray }); }
    }
    flow(dt);
  };
  // the sea goes in at the window, turns to smell in the wool, and leaves by the door
  const flow = (dt) => { for (const d of g.drops) d.x -= (d.x < 150 ? Math.max(0.4, g.speed) : g.speed) * 430 * dt; g.drops = g.drops.filter((d) => d.x > -260); for (const w of g.pod) { const dx = w.to.x - w.x, dy = w.to.y - w.y, f = Math.hypot(dx, dy) || 1, v = Math.min(34 * U, f * 2.2); w.x += (dx / f) * v * dt; w.y += (dy / f) * v * dt; face(w, f > 3 * U ? dx : 0, f > 3 * U ? dy * 0.6 : 0, dt); } };
  g.draw = () => {
    g.dip = (g.dip || 0) + ((finger.down && g.on ? 1 : 0) - (g.dip || 0)) * 0.3; c.save(); c.translate(W / 2, H * 0.43); c.scale(1 + 0.012 * g.dip, 1 - 0.03 * g.dip); c.translate(-W / 2, -H * 0.43 + 0.8 * U * g.dip); // it gives under the finger
    const cx = X(465), cy = Y(187.5), w = 930 * k; put('shade', cx, Y(400), w * 0.95, { sy: 0.3, a: 0.5 }); put('inside', cx, cy, w);
    for (const p of g.parts) if (!p.in) put(p.n, X(RING[p.n]), Y(183), big * 0.8, { a: 0.2 + 0.12 * Math.sin(now * 4) }); // where it goes
    for (const d of g.drops) { const y = d.x > 876 ? ((d.x - 876) / 200) * 120 : d.x < 60 ? 12 + ((60 - d.x) / 200) * 80 : 34; put(d.x > 490 ? 'p-blue' : 'p-lime', X(d.x), Y(183 + d.o * y), (d.x < 60 ? 26 + (60 - d.x) * 0.12 : 26) * d.r * k, { a: d.x < 0 ? Math.max(0, 1 + d.x / 260) : 1 }); }
    const part = (p, x, y, s) => { if (p.n === 'fan') put('fan', x, y, s, { rot: p.in ? g.turn : Math.sin(now + 2) * 0.3 }); else if (p.n === 'lime') { put('lime', x, y, s * (p.in ? 0.3 + (0.66 * g.left) / 60 : 0.96), { rot: g.turn * 0.12 }); if (p.in) put('glass', x, y, s, { a: 0.7 }); } else { const o = p.in ? g.speed * (0.55 + 0.12 * Math.sin(now * 22)) : 0; put('door', x + s * 0.47 * o, y, s, { flip: 1 - o }); } };
    for (const p of g.parts) if (p.in) part(p, X(RING[p.n]), Y(183), big);
    put('blades', X(76), Y(187), 56 * k, { sy: Math.cos(g.turn * 1.3 + 0.2) }); put('hull', cx, cy, w); c.restore();
    for (const b of g.pod) drawBaby(b, b.color === 'gali' ? 16 : 13);
    if (g.on || g.tanks || next()) { const t = [...String(Math.ceil(g.left))], h = Math.max(30, 7 * U), y = Y(375) + h * 0.75; const he = lang === 'he'; let x = cx - t.length * h * 0.36 + (he ? h * 0.9 : -h * 0.5); put('shade', cx, y, h * 3.4, { a: 0.6, sy: 0.6 }); if (he) felt(T.he.gram, x - h * 0.5, y, h * 0.62, 'right'); for (const d of t) { put('d' + d, x, y, h * 0.7); x += h * 0.68; } if (!he) felt(T.en.gram, x - h * 0.1, y, h * 0.62, 'left'); }
    for (const p of g.parts) if (!p.in) { shadow(p.x, p.y + big * 0.45, big); part(p, p.x, p.y, Math.max(big * 1.05, 14 * U)); }
    const p = g.parts.find((q) => !q.in); if (p && p !== held && !finger.down) { const e = clamp(((now * 0.5) % 1) * 1.7 - 0.3, 0, 1); hand(p.hx + (X(RING[p.n]) - p.hx) * e, p.hy + (Y(183) - p.hy) * e, 1); } else if (g.on && !finger.down && g.left) hand(cx, Y(240), (now * 0.9) % 1 > 0.35);
  };
  return g;
}
/** A word cut out of cream felt. */
function felt(text, x, y, h, side) { c.save(); c.font = `700 ${h}px "Segoe UI",Roboto,system-ui,sans-serif`; c.textAlign = side; c.textBaseline = 'middle'; c.direction = 'ltr'; c.shadowColor = '#0f3d52'; c.shadowBlur = 3 * dpr; c.shadowOffsetY = 2 * dpr; c.fillStyle = felt.p ||= c.createPattern(IMG['felt-cream'], 'repeat'); c.fillText(text, x, y); c.restore(); }

// ---------- the story between them ----------
const ease = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }, span = (t, a, b) => ease((t - a) / (b - a)), mix = (a, b, k) => a + (b - a) * k;
/** A scene is shots: [seconds, line]. A touch goes on to the next one. `cues` are sounds and such at their second; `draw(t)` shows any second of it. */
function scene(shots, cues, draw) {
  const starts = shots.map((_, i) => shots.slice(0, i).reduce((a, q) => a + q[0], 0)), end = starts.at(-1) + shots.at(-1)[0], g = { t: 0, plain: 1, scene: 1, i: -1 }; let from = 0;
  g.press = () => { if (g.t - starts[Math.max(0, g.i)] > 0.5) { g.t = from = starts[g.i + 1] ?? end; if (g.t === end) next(); } };
  g.step = () => { for (; g.i + 1 < shots.length && g.t >= starts[g.i + 1]; ) say(shots[++g.i][1], 0); for (const [at, f] of cues) if (at > from && at <= g.t) f(); from = g.t; if (g.t >= end) next(); };
  g.draw = () => draw(g.t); return g;
}
const calls = (x, y, t, w = 1) => { for (let i = 0; i < 3; i++) { const k = (t * 0.9 + i / 3) % 1; for (let j = 0; j < 14; j++) { const a = (j / 14) * TAU; put('puff', x + Math.cos(a) * k * 26 * U * w, y + Math.sin(a) * k * 17 * U * w, 1.9 * U, { a: 0.75 * (1 - k) }); } } }; // a voice, as rings of wool
/** `name` is a picture, or for Gali herself how she feels: true for sad. */
const swim = (name, x, y, w, o = {}) => { shadow(x, y + w * 0.27, w * 0.9); (typeof name === 'string' ? whale : gali)(name, x, y + Math.sin(now * 2.2 + w) * 0.6 * U, w, { phase: now * 5 + w, ...o }); };
const wisp = (x, y, dx, dy, n = 6) => { for (let i = 0; i < n; i++) { const k = (now * 0.5 + i / n) % 1; put('p-lime', x + dx * k + Math.sin(k * 9 + i) * U, y + dy * k + Math.cos(k * 7 + i) * U, (2 + k * 3) * U, { a: 0.9 * (1 - k) }); } };
const heart = (x, y) => () => bit('heart', x(), y(), { vy: -13 * U, w: 6.5 * U, life: 1.2 });

/** Gali and her mum; the ship between them; alone; the yellow boat. */
function lost() {
  const x = W / 2, y = H * 0.41, big = Math.min(46 * U, W * 0.62), L = 104 * U;
  return scene([[4.4, 'with'], [5.4, 'ship'], [4.4, 'gone'], [5.6, 'idea']], [[1.6, heart(() => x + 6 * U, () => y - 20 * U)], [2.6, heart(() => x - 12 * U, () => y + 4 * U)], [2.4, () => squeak()], [4.5, () => { play('horn', 0.45, 0.8, 0, 0); hush(1.8); }], [6.6, () => { splash(0.8); shake = 0.7; }], [10.6, () => sigh()], [13, () => sigh(0.3)], [15.2, () => play('horn', 0.22, 1.5, 0, 0)], [17.2, () => squeak()]], (t) => {
    const come = (1 - span(t, 0, 1.7)) * -W * 0.8, push = span(t, 6.2, 7.6), back = span(t, 9.6, 11), boat = span(t, 14.4, 16.4), sx = mix(-L * 0.6, W + L * 0.6, (t - 4.6) / 4.8), tilt = push * (1 - span(t, 7.6, 9));
    if (t < 8) swim(t > 5.7 ? 'm-blue-3' : 'm-blue', x + come + 2 * U, y - 11 * U - push * 12 * U, big, { a: 1 - span(t, 6.6, 7.4) });
    if (t > 4.4 && t < 9.8) { for (let i = 0; i < 9; i++) put('puff', sx - L * 0.45 - i * 5 * U, y + 9 * U + Math.sin(i * 2.4 + t * 5) * 2 * U, (7 - i * 0.4) * U, { a: 0.8 - i * 0.08 }); drawShip({ kind: 'cargo', x: sx, y: y + 3 * U, len: L, dir: 1, p: 1 }); }
    const look = t > 10.4 && t < 14.4 && Math.sin((t - 10.4) * 2.6) < 0 ? -1 : 1, gx = x + come - 6 * U + (6 * back + 14 * boat) * U, gy = y + (13 + push * 11 - back * 14 + boat * 7) * U; const close = 1 + 0.75 * span(t, 9.8, 11.2) * (1 - boat); if (t > 10.4 && t < 14.2) calls(gx, gy, t - 10.4, close);
    swim(t > 5.7 && t < 16.6, gx, gy, 20 * U * close, { face: boat > 0.5 ? -1 : look, spin: Math.sin(t * 9) * 0.35 * tilt, cry: t > 9.8 });
    if (boat > 0) { const bx = mix(-24 * U, x - 17 * U, boat), by = y - 4 * U; drawShip({ kind: 'tug', x: bx, y: by, len: 34 * U, dir: 1, p: 2 }); if (boat > 0.9) wisp(bx + 12 * U, by - 17 * U, gx - bx - 18 * U, gy - by + 8 * U); capsule(bx, by - 19 * U, 22 * U, { turn: now * 4 }); }
  });
}
/** Everyone is safe in the bay, but her mum is somewhere out there. */
function bayScene() {
  const tall = H > W, x = W / 2, bw = Math.min(W * 1.02, H * 0.94), by = H * (tall ? 0.38 : 0.36), r = bw * 0.26, gy = by + bw * 0.33, pals = [...FRIENDS, 'coral'].map((n, i) => ({ n, a: (i / 6) * TAU }));
  return scene([[4.6, 'bay'], [4.6, 'call'], [4.6, 'out']], [[1.2, () => squeak()], [2.2, heart(() => x - 9 * U, () => by - 9 * U)], [3, heart(() => x + 12 * U, () => by)], [5, () => mumCalls(0.5, 0, W)], [8.5, () => mumCalls(0.28, 0, W)], [7.6, () => { squeak(); bit('heart', x + 4 * U, gy - 12 * U, { vy: -12 * U, w: 7 * U, life: 1.3 }); }], [9.6, () => splash(0.5)]], (t) => {
    put('pool', x, by + 2 * U, r * 2.8, { sy: 0.94 }); put('bay', x, by, bw); const w = Math.min(14 * U, bw * 0.17);
    for (const p of pals) { const a = p.a + t * 0.35; swim('w-' + p.n, x + Math.cos(a) * r * 0.66, by + Math.sin(a) * r * 0.5 - 2 * U, w, { face: Math.sin(a) > 0 ? -1 : 1 }); }
    if (t > 4.8 && t < 9.2) calls(W + 2 * U, gy - 4 * U, t, 2.6);
    const go1 = Math.max(0, t - 9.6) * 20 * U + Math.max(0, t - 9.6) ** 2 * 6 * U, go2 = Math.max(0, t - 10.6) * 18 * U + Math.max(0, t - 10.6) ** 2 * 6 * U, look = t < 4.6 && Math.sin(t * 2) < 0 ? -1 : 1, cx = mix(-16 * U, x + 20 * U, span(t, 8.4, 9.6)) + go1;
    if (t > 8.4) { wisp(cx - 9 * U, gy + U, -18 * U, 0); shadow(cx, gy + 6 * U, 16 * U); capsule(cx, gy, 21 * U); } swim(t > 1.4 && t < 5.6, x + go2, gy + 2 * U, 20 * U, { face: look, cry: t > 2.4 }); if (t > 5.6 && t < 7) put('bang', x + 2 * U, gy - 14 * U, 5 * U);
  });
}
/** There she is, over the ships; and the friends have mums there too. */
function seen() {
  const x = W / 2, tall = H > W, top = H * (tall ? 0.2 : 0.19), low = H * (tall ? 0.6 : 0.68), mw = Math.min(32 * U, W * 0.4), side = Math.min(34 * U, W * 0.33), sail2 = (kind, len, y, dir, v, t, off) => { const long = W + len * 1.3, k = (t * v * U + off * long) % long; drawShip({ kind, len, x: dir > 0 ? k - len * 0.65 : W + len * 0.65 - k, y, dir, p: off }); };
  return scene([[4.8, 'see'], [6.4, 'first']], [[0.8, () => squeak()], [1.4, heart(() => x, () => top - 9 * U)], [2, () => play('horn', 0.25, 0.9, 0, W)], [1.9, heart(() => x, () => low - 12 * U)], [6, () => squeak(x - side)], [6.7, () => squeak(x + side)], [6.4, heart(() => x - side, () => low - 9 * U)], [6.8, heart(() => x + side, () => low - 9 * U)]], (t) => {
    const more = span(t, 4.8, 6.2); if (more) for (const [n, d] of [['coral', -1], ['yellow', 1]]) swim('m-' + n, x + d * (side + (1 - more) * W * 0.5), top - 2 * U, Math.min(mw * 0.85, W * 0.3), { face: -d });
    swim('m-blue', x, top - Math.abs(Math.sin(t * 4)) * 2.5 * U * (t < 4.8), mw, { face: 1 }); sail2('cruise', 38 * U, H * (tall ? 0.37 : 0.4), 1, 17, t, 0.42); sail2('cargo', 44 * U, H * (tall ? 0.49 : 0.54), -1, 14, t, 0.36);
    for (const [n, d] of [['coral', -1], ['yellow', 1]]) swim('w-' + n, x + d * side * 0.9, low - more * 6 * U, 15 * U, { face: -d }); swim(t > 2.8 && t < 5.2, x, low + more * 2 * U, 20 * U, { heading: more * 0.12 * Math.sin(t * 5) * (t < 8) });
  });
}
/** Together; and the reel brings the capsule home. */
function found() {
  const tall = H > W, x = W / 2, y = H * (tall ? 0.31 : 0.34), big = Math.min(50 * U, W * 0.66), tx = Math.max(18 * U, x - 42 * U), ty = H * (tall ? 0.65 : 0.73), love = [0.9, 1.7, 2.4, 3.1, 3.8, 4.6, 5.6, 6.8, 8].map((s, i) => [s, heart(() => x + (i % 2 ? 13 : -11) * U, () => y - 14 * U)]);
  const g = scene([[5, 'together'], [5.4, 'reel']], [...love, [0.8, () => { squeak(); mumCalls(0.45, 0.5); }], [3.6, () => play('blow', 0.35, 0.9)], [4.4, () => squeak()], [5.4, () => click(tx)], [8.8, () => { knock(0.9, tx); note(5, 0.5); }]], (t) => {
    ['coral', 'yellow'].forEach((n, i) => { const d = i ? 1 : -1, k = span(t, 1.5, 3.4); if (W > 110 * U) { swim('m-' + n, x + d * mix(W * 0.8, 47 * U, k), y - 11 * U, 32 * U, { face: -d }); swim('w-' + n, x + d * mix(W * 0.8, 45 * U, k), y + 3 * U, 14 * U, { face: -d }); } else { swim('w-' + n, x + d * mix(W * 0.8, 22 * U, k), y + 25 * U, 14 * U, { face: -d }); } });
    swim('m-blue', x + 3 * U, y - 4 * U, big, { face: -1 }); const a = t * 1.5, near = span(t, 0, 1.4); swim(false, mix(-20 * U, x - 9 * U, near) + Math.sin(a) * 2 * U, y + 9 * U - Math.abs(Math.sin(a * 2)) * 2 * U, 21 * U, { heading: -0.12 });
    const pull = span(t, 5.4, 8.8), cx = mix(W + 14 * U, tx + 2 * U, pull), cy = mix(ty + 3 * U, ty - 15 * U, span(t, 8, 8.8)); if (t > 4.4) { const bx = mix(-26 * U, tx, span(t, 4.4, 5.4)); if (pull < 0.98) pompoms('puff', [{ x: bx + 12 * U, y: ty - 6 * U }, { x: cx - 9 * U, y: cy }], 3 * U, 1.5 * U, 0.9); drawShip({ kind: 'tug', x: bx, y: ty, len: 32 * U, dir: 1, p: 2 }); if (pull) { shadow(cx, cy + 4 * U, 14 * U, 0.3 * (1 - span(t, 8, 8.8))); capsule(cx, cy, 20 * U); } }
  }); return Object.assign(g, { finale: 1 });
}

// ---------- the page round them ----------
const STORY = [lost, build, follow, bayScene, leap, seen, mums, found], onSite = /\/kids\//.test(location.pathname); let part = 0, prev = 0;
const show = (where) => { at = document.body.dataset.at = where; };
/** Goes to a part of the story. `from` is an earlier try at it: whoever was brought home stays home. */
function go(i, from) { part = i; bits = []; say(''); G = STORY[i](from); document.body.dataset.part = STORY[i].name; $('#skip').hidden = !G.scene; show('play'); finger.down = false; veil = 1; keep('woolpart', i); }
const next = () => (G.finale ? over() : go(part + 1));
function words() {
  const t = T[lang], far = +keep('woolpart') || 0; document.title = t.title; document.documentElement.lang = lang; document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr'; $('#pick h1').textContent = t.title; $('#play span').textContent = far ? t.more : t.start; $('#fresh').hidden = !far; $('#fresh span').textContent = t.fresh; $('#lang span').textContent = t.lang; $('#mute').ariaLabel = t.sound; $('#home').ariaLabel = t.home; $('#skip').ariaLabel = t.skip;
  if (at === 'over') ending(); if (!$('#say').hidden) $('#say').textContent = t[$('#say').dataset.k];
}
let fact = 0; function ending() { const t = T[lang]; $('#over h1').textContent = G.finale ? t.won : t.lost; $('#again span').textContent = G.finale ? t.again : t.retry; $('#fact span').textContent = t.facts[fact]; }
/** The end of the story, or of a try. */
function over() { fact = (+keep('woolfact') || 0) % T.he.facts.length; keep('woolfact', fact + 1); say(''); $('#skip').hidden = true; if (G.finale) keep('woolpart', 0); show('over'); ending(); (G.finale ? [0, 2, 4, 6] : [5, 4, 2]).forEach((n, i) => note(n, 0.4, i * (G.finale ? 0.13 : 0.24))); }

/** A button is a thick piece of felt: it goes down under the finger, with a dent where it is touched, a thump and loose wool, comes back up, and only then does its work. */
function button(id, work) {
  const b = $(id); let since = 0, busy;
  const down = (x, y) => { const r = b.getBoundingClientRect(); b.style.setProperty('--x', x - r.x + 'px'); b.style.setProperty('--y', y - r.y + 'px'); b.classList.add('in'); since = performance.now(); play(one('pat'), 0.9, rnd(1.08, 0.94), 0, x); buzz(12);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + rnd(0.4), k = Math.cos(a), q = Math.sin(a); bit('puff', r.x + r.width * (0.5 + k * 0.47), r.y + r.height * (0.5 + q * 0.45), { vx: k * rnd(16, 8) * U, vy: q * rnd(14, 7) * U, w: rnd(3, 1.6) * U, life: rnd(0.6, 0.35), a: 0.9 }); } };
  const up = () => { if (b.classList.contains('in')) setTimeout(() => { b.classList.remove('in'); play(one('pat'), 0.3, 1.6); }, Math.max(0, 90 - (performance.now() - since))); };
  b.addEventListener('pointerdown', (e) => { if (e.button === 0) down(e.clientX, e.clientY); }); for (const n of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(n, up);
  b.onclick = (e) => { if (busy) return; busy = 1; if (!e.detail) { const r = b.getBoundingClientRect(); down(r.x + r.width / 2, r.y + r.height / 2); up(); } setTimeout(() => { busy = 0; work(); }, 170); }; // detail 0: pressed with a key
}
button('#play', () => go(+keep('woolpart') || 0)); button('#fresh', () => go(0)); button('#again', () => (G.finale ? go(0) : go(part, G))); button('#skip', () => G.press());
button('#home', () => { if (at === 'pick') return void (location.href = '../'); say(''); show('pick'); words(); }); button('#lang', () => { lang = lang === 'he' ? 'en' : 'he'; keep('lang', lang); words(); });
const quiet = () => { $('#mute').dataset.off = loud ? '' : 'off'; out.master.gain.setTargetAtTime(loud ? 1 : 0, ac.currentTime, 0.05); }; button('#mute', () => { loud = !loud; keep('woolsound', loud ? 'on' : 'off'); quiet(); });
if (onSite) document.body.dataset.site = '';

const point = (e) => { finger.x = e.clientX; finger.y = e.clientY; finger.touch = e.pointerType === 'touch'; };
cv.addEventListener('pointerdown', (e) => { point(e); finger.down = true; cv.setPointerCapture(e.pointerId); if (at === 'play' && G.press) G.press(); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; bit('puff', finger.x, finger.y, { vx: Math.cos(a) * 15 * U, vy: Math.sin(a) * 11 * U, w: 1.9 * U, life: 0.4, a: 0.7 }); } }); // the sea feels it too
cv.addEventListener('pointermove', point); for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => (finger.down = false));
addEventListener('keydown', (e) => { if (e.code === 'Space' && at === 'play' && e.target === document.body) { if (!e.repeat && G.scene) G.press(); finger.down = true; e.preventDefault(); } }); addEventListener('keyup', (e) => { if (e.code === 'Space') finger.down = false; });
addEventListener('contextmenu', (e) => e.preventDefault());
let was = ''; addEventListener('resize', () => { size(); const turned = innerWidth > innerHeight !== was; was = innerWidth > innerHeight; if (at === 'play' && turned) go(part, G); });
/** Behind the title: Gali after the capsule, and far ahead of them her mum. */
function cover() {
  const tall = H > W, y = H * (tall ? 0.47 : 0.45), gx = W * (tall ? 0.24 : 0.25), cx = W * (tall ? 0.76 : 0.6), bob = Math.sin(now * 1.4) * 1.5 * U, w = Math.min(36 * U, W * 0.4);
  swim('m-blue', W * (tall ? 0.74 : 0.86), H * (tall ? 0.27 : 0.27), Math.min(24 * U, W * 0.3), { a: 0.9 }); wisp(cx - w * 0.36, y + bob, gx - cx + w * 0.75, 2 * U, 9); shadow(cx, y + 9 * U, w * 0.85); capsule(cx, y + bob, w * 0.98, { rot: Math.sin(now * 1.4 + 1) * 0.05 }); swim(false, gx, y + 3 * U, w, { heading: Math.sin(now * 1.4) * 0.05 });
}
function frame(ms) {
  const dt = Math.min(0.034, (ms - prev) / 1000 || 0.016); prev = ms; now += dt; tick = dt; c.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (at !== 'play') hum(0); if (at === 'play' && (sign -= dt) < 0 && !$('#say').hidden) say('');
  music(at === 'pick' ? 'theme' : at === 'over' && !G.finale ? 'sad' : MUSIC[part](G.t));
  const here = at === 'pick' || NEED[part].every((n) => n in IMG); if (at === 'pick') { sea(now); cover(); drawBits(dt); }
  else if (!here) { sea(now); ring(W / 2, H * 0.45, 15 * U, 1); capsule(W / 2, H * 0.45, 20 * U); drawBits(dt); veil = 1; } // the pictures of this part are still on their way
  else {
    if (at === 'play' || G.finale) { G.t += dt; if (at === 'play' && (!G.done || G.won)) G.step(dt); if (at === 'play' && G.done && (G.done -= dt) <= 0) G.won ? next() : over(); }
    shake = Math.max(0, shake - dt * 3.4); if (shake) c.translate(Math.sin(now * 70) * shake * 1.1 * U, Math.cos(now * 57) * shake * 0.8 * U);
    if (STORY[part] !== leap) sea(now); G.draw(); if (at === 'over' && !G.finale) { c.globalAlpha = 0.72; c.drawImage(IMG.deep, 0, 0, W, H); c.globalAlpha = 1; } drawBits(dt); c.setTransform(dpr, 0, 0, dpr, 0, 0); if (at === 'play') hud(G);
  }
  if (here && veil > 0) { veil -= dt * 2.4; c.globalAlpha = clamp(veil, 0, 1); sea(now); c.globalAlpha = 1; } // the sea closes over one part and opens on the next
  requestAnimationFrame(frame);
}
sounds(); quiet(); size(); words();
load(TITLE).then(async () => {
  document.body.classList.remove('wait'); size(); was = innerWidth > innerHeight; requestAnimationFrame(frame); window.wool = { go, finger, all: false, get G() { return G; }, get at() { return at; }, get part() { return STORY[part].name; }, get U() { return U; } };
  // then the part she is at, with the effects and its music, and the rest of the story in its order
  const far = +keep('woolpart') || 0, turn = NEED.map((_, i) => (far + i) % NEED.length); await Promise.all([load(NEED[far]), hear('fx')]);
  const tunes = (async () => { for (const n of ['theme', MUSIC[far](0), 'sad', 'play', 'sea', 'home']) await hear(n); })(); for (const i of turn) await load(NEED[i]); await tunes; wool.all = true;
});
