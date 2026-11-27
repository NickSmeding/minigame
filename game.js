'use strict';
(() => {
// ================= Utils =================
const TAU = Math.PI * 2;
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const $ = (id) => document.getElementById(id);
const fmt = (v) => String(Math.round(v * 10) / 10);
const dist2 = (ax, ay, bx, by) => { const dx = ax - bx, dy = ay - by; return dx * dx + dy * dy; };
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function mulberry(a) {
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const fmtTime = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

// ================= Icons =================
const ICONS = {
  rex: `<svg viewBox="0 0 64 64"><path d="M12 34 L11 5 L29 19 Z" fill="#2b1d14"/><path d="M52 34 L53 5 L35 19 Z" fill="#2b1d14"/><path d="M15 26 L14.5 12 L24 19.5 Z" fill="#b8763c"/><path d="M49 26 L49.5 12 L40 19.5 Z" fill="#b8763c"/><ellipse cx="32" cy="35" rx="19" ry="18" fill="#c8843f"/><path d="M14 31 Q32 6 50 31 Q41 25 32 28 Q23 25 14 31Z" fill="#2b1d14"/><ellipse cx="32" cy="46" rx="11" ry="10" fill="#e3ad6e"/><path d="M22 44 Q32 58 42 44 Q38 52 32 52 Q26 52 22 44Z" fill="#3a2a20"/><ellipse cx="32" cy="41" rx="5" ry="3.6" fill="#111"/><circle cx="24" cy="34" r="3" fill="#1a1a1a"/><circle cx="40" cy="34" r="3" fill="#1a1a1a"/><circle cx="25" cy="33" r="1" fill="#fff"/><circle cx="41" cy="33" r="1" fill="#fff"/><path d="M29 52 Q32 60 35 52Z" fill="#e8566b"/></svg>`,
  redbull: `<svg viewBox="0 0 64 64"><rect x="6" y="12" width="22" height="44" rx="4" fill="#1d3f8f"/><rect x="6" y="22" width="22" height="22" fill="#c9ced6"/><rect x="6" y="12" width="22" height="4" rx="2" fill="#e6e9ee"/><circle cx="17" cy="33" r="7" fill="#f2c318"/><path d="M9 38 L17 31 L25 38 L21 36 L17 39 L13 36Z" fill="#d7192c"/><path d="M50 40 L57 7" stroke="#e33" stroke-width="3" stroke-linecap="round"/><path d="M34 24 L60 24 L56 58 L38 58Z" fill="rgba(210,235,255,.35)" stroke="#e8f4ff" stroke-width="2"/><path d="M35.6 34 L58.4 34 L55.2 56.5 L38.8 56.5Z" fill="#f4d35e" opacity=".85"/><rect x="40" y="37" width="7" height="7" rx="1.5" fill="#fff" opacity=".75"/><rect x="47" y="44" width="6" height="6" rx="1.5" fill="#fff" opacity=".6"/></svg>`,
  rifle: `<svg viewBox="0 0 64 64"><g transform="rotate(-35 32 32)"><path d="M1 29 L16 26 L18 37 L3 41Z" fill="#7a4a24"/><rect x="16" y="26" width="24" height="9" rx="1" fill="#3b3b3b"/><rect x="38" y="28.5" width="25" height="4" fill="#222"/><rect x="20" y="19" width="17" height="5" rx="2.5" fill="#1b1b1b"/><rect x="23" y="23" width="3" height="3" fill="#1b1b1b"/><rect x="31" y="23" width="3" height="3" fill="#1b1b1b"/><path d="M27 35 L32 35 L31 45 L26 45Z" fill="#2c2c2c"/><path d="M20 35 Q22 41 26 39" stroke="#2c2c2c" stroke-width="2" fill="none"/></g></svg>`,
  moto: `<svg viewBox="0 0 64 64"><circle cx="13" cy="44" r="10" fill="#1b1b1b"/><circle cx="13" cy="44" r="4" fill="#9aa"/><circle cx="51" cy="44" r="10" fill="#1b1b1b"/><circle cx="51" cy="44" r="4" fill="#9aa"/><path d="M13 44 L25 31 L42 31 L51 44" stroke="#777" stroke-width="3" fill="none"/><path d="M21 33 Q30 21 45 28 L41 39 L26 39Z" fill="#d62828"/><rect x="19" y="26" width="14" height="5" rx="2.5" fill="#222"/><path d="M44 29 L48 18 L55 17" stroke="#333" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="28" y="37" width="10" height="7" rx="2" fill="#555"/><path d="M8 40 L1 37" stroke="#aaa" stroke-width="2"/></svg>`,
  cards: `<svg viewBox="0 0 64 64"><g transform="rotate(-14 24 34)"><rect x="6" y="12" width="30" height="42" rx="3" fill="#f6d32b"/><rect x="9" y="15" width="24" height="36" rx="2" fill="#2a5db0"/></g><g transform="rotate(10 40 32)"><rect x="24" y="8" width="30" height="42" rx="3" fill="#f6d32b" stroke="#c9a514"/><rect x="27" y="11" width="24" height="36" rx="2" fill="#2a5db0"/><ellipse cx="39" cy="29" rx="9" ry="12" fill="#3f7bd8"/><path d="M39 19 l3 7 7 .6 -5.4 4.6 1.7 7 -6.3-3.8 -6.3 3.8 1.7-7 -5.4-4.6 7-.6Z" fill="#ffd23d"/></g></svg>`,
  loempia: `<svg viewBox="0 0 64 64"><ellipse cx="32" cy="53" rx="27" ry="6" fill="#e6e6e6"/><g transform="rotate(-22 32 34)"><rect x="6" y="24" width="52" height="20" rx="10" fill="#d98a2b"/><rect x="8" y="25" width="48" height="7" rx="3.5" fill="#f0b354" opacity=".85"/><path d="M18 25 Q20 34 17 43 M30 24 Q32 34 29 44 M42 24 Q44 34 41 44" stroke="#a9611a" stroke-width="2" fill="none"/><ellipse cx="55" cy="34" rx="4" ry="9" fill="#efc078"/></g><path d="M42 52 q5 -8 10 0Z" fill="#c0392b"/></svg>`,
  snow: `<svg viewBox="0 0 64 64"><g transform="rotate(-40 32 32)"><rect x="3" y="24" width="58" height="16" rx="8" fill="#16b3c9"/><rect x="3" y="29.5" width="58" height="5" fill="#ff4f8b"/><rect x="18" y="21" width="6" height="22" rx="2" fill="#222"/><rect x="40" y="21" width="6" height="22" rx="2" fill="#222"/></g><circle cx="50" cy="12" r="2.2" fill="#dff6ff"/><circle cx="12" cy="52" r="1.8" fill="#dff6ff"/><circle cx="56" cy="22" r="1.4" fill="#dff6ff"/></svg>`,
  bitter: `<svg viewBox="0 0 64 64"><ellipse cx="32" cy="50" rx="26" ry="7" fill="#e6e6e6"/><circle cx="21" cy="40" r="11" fill="#9c5a1c"/><circle cx="42" cy="40" r="11" fill="#a8641f"/><circle cx="32" cy="25" r="11" fill="#b06b22"/><circle cx="28" cy="21" r="3" fill="#d49a52"/><circle cx="17" cy="36" r="3" fill="#c78a44"/><circle cx="38" cy="36" r="3" fill="#c78a44"/><rect x="47" y="12" width="9" height="12" rx="2" fill="#f2c318"/></svg>`,
  kroket: `<svg viewBox="0 0 64 64"><path d="M8 40 h48 l-6 14 h-36Z" fill="#f2f2f2"/><g transform="rotate(-10 32 30)"><rect x="12" y="20" width="40" height="18" rx="9" fill="#b8651d"/><circle cx="20" cy="26" r="1.5" fill="#e0a050"/><circle cx="30" cy="31" r="1.5" fill="#e0a050"/><circle cx="40" cy="25" r="1.5" fill="#e0a050"/><circle cx="46" cy="32" r="1.5" fill="#e0a050"/></g><path d="M46 14 q6 6 0 12" stroke="#f2c318" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,
  stroop: `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="#c98a3c"/><circle cx="32" cy="32" r="22" fill="#d9a050"/><path d="M14 22 L50 46 M10 32 L44 55 M20 12 L56 37 M14 42 L50 18 M20 52 L54 28 M10 32 L46 9" stroke="#b37528" stroke-width="2.5"/><circle cx="32" cy="32" r="26" fill="none" stroke="#8f5a1d" stroke-width="2"/></svg>`,
};

// ================= Data =================
const MAXLV = 6;
const RARITIES = [
  { id: 'common', name: 'Common', mult: 1 },
  { id: 'uncommon', name: 'Uncommon', mult: 1.4 },
  { id: 'rare', name: 'Rare', mult: 1.9 },
  { id: 'epic', name: 'Epic', mult: 2.6 },
];
const motoCount = (lv) => (lv >= 6 ? 4 : lv >= 5 ? 3 : lv >= 3 ? 2 : lv >= 1 ? 1 : 0);

const ITEMS = [
  { id: 'rex', name: 'Rex', synWith: ['loempia', 'rifle'],
    desc: (lv, m) => lv === 0 ? 'Rex the herdershond joins you and bites nearby enemies.' : `Rex gets +${fmt(6 * m)} bite damage and bites faster.`,
    syn: 'Loempia: +10% Rex dmg per level · Rifle: faster bites',
    maxName: 'Roedelleider', maxDesc: 'A second dog joins the pack and every bite stuns enemies.' },
  { id: 'redbull', name: 'Redbull Wodka', synWith: ['snow', 'moto'],
    desc: (lv, m) => `+${fmt(8 * m)}% move speed.` + (lv + 1 === 3 ? ' Unlocks a FLAME TRAIL!' : lv + 1 > 3 ? ' Hotter, bigger flames.' : ' Flame trail at Lv 3.'),
    syn: 'Speed boosts Snowboard damage & Motorcycle spin',
    maxName: 'Vleugels', maxDesc: 'Blue flames deal 2x damage and a fire nova blasts out every 4s.' },
  { id: 'rifle', name: 'Rifle', synWith: ['rex', 'cards'],
    desc: (lv, m) => `+${fmt(18 * m)}% attack speed and +${fmt(1.8 * m)} bullet damage.`,
    syn: 'Attack speed also speeds up Rex & Pokémon cards',
    maxName: 'Full Auto', maxDesc: 'Fire a 3-bullet spread that pierces through 2 enemies.' },
  { id: 'moto', name: 'Motorcycle', synWith: ['redbull'],
    desc: (lv, m) => lv === 0 ? 'A motorcycle circles around you, ramming enemies.' : `+${fmt(4 * m)} ram damage and a wider orbit.` + (motoCount(lv + 1) > motoCount(lv) && lv + 1 < MAXLV ? ' +1 MOTORCYCLE!' : ''),
    syn: 'Redbull speed makes the bikes spin faster',
    maxName: 'Hells Angels', maxDesc: '4 motorcycles that leave a burning trail behind them.' },
  { id: 'cards', name: 'Pokémon Cards', synWith: ['rifle'],
    desc: (lv, m) => lv === 0 ? 'Throw a Pokémon card at enemies.' : `Throw ${lv + 1} cards per volley (one after another), +${fmt(5 * m)} damage.`,
    syn: 'Rifle attack speed shortens the throw cooldown',
    maxName: 'Holo Rare', maxDesc: 'Shiny holo cards home in on enemies, pierce and explode on hit.' },
  { id: 'loempia', name: 'Loempia', synWith: ['rex'],
    desc: (lv, m) => `+${Math.round(22 * m)} max HP and +${fmt(0.25 * m)} HP/s regeneration.`,
    syn: 'Rex eats the crumbs: +10% Rex damage per level',
    maxName: 'Loempia Feest', maxDesc: 'Revive once, triple regen, and enemies drop healing loempias.' },
  { id: 'snow', name: 'Snowboard', synWith: ['redbull'],
    desc: (lv, m) => lv === 0 ? 'Enemies that touch you take damage.' : `+${fmt(3.5 * m)} touch damage and bigger reach.`,
    syn: 'Redbull speed bonus boosts touch damage by 150%',
    maxName: 'Black Diamond', maxDesc: 'Frost aura: touching enemies freezes, slows and knocks them back.' },
];
const EXTRAS = [
  { id: 'bitter', name: 'Bitterballen', desc: (m) => `Heal ${Math.round(30 * m)}% of your max HP.` },
  { id: 'kroket', name: 'Kroket', desc: (m) => `+${fmt(6 * m)}% damage for everything.` },
  { id: 'stroop', name: 'Stroopwafel', desc: (m) => `+${Math.round(25 * m)}% XP pickup range.` },
];

const ET = {
  walker: { r: 13, hp: 11, spd: 50, dmg: 6, xp: 1, kb: 1, body: '#e9e9e9', dark: '#b5b5b5', head: '#2e2e2e', arm: '#d2d2d2', legs: '#5a5a5a' },
  runner: { r: 11, hp: 8, spd: 92, dmg: 5, xp: 1, kb: 1.2, body: '#cfd8e0', dark: '#97a8b8', head: '#1f1f1f', arm: '#bccad6', legs: '#4a4a4a' },
  brute: { r: 19, hp: 75, spd: 40, dmg: 15, xp: 4, kb: 0.45, body: '#a9a9a9', dark: '#7a7a7a', head: '#262626', arm: '#9a9a9a', legs: '#444' },
  devil: { r: 13, hp: 38, spd: 46, dmg: 10, xp: 3, kb: 0.9, body: '#c62828', dark: '#8e1b1b', head: '#5a0d0d', arm: '#b02222', legs: '#3a0a0a', ranged: true },
  boss: { r: 32, hp: 900, spd: 56, dmg: 25, xp: 40, kb: 0.12, body: '#7a1010', dark: '#4f0a0a', head: '#1a1a1a', arm: '#6a0e0e', legs: '#2a0505', boss: true },
};
const PLAYER_COLORS = { body: '#2f6fd6', dark: '#2457a8', head: '#4a2c17', arm: '#2f6fd6', legs: '#2b2b2b', skin: '#f1c27d' };

// ================= Canvas =================
const canvas = $('game');
const ctx = canvas.getContext('2d');
let W = 0, H = 0, DPR = 1, zoom = 1, spawnR = 600, despawnR = 900;
function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth; H = window.innerHeight;
  canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
  zoom = clamp(Math.min(W, H) / 420, 0.8, 1.7);
  spawnR = Math.hypot(W / zoom / 2, H / zoom / 2) + 50;
  despawnR = spawnR + 280;
}
window.addEventListener('resize', resize);
resize();

// ================= Sound =================
const Sound = {
  ac: null, muted: localStorage.getItem('ms_muted') === '1', last: {},
  init() {
    if (this.ac) { if (this.ac.state === 'suspended') this.ac.resume(); return; }
    try { this.ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { this.ac = null; }
  },
  play(type) {
    if (this.muted || !this.ac) return;
    const now = this.ac.currentTime;
    const gap = { shoot: 0.08, hit: 0.05, gem: 0.04, card: 0.08, bark: 0.25 }[type] || 0;
    if (this.last[type] && now - this.last[type] < gap) return;
    this.last[type] = now;
    const P = {
      shoot: [900, 420, 0.05, 0.02, 'square'], hit: [220, 80, 0.06, 0.035, 'sawtooth'], gem: [900, 1500, 0.06, 0.03, 'sine'],
      level: [440, 1320, 0.4, 0.08, 'triangle'], hurt: [170, 60, 0.18, 0.08, 'sawtooth'], bark: [520, 240, 0.09, 0.05, 'square'],
      boom: [130, 40, 0.3, 0.09, 'sawtooth'], card: [1300, 700, 0.05, 0.02, 'triangle'], pick: [600, 1200, 0.15, 0.06, 'sine'],
    }[type];
    if (!P) return;
    const o = this.ac.createOscillator(), g = this.ac.createGain();
    o.type = P[4]; o.frequency.setValueAtTime(P[0], now); o.frequency.exponentialRampToValueAtTime(P[1], now + P[2]);
    g.gain.setValueAtTime(P[3], now); g.gain.exponentialRampToValueAtTime(0.0001, now + P[2]);
    o.connect(g); g.connect(this.ac.destination); o.start(now); o.stop(now + P[2] + 0.02);
  },
};

// ================= Pre-rendered art =================
function makeGround() {
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d'); const rr = mulberry(1234);
  g.fillStyle = '#e9dcc5'; g.fillRect(0, 0, 512, 512);
  const blob = (x, y, r, col, rot) => {
    g.fillStyle = col;
    for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) { g.beginPath(); g.ellipse(x + ox, y + oy, r, r * 0.65, rot, 0, TAU); g.fill(); }
  };
  for (let i = 0; i < 6; i++) {
    const x = rr() * 512, y = rr() * 512, R = 50 + rr() * 80;
    for (let k = 0; k < 7; k++) blob(x + (rr() - 0.5) * R * 1.4, y + (rr() - 0.5) * R, R * (0.35 + rr() * 0.45), '#dcd5d4', rr() * 3);
  }
  for (let i = 0; i < 70; i++) blob(rr() * 512, rr() * 512, 1 + rr() * 2.5, 'rgba(110,90,70,0.13)', 0);
  return ctx.createPattern(c, 'repeat');
}
const groundPattern = makeGround();
const BLOOD = [0, 1, 2, 3, 4, 5].map((i) => {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'); const r = mulberry(99 + i * 7);
  g.fillStyle = '#c51616';
  for (let k = 0; k < 7; k++) { g.beginPath(); g.arc(32 + (r() - 0.5) * 26, 32 + (r() - 0.5) * 18, 4 + r() * 9, 0, TAU); g.fill(); }
  for (let k = 0; k < 12; k++) { g.beginPath(); g.arc(32 + (r() - 0.5) * 58, 32 + (r() - 0.5) * 46, 1 + r() * 2.5, 0, TAU); g.fill(); }
  return c;
});

// ================= World / obstacles =================
const CELL = 380;
const cellCache = new Map();
let seed = 1;
function addBox(list, x, y, w, h) { list.push({ k: 'box', x, y, w, h, ht: 16 + Math.min(w, h) * 0.42, sy: y + h }); }
function genCell(cx, cy) {
  const list = [];
  if (cx === 0 && cy === 0) return list;
  const r = mulberry((Math.imul(cx, 374761393) ^ Math.imul(cy, 668265263) ^ seed) | 0);
  r(); r();
  const ox = cx * CELL, oy = cy * CELL, v = r();
  if (v < 0.2) {
    const w = 90 + r() * 60, h = 70 + r() * 60;
    addBox(list, ox + 40 + r() * (CELL - 80 - w), oy + 70 + r() * (CELL - 110 - h), w, h);
  } else if (v < 0.33) {
    const horiz = r() < 0.5, n = 3, s = 46, len = n * s;
    const bx = ox + 40 + r() * (CELL - 80 - (horiz ? len : s));
    const by = oy + 60 + r() * (CELL - 100 - (horiz ? s : len));
    for (let i = 0; i < n; i++) addBox(list, bx + (horiz ? i * s : 0), by + (horiz ? 0 : i * s), 44, 44);
  } else if (v < 0.47) {
    const n = 2 + Math.floor(r() * 3), horiz = r() < 0.5, s = 64;
    const bx = ox + 50 + r() * (CELL - 100 - (horiz ? n * s : 0));
    const by = oy + 60 + r() * (CELL - 100 - (horiz ? 0 : n * s));
    for (let i = 0; i < n; i++) { const y = by + (horiz ? 0 : i * s); list.push({ k: 'barrel', x: bx + (horiz ? i * s : 0), y, r: 15, sy: y + 4 }); }
  } else if (v < 0.53) {
    const s = 70, gap = 92, bx = ox + (CELL - (2 * s + gap)) / 2, by = oy + (CELL - (2 * s + gap)) / 2;
    addBox(list, bx, by, s, s); addBox(list, bx + s + gap, by, s, s);
    addBox(list, bx, by + s + gap, s, s); addBox(list, bx + s + gap, by + s + gap, s, s);
  }
  return list;
}
function getCell(cx, cy) {
  const key = cx * 100000 + cy;
  let l = cellCache.get(key);
  if (!l) { if (cellCache.size > 4000) cellCache.clear(); l = genCell(cx, cy); cellCache.set(key, l); }
  return l;
}
// Pushes circle entity `o` out of obstacles; returns last collision normal or null.
function collideObs(o) {
  const cx = Math.floor(o.x / CELL), cy = Math.floor(o.y / CELL);
  let hit = null;
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
    const list = getCell(cx + i, cy + j);
    for (let k = 0; k < list.length; k++) {
      const b = list[k];
      if (b.k === 'box') {
        if (o.x + o.r < b.x || o.x - o.r > b.x + b.w || o.y + o.r < b.y || o.y - o.r > b.y + b.h) continue;
        const px = clamp(o.x, b.x, b.x + b.w), py = clamp(o.y, b.y, b.y + b.h);
        let dx = o.x - px, dy = o.y - py; const d2 = dx * dx + dy * dy;
        if (d2 >= o.r * o.r) continue;
        if (d2 > 0.0001) {
          const d = Math.sqrt(d2); dx /= d; dy /= d; o.x += dx * (o.r - d); o.y += dy * (o.r - d); hit = [dx, dy];
        } else {
          const l = o.x - b.x, rr = b.x + b.w - o.x, t = o.y - b.y, bt = b.y + b.h - o.y, m = Math.min(l, rr, t, bt);
          if (m === l) { o.x = b.x - o.r; hit = [-1, 0]; } else if (m === rr) { o.x = b.x + b.w + o.r; hit = [1, 0]; }
          else if (m === t) { o.y = b.y - o.r; hit = [0, -1]; } else { o.y = b.y + b.h + o.r; hit = [0, 1]; }
        }
      } else {
        const dx = o.x - b.x, dy = o.y - b.y, rr = o.r + b.r, d2 = dx * dx + dy * dy;
        if (d2 < rr * rr) { const d = Math.sqrt(d2) || 1; o.x = b.x + (dx / d) * rr; o.y = b.y + (dy / d) * rr; hit = [dx / d, dy / d]; }
      }
    }
  }
  return hit;
}
function blocked(x, y, r) { const t = { x, y, r }; collideObs(t); return t.x !== x || t.y !== y; }

// ================= Game state =================
let G, player, own, xtra, S, enemies, bullets, cards, eshots, gems, pickups, flames, novas, parts, decals, texts, dogs, bikes;
const xpNeed = (lv) => Math.floor(3 + lv * 3 + Math.pow(lv, 1.6));

function newGame() {
  seed = (Math.random() * 1e9) | 0;
  cellCache.clear();
  G = {
    state: 'start', time: 0, wave: 0, kills: 0, level: 1, xp: 0, xpNeed: xpNeed(1), pendingLv: 0,
    spawnAcc: 0, hpMult: 1, spdMult: 1, spawnRate: 1, cap: 100,
    shootT: 0.4, cardT: 0.6, cardQ: 0, cardDelay: 0, flameT: 0, novaT: 4, motoAng: 0, motoFlameT: 0, flameTick: 0,
    cam: { x: CELL / 2, y: CELL / 2 }, shake: 0, hurt: 0, moved: false,
  };
  player = { x: CELL / 2, y: CELL / 2, r: 14, hp: 100, face: 1, aim: 0, anim: 0, moving: false, moveAng: 0, revived: false, iT: 0, _k: 'player' };
  own = {}; ITEMS.forEach((it) => { own[it.id] = { lv: 0, pts: 0 }; });
  xtra = { kroket: 0, stroop: 0 };
  S = {}; recalc(); player.hp = S.maxHp;
  enemies = []; bullets = []; cards = []; eshots = []; gems = []; pickups = []; flames = [];
  novas = []; parts = []; decals = []; texts = []; dogs = []; bikes = [];
  refreshItemsHud();
}

function recalc() {
  const lv = (id) => own[id].lv, p = (id) => own[id].pts;
  const oldMax = S.maxHp;
  S.dmg = 1 + 0.06 * xtra.kroket;
  S.speedBonus = Math.min(1.3, 0.08 * p('redbull'));
  S.speed = 150 * (1 + S.speedBonus);
  S.fireRate = 1 + 0.18 * p('rifle');
  S.pistolDmg = (12 + 1.8 * p('rifle')) * S.dmg;
  S.pistolCd = 0.5 / S.fireRate;
  S.rifleMax = lv('rifle') >= MAXLV;
  S.maxHp = Math.round(100 + 22 * p('loempia'));
  S.regen = 0.25 * p('loempia') * (lv('loempia') >= MAXLV ? 3 : 1);
  S.rexDmg = (10 + 6 * p('rex')) * (1 + 0.1 * lv('loempia')) * S.dmg;
  S.rexCd = 0.95 / (1 + 0.08 * p('rex')) / Math.sqrt(S.fireRate);
  S.motoN = motoCount(lv('moto'));
  S.motoDmg = (7 + 4 * p('moto')) * S.dmg;
  S.motoR = 60 + 4 * p('moto');
  S.motoSpin = (2.6 + 0.08 * p('moto')) * (1 + S.speedBonus * 0.8);
  S.cardN = lv('cards');
  S.cardDmg = (11 + 5 * p('cards')) * S.dmg;
  S.cardCd = 2.4 / Math.sqrt(S.fireRate);
  S.snowDmg = (5 + 3.5 * p('snow')) * (1 + 1.5 * S.speedBonus) * S.dmg;
  S.snowReach = 8 + 1.6 * p('snow');
  S.flame = lv('redbull') >= 3;
  S.flameMax = lv('redbull') >= MAXLV;
  S.flameDps = (8 + 3 * p('redbull')) * S.dmg * (S.flameMax ? 2 : 1);
  S.flameR = 18 + 1.2 * p('redbull');
  S.magnet = 90 * (1 + 0.25 * xtra.stroop);
  if (oldMax) player.hp = Math.min(S.maxHp, player.hp + Math.max(0, S.maxHp - oldMax));
}

// ================= Input =================
const joy = { active: false, id: null, bx: 0, by: 0, x: 0, y: 0, dx: 0, dy: 0 };
const JR = 55;
const keys = {};
function resetJoy() { joy.active = false; joy.id = null; joy.dx = joy.dy = 0; }
canvas.addEventListener('pointerdown', (e) => {
  if (G.state !== 'play' || joy.active) return;
  e.preventDefault();
  joy.active = true; joy.id = e.pointerId; joy.bx = joy.x = e.clientX; joy.by = joy.y = e.clientY; joy.dx = joy.dy = 0;
  try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  Sound.init();
});
canvas.addEventListener('pointermove', (e) => {
  if (!joy.active || e.pointerId !== joy.id) return;
  e.preventDefault();
  joy.x = e.clientX; joy.y = e.clientY;
  let dx = joy.x - joy.bx, dy = joy.y - joy.by; const d = Math.hypot(dx, dy);
  if (d > JR) { joy.bx = joy.x - (dx / d) * JR; joy.by = joy.y - (dy / d) * JR; dx = (dx / d) * JR; dy = (dy / d) * JR; }
  const m = Math.hypot(dx, dy) / JR;
  if (m < 0.12) { joy.dx = joy.dy = 0; } else { joy.dx = dx / JR; joy.dy = dy / JR; }
});
const endJoy = (e) => { if (e.pointerId === joy.id) resetJoy(); };
canvas.addEventListener('pointerup', endJoy);
canvas.addEventListener('pointercancel', endJoy);
canvas.addEventListener('lostpointercapture', endJoy);
window.addEventListener('pointerup', endJoy);
window.addEventListener('blur', resetJoy);
document.addEventListener('gesturestart', (e) => e.preventDefault());
document.addEventListener('contextmenu', (e) => e.preventDefault());
const KEYMAP = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd' };
window.addEventListener('keydown', (e) => {
  if (KEYMAP[e.code]) { keys[KEYMAP[e.code]] = true; e.preventDefault(); }
  if (e.code === 'Escape' || e.code === 'KeyP') { if (G.state === 'play') pause(); else if (G.state === 'pause') resume(); }
});
window.addEventListener('keyup', (e) => { if (KEYMAP[e.code]) keys[KEYMAP[e.code]] = false; });

// ================= Spatial grid =================
const GS = 64, GN = 44;
const grid = Array.from({ length: GN * GN }, () => []);
let gox = 0, goy = 0;
function buildGrid() {
  for (let i = 0; i < grid.length; i++) grid[i].length = 0;
  gox = player.x - (GS * GN) / 2; goy = player.y - (GS * GN) / 2;
  for (const e of enemies) {
    if (e.dead) continue;
    const cx = Math.floor((e.x - gox) / GS), cy = Math.floor((e.y - goy) / GS);
    if (cx >= 0 && cx < GN && cy >= 0 && cy < GN) grid[cy * GN + cx].push(e);
  }
}
function forNear(x, y, rad, fn) {
  const x0 = Math.max(0, Math.floor((x - rad - gox) / GS)), x1 = Math.min(GN - 1, Math.floor((x + rad - gox) / GS));
  const y0 = Math.max(0, Math.floor((y - rad - goy) / GS)), y1 = Math.min(GN - 1, Math.floor((y + rad - goy) / GS));
  for (let cy = y0; cy <= y1; cy++) for (let cx = x0; cx <= x1; cx++) {
    const c = grid[cy * GN + cx];
    for (let i = 0; i < c.length; i++) if (!c[i].dead) fn(c[i]);
  }
}
function nearestEnemy(x, y, maxD, exclude) {
  let best = null, bd = maxD * maxD;
  for (const e of enemies) {
    if (e.dead || (exclude && exclude.includes(e))) continue;
    const d = dist2(x, y, e.x, e.y);
    if (d < bd) { bd = d; best = e; }
  }
  return best;
}

// ================= Combat helpers =================
function addText(x, y, v, col) {
  if (texts.length > 30) return;
  texts.push({ x: x + rand(-6, 6), y, t: 0.6, s: String(Math.round(v)), c: col });
}
function burst(x, y, n, col, sp, size = 3) {
  for (let i = 0; i < n && parts.length < 320; i++) {
    const a = rand(0, TAU), v = rand(sp * 0.3, sp);
    parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: rand(0.25, 0.55), m: 0.55, s: size * rand(0.6, 1.3), c: col });
  }
}
function hit(e, dmg, nx, ny, kb, col) {
  if (e.dead) return;
  e.hp -= dmg; e.flash = 0.08;
  const res = ET[e.type].kb;
  e.kx += nx * kb * res; e.ky += ny * kb * res;
  if (col !== false) addText(e.x, e.y - e.r * 2.6, dmg, col || '#fff');
  if (e.hp <= 0) kill(e); else Sound.play('hit');
}
function kill(e) {
  e.dead = true; G.kills++;
  dropGem(e.x, e.y, Math.max(1, Math.round(e.xp * (1 + (G.wave - 1) * 0.12))));
  decals.push({ x: e.x, y: e.y, s: e.r * 3.4, img: BLOOD[(Math.random() * 6) | 0], rot: rand(0, TAU) });
  if (decals.length > 140) decals.shift();
  burst(e.x, e.y - 14, ET[e.type].boss ? 30 : 6, '#c51616', 170);
  const heal = own.loempia.lv >= MAXLV ? 0.05 : 0.01;
  if (Math.random() < heal) pickups.push({ k: 'loempia', x: e.x, y: e.y, t: 0 });
  if (ET[e.type].boss) { pickups.push({ k: 'magnet', x: e.x + 14, y: e.y, t: 0 }); banner('BOSS DOWN!', 'gold'); G.shake = 0.5; }
  else if (Math.random() < 0.004) pickups.push({ k: 'magnet', x: e.x, y: e.y, t: 0 });
}
function dropGem(x, y, v) {
  if (gems.length >= 220) { gems[(Math.random() * gems.length) | 0].v += v; return; }
  const g = { x, y, r: 4, v, pull: false, sp: 0, b: rand(0, TAU) };
  collideObs(g);
  gems.push(g);
}
function addFlame(x, y, r, dps, life, blue) {
  if (flames.length > 80) flames.shift();
  flames.push({ x: x + rand(-3, 3), y: y + rand(-3, 3), r, dps, t: life, m: life, blue, seed: rand(0, 10) });
}
function hurtPlayer(d) {
  if (G.state !== 'play' || player.iT > 0) return;
  player.iT = 0.25;
  player.hp -= d; G.hurt = 0.3; G.shake = Math.max(G.shake, 0.15);
  Sound.play('hurt');
  if (player.hp <= 0) {
    if (own.loempia.lv >= MAXLV && !player.revived) {
      player.revived = true; player.hp = S.maxHp;
      banner('LOEMPIA FEEST! REVIVED', 'gold');
      novas.push({ x: player.x, y: player.y, r: 10, max: 260, dmg: 60 * S.dmg, hit: new Set(), gold: true });
      Sound.play('level');
    } else gameOver();
  }
}

// ================= Spawning =================
function startWave(w) {
  G.wave = w;
  G.hpMult = 1 + (w - 1) * 0.3 + (w - 1) * (w - 1) * 0.025;
  G.spdMult = Math.min(1.35, 1 + (w - 1) * 0.02);
  G.spawnRate = 0.5 + w * 0.42;
  G.cap = Math.min(260, 90 + w * 15);
  const boss = w % 5 === 0;
  banner(boss ? `WAVE ${w} · BOSS!` : `WAVE ${w}`, boss ? 'red' : '');
  const n = 3 + w * 3, a0 = rand(0, TAU);
  for (let i = 0; i < n; i++) spawnEnemy(pickType(w), a0 + (i / n) * TAU);
  if (boss) for (let i = 0; i < Math.floor(w / 5); i++) spawnEnemy('boss');
}
function pickType(w) {
  const ws = [['walker', 10], ['runner', w >= 2 ? 3 + w * 0.5 : 0], ['brute', w >= 4 ? 1.5 + w * 0.25 : 0], ['devil', w >= 6 ? 1 + w * 0.2 : 0]];
  let tot = 0; for (const x of ws) tot += x[1];
  let r = Math.random() * tot;
  for (const x of ws) { r -= x[1]; if (r <= 0) return x[0]; }
  return 'walker';
}
function spawnPos(r, ang) {
  let a = ang === undefined ? (player.moving && Math.random() < 0.5 ? player.moveAng + rand(-1.1, 1.1) : rand(0, TAU)) : ang;
  let x = 0, y = 0;
  for (let t = 0; t < 8; t++) {
    x = player.x + Math.cos(a) * spawnR; y = player.y + Math.sin(a) * spawnR;
    if (!blocked(x, y, r)) break;
    a += 0.35;
  }
  return [x, y];
}
function spawnEnemy(type, ang) {
  const T = ET[type];
  const [x, y] = spawnPos(T.r, ang);
  const hpm = T.boss ? G.hpMult * 0.8 : G.hpMult;
  enemies.push({
    type, x, y, r: T.r, hp: T.hp * hpm, maxHp: T.hp * hpm, spd: T.spd * G.spdMult * rand(0.92, 1.08),
    dmg: T.dmg * (1 + (G.wave - 1) * 0.06), xp: T.xp, atk: 0, mcd: 0, scd: 0, flash: 0, stun: 0, slow: 0,
    kx: 0, ky: 0, sx: 0, sy: 0, slideT: 0, anim: rand(0, 10), face: 1, shootT: rand(1.5, 3), _k: 'enemy',
  });
}
function spawnTick(dt) {
  G.spawnAcc += dt * G.spawnRate * (1 + G.time / 400);
  while (G.spawnAcc >= 1) {
    if (enemies.length >= G.cap) { G.spawnAcc = Math.min(G.spawnAcc, 1); break; }
    G.spawnAcc -= 1;
    spawnEnemy(pickType(G.wave));
  }
}

// ================= Update =================
function update(dt) {
  G.time += dt;
  const w = 1 + Math.floor(G.time / 30);
  if (w !== G.wave) startWave(w);
  updatePlayer(dt);
  spawnTick(dt);
  buildGrid();
  updateEnemies(dt);
  updateDogs(dt);
  updateWeapons(dt);
  updateProjectiles(dt);
  updateFlames(dt);
  updatePickups(dt);
  updateFx(dt);
  if (enemies.some((e) => e.dead)) enemies = enemies.filter((e) => !e.dead);
  if (G.state === 'play' && G.pendingLv > 0) openLevelUp();
}

function updatePlayer(dt) {
  player.iT -= dt;
  let ix = joy.dx, iy = joy.dy;
  if (keys.l) ix -= 1; if (keys.r) ix += 1; if (keys.u) iy -= 1; if (keys.d) iy += 1;
  const len = Math.hypot(ix, iy);
  player.moving = len > 0.1;
  if (player.moving) {
    G.moved = true;
    if (len > 1) { ix /= len; iy /= len; }
    player.x += ix * S.speed * dt; player.y += iy * S.speed * dt;
    player.moveAng = Math.atan2(iy, ix);
    player.anim += dt * 13 * Math.min(1, len);
    if (Math.abs(ix) > 0.15) player.face = ix < 0 ? -1 : 1;
  }
  collideObs(player);
  if (S.regen > 0) player.hp = Math.min(S.maxHp, player.hp + S.regen * dt);
  if (S.flame && player.moving) {
    G.flameT -= dt;
    if (G.flameT <= 0) { G.flameT = 0.2; addFlame(player.x, player.y + 3, S.flameR, S.flameDps, 2.2, S.flameMax); }
  }
  if (S.flameMax) {
    G.novaT -= dt;
    if (G.novaT <= 0) {
      G.novaT = 4;
      novas.push({ x: player.x, y: player.y, r: 10, max: 180, dmg: (30 + 8 * own.redbull.pts) * S.dmg, hit: new Set() });
      Sound.play('boom');
    }
  }
}

function updateEnemies(dt) {
  for (const e of enemies) {
    if (e.dead) continue;
    e.atk -= dt; e.mcd -= dt; e.scd -= dt; e.flash -= dt; e.stun -= dt; e.slow -= dt;
    let dx = player.x - e.x, dy = player.y - e.y;
    const d = Math.hypot(dx, dy) || 1;
    if (d > despawnR) {
      const [x, y] = spawnPos(e.r); e.x = x; e.y = y; e.kx = e.ky = 0;
      continue;
    }
    dx /= d; dy /= d;
    const sp = e.stun > 0 ? 0 : e.spd * (e.slow > 0 ? 0.4 : 1);
    let mx = dx * sp, my = dy * sp;
    if (e.slideT > 0) { e.slideT -= dt; mx = mx * 0.35 + e.sx * sp; my = my * 0.35 + e.sy * sp; }
    e.x += (mx + e.kx) * dt; e.y += (my + e.ky) * dt;
    const decay = Math.max(0, 1 - dt * 9);
    e.kx *= decay; e.ky *= decay;
    if (Math.abs(dx) > 0.2) e.face = dx < 0 ? -1 : 1;
    e.anim += dt * sp * 0.13;
    // separation
    forNear(e.x, e.y, e.r + 34, (o) => {
      if (o === e) return;
      const ox = e.x - o.x, oy = e.y - o.y, rr = e.r + o.r, q = ox * ox + oy * oy;
      if (q < rr * rr && q > 0.01) {
        const dd = Math.sqrt(q), push = (rr - dd) * 0.35;
        e.x += (ox / dd) * push; e.y += (oy / dd) * push;
      }
    });
    const n = collideObs(e);
    if (n && e.slideT <= 0) {
      let tx = -n[1], ty = n[0];
      const dot = tx * dx + ty * dy;
      if (dot < 0 || (Math.abs(dot) < 0.05 && Math.random() < 0.5)) { tx = -tx; ty = -ty; }
      e.sx = tx; e.sy = ty; e.slideT = 0.35;
    }
    if (ET[e.type].ranged && d < 340 && e.stun <= 0) {
      e.shootT -= dt;
      if (e.shootT <= 0) {
        e.shootT = rand(2.4, 3.4);
        eshots.push({ x: e.x, y: e.y, vx: dx * 190, vy: dy * 190, t: 3.2, r: 6, dmg: e.dmg });
      }
    }
    if (d < e.r + player.r && e.atk <= 0) { hurtPlayer(e.dmg); e.atk = 0.7; }
  }
}

function updateDogs(dt) {
  const want = own.rex.lv === 0 ? 0 : own.rex.lv >= MAXLV ? 2 : 1;
  while (dogs.length < want) dogs.push({ x: player.x - 20, y: player.y + 20, cd: 0, target: null, face: 1, anim: 0, bite: 0, pup: dogs.length > 0, _k: 'dog' });
  const maxed = own.rex.lv >= MAXLV;
  for (const d of dogs) {
    d.cd -= dt; d.bite = Math.max(0, d.bite - dt);
    if (d.target && (d.target.dead || dist2(d.target.x, d.target.y, player.x, player.y) > 320 * 320)) d.target = null;
    if (!d.target) {
      let best = null, bd = 240 * 240;
      for (const e of enemies) {
        if (e.dead || dogs.some((o) => o !== d && o.target === e)) continue;
        const q = dist2(e.x, e.y, d.x, d.y);
        if (q < bd && dist2(e.x, e.y, player.x, player.y) < 260 * 260) { bd = q; best = e; }
      }
      d.target = best;
    }
    let tx, ty, spd;
    if (d.target) { tx = d.target.x; ty = d.target.y; spd = 290; }
    else {
      const side = d.pup ? 1 : -1;
      tx = player.x + side * 30 + Math.cos(G.time * 0.8 + (d.pup ? 2 : 0)) * 10; ty = player.y + 26; spd = S.speed * 1.2;
    }
    const dx = tx - d.x, dy = ty - d.y, dd = Math.hypot(dx, dy);
    const stop = d.target ? d.target.r + 10 : 6;
    if (dd > stop) {
      const step = Math.min(dd - stop, spd * dt);
      d.x += (dx / dd) * step; d.y += (dy / dd) * step;
      d.anim += dt * 16;
      if (Math.abs(dx) > 2) d.face = dx < 0 ? -1 : 1;
    }
    if (dist2(d.x, d.y, player.x, player.y) > 520 * 520) { d.x = player.x - 20; d.y = player.y + 20; }
    if (d.target && dd < d.target.r + 18 && d.cd <= 0) {
      const e = d.target;
      d.cd = S.rexCd; d.bite = 0.15;
      hit(e, S.rexDmg * (d.pup ? 0.8 : 1), dx / (dd || 1), dy / (dd || 1), 160, '#ffcf8a');
      if (maxed) e.stun = 0.6;
      Sound.play('bark');
    }
  }
}

function fireBullet(a) {
  bullets.push({ x: player.x + Math.cos(a) * 14, y: player.y + Math.sin(a) * 14, vx: Math.cos(a) * 640, vy: Math.sin(a) * 640, dmg: S.pistolDmg, t: 0.8, pierce: S.rifleMax ? 2 : 0, hits: [] });
}
function throwCard() {
  const cand = [];
  for (const e of enemies) { if (e.dead) continue; const q = dist2(e.x, e.y, player.x, player.y); if (q < 460 * 460) cand.push([q, e]); }
  cand.sort((a, b) => a[0] - b[0]);
  const pick = cand.length ? cand[Math.floor(Math.random() * Math.min(5, cand.length))][1] : null;
  const a = pick ? Math.atan2(pick.y - player.y, pick.x - player.x) : rand(0, TAU);
  const holo = own.cards.lv >= MAXLV;
  cards.push({ x: player.x, y: player.y, vx: Math.cos(a) * 400, vy: Math.sin(a) * 400, dmg: S.cardDmg, t: holo ? 2.4 : 1.5, rot: rand(0, TAU), pierce: holo ? 4 : 1, hits: [], holo, rt: 0, target: null });
  Sound.play('card');
}

function updateWeapons(dt) {
  // Base gun (boosted by Rifle)
  G.shootT -= dt;
  const tgt = nearestEnemy(player.x, player.y, 430);
  if (tgt) { player.aim = Math.atan2(tgt.y - player.y, tgt.x - player.x); if (!player.moving) player.face = Math.cos(player.aim) < 0 ? -1 : 1; }
  if (G.shootT <= 0) {
    if (tgt) {
      fireBullet(player.aim);
      if (S.rifleMax) { fireBullet(player.aim - 0.17); fireBullet(player.aim + 0.17); }
      G.shootT = S.pistolCd; Sound.play('shoot');
    } else G.shootT = 0.05;
  }
  // Pokémon cards
  if (S.cardN > 0) {
    G.cardT -= dt;
    if (G.cardT <= 0 && G.cardQ === 0 && enemies.length) { G.cardQ = S.cardN; G.cardDelay = 0; G.cardT = S.cardCd; }
    if (G.cardQ > 0) { G.cardDelay -= dt; if (G.cardDelay <= 0) { throwCard(); G.cardQ--; G.cardDelay = 0.14; } }
  }
  // Motorcycles
  const n = S.motoN;
  while (bikes.length < n) bikes.push({ x: player.x, y: player.y, a: 0, _k: 'moto' });
  bikes.length = n;
  if (n) {
    G.motoAng += S.motoSpin * dt;
    const maxed = own.moto.lv >= MAXLV;
    G.motoFlameT -= dt;
    const dropFlame = maxed && G.motoFlameT <= 0;
    if (dropFlame) G.motoFlameT = 0.12;
    bikes.forEach((b, i) => {
      const a = G.motoAng + (i * TAU) / n;
      b.x = player.x + Math.cos(a) * S.motoR; b.y = player.y + Math.sin(a) * S.motoR; b.a = a + Math.PI / 2;
      forNear(b.x, b.y, 50, (e) => {
        if (e.mcd > 0) return;
        const rr = 14 + e.r, dx = e.x - b.x, dy = e.y - b.y;
        if (dx * dx + dy * dy < rr * rr) {
          const ox = e.x - player.x, oy = e.y - player.y, od = Math.hypot(ox, oy) || 1;
          hit(e, S.motoDmg, ox / od, oy / od, 240, '#ffd0d0'); e.mcd = 0.4;
        }
      });
      if (dropFlame) addFlame(b.x, b.y, 14, S.motoDmg * 0.9, 1, false);
    });
  }
  // Snowboard touch damage
  if (own.snow.lv > 0) {
    const reach = player.r + S.snowReach, maxed = own.snow.lv >= MAXLV;
    forNear(player.x, player.y, reach + 34, (e) => {
      if (e.scd > 0) return;
      const rr = reach + e.r, dx = e.x - player.x, dy = e.y - player.y, q = dx * dx + dy * dy;
      if (q < rr * rr) {
        const d = Math.sqrt(q) || 1;
        hit(e, S.snowDmg, dx / d, dy / d, maxed ? 340 : 150, '#aee8ff');
        e.scd = 0.35;
        if (maxed) e.slow = 1.6;
        burst(e.x, e.y - 10, 3, '#cfefff', 90, 2.5);
      }
    });
  }
}

function updateProjectiles(dt) {
  for (const b of bullets) {
    b.x += b.vx * dt; b.y += b.vy * dt; b.t -= dt;
    if (b.t <= 0) continue;
    forNear(b.x, b.y, 40, (e) => {
      if (b.t <= 0 || b.hits.includes(e)) return;
      const rr = e.r + 4;
      if (dist2(b.x, b.y, e.x, e.y) < rr * rr) {
        hit(e, b.dmg, b.vx / 640, b.vy / 640, 80);
        b.hits.push(e);
        burst(b.x, b.y - 16, 2, '#ffe27a', 90, 2);
        if (b.pierce-- <= 0) b.t = 0;
      }
    });
  }
  bullets = bullets.filter((b) => b.t > 0);

  for (const c of cards) {
    c.t -= dt; c.rot += dt * 14;
    if (c.holo) {
      c.rt -= dt;
      if (c.rt <= 0) { c.rt = 0.1; c.target = nearestEnemy(c.x, c.y, 320, c.hits); }
      if (c.target && !c.target.dead) {
        const want = Math.atan2(c.target.y - c.y, c.target.x - c.x), cur = Math.atan2(c.vy, c.vx);
        let da = want - cur; while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU;
        const na = cur + clamp(da, -7 * dt, 7 * dt);
        c.vx = Math.cos(na) * 430; c.vy = Math.sin(na) * 430;
      }
    }
    c.x += c.vx * dt; c.y += c.vy * dt;
    if (c.t <= 0) continue;
    forNear(c.x, c.y, 44, (e) => {
      if (c.t <= 0 || c.hits.includes(e)) return;
      const rr = e.r + 8;
      if (dist2(c.x, c.y, e.x, e.y) < rr * rr) {
        const sp = Math.hypot(c.vx, c.vy) || 1;
        hit(e, c.dmg, c.vx / sp, c.vy / sp, 110, '#fff59a');
        c.hits.push(e);
        if (c.holo) {
          burst(e.x, e.y - 12, 10, `hsl(${(G.time * 400) % 360},100%,70%)`, 160, 3);
          forNear(e.x, e.y, 60, (o) => { if (o !== e && dist2(o.x, o.y, e.x, e.y) < 55 * 55) hit(o, c.dmg * 0.5, 0, 0, 0, '#e9b3ff'); });
        }
        if (c.pierce-- <= 0) c.t = 0;
      }
    });
  }
  cards = cards.filter((c) => c.t > 0);

  for (const s of eshots) {
    s.x += s.vx * dt; s.y += s.vy * dt; s.t -= dt;
    const rr = s.r + player.r;
    if (s.t > 0 && dist2(s.x, s.y, player.x, player.y) < rr * rr) { s.t = 0; hurtPlayer(s.dmg); }
  }
  eshots = eshots.filter((s) => s.t > 0);
}

function updateFlames(dt) {
  for (const f of flames) f.t -= dt;
  flames = flames.filter((f) => f.t > 0);
  G.flameTick -= dt;
  if (G.flameTick <= 0) {
    G.flameTick = 0.25;
    for (const f of flames) {
      forNear(f.x, f.y, f.r + 34, (e) => {
        const rr = f.r + e.r * 0.5;
        if (dist2(f.x, f.y, e.x, e.y) < rr * rr) hit(e, f.dps * 0.25, 0, 0, 0, false);
      });
    }
  }
  for (const n of novas) {
    n.r += 430 * dt;
    for (const e of enemies) {
      if (e.dead || n.hit.has(e)) continue;
      const d = Math.sqrt(dist2(n.x, n.y, e.x, e.y));
      if (Math.abs(d - n.r) < 18 + e.r) { n.hit.add(e); hit(e, n.dmg, (e.x - n.x) / (d || 1), (e.y - n.y) / (d || 1), 300, n.gold ? '#ffd23d' : '#ffb070'); }
    }
  }
  novas = novas.filter((n) => n.r < n.max);
}

function addXp(v) {
  G.xp += v;
  while (G.xp >= G.xpNeed) { G.xp -= G.xpNeed; G.level++; G.xpNeed = xpNeed(G.level); G.pendingLv++; }
}

function updatePickups(dt) {
  const m2 = S.magnet * S.magnet;
  for (const g of gems) {
    g.b += dt * 4;
    const dx = player.x - g.x, dy = player.y - g.y, q = dx * dx + dy * dy;
    if (!g.pull && q < m2) g.pull = true;
    if (g.pull) {
      g.sp = Math.min(950, Math.max(g.sp, 160) + 1500 * dt);
      const d = Math.sqrt(q) || 1, step = Math.min(d, g.sp * dt);
      g.x += (dx / d) * step; g.y += (dy / d) * step;
      if (d < player.r + 6) { g.dead = true; addXp(g.v); Sound.play('gem'); }
    }
  }
  if (gems.some((g) => g.dead)) gems = gems.filter((g) => !g.dead);
  for (const p of pickups) {
    p.t += dt;
    const rr = player.r + 14;
    if (dist2(p.x, p.y, player.x, player.y) < rr * rr) {
      p.dead = true; Sound.play('pick');
      if (p.k === 'loempia') { const h = S.maxHp * 0.25; player.hp = Math.min(S.maxHp, player.hp + h); addText(player.x, player.y - 50, h, '#7dff9b'); }
      else { for (const g of gems) g.pull = true; banner('MAGNET!', 'small'); }
    }
  }
  if (pickups.some((p) => p.dead)) pickups = pickups.filter((p) => !p.dead);
}

function updateFx(dt) {
  for (const p of parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.9; p.vy *= 0.9; p.t -= dt; }
  parts = parts.filter((p) => p.t > 0);
  for (const t of texts) { t.t -= dt; t.y -= 40 * dt; }
  texts = texts.filter((t) => t.t > 0);
  G.shake = Math.max(0, G.shake - dt);
  G.hurt = Math.max(0, G.hurt - dt);
  const k = Math.min(1, dt * 10);
  G.cam.x += (player.x - G.cam.x) * k; G.cam.y += (player.y - G.cam.y) * k;
}

// ================= Drawing =================
const rect = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
function ellipse(x, y, rx, ry, c) { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fill(); }

function drawHuman(x, y, s, face, anim, c, flash, isPlayer) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * face, s);
  ellipse(0, 1, 13, 5, 'rgba(0,0,0,0.2)');
  const st = Math.sin(anim) * 3;
  const legs = flash ? '#fff' : c.legs;
  rect(-7, -10, 6, 10 + st, legs); rect(1, -10, 6, 10 - st, legs);
  if (isPlayer) rect(-12, -26, 5, 13, flash ? '#fff' : c.dark);
  rect(-10, -28, 20, 19, flash ? '#fff' : c.body);
  rect(4, -28, 6, 19, flash ? '#eee' : c.dark);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 1; ctx.strokeRect(-10, -28, 20, 19);
  if (isPlayer) {
    rect(-8, -41, 16, 14, c.skin);
    rect(-8, -42, 16, 5, c.head); rect(-8, -42, 5, 10, c.head);
    rect(3, -35, 2, 3, '#222');
    ctx.strokeRect(-8, -42, 16, 15);
    const la = face > 0 ? player.aim : Math.PI - player.aim;
    ctx.save(); ctx.translate(2, -20); ctx.rotate(la);
    rect(0, -2.5, 10, 5, c.body); rect(8, -2.5, 4, 5, c.skin); rect(10, -3.5, 14, 5, '#222'); rect(11, 1, 3, 4, '#222');
    ctx.restore();
  } else {
    const arm = flash ? '#fff' : c.arm;
    rect(5, -26, 16, 5, arm); rect(5, -18, 16, 5, arm);
    rect(19, -26, 4, 5, flash ? '#fff' : c.dark); rect(19, -18, 4, 5, flash ? '#fff' : c.dark);
    rect(-8, -41, 16, 14, flash ? '#fdd' : c.head);
    rect(-8, -41, 16, 3, 'rgba(255,255,255,0.15)');
    if (c === ET.devil || c === ET.boss) { rect(-7, -45, 3, 5, '#2a0505'); rect(4, -45, 3, 5, '#2a0505'); rect(2, -36, 4, 3, '#ffdf3d'); }
  }
  ctx.restore();
}

function drawDog(d) {
  ctx.save(); ctx.translate(d.x, d.y);
  const s = d.pup ? 0.85 : 1.05; ctx.scale(s * d.face, s);
  ellipse(0, 1, 15, 5, 'rgba(0,0,0,0.2)');
  const st = Math.sin(d.anim) * 3;
  const tan = '#c8843f', dark = '#2b1d14';
  rect(-10, -9, 4, 9 + st, '#a86a30'); rect(-4, -9, 4, 9 - st, tan); rect(5, -9, 4, 9 - st, '#a86a30'); rect(10, -9, 4, 9 + st, tan);
  ctx.strokeStyle = dark; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-12, -13); ctx.quadraticCurveTo(-20, -12 + Math.sin(G.time * 12) * 3, -22, -5); ctx.stroke();
  ellipse(1, -13, 14, 7, tan);
  ellipse(-1, -16, 10, 4.5, dark);
  ellipse(13, -20, 6.5, 6, tan);
  ctx.fillStyle = dark; ctx.beginPath(); ctx.moveTo(9, -24); ctx.lineTo(10, -32); ctx.lineTo(14, -25); ctx.fill();
  ctx.beginPath(); ctx.moveTo(13, -25); ctx.lineTo(16, -32); ctx.lineTo(18, -23); ctx.fill();
  ellipse(19, -17, 5, 3.5, '#3a2a20');
  ellipse(23, -18, 1.8, 1.6, '#000');
  rect(14, -22, 2, 2, '#000');
  if (d.bite > 0) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(25, -17, 7, -0.9, 0.9); ctx.stroke(); }
  ctx.restore();
}

function drawBike(b) {
  ctx.save(); ctx.translate(b.x, b.y - 6); ctx.rotate(b.a);
  ellipse(0, 7, 15, 5, 'rgba(0,0,0,0.2)');
  const maxed = own.moto.lv >= MAXLV;
  rect(-15, -3, 7, 6, '#111'); rect(9, -3, 7, 6, '#111');
  rect(-10, -4.5, 21, 9, maxed ? '#1b1b1b' : '#d62828');
  rect(-6, -3, 8, 6, '#333');
  rect(7, -8, 2.5, 16, '#888');
  ellipse(-2, 0, 4.5, 4.5, maxed ? '#ff7a2d' : '#111');
  rect(0, -1.5, 3, 3, '#7fd3ff');
  ctx.restore();
}

function drawBox(b) {
  const top = b.y - b.ht;
  rect(b.x, b.y + b.h - b.ht, b.w, b.ht, '#8d8d8d');
  rect(b.x, top, b.w, b.h, '#fbfbfb');
  rect(b.x, top + b.h - 3, b.w, 3, '#e2e2e2');
  ctx.strokeStyle = '#3a3a3a'; ctx.lineWidth = 1.5; ctx.strokeRect(b.x, top, b.w, b.h + b.ht);
  ctx.beginPath(); ctx.moveTo(b.x, top + b.h); ctx.lineTo(b.x + b.w, top + b.h); ctx.stroke();
}
function drawBarrel(b) {
  const top = b.y - 30, r = b.r;
  ellipse(b.x - 3, b.y + 4, r + 4, 6, 'rgba(0,0,0,0.18)');
  rect(b.x - r, top, r * 2, 34, '#8f8f8f');
  rect(b.x - r, top, r * 0.7, 34, '#a9a9a9');
  rect(b.x - r, top + 8, r * 2, 4, '#e0531a'); rect(b.x - r, top + 22, r * 2, 4, '#e0531a');
  ellipse(b.x, b.y + 4, r, 5, '#8f8f8f');
  ellipse(b.x, top, r, 5.5, '#c4c4c4');
  ctx.strokeStyle = '#555'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(b.x, top, r, 5.5, 0, 0, TAU); ctx.stroke();
}
function drawCube(x, y, s, top, left, right) {
  ctx.fillStyle = top; ctx.beginPath(); ctx.moveTo(x, y - s); ctx.lineTo(x + s, y - s * 0.5); ctx.lineTo(x, y); ctx.lineTo(x - s, y - s * 0.5); ctx.fill();
  ctx.fillStyle = left; ctx.beginPath(); ctx.moveTo(x - s, y - s * 0.5); ctx.lineTo(x, y); ctx.lineTo(x, y + s); ctx.lineTo(x - s, y + s * 0.5); ctx.fill();
  ctx.fillStyle = right; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s, y - s * 0.5); ctx.lineTo(x + s, y + s * 0.5); ctx.lineTo(x, y + s); ctx.fill();
}
function drawCard(x, y, rot, holo, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rect(-6, -8.5, 12, 17, '#f6d32b');
  rect(-4.5, -7, 9, 14, holo ? `hsl(${(G.time * 500 + x) % 360},90%,60%)` : '#2a5db0');
  ellipse(0, 0, 2.5, 3.2, holo ? '#fff' : '#ffd23d');
  ctx.restore();
}

const drawList = [];
function draw() {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const z = zoom * DPR;
  let camX = G.cam.x, camY = G.cam.y;
  if (G.shake > 0) { camX += rand(-5, 5) * G.shake * 6; camY += rand(-5, 5) * G.shake * 6; }
  ctx.setTransform(z, 0, 0, z, (W * DPR) / 2 - camX * z, (H * DPR) / 2 - camY * z);
  const hw = W / zoom / 2, hh = H / zoom / 2;
  const vx0 = camX - hw - 60, vx1 = camX + hw + 60, vy0 = camY - hh - 60, vy1 = camY + hh + 120;
  const inView = (x, y) => x > vx0 && x < vx1 && y > vy0 && y < vy1;

  ctx.fillStyle = groundPattern; ctx.fillRect(vx0, vy0, vx1 - vx0, vy1 - vy0);

  ctx.globalAlpha = 0.85;
  for (const d of decals) {
    if (!inView(d.x, d.y)) continue;
    ctx.save(); ctx.translate(d.x, d.y); ctx.rotate(d.rot); ctx.drawImage(d.img, -d.s / 2, -d.s / 2, d.s, d.s); ctx.restore();
  }
  ctx.globalAlpha = 1;

  // Obstacles in view
  const obs = [];
  for (let cx = Math.floor(vx0 / CELL) - 1; cx <= Math.floor(vx1 / CELL) + 1; cx++)
    for (let cy = Math.floor(vy0 / CELL) - 1; cy <= Math.floor(vy1 / CELL) + 1; cy++)
      for (const b of getCell(cx, cy)) obs.push(b);
  ctx.fillStyle = 'rgba(0,0,0,0.13)';
  for (const b of obs) {
    if (b.k !== 'box') continue;
    ctx.beginPath(); ctx.moveTo(b.x, b.y - b.ht); ctx.lineTo(b.x - 18, b.y - b.ht + 18); ctx.lineTo(b.x - 18, b.y + b.h + 8); ctx.lineTo(b.x + b.w - 10, b.y + b.h + 8); ctx.lineTo(b.x + b.w, b.y + b.h); ctx.lineTo(b.x, b.y + b.h); ctx.fill();
  }

  // Flames
  for (const f of flames) {
    if (!inView(f.x, f.y)) continue;
    const a = Math.min(1, f.t / f.m * 1.6), fl = 1 + Math.sin(G.time * 20 + f.seed) * 0.1;
    ellipse(f.x, f.y, f.r * fl, f.r * 0.7 * fl, f.blue ? `rgba(60,140,255,${0.45 * a})` : `rgba(255,110,20,${0.45 * a})`);
    ellipse(f.x, f.y - 2, f.r * 0.55 * fl, f.r * 0.4 * fl, f.blue ? `rgba(190,235,255,${0.75 * a})` : `rgba(255,220,80,${0.75 * a})`);
  }
  if (own.snow.lv >= MAXLV) {
    const r = player.r + S.snowReach + 6;
    ellipse(player.x, player.y, r, r * 0.75, 'rgba(160,225,255,0.22)');
    ctx.strokeStyle = 'rgba(200,240,255,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(player.x, player.y, r, r * 0.75, 0, 0, TAU); ctx.stroke();
  }

  // Gems & pickups
  for (const g of gems) {
    if (!inView(g.x, g.y)) continue;
    const by = g.y - 4 + Math.sin(g.b) * 1.5;
    if (g.v >= 20) drawCube(g.x, by, 9, '#d08bff', '#8e3fd0', '#6a24a8');
    else if (g.v >= 3) drawCube(g.x, by, 6.5, '#ff6b5b', '#d12d1d', '#a51d10');
    else drawCube(g.x, by, 5, '#ff8a3d', '#e5531a', '#c43e0d');
  }
  for (const p of pickups) {
    const by = p.y - 8 + Math.sin(p.t * 4) * 2;
    ellipse(p.x, p.y, 10, 4, 'rgba(0,0,0,0.2)');
    if (p.k === 'loempia') {
      ctx.save(); ctx.translate(p.x, by); ctx.rotate(-0.4);
      rect(-11, -4.5, 22, 9, '#d98a2b'); rect(-11, -4.5, 22, 3, '#f0b354'); rect(9, -4.5, 3, 9, '#efc078');
      ctx.restore();
    } else {
      ctx.strokeStyle = '#d61f1f'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(p.x, by, 7, Math.PI, 0); ctx.stroke();
      rect(p.x - 9.5, by, 5, 6, '#ddd'); rect(p.x + 4.5, by, 5, 6, '#ddd');
    }
  }

  // Sorted (pseudo-3D) entities
  drawList.length = 0;
  for (const b of obs) drawList.push(b);
  for (const e of enemies) if (inView(e.x, e.y)) { e.sy = e.y; drawList.push(e); }
  for (const d of dogs) { d.sy = d.y; drawList.push(d); }
  for (const b of bikes) { b.sy = b.y; drawList.push(b); }
  player.sy = player.y; drawList.push(player);
  drawList.sort((a, b) => a.sy - b.sy);
  for (const o of drawList) {
    switch (o.k || o._k) {
      case 'box': drawBox(o); break;
      case 'barrel': drawBarrel(o); break;
      case 'enemy': {
        const T = ET[o.type];
        drawHuman(o.x, o.y, o.r / 13, o.face, o.anim, T, o.flash > 0, false);
        if (o.slow > 0) ellipse(o.x, o.y - o.r * 1.5, o.r * 1.1, o.r * 1.6, 'rgba(150,220,255,0.35)');
        if (o.stun > 0) { ctx.fillStyle = '#ffd23d'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('✶', o.x, o.y - o.r * 3.4); }
        break;
      }
      case 'dog': drawDog(o); break;
      case 'moto': drawBike(o); break;
      case 'player':
        if (own.snow.lv > 0) {
          ctx.save(); ctx.translate(player.x, player.y + 1); ctx.rotate(-0.15);
          rect(-17, -3.5, 34, 7, '#16b3c9'); rect(-17, -1, 34, 2.5, '#ff4f8b');
          ctx.restore();
        }
        drawHuman(player.x, player.y, 1.05, player.face, player.anim, PLAYER_COLORS, G.hurt > 0.2, true);
        break;
    }
  }

  // Projectiles
  for (const b of bullets) {
    ctx.strokeStyle = 'rgba(255,230,120,0.6)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(b.x, b.y - 16); ctx.lineTo(b.x - b.vx * 0.02, b.y - 16 - b.vy * 0.02); ctx.stroke();
    ellipse(b.x, b.y - 16, 3, 3, '#fff6b0');
  }
  for (const c of cards) drawCard(c.x, c.y - 14, c.rot, c.holo, c.holo ? 1.25 : 1);
  for (const s of eshots) { ellipse(s.x, s.y - 14, s.r + 3, s.r + 3, 'rgba(255,60,20,0.35)'); ellipse(s.x, s.y - 14, s.r, s.r, '#ff7a2d'); }
  for (const n of novas) {
    const a = 1 - n.r / n.max;
    ctx.strokeStyle = n.gold ? `rgba(255,210,61,${a})` : `rgba(80,160,255,${a})`;
    ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(n.x, n.y, n.r, n.r * 0.8, 0, 0, TAU); ctx.stroke();
  }
  for (const p of parts) { ctx.globalAlpha = Math.min(1, p.t / 0.3); rect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s, p.c); }
  ctx.globalAlpha = 1;

  // Overlays: name/hp, boss bars, damage numbers
  ctx.textAlign = 'center';
  for (const e of enemies) {
    if (!ET[e.type].boss || !inView(e.x, e.y)) continue;
    const w = 60, y = e.y - e.r * 3.6;
    rect(e.x - w / 2 - 1, y - 1, w + 2, 7, '#000'); rect(e.x - w / 2, y, w * Math.max(0, e.hp / e.maxHp), 5, '#ff3b3b');
  }
  ctx.font = 'bold 10px sans-serif'; ctx.lineWidth = 3; ctx.strokeStyle = '#000';
  ctx.strokeText('Matthijs', player.x, player.y - 58); ctx.fillStyle = '#fff'; ctx.fillText('Matthijs', player.x, player.y - 58);
  const hpw = 34, hy = player.y - 54;
  rect(player.x - hpw / 2 - 1, hy - 1, hpw + 2, 6, '#111');
  rect(player.x - hpw / 2, hy, hpw * clamp(player.hp / S.maxHp, 0, 1), 4, player.hp / S.maxHp < 0.3 ? '#ff3b3b' : '#35d04a');
  ctx.font = 'bold 11px sans-serif';
  for (const t of texts) {
    ctx.globalAlpha = Math.min(1, t.t / 0.3);
    ctx.strokeText(t.s, t.x, t.y); ctx.fillStyle = t.c; ctx.fillText(t.s, t.x, t.y);
  }
  ctx.globalAlpha = 1;

  // Screen space
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  if (G.hurt > 0) {
    const gr = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.7);
    gr.addColorStop(0, 'rgba(255,0,0,0)'); gr.addColorStop(1, `rgba(255,0,0,${G.hurt * 1.2})`);
    ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
  }
  if (joy.active) {
    ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(joy.bx, joy.by, JR, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.beginPath(); ctx.arc(joy.bx + joy.dx * JR, joy.by + joy.dy * JR, 24, 0, TAU); ctx.fill();
  }
  if (G.state === 'play' && !G.moved) {
    ctx.font = 'bold 18px sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 4; ctx.strokeStyle = '#000';
    const a = 0.6 + Math.sin(G.time * 5) * 0.4; ctx.globalAlpha = a;
    ctx.strokeText('Drag anywhere to move', W / 2, H * 0.78); ctx.fillStyle = '#fff'; ctx.fillText('Drag anywhere to move', W / 2, H * 0.78);
    ctx.globalAlpha = 1;
  }
}

// ================= UI =================
let bannerTimer = 0;
function banner(txt, cls) {
  const b = $('banner');
  b.className = ''; void b.offsetWidth;
  b.textContent = txt;
  b.className = 'show' + (cls ? ' ' + cls : '');
  clearTimeout(bannerTimer); bannerTimer = setTimeout(() => { b.className = ''; }, 2300);
}
const hudCache = {};
function setText(id, v) { if (hudCache[id] !== v) { hudCache[id] = v; $(id).textContent = v; } }
function updateHud() {
  const pct = Math.min(100, (G.xp / G.xpNeed) * 100).toFixed(1) + '%';
  if (hudCache.xp !== pct) { hudCache.xp = pct; $('xpfill').style.width = pct; }
  setText('lvl', `LV ${G.level}`);
  setText('wave', `Wave ${Math.max(1, G.wave)}`);
  setText('time', fmtTime(G.time));
  setText('kills', `💀 ${G.kills}`);
}
function refreshItemsHud() {
  $('items').innerHTML = ITEMS.filter((it) => own[it.id].lv > 0)
    .map((it) => { const lv = own[it.id].lv; return `<div class="slot${lv >= MAXLV ? ' max' : ''}">${ICONS[it.id]}<b>${lv >= MAXLV ? '★' : lv}</b></div>`; }).join('');
}
function pips(lv) {
  let s = '<span class="pips">';
  for (let i = 1; i <= MAXLV; i++) s += `<i class="${i <= lv ? 'on' : i === lv + 1 ? 'nx' : ''}"></i>`;
  return s + '</span>';
}
function rollRarity() {
  const b = Math.min(G.level * 0.5, 16);
  const ws = [60 - b * 1.6, 26, 11 + b * 0.8, 3 + b * 0.8];
  let tot = 0; for (const w of ws) tot += w;
  let r = Math.random() * tot;
  for (let i = 0; i < 4; i++) { r -= ws[i]; if (r <= 0) return RARITIES[i]; }
  return RARITIES[0];
}
function makeChoices() {
  const avail = shuffle(ITEMS.filter((it) => own[it.id].lv < MAXLV));
  const picks = avail.slice(0, 3).map((it) => ({ kind: 'item', it, rar: rollRarity() }));
  const ex = shuffle(EXTRAS.slice());
  while (picks.length < 3) picks.push({ kind: 'extra', it: ex.pop(), rar: rollRarity() });
  return picks;
}
function choiceHtml(c) {
  const r = c.rar, it = c.it;
  if (c.kind === 'extra') {
    return `<div class="cicon">${ICONS[it.id]}</div><div class="ctext"><div class="ctop"><b>${it.name}</b><span class="rar">${r.name}</span></div><div class="cdesc">${it.desc(r.mult)}</div></div>`;
  }
  const o = own[it.id], nl = o.lv + 1;
  const lvTxt = o.lv === 0 ? '<span class="new">NEW!</span>' : `Lv ${o.lv} → ${nl === MAXLV ? '<span class="maxt">MAX</span>' : nl}`;
  const synOn = it.synWith.some((id) => own[id].lv > 0);
  const maxHtml = nl === MAXLV ? `<div class="cmax">★ ${it.maxName}: ${it.maxDesc}</div>` : `<div class="cnext">★ Max level: ${it.maxName}</div>`;
  return `<div class="cicon">${ICONS[it.id]}</div><div class="ctext"><div class="ctop"><b>${it.name}</b><span class="rar">${r.name}</span></div>` +
    `<div class="clv">${pips(o.lv)} ${lvTxt}</div><div class="cdesc">${it.desc(o.lv, r.mult)}</div>` +
    `<div class="csyn${synOn ? ' on' : ''}">🔗 ${it.syn}${synOn ? ' (active)' : ''}</div>${maxHtml}</div>`;
}
let levelReady = false, levelTimer = 0;
function openLevelUp() {
  G.state = 'level'; resetJoy(); Sound.play('level');
  $('levelTitle').textContent = `LEVEL ${G.level - G.pendingLv + 1}!`;
  const box = $('choices'); box.innerHTML = '';
  levelReady = false;
  for (const c of makeChoices()) {
    const b = document.createElement('button');
    b.className = `choice r-${c.rar.id} locked`;
    b.innerHTML = choiceHtml(c);
    b.addEventListener('click', () => { if (levelReady) choose(c); });
    box.appendChild(b);
  }
  $('levelScreen').classList.remove('hidden');
  $('levelScreen').scrollTop = 0;
  clearTimeout(levelTimer);
  levelTimer = setTimeout(() => { levelReady = true; box.querySelectorAll('.choice').forEach((b) => b.classList.remove('locked')); }, 450);
}
function choose(c) {
  levelReady = false;
  const m = c.rar.mult;
  if (c.kind === 'item') {
    const o = own[c.it.id];
    o.lv++; o.pts += m;
    if (o.lv >= MAXLV) setTimeout(() => banner(`★ ${c.it.maxName.toUpperCase()} ★`, 'gold'), 50);
  } else if (c.it.id === 'bitter') {
    player.hp = Math.min(S.maxHp, player.hp + S.maxHp * 0.3 * m);
  } else {
    xtra[c.it.id] += m;
  }
  recalc(); refreshItemsHud();
  G.pendingLv--;
  $('levelScreen').classList.add('hidden');
  if (G.pendingLv > 0) openLevelUp(); else G.state = 'play';
}
function pause() {
  if (G.state !== 'play') return;
  G.state = 'pause'; resetJoy();
  const owned = ITEMS.filter((it) => own[it.id].lv > 0);
  $('pauseItems').innerHTML = owned.length ? owned.map((it) => {
    const lv = own[it.id].lv, mx = lv >= MAXLV;
    return `<div class="prow${mx ? ' max' : ''}">${ICONS[it.id]}<div><b>${it.name}</b> ${mx ? '★ MAX' : 'Lv ' + lv}<small>${mx ? it.maxName + ': ' + it.maxDesc : it.syn}</small></div></div>`;
  }).join('') : '<p class="empty">No upgrades yet</p>';
  $('pauseScreen').classList.remove('hidden');
}
function resume() { $('pauseScreen').classList.add('hidden'); G.state = 'play'; last = performance.now(); }
function gameOver() {
  G.state = 'over'; resetJoy();
  const best = JSON.parse(localStorage.getItem('ms_best') || '{"time":0,"kills":0}');
  const rec = G.time > best.time;
  if (rec) localStorage.setItem('ms_best', JSON.stringify({ time: G.time, kills: G.kills, wave: G.wave, level: G.level }));
  $('overStats').innerHTML = [
    ['Survived', fmtTime(G.time)], ['Wave', G.wave], ['Level', G.level], ['Kills', G.kills],
  ].map(([k, v]) => `<div class="stat"><span>${k}</span><span>${v}</span></div>`).join('') +
    `<div class="stat rec"><span>${rec ? '🏆 NEW BEST!' : 'Best'}</span><span>${fmtTime(rec ? G.time : best.time)}</span></div>`;
  setTimeout(() => { $('hud').classList.add('hidden'); $('overScreen').classList.remove('hidden'); }, 600);
}
function showBest() {
  const best = JSON.parse(localStorage.getItem('ms_best') || 'null');
  $('best').textContent = best ? `Best: ${fmtTime(best.time)} · ${best.kills} kills · wave ${best.wave || 1}` : '';
}
function startGame() {
  Sound.init();
  newGame();
  G.state = 'play';
  ['startScreen', 'overScreen', 'pauseScreen', 'levelScreen'].forEach((id) => $(id).classList.add('hidden'));
  $('hud').classList.remove('hidden');
  if (window.matchMedia('(pointer: coarse)').matches && document.documentElement.requestFullscreen && !document.fullscreenElement) {
    document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
  }
  last = performance.now();
}
function updateMuteBtn() { $('muteBtn').textContent = Sound.muted ? '🔇' : '🔊'; }

$('startBtn').addEventListener('click', startGame);
$('againBtn').addEventListener('click', startGame);
$('pauseBtn').addEventListener('click', pause);
$('resumeBtn').addEventListener('click', resume);
$('quitBtn').addEventListener('click', () => { $('pauseScreen').classList.add('hidden'); startGame(); });
$('muteBtn').addEventListener('click', () => { Sound.muted = !Sound.muted; localStorage.setItem('ms_muted', Sound.muted ? '1' : '0'); updateMuteBtn(); Sound.init(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
$('itemList').innerHTML = ITEMS.map((it) => `<div>${ICONS[it.id]}${it.name}</div>`).join('');
updateMuteBtn();
showBest();

// ================= Loop =================
let last = performance.now();
function frame(t) {
  const dt = Math.min(0.05, (t - last) / 1000);
  last = t;
  if (G.state === 'play') { update(dt); updateHud(); }
  draw();
  requestAnimationFrame(frame);
}
newGame();
if (/[?&]debug\b/.test(location.search)) {
  window.__ms = {
    state: () => ({ G, own, S, player, enemies: enemies.length, flames: flames.length, gems: gems.length }),
    maxAll: () => { ITEMS.forEach((it) => { own[it.id].lv = MAXLV; own[it.id].pts = MAXLV * 1.5; }); recalc(); refreshItemsHud(); },
    xp: (v) => addXp(v),
    time: (t) => { G.time = t; },
    lists: () => ({ gems, enemies }),
  };
}
requestAnimationFrame(frame);
})();
