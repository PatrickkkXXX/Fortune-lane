// Fortune Lane — game rules. Shared by the server (authoritative) and the browser (display only).

export const COLORS = ['#ff5a5f', '#ffb020', '#ffe14d', '#4cd97b', '#2ec4f1', '#4f7dff', '#a56bff', '#ff6bd6', '#ff8a3d', '#e8e8f0'];

export const GRP = {
  br: { c: '#a0673f', h: 50, n: 'Egypt' },
  lb: { c: '#7fd3f7', h: 50, n: 'Mexico' },
  pk: { c: '#e05fb4', h: 100, n: 'Spain' },
  or: { c: '#ff9330', h: 100, n: 'Australia' },
  rd: { c: '#ef4040', h: 150, n: 'Brazil' },
  ye: { c: '#f5d33b', h: 150, n: 'France' },
  gr: { c: '#2fb36a', h: 200, n: 'Japan' },
  db: { c: '#4a6cf0', h: 200, n: 'USA' },
};

const P = (n, g, p, r) => ({ t: 'p', n, g, p, r });
export const T = [
  { t: 'start', n: 'Start' },
  P('Cairo', 'br', 60, [2, 10, 30, 90, 160, 250]),
  { t: 'chest', n: 'Treasure' },
  P('Alexandria', 'br', 60, [4, 20, 60, 180, 320, 450]),
  { t: 'tax', n: 'Income tax', a: 200 },
  { t: 'air', n: 'SIN Airport', p: 200 },
  P('Cancún', 'lb', 100, [6, 30, 90, 270, 400, 550]),
  { t: 'chance', n: 'Surprise' },
  P('Guadalajara', 'lb', 100, [6, 30, 90, 270, 400, 550]),
  P('Mexico City', 'lb', 120, [8, 40, 100, 300, 450, 600]),
  { t: 'jail', n: 'Prison' },
  P('Seville', 'pk', 140, [10, 50, 150, 450, 625, 750]),
  { t: 'util', n: 'Power Co.', p: 150 },
  P('Valencia', 'pk', 140, [10, 50, 150, 450, 625, 750]),
  P('Madrid', 'pk', 160, [12, 60, 180, 500, 700, 900]),
  { t: 'air', n: 'LHR Airport', p: 200 },
  P('Perth', 'or', 180, [14, 70, 200, 550, 750, 950]),
  { t: 'chest', n: 'Treasure' },
  P('Melbourne', 'or', 180, [14, 70, 200, 550, 750, 950]),
  P('Sydney', 'or', 200, [16, 80, 220, 600, 800, 1000]),
  { t: 'vac', n: 'Vacation' },
  P('Salvador', 'rd', 220, [18, 90, 250, 700, 875, 1050]),
  { t: 'chance', n: 'Surprise' },
  P('Rio', 'rd', 220, [18, 90, 250, 700, 875, 1050]),
  P('São Paulo', 'rd', 240, [20, 100, 300, 750, 925, 1100]),
  { t: 'air', n: 'JFK Airport', p: 200 },
  P('Lyon', 'ye', 260, [22, 110, 330, 800, 975, 1150]),
  P('Nice', 'ye', 260, [22, 110, 330, 800, 975, 1150]),
  { t: 'util', n: 'Water Co.', p: 150 },
  P('Paris', 'ye', 280, [24, 120, 360, 850, 1025, 1200]),
  { t: 'gojail', n: 'Go to prison' },
  P('Osaka', 'gr', 300, [26, 130, 390, 900, 1100, 1275]),
  P('Kyoto', 'gr', 300, [26, 130, 390, 900, 1100, 1275]),
  { t: 'chest', n: 'Treasure' },
  P('Tokyo', 'gr', 320, [28, 150, 450, 1000, 1200, 1400]),
  { t: 'air', n: 'CDG Airport', p: 200 },
  { t: 'chance', n: 'Surprise' },
  P('San Francisco', 'db', 350, [35, 175, 500, 1100, 1300, 1500]),
  { t: 'tax', n: 'Luxury tax', a: 100 },
  P('New York', 'db', 400, [50, 200, 600, 1400, 1700, 2000]),
];

export const OWN = (t) => t.t === 'p' || t.t === 'air' || t.t === 'util';
export const GT = {};
T.forEach((t, i) => { if (t.t === 'p') (GT[t.g] ||= []).push(i); });

export const DEF = {
  max: 10, cash: 1500, doubleSet: true, vacation: true, auction: true,
  noPrisonRent: false, mortgage: true, evenBuild: true, randomOrder: true, pub: false, timer: 60,
};
export const CASH_OPTS = [1000, 1500, 2000, 2500, 3000];
export const TIMER_OPTS = [0, 30, 60, 90, 120];
export const THROWS = ['egg', 'tomato', 'pie', 'snowball', 'heart', 'confetti'];
export const EXTEND_MAX = 2;
// Players in debt get extra time to negotiate a way out.
export const extendLimit = (p) => EXTEND_MAX + (p && p.cash < 0 ? 2 : 0);
// Bump this on every release: open pages see the new number and reload themselves.
export const VERSION = 31;

// Money drops: thrown cash rolls around the board; click it to grab it. If several
// players grab it in time, they fight for it by mashing a key.
export const DROP_JOIN_MS = 3000, DROP_FIGHT_MS = 5000, DROP_IDLE_MS = 45000, MASH_RATE = 16, DROP_GRACE = 600;
const dropDue = (S, now) => !!S.drop && now >= S.drop.end + (S.drop.st === 'fight' ? DROP_GRACE : 0);
export const MOOD_KEYS = ['laugh', 'cry', 'angry', 'love', 'shock', 'cool', 'sleepy', 'sick'];
export const MOOD_MS = 20000;
export const EMOTES = ['Nice!', 'Noooo!', 'Pay up!', 'GG', 'Hurry up!', 'So lucky!', 'Ouch', 'Thanks!', 'Haha', 'Deal?'];
export const BOT_NAMES = ['Botty', 'Robo Rita', 'Chip', 'Pixel', 'Gizmo', 'Bolt', 'Nova', 'Sprocket', 'Ziggy'];
export const LOAN_RATE = 0.1, LOAN_MAX = 5000;
// Loans are for players in debt: available as soon as you go below $0.
export function canBorrow(S, pid) {
  const p = pl(S, pid);
  return !!p && !p.out && p.cash < 0;
}
export const loanOwed = (amt) => Math.ceil((amt * 110) / 100); // amount + 10%, no float rounding slips
export const AUCTION_MS = 10000, BID_MS = 6000, BAIL = 50, START_PAY = 200;

export class GameError extends Error {}
const fail = (m) => { throw new GameError(m); };
export const isGameError = (e) => e instanceof GameError;

const int = (x, lo, hi) => Math.max(lo, Math.min(hi, Math.floor(Number(x) || 0)));
const cleanName = (n) => String(n ?? '').replace(/[\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 16) || 'Player';
const pl = (S, id) => S.players.find((p) => p.id === id);
export const alive = (S) => S.players.filter((p) => !p.out);
export const unmortCost = (i) => Math.ceil((T[i].p / 2) * 1.1);

// Fun stats for the end-of-game awards. They never change the rules.
const STAT0 = { rentIn: 0, rentOut: 0, bought: 0, built: 0, laps: 0, jail: 0, dbl: 0, cards: 0, trades: 0, thrown: 0, hit: 0 };
export function stat(S, pid, k, n = 1) {
  if (!pid) return;
  S.stats ||= {};
  const st = (S.stats[pid] ||= { ...STAT0 });
  st[k] = (st[k] || 0) + n;
}
function log(S, m, p) {
  S.log.push({ m, p: p ?? null, t: S.now });
  if (S.log.length > 80) S.log.splice(0, S.log.length - 80);
}

export const AV_N = { s: 4, f: 7, h: 8 }; // shapes, faces, hats
// An optional uploaded photo: a small base64 JPEG/PNG/WebP made in the browser (about 96px square).
export const IMG_RE = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/;
export const IMG_MAX = 24000;
export const cleanAv = (a) => {
  const av = { s: int(a?.s, 0, AV_N.s - 1), f: int(a?.f, 0, AV_N.f - 1), h: int(a?.h, 0, AV_N.h - 1) };
  if (typeof a?.img === 'string' && a.img.length <= IMG_MAX && IMG_RE.test(a.img)) av.img = a.img;
  return av;
};

export function newPlayer(id, name, color, av) {
  return { id, name: cleanName(name), color, av: cleanAv(av), pos: 0, cash: 0, jail: 0, jt: 0, cards: 0, out: false };
}

export function newState(code, hostId, hostName, color, now, av) {
  const S = {
    v: 1, code, host: hostId, phase: 'lobby', created: now, now,
    settings: { ...DEF }, players: [], props: {}, pot: 0, trades: [], auction: null,
    turn: null, winner: null, log: [], chat: [], errs: {},
  };
  S.players.push(newPlayer(hostId, hostName, COLORS.includes(color) ? color : COLORS[0], av));
  log(S, `${S.players[0].name} opened the room`, hostId);
  return S;
}

export const ownsGroup = (S, pid, g) => GT[g].every((i) => S.props[i]?.o === pid);
const groupHouses = (S, g) => GT[g].map((i) => S.props[i]?.h || 0);
const countType = (S, pid, type) => T.filter((t, i) => t.t === type && S.props[i]?.o === pid).length;

export function rent(S, i, diceSum) {
  const t = T[i], pr = S.props[i];
  if (!pr) return 0;
  if (t.t === 'p') {
    if (pr.h) return t.r[pr.h];
    return S.settings.doubleSet && ownsGroup(S, pr.o, t.g) ? t.r[0] * 2 : t.r[0];
  }
  if (t.t === 'air') return 25 * 2 ** (countType(S, pr.o, 'air') - 1);
  if (t.t === 'util') return (diceSum || 7) * (countType(S, pr.o, 'util') === 2 ? 10 : 4);
  return 0;
}

export const turnSecs = (S) => S.settings.timer ?? 60;
export function buildCheck(S, pid, i) {
  const t = T[i], pr = S.props[i];
  if (!t || t.t !== 'p' || !pr || pr.o !== pid) return 'Not your city';
  if (S.phase === 'playing' && S.turn && S.players[S.turn.i]?.id !== pid) return 'You can upgrade on your own turn';
  if (S.auction) return 'Wait for the auction to finish';
  if (!ownsGroup(S, pid, t.g)) return `Own all of ${GRP[t.g].n} first`;
  if (GT[t.g].some((j) => S.props[j].m)) return 'Unmortgage the whole country first';
  if (pr.h >= 5) return 'Already has a hotel';
  if (S.settings.evenBuild && pr.h > Math.min(...groupHouses(S, t.g))) return 'Build evenly across the country';
  if (pl(S, pid).cash < GRP[t.g].h) return 'Not enough cash';
  return null;
}
export function sellCheck(S, pid, i) {
  const t = T[i], pr = S.props[i];
  if (!t || t.t !== 'p' || !pr || pr.o !== pid) return 'Not your city';
  if (!pr.h) return 'Nothing to sell';
  if (S.settings.evenBuild && pr.h < Math.max(...groupHouses(S, t.g))) return 'Sell evenly across the country';
  return null;
}
export function mortCheck(S, pid, i) {
  const t = T[i], pr = S.props[i];
  if (!S.settings.mortgage) return 'Mortgages are off in this room';
  if (!pr || pr.o !== pid) return 'Not yours';
  if (pr.m) return 'Already mortgaged';
  if (t.t === 'p' && groupHouses(S, t.g).some((h) => h)) return 'Sell the houses in this country first';
  return null;
}
export function unmortCheck(S, pid, i) {
  const pr = S.props[i];
  if (!pr || pr.o !== pid) return 'Not yours';
  if (!pr.m) return 'Not mortgaged';
  if (pl(S, pid).cash < unmortCost(i)) return 'Not enough cash';
  return null;
}

function pay(S, from, to, amt, pot) {
  if (amt <= 0) return;
  from.cash -= amt;
  if (to) to.cash += amt;
  else if (pot && S.settings.vacation) S.pot += amt;
  if (from.cash < 0) log(S, `${from.name} is $${-from.cash} in debt`, from.id);
}

function sendJail(S, p) {
  p.pos = 10; p.jail = 1; p.jt = 0;
  log(S, `${p.name} goes to prison`, p.id);
  stat(S, p.id, 'jail');
  const cur = S.players[S.turn.i];
  if (cur === p) { S.turn.again = false; S.turn.dbl = 0; S.turn.stage = 'done'; }
}

function moveTo(S, p, target, ctx) {
  if (target < p.pos) { p.cash += START_PAY; stat(S, p.id, 'laps'); log(S, `${p.name} passed Start and collected $${START_PAY}`, p.id); }
  p.pos = target;
  land(S, p, ctx);
}
function moveBy(S, p, steps, ctx) {
  const to = (p.pos + steps) % 40;
  if (to < p.pos) { p.cash += START_PAY; stat(S, p.id, 'laps'); log(S, `${p.name} passed Start and collected $${START_PAY}`, p.id); }
  p.pos = to;
  land(S, p, ctx);
}

const gain = (n) => (S, p) => { p.cash += n; };
const lose = (n) => (S, p) => pay(S, p, null, n, true);
const repairs = (h, ho) => (S, p) => {
  let cost = 0;
  for (const [i, pr] of Object.entries(S.props)) if (pr.o === p.id && pr.h) cost += pr.h === 5 ? ho : pr.h * h;
  if (cost) pay(S, p, null, cost, true);
};
const nearest = (type, extra) => (S, p, c) => {
  let i = p.pos;
  do i = (i + 1) % 40; while (T[i].t !== type);
  Object.assign(c, extra);
  moveTo(S, p, i, c);
};

export const CHANCE = [
  ['Red-eye flight to Start. Collect $200.', (S, p, c) => moveTo(S, p, 0, c)],
  ['Fly to São Paulo. Collect $200 if you pass Start.', (S, p, c) => moveTo(S, p, 24, c)],
  ['Business trip to Seville. Collect $200 if you pass Start.', (S, p, c) => moveTo(S, p, 11, c)],
  ['Conference in New York. Head straight there.', (S, p, c) => moveTo(S, p, 39, c)],
  ['Go to the nearest airport. If someone owns it, pay double rent.', nearest('air', { airMult: 2 })],
  ['Go to the nearest utility. If someone owns it, pay 10× your roll.', nearest('util', { utilMult: 10 })],
  ['Your side hustle pays off. Collect $50.', gain(50)],
  ['Free pass. Keep it to walk out of prison.', (S, p) => { p.cards++; }],
  ['Wrong turn. Go back 3 spaces.', (S, p, c) => { p.pos = (p.pos + 37) % 40; land(S, p, c); }],
  ['Caught speeding to the office. Go straight to prison.', (S, p) => sendJail(S, p)],
  ['Renovation season: pay $25 per house and $100 per hotel.', repairs(25, 100)],
  ['Parking ticket. Pay $15.', lose(15)],
  ['Weekend getaway via SIN Airport. Collect $200 if you pass Start.', (S, p, c) => moveTo(S, p, 5, c)],
  ['You were voted team lead. Pay every player $50.', (S, p) => { for (const q of alive(S)) if (q !== p) pay(S, p, q, 50); }],
  ['Your startup gets acquired. Collect $150.', gain(150)],
];
export const CHEST = [
  ['Advance to Start. Collect $200.', (S, p, c) => moveTo(S, p, 0, c)],
  ['Payroll glitch in your favour. Collect $200.', gain(200)],
  ['Dentist visit. Pay $50.', lose(50)],
  ['You sold some old shares. Collect $50.', gain(50)],
  ['Free pass. Keep it to walk out of prison.', (S, p) => { p.cards++; }],
  ['Audit gone wrong. Go straight to prison.', (S, p) => sendJail(S, p)],
  ['Holiday bonus. Collect $100.', gain(100)],
  ['Tax refund. Collect $20.', gain(20)],
  ['It is your birthday! Collect $10 from every player.', (S, p) => { for (const q of alive(S)) if (q !== p) pay(S, q, p, 10); }],
  ['Insurance payout. Collect $100.', gain(100)],
  ['Hospital bill. Pay $100.', lose(100)],
  ['Course fees. Pay $50.', lose(50)],
  ['Freelance gig. Collect $25.', gain(25)],
  ['Street works: pay $40 per house and $115 per hotel.', repairs(40, 115)],
  ['Second place in the office bake-off. Collect $10.', gain(10)],
  ['A distant aunt leaves you $100.', gain(100)],
];

function land(S, p, ctx) {
  const i = p.pos, t = T[i];
  if (OWN(t)) {
    const pr = S.props[i];
    if (!pr) { S.turn.stage = 'buy'; S.turn.tile = i; return; }
    if (pr.o === p.id || pr.m) return;
    const owner = pl(S, pr.o);
    if (!owner || owner.out) return;
    if (owner.jail && S.settings.noPrisonRent) { log(S, `${owner.name} is in prison, so no rent for ${t.n}`, owner.id); return; }
    let r = rent(S, i, ctx.dice);
    if (t.t === 'util' && ctx.utilMult) r = ctx.dice * ctx.utilMult;
    if (t.t === 'air' && ctx.airMult) r *= ctx.airMult;
    log(S, `${p.name} paid $${r} rent to ${owner.name} for ${t.n}`, p.id);
    stat(S, p.id, 'rentOut', r); stat(S, owner.id, 'rentIn', r);
    pay(S, p, owner, r);
  } else if (t.t === 'tax') {
    log(S, `${p.name} paid $${t.a} ${t.n.toLowerCase()}`, p.id);
    pay(S, p, null, t.a, true);
  } else if (t.t === 'vac') {
    if (S.settings.vacation && S.pot > 0) { log(S, `${p.name} collected $${S.pot} vacation cash`, p.id); p.cash += S.pot; S.pot = 0; }
  } else if (t.t === 'gojail') {
    sendJail(S, p);
  } else if (t.t === 'chance' || t.t === 'chest') {
    const deck = t.t === 'chance' ? CHANCE : CHEST;
    const [text, fx] = deck[Math.floor(ctx.rnd() * deck.length)];
    S.turn.card = { d: t.t, m: text };
    stat(S, p.id, 'cards');
    log(S, `${p.name} drew ${t.n}: ${text}`, p.id);
    fx(S, p, ctx);
  }
}

function settle(S) {
  // After landing: decide whether the player rolls again.
  const p = S.players[S.turn.i];
  if (S.turn.stage === 'buy' || S.turn.stage === 'auction') return;
  S.turn.stage = S.turn.again && !p.jail && !p.out ? 'roll' : 'done';
}

function nextTurn(S) {
  if (S.phase !== 'playing') return;
  const n = S.players.length;
  let i = S.turn.i;
  for (let k = 0; k < n; k++) { i = (i + 1) % n; if (!S.players[i].out) break; }
  S.turn = { i, stage: 'roll', dbl: 0, again: false, dice: S.turn.dice, tile: null, roll: S.turn.roll, card: null, n: (S.turn.n || 0) + 1 };
  S.botAt = (S.now || 0) + 1600;
  S.turnAt = S.now || 0;
}

function checkWinner(S) {
  const a = alive(S);
  if (S.phase === 'playing' && a.length <= 1) {
    S.phase = 'ended'; S.winner = a[0]?.id ?? null; S.auction = null;
    log(S, a[0] ? `${a[0].name} wins the game!` : 'Game over', a[0]?.id);
  }
}

function bankrupt(S, p, why) {
  if (p.out) return;
  p.out = true; p.cash = 0; p.cards = 0; p.jail = 0;
  for (const k of Object.keys(S.props)) if (S.props[k].o === p.id) delete S.props[k];
  S.trades = S.trades.filter((t) => t.from !== p.id && t.to !== p.id);
  S.loans = (S.loans || []).filter((l) => l.lender !== p.id && l.borrower !== p.id);
  S.loanReqs = (S.loanReqs || []).filter((l) => l.by !== p.id && l.to !== p.id);
  if (S.auction && S.auction.by === p.id) { S.auction.by = null; S.auction.bid = 0; }
  log(S, `${p.name} ${why || 'went bankrupt'}`, p.id);
  checkWinner(S);
  if (S.phase === 'playing' && S.players[S.turn.i] === p && !S.auction) nextTurn(S);
}

function finishBuy(S) {
  S.turn.tile = null;
  S.turn.stage = 'moved';
  settle(S);
  if (S.players[S.turn.i].out) nextTurn(S);
}

function endAuction(S) {
  const a = S.auction; S.auction = null;
  const w = a.by && pl(S, a.by);
  if (w && !w.out && w.cash >= a.bid && !S.props[a.tile]) {
    w.cash -= a.bid; S.props[a.tile] = { o: w.id, h: 0, m: false };
    log(S, `${w.name} won ${T[a.tile].n} at auction for $${a.bid}`, w.id);
    stat(S, w.id, 'bought');
  } else log(S, `Nobody bought ${T[a.tile].n}`);
  finishBuy(S);
}

function resolveDrop(S, now) {
  const d = S.drop;
  const fighters = d.who.map((id) => pl(S, id)).filter((p) => p && !p.out);
  const back = () => {
    const b = pl(S, d.by);
    if (b && !b.out) { b.cash += d.amt; log(S, `Nobody grabbed the $${d.amt}, so it went back to ${b.name}`, b.id); }
    S.drop = null;
  };
  const win = (w, m) => {
    w.cash += d.amt; log(S, m, w.id);
    S.dropRes = { id: d.id, w: w.id, amt: d.amt, taps: d.st === 'fight' ? { ...d.taps } : null };
    S.drop = null;
  };
  if (d.st === 'open') {
    if (!fighters.length) return back();
    if (fighters.length === 1) return win(fighters[0], `${fighters[0].name} grabbed the $${d.amt}!`);
    d.st = 'fight'; d.start = now; d.end = now + DROP_FIGHT_MS;
    log(S, `Money fight for $${d.amt}: ${fighters.map((p) => p.name).join(' vs ')}!`);
    return;
  }
  if (!fighters.length) return back();
  fighters.sort((a, b) => (d.taps[b.id] || 0) - (d.taps[a.id] || 0) || d.who.indexOf(a.id) - d.who.indexOf(b.id));
  const w = fighters[0];
  win(w, `${w.name} won the money fight and took $${d.amt} (${d.taps[w.id] || 0} taps)`);
}

export function tick(S, now) {
  if (S.paused) return false;
  S.now = now;
  if (S.phase === 'playing' && dropDue(S, now)) { resolveDrop(S, now); return true; }
  if (S.phase === 'playing' && S.auction && now >= S.auction.end) { endAuction(S); return true; }
  return false;
}

function validTrade(S, tr) {
  const a = pl(S, tr.from), b = pl(S, tr.to);
  if (!a || !b || a.out || b.out || a === b) return 'That player is not in the game';
  const chk = (props, owner) => {
    for (const i of props) {
      const pr = S.props[i];
      if (!pr || pr.o !== owner) return `${T[i]?.n || 'A property'} has changed hands`;
      if (T[i].t === 'p' && groupHouses(S, T[i].g).some((h) => h)) return `Sell the houses in ${GRP[T[i].g].n} before trading`;
    }
    return null;
  };
  return chk(tr.give.props, a.id) || chk(tr.get.props, b.id);
}

function cleanSide(x) {
  const props = [...new Set((Array.isArray(x?.props) ? x.props : []).map((i) => int(i, 0, 39)))].filter((i) => OWN(T[i])).slice(0, 28);
  return { cash: int(x?.cash, 0, 1e6), props };
}

// Apply one player's action. Mutates S. Throws GameError for a refused action.
export function apply(S, pid, type, a, ctx) {
  a = a && typeof a === 'object' ? a : {};
  S.now = ctx.now;
  const me = pl(S, pid);
  if (S.phase === 'playing' && !S.paused && S.turn && S.players[S.turn.i]?.id === pid && !['emote', 'chat', 'pause', 'resume', 'setCash', 'avatar', 'throw', 'extend', 'mood', 'drop', 'grab', 'mash'].includes(type)) S.turnAt = ctx.now;
  const host = S.host === pid;

  // ---- lobby & general ----
  switch (type) {
    case 'join': {
      if (me) { me.name = cleanName(a.name); if (a.av) me.av = cleanAv(a.av); return; }
      if (S.phase !== 'lobby') fail('This game has already started');
      if (S.players.length >= S.settings.max) fail('This room is full');
      let color = a.color;
      if (!COLORS.includes(color) || S.players.some((p) => p.color === color)) color = COLORS.find((c) => !S.players.some((p) => p.color === c));
      const p = newPlayer(pid, a.name, color, a.av);
      S.players.push(p);
      log(S, `${p.name} joined`, pid);
      return;
    }
    case 'drop': {
      if (!me || me.out) fail('Join the game to throw money');
      if (S.phase !== 'playing') fail('Throwing money starts when the game does');
      if (S.paused) fail('The game is paused');
      if (S.drop) fail('Money is already rolling around. Wait until someone grabs it');
      const amt = int(a.amt, 0, 1e7);
      if (amt < 10) fail('Throw at least $10');
      if (me.cash < amt) fail('You do not have that much cash');
      me.cash -= amt;
      S.dropN = (S.dropN || 0) + 1;
      S.drop = { id: S.dropN, by: pid, amt, t: ctx.now, seed: Math.floor(ctx.rnd() * 1e6), st: 'open', who: [], taps: {}, end: ctx.now + DROP_IDLE_MS };
      log(S, `${me.name} threw $${amt} on the board! Click it to grab it!`, pid);
      return;
    }
    case 'grab': {
      const d = S.drop;
      if (!d || d.id !== a.id) fail('Too late, that money is gone');
      if (!me || me.out) fail('Only players in the game can grab money');
      if (pid === d.by) fail('You threw it! Let the others fight for it');
      if (S.paused) fail('The game is paused');
      if (d.st !== 'open') fail('Too late, the fight has started');
      if (d.who.includes(pid)) return;
      d.who.push(pid); d.taps[pid] = 0;
      if (d.who.length === 1) d.end = ctx.now + DROP_JOIN_MS;
      return;
    }
    case 'mash': {
      const d = S.drop;
      if (!d || d.id !== a.id || d.st !== 'fight') fail('The money fight is over');
      if (!d.who.includes(pid)) fail('You are not in this fight');
      // Only space-bar presses (or finger taps on a phone) count. Pages from before this rule clicked a button instead.
      if (a.via !== 'space' && a.via !== 'touch') fail('Refresh the page (Ctrl+Shift+R): only the space bar counts in money fights');
      const max = Math.ceil((Math.min(ctx.now, d.end) - d.start) / 1000 * MASH_RATE) + 4;
      d.taps[pid] = Math.max(d.taps[pid] || 0, Math.min(max, (d.taps[pid] || 0) + int(a.n, 0, 60)));
      return;
    }
    case 'mood': {
      if (!me) fail('Join the room first');
      const m = a.m ? String(a.m) : '';
      if (m && !MOOD_KEYS.includes(m)) fail('Unknown face');
      S.moods ||= {};
      const was = S.moods[pid];
      if (was && ctx.now - was.t < 600) fail('Slow down a little');
      if (m) S.moods[pid] = { m, t: ctx.now }; else delete S.moods[pid];
      return;
    }
    case 'emote': {
      if (!me) fail('Join the room first');
      if (!EMOTES.includes(a.m)) fail('Unknown reaction');
      S.emotes ||= {};
      if (S.emotes[pid] && ctx.now - S.emotes[pid].t < 1200) fail('Slow down a little');
      S.emotes[pid] = { m: a.m, t: ctx.now };
      return;
    }
    case 'throw': {
      if (!me || me.out) fail('Join the game to throw things');
      if (S.phase !== 'playing') fail('Throwing starts when the game does');
      const v = pl(S, a.to);
      if (!v || v.out || v === me) fail('Pick another player');
      if (!THROWS.includes(a.item)) fail('Unknown item');
      S.throwT ||= {};
      if (ctx.now - (S.throwT[pid] || 0) < 1500) fail('Reloading… wait a second');
      S.throwT[pid] = ctx.now;
      S.throwN = (S.throwN || 0) + 1;
      S.throws = [...(S.throws || []), { n: S.throwN, from: pid, to: v.id, item: a.item, t: ctx.now }].slice(-12);
      stat(S, pid, 'thrown'); stat(S, v.id, 'hit');
      return;
    }
    case 'chat': {
      if (!me) fail('Join the room to chat');
      const m = String(a.m ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 240);
      if (!m) return;
      // Commands like "/admin CODE" are never posted to the chat, even from an old page.
      if (m.startsWith('/')) fail('Commands are not posted to the chat. Refresh the page (Ctrl+Shift+R) and try again');
      S.chat.push({ p: pid, m, t: ctx.now });
      if (S.chat.length > 60) S.chat.splice(0, S.chat.length - 60);
      return;
    }
  }
  if (type === 'setCash') {
    // Only the site admin (verified by the server with the admin code) can edit money.
    if (!ctx.admin) fail('Only the admin can edit money');
    if (S.phase !== 'playing') fail('The game is not running');
    const v = pl(S, a.pid);
    if (!v || v.out) fail('That player is not in the game');
    const c = int(a.cash, -1000000, 10000000);
    if (c === v.cash) return;
    // Silent on purpose: no log line, and players' screens skip the money pop-up for this change.
    v.cash = c;
    S.cashEdit = { id: v.id, n: (S.cashEdit?.n || 0) + 1 };
    return;
  }
  if (!me) fail('You are watching this game');
  if (type === 'avatar') { me.av = cleanAv(a.av); return; }
  if (type === 'pause' || type === 'resume') {
    if (!host) fail('Only the host can pause the game');
    if (S.phase !== 'playing') fail('The game is not running');
    if (type === 'pause') {
      if (S.paused) return;
      S.paused = { t: ctx.now, by: pid };
      log(S, `${me.name} paused the game`, pid);
    } else {
      if (!S.paused) return;
      const d = ctx.now - S.paused.t;
      // Give everyone back the time that passed while paused.
      if (S.turnAt) S.turnAt += d;
      if (S.botAt) S.botAt += d;
      if (S.auction) S.auction.end += d;
      S.paused = null;
      log(S, `${me.name} resumed the game`, pid);
    }
    return;
  }
  if (S.paused && S.phase === 'playing' && type !== 'setCash') fail('The game is paused');

  if (S.phase === 'lobby') {
    switch (type) {
      case 'leave': {
        S.players = S.players.filter((p) => p !== me);
        log(S, `${me.name} left`, pid);
        if (host && S.players[0]) { S.host = S.players[0].id; log(S, `${S.players[0].name} is now the host`, S.host); }
        return;
      }
      case 'color': {
        if (!COLORS.includes(a.color)) fail('Unknown colour');
        if (S.players.some((p) => p !== me && p.color === a.color)) fail('Someone already has that colour');
        me.color = a.color; return;
      }
      case 'settings': {
        if (!host) fail('Only the host can change settings');
        const s = S.settings;
        if ('max' in a) s.max = int(a.max, Math.max(2, S.players.length), 10);
        if ('cash' in a) s.cash = int(a.cash, 100, 1000000);
        for (const k of ['doubleSet', 'vacation', 'auction', 'noPrisonRent', 'mortgage', 'evenBuild', 'randomOrder', 'pub']) if (k in a) s[k] = !!a[k];
        if ('timer' in a && TIMER_OPTS.includes(+a.timer)) s.timer = +a.timer;
        return;
      }
      case 'addBot': {
        if (!host) fail('Only the host can add bots');
        if (S.players.length >= S.settings.max) fail('The room is full');
        const used = new Set(S.players.map((p) => p.name));
        const name = BOT_NAMES.find((n) => !used.has(n)) || 'Bot ' + (S.players.length + 1);
        const color = COLORS.find((c) => !S.players.some((p) => p.color === c));
        const b = newPlayer('bot-' + Math.floor(ctx.rnd() * 1e9).toString(36), name, color, { s: Math.floor(ctx.rnd() * AV_N.s), f: Math.floor(ctx.rnd() * AV_N.f), h: Math.floor(ctx.rnd() * AV_N.h) });
        b.bot = true;
        S.players.push(b);
        log(S, `${b.name} (bot) joined`, b.id);
        return;
      }
      case 'kick': {
        if (!host) fail('Only the host can remove players');
        const v = pl(S, a.pid);
        if (!v || v === me) fail('Cannot remove that player');
        S.players = S.players.filter((p) => p !== v);
        log(S, `${v.name} was removed by the host`, v.id);
        return;
      }
      case 'start': {
        if (!host) fail('Only the host can start');
        if (S.players.length < 2) fail('You need at least 2 players');
        for (const p of S.players) Object.assign(p, { pos: 0, cash: S.settings.cash, jail: 0, jt: 0, cards: 0, out: false });
        if (S.settings.randomOrder) {
          for (let i = S.players.length - 1; i > 0; i--) { const j = Math.floor(ctx.rnd() * (i + 1)); [S.players[i], S.players[j]] = [S.players[j], S.players[i]]; }
        }
        Object.assign(S, { phase: 'playing', props: {}, pot: 0, trades: [], loans: [], loanReqs: [], ko: null, auction: null, winner: null, paused: null, stats: {} });
        S.turn = { i: 0, stage: 'roll', dbl: 0, again: false, dice: [3, 4], tile: null, roll: 0, card: null, n: 1 };
        S.botAt = ctx.now + 2500;
        S.turnAt = ctx.now;
        log(S, `Game started. ${S.players[0].name} goes first`);
        return;
      }
    }
    fail('The game has not started yet');
  }

  if (S.phase === 'ended') {
    if (type === 'newgame') {
      if (!host) fail('Only the host can restart');
      Object.assign(S, { phase: 'lobby', props: {}, pot: 0, trades: [], auction: null, winner: null, turn: null });
      for (const p of S.players) Object.assign(p, { pos: 0, cash: 0, jail: 0, jt: 0, cards: 0, out: false });
      log(S, 'Back to the lobby for another round');
      return;
    }
    fail('The game is over');
  }

  // ---- playing ----
  if (me.out) fail('You are out of this game');
  const cur = S.players[S.turn.i];
  const myTurn = cur === me;
  const needTurn = () => { if (!myTurn) fail('Wait for your turn'); if (S.auction) fail('An auction is running'); };

  switch (type) {
    case 'roll': {
      needTurn();
      if (S.turn.stage !== 'roll') fail('You cannot roll now');
      if (me.cash < 0) fail('Clear your debt first: sell houses or mortgage');
      const d1 = 1 + Math.floor(ctx.rnd() * 6), d2 = 1 + Math.floor(ctx.rnd() * 6);
      const dbl = d1 === d2, sum = d1 + d2;
      S.turn.dice = [d1, d2]; S.turn.roll = (S.turn.roll || 0) + 1; S.turn.card = null; S.turn.stage = 'moved';
      log(S, `${me.name} rolled ${d1} + ${d2}${dbl ? ' (doubles)' : ''}`, pid);
      if (dbl) stat(S, pid, 'dbl');
      const c = { dice: sum, rnd: ctx.rnd };
      if (me.jail) {
        if (dbl) { me.jail = 0; me.jt = 0; S.turn.again = false; log(S, `${me.name} rolled out of prison`, pid); moveBy(S, me, sum, c); }
        else {
          me.jt++;
          if (me.jt >= 3) {
            log(S, `${me.name} paid $${BAIL} bail after three tries`, pid);
            pay(S, me, null, BAIL, true); me.jail = 0; me.jt = 0; S.turn.again = false; moveBy(S, me, sum, c);
          } else { S.turn.stage = 'done'; return; }
        }
      } else {
        if (dbl) {
          S.turn.dbl++;
          if (S.turn.dbl >= 3) { log(S, `${me.name} rolled three doubles in a row`, pid); sendJail(S, me); return; }
        }
        S.turn.again = dbl;
        moveBy(S, me, sum, c);
      }
      settle(S);
      return;
    }
    case 'buy': {
      needTurn();
      if (S.turn.stage !== 'buy') fail('Nothing to buy');
      const i = S.turn.tile, t = T[i];
      if (S.props[i]) fail('Already owned');
      if (me.cash < t.p) fail('Not enough cash');
      me.cash -= t.p; S.props[i] = { o: pid, h: 0, m: false };
      log(S, `${me.name} bought ${t.n} for $${t.p}`, pid);
      stat(S, pid, 'bought');
      finishBuy(S);
      return;
    }
    case 'skip': {
      needTurn();
      if (S.turn.stage !== 'buy') fail('Nothing to skip');
      const i = S.turn.tile;
      if (S.settings.auction) {
        S.auction = { tile: i, bid: 0, by: null, end: ctx.now + AUCTION_MS };
        S.turn.stage = 'auction';
        log(S, `${T[i].n} is up for auction`, pid);
      } else { log(S, `${me.name} passed on ${T[i].n}`, pid); finishBuy(S); }
      return;
    }
    case 'bid': {
      const A = S.auction;
      if (!A) fail('No auction running');
      const amt = int(a.amt, 1, 1e6);
      if (amt <= A.bid) fail('Someone already bid more');
      if (me.cash < amt) fail('Not enough cash');
      A.bid = amt; A.by = pid; A.end = Math.max(A.end, ctx.now + BID_MS);
      log(S, `${me.name} bid $${amt}`, pid);
      return;
    }
    case 'end': {
      needTurn();
      if (S.turn.stage !== 'done') fail(S.turn.stage === 'roll' ? 'Roll first' : 'Finish your move first');
      if (me.cash < 0) fail('Clear your debt or declare bankruptcy before ending your turn');
      nextTurn(S);
      return;
    }
    case 'bail': {
      needTurn();
      if (!me.jail || S.turn.stage !== 'roll') fail('You are not in prison');
      if (me.cash < BAIL) fail('Not enough cash');
      pay(S, me, null, BAIL, true); me.jail = 0; me.jt = 0;
      log(S, `${me.name} paid $${BAIL} bail`, pid);
      return;
    }
    case 'pass': {
      needTurn();
      if (!me.jail || S.turn.stage !== 'roll') fail('You are not in prison');
      if (me.cards < 1) fail('You have no free pass');
      me.cards--; me.jail = 0; me.jt = 0;
      log(S, `${me.name} used a free pass to leave prison`, pid);
      return;
    }
    case 'extend': {
      if (!myTurn) fail('You can only add time on your own turn');
      if (!(turnSecs(S) > 0)) fail('The turn timer is off');
      if ((S.turn.ext || 0) >= extendLimit(me)) fail(`You already added ${extendLimit(me)} extra minutes this turn`);
      S.turn.ext = (S.turn.ext || 0) + 1;
      S.turnAt = (S.turnAt || ctx.now) + 60000;
      log(S, `${me.name} added 1 minute to their turn`, pid);
      return;
    }
    case 'build': case 'sell': case 'mort': case 'unmort': {
      const i = int(a.tile, 0, 39), t = T[i];
      const err = { build: buildCheck, sell: sellCheck, mort: mortCheck, unmort: unmortCheck }[type](S, pid, i);
      if (err) fail(err);
      const pr = S.props[i];
      if (type === 'build') { me.cash -= GRP[t.g].h; pr.h++; stat(S, pid, 'built'); log(S, `${me.name} built ${pr.h === 5 ? 'a hotel' : 'a house'} in ${t.n}`, pid); }
      if (type === 'sell') { me.cash += GRP[t.g].h / 2; pr.h--; log(S, `${me.name} sold a building in ${t.n}`, pid); }
      if (type === 'mort') { me.cash += t.p / 2; pr.m = true; log(S, `${me.name} mortgaged ${t.n} for $${t.p / 2}`, pid); }
      if (type === 'unmort') { me.cash -= unmortCost(i); pr.m = false; log(S, `${me.name} paid off the mortgage on ${t.n}`, pid); }
      return;
    }
    case 'trade': {
      const tr = { id: Math.floor(ctx.rnd() * 1e9).toString(36), from: pid, to: String(a.to), give: cleanSide(a.give), get: cleanSide(a.get) };
      if (!tr.give.cash && !tr.get.cash && !tr.give.props.length && !tr.get.props.length) fail('The offer is empty');
      const err = validTrade(S, tr);
      if (err) fail(err);
      if (me.cash < tr.give.cash) fail('You do not have that much cash');
      // Editing your own offer, or answering an offer with a counter-offer, replaces the old one.
      const old = a.replace ? S.trades.find((x) => x.id === String(a.replace)) : null;
      if (a.replace && (!old || (old.from !== pid && old.to !== pid))) fail('That offer is gone');
      if (old && old.from !== pid && old.from !== tr.to) fail('A counter-offer goes back to the player who offered');
      // Money only, nothing asked back: it's a gift, so it goes through straight away
      // (the receiver can take it even while in debt).
      if (tr.give.cash > 0 && !tr.give.props.length && !tr.get.cash && !tr.get.props.length) {
        const to = pl(S, tr.to);
        me.cash -= tr.give.cash; to.cash += tr.give.cash;
        if (old) S.trades = S.trades.filter((x) => x !== old);
        log(S, `${me.name} gave $${tr.give.cash} to ${to.name}`, pid);
        if (to.cash >= 0 && to.cash - tr.give.cash < 0) log(S, `${to.name} is out of debt`, to.id);
        return;
      }
      S.trades = S.trades.filter((x) => x !== old && !(x.from === pid && x.to === tr.to));
      if (old && old.to === pid) tr.counter = true;
      S.trades.push(tr);
      if (S.trades.length > 30) S.trades.shift();
      log(S, old ? (old.from === pid ? `${me.name} changed their trade offer to ${pl(S, tr.to).name}` : `${me.name} made a counter-offer to ${pl(S, tr.to).name}`) : `${me.name} sent a trade offer to ${pl(S, tr.to).name}`, pid);
      return;
    }
    case 'tAccept': {
      const tr = S.trades.find((x) => x.id === a.id);
      if (!tr || tr.to !== pid) fail('That offer is gone');
      const err = validTrade(S, tr);
      if (err) { S.trades = S.trades.filter((x) => x !== tr); fail(err); }
      const A = pl(S, tr.from), B = me;
      if (A.cash < tr.give.cash) fail(`${A.name} no longer has $${tr.give.cash}`);
      // The receiver may accept even when it puts (or keeps) them in debt.
      A.cash += tr.get.cash - tr.give.cash; B.cash += tr.give.cash - tr.get.cash;
      for (const i of tr.give.props) S.props[i].o = B.id;
      for (const i of tr.get.props) S.props[i].o = A.id;
      S.trades = S.trades.filter((x) => x !== tr);
      log(S, `${B.name} accepted a trade from ${A.name}`, pid);
      stat(S, A.id, 'trades'); stat(S, B.id, 'trades');
      if (B.cash < 0) log(S, `${B.name} is $${-B.cash} in debt`, pid);
      return;
    }
    case 'tDecline': {
      const tr = S.trades.find((x) => x.id === a.id);
      if (!tr || (tr.to !== pid && tr.from !== pid)) fail('That offer is gone');
      S.trades = S.trades.filter((x) => x !== tr);
      log(S, tr.from === pid ? `${me.name} withdrew a trade offer` : `${me.name} declined a trade offer`, pid);
      return;
    }
    case 'raise': {
      if (me.cash >= 0) fail('You are not in debt');
      let n = 0;
      while (me.cash < 0 && n++ < 80 && botRaise(S, me, ctx));
      log(S, me.cash >= 0 ? `${me.name} sold and mortgaged their way out of debt` : `${me.name} sold everything they could and still owes $${-me.cash}`, pid);
      return;
    }
    // ---- loans between players ----
    case 'loanAsk': {
      const lender = pl(S, a.to);
      if (!lender || lender.out || lender === me) fail('Pick another player to borrow from');
      if (!canBorrow(S, pid)) fail('You can only borrow when you are in debt');
      const amt = int(a.amt, 1, LOAN_MAX);
      if (!amt) fail('Type an amount');
      S.loanReqs ||= [];
      if (S.loanReqs.some((r) => r.by === pid && r.to === lender.id)) fail(`You already asked ${lender.name}, wait for their answer`);
      S.loanReqs.push({ id: Math.floor(ctx.rnd() * 1e9).toString(36), by: pid, to: lender.id, amt, t: ctx.now });
      log(S, `${me.name} asked ${lender.name} for a $${amt} loan`, pid);
      return;
    }
    case 'loanAccept': case 'loanDecline': {
      const r = (S.loanReqs || []).find((x) => x.id === a.id);
      if (!r || (r.to !== pid && !(type === 'loanDecline' && r.by === pid))) fail('That loan request is gone');
      S.loanReqs = S.loanReqs.filter((x) => x !== r);
      const borrower = pl(S, r.by);
      if (type === 'loanDecline') { log(S, r.by === pid ? `${me.name} withdrew a loan request` : `${me.name} turned down ${borrower?.name}'s loan request`, pid); return; }
      if (!borrower || borrower.out) fail('That player is out of the game');
      if (me.cash < r.amt) fail(`You only have $${me.cash}`);
      me.cash -= r.amt; borrower.cash += r.amt;
      S.loans ||= [];
      const ex = S.loans.find((l) => l.lender === pid && l.borrower === borrower.id);
      if (ex) { ex.total = (ex.total ?? ex.owed) + loanOwed(r.amt); ex.owed += loanOwed(r.amt); } else S.loans.push({ id: r.id, lender: pid, borrower: borrower.id, owed: loanOwed(r.amt), total: loanOwed(r.amt) });
      log(S, `${me.name} lent $${r.amt} to ${borrower.name}, who now owes them $${(ex || S.loans.at(-1)).owed}`, pid);
      return;
    }
    case 'loanRepay': {
      const l = (S.loans || []).find((x) => x.id === a.id);
      if (!l || l.borrower !== pid) fail('That loan is gone');
      const lender = pl(S, l.lender);
      const pay = Math.min(int(a.amt ?? l.owed, 1, 1e7), l.owed, me.cash);
      if (pay <= 0) fail('You have no cash to repay with');
      me.cash -= pay; if (lender) lender.cash += pay; l.owed -= pay;
      if (l.owed <= 0) { S.loans = S.loans.filter((x) => x !== l); log(S, `${me.name} paid off their loan to ${lender?.name}`, pid); }
      else log(S, `${me.name} repaid $${pay} to ${lender?.name} ($${l.owed} still owed)`, pid);
      return;
    }
    case 'eliminate': {
      const l = (S.loans || []).find((x) => x.id === a.id);
      if (!l || l.lender !== pid) fail('That loan is gone');
      const v = pl(S, l.borrower);
      if (!v || v.out) fail('That player is already out');
      const owed = l.owed;
      S.ko = { by: pid, victim: v.id, t: ctx.now, n: (S.ko?.n || 0) + 1, paid: owed };
      bankrupt(S, v, `was eliminated by ${me.name} over an unpaid $${owed} loan. Their cities are up for grabs`);
      // The lender gets back everything still owed on the loan.
      me.cash += owed;
      log(S, `${me.name} got their $${owed} back`, pid);
      return;
    }
    case 'bankrupt': { bankrupt(S, me, 'declared bankruptcy'); return; }
    case 'leave': { bankrupt(S, me, 'left the game'); return; }
    case 'kick': {
      if (!host) fail('Only the host can remove players');
      const v = pl(S, a.pid);
      if (!v || v === me || v.out) fail('Cannot remove that player');
      bankrupt(S, v, 'was removed by the host');
      return;
    }
  }
  fail('Unknown action');
}

// ---------------- Bots ----------------
// Called by the server on each poll. Plays at most one bot action per call, paced by S.botAt
// so people can watch the dice and the walk. Returns true when it changed the state.
const RESERVE = 150;
function botValue(S, bot, i) {
  const t = T[i];
  if (t.t !== 'p') return t.p * 1.1;
  const mine = GT[t.g].filter((j) => S.props[j]?.o === bot.id).length;
  return t.p * (mine === GT[t.g].length - 1 ? 1.8 : mine ? 1.35 : 1.05);
}
function botRaise(S, bot, ctx) {
  // Sell buildings first, then mortgage the cheapest things.
  const mine = Object.keys(S.props).map(Number).filter((i) => S.props[i].o === bot.id);
  const sell = mine.filter((i) => !sellCheck(S, bot.id, i)).sort((a, b) => S.props[b].h - S.props[a].h)[0];
  if (sell != null) { apply(S, bot.id, 'sell', { tile: sell }, ctx); return true; }
  const mort = mine.filter((i) => !mortCheck(S, bot.id, i)).sort((a, b) => T[a].p - T[b].p)[0];
  if (mort != null) { apply(S, bot.id, 'mort', { tile: mort }, ctx); return true; }
  return false;
}
function botWants(S, bot) {
  // Upgrades it can afford while keeping a cushion, cheapest-first and evenly.
  const opts = T.map((_, i) => i).filter((i) => T[i].t === 'p' && !buildCheck(S, bot.id, i) && bot.cash - GRP[T[i].g].h >= RESERVE + 100);
  opts.sort((a, b) => (S.props[a].h - S.props[b].h) || (GRP[T[a].g].h - GRP[T[b].g].h));
  return opts[0];
}
export function botTick(S, now, rnd) {
  if (S.phase !== 'playing' || S.paused) return false;
  const ctx = { now, rnd };
  S.now = now;
  const act = (bot, type, a, wait) => {
    try { apply(S, bot.id, type, a, ctx); } catch (e) { if (!isGameError(e)) throw e; return false; }
    S.botAt = now + wait;
    return true;
  };
  // Bots answer loan requests: they lend if they can keep a healthy cushion.
  for (const r of S.loanReqs || []) {
    const bot = pl(S, r.to);
    if (!bot?.bot || bot.out) continue;
    try { apply(S, bot.id, bot.cash - r.amt >= 500 ? 'loanAccept' : 'loanDecline', { id: r.id }, ctx); } catch (e) { if (!isGameError(e)) throw e; S.loanReqs = S.loanReqs.filter((x) => x !== r); }
    return true;
  }
  // Answer trade offers sent to bots.
  for (const tr of S.trades) {
    const bot = pl(S, tr.to);
    if (!bot?.bot || bot.out) continue;
    const val = (side, owner) => side.cash + side.props.reduce((s, i) => s + botValue(S, owner, i), 0);
    const breaksSet = tr.get.props.some((i) => T[i].t === 'p' && ownsGroup(S, bot.id, T[i].g));
    const good = !breaksSet && val(tr.give, bot) >= val(tr.get, bot) * 1.25 && bot.cash >= tr.get.cash;
    try { apply(S, bot.id, good ? 'tAccept' : 'tDecline', { id: tr.id }, ctx); } catch (e) { if (!isGameError(e)) throw e; S.trades = S.trades.filter((x) => x !== tr); }
    return true;
  }
  if (now < (S.botAt || 0)) return false;
  // Auctions: bots bid up to what the property is worth to them.
  if (S.auction) {
    const A = S.auction;
    const bidders = alive(S).filter((b) => b.bot && b.id !== A.by);
    for (const bot of bidders.sort(() => rnd() - 0.5)) {
      const cap = Math.min(Math.floor(botValue(S, bot, A.tile)), bot.cash - RESERVE);
      const next = A.bid + (A.bid < 50 ? 10 : A.bid < 200 ? 20 : 50);
      if (next <= cap && rnd() < 0.85) return act(bot, 'bid', { amt: next }, 700 + rnd() * 900);
    }
    return false;
  }
  const cur = S.players[S.turn.i];
  if (cur && !cur.bot && !cur.out && timedOut(S, now)) {
    // The player let their turn timer run out: play their move for them.
    const t = turnSecs(S) * 1000, st = S.turn.stage;
    let did = false;
    if (cur.cash < 0) { did = botRaise(S, cur, ctx); if (!did) { apply(S, cur.id, 'bankrupt', {}, ctx); did = true; } }
    else if (st === 'roll' || st === 'done') { log(S, `${cur.name} ran out of time, turn ended`, cur.id); nextTurn(S); did = true; }
    else if (st === 'buy') { log(S, `${cur.name} ran out of time`, cur.id); did = act(cur, 'skip', {}, 0); }
    // keep auto-playing their remaining steps a few seconds apart
    if (S.players[S.turn.i] === cur) S.turnAt = now - t + 3500;
    return did;
  }
  const bot = cur;
  if (!bot?.bot || bot.out) return false;
  const st = S.turn.stage;
  if (bot.cash < 0) {
    if (botRaise(S, bot, ctx)) { S.botAt = now + 700; return true; }
    return act(bot, 'bankrupt', {}, 1200);
  }
  if (st === 'roll') {
    const up = botWants(S, bot);
    if (up != null) return act(bot, 'build', { tile: up }, 900);
    if (bot.jail && bot.cards) return act(bot, 'pass', {}, 900);
    if (bot.jail && bot.cash > 400 && bot.jt < 2) return act(bot, 'bail', {}, 900);
    return act(bot, 'roll', {}, 3200);
  }
  if (st === 'buy') {
    const i = S.turn.tile, t = T[i];
    const want = bot.cash - t.p >= RESERVE || (botValue(S, bot, i) > t.p * 1.5 && bot.cash >= t.p);
    return act(bot, want ? 'buy' : 'skip', {}, want ? 1300 : 900);
  }
  if (st === 'done') {
    const um = Object.keys(S.props).map(Number).find((i) => S.props[i].o === bot.id && S.props[i].m && bot.cash - unmortCost(i) > 600);
    if (um != null) return act(bot, 'unmort', { tile: um }, 900);
    return act(bot, 'end', {}, 1000);
  }
  return false;
}
const timedOut = (S, now) => turnSecs(S) > 0 && !S.auction && now - (S.turnAt || now) > turnSecs(S) * 1000;
export const botDue = (S, now) => S.phase === 'playing' && !S.paused && (dropDue(S, now) || S.trades.some((t) => pl(S, t.to)?.bot) || (S.loanReqs || []).some((r) => pl(S, r.to)?.bot) || (!S.players[S.turn.i]?.bot && timedOut(S, now)) || (now >= (S.botAt || 0) && (S.auction ? alive(S).some((b) => b.bot) : !!S.players[S.turn.i]?.bot)));

// Strip private fields before sending state to a browser.
export function publicState(S) {
  const { keys, ...rest } = S;
  return rest;
}
