// Fortune Lane — local network server.
// Runs the whole game on this computer: no internet needed.
// Start it with start-local.bat (Windows) or start-local.sh (Mac/Linux), or: node local/server.mjs
// Workmates on the same Wi-Fi / office network open the address it prints.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const PUB = path.join(here, '..', 'public');
const E = await import(pathToFileURL(path.join(PUB, 'engine.js')).href);
const PORT = Number(process.env.PORT) || 3000;
const DATA = path.join(here, 'rooms.json');
// The admin code for this computer: set ADMIN_KEY, or it's kept in local/admin-key.txt (made on first start).
const KEYFILE = path.join(here, 'admin-key.txt');
let ADMIN_KEY = process.env.ADMIN_KEY || '';
if (!ADMIN_KEY) {
  try { ADMIN_KEY = fs.readFileSync(KEYFILE, 'utf8').trim(); } catch {}
  if (!ADMIN_KEY) { ADMIN_KEY = Array.from(crypto.randomBytes(10), (b) => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31]).join(''); try { fs.writeFileSync(KEYFILE, ADMIN_KEY + '\n'); } catch {} }
}
const isAdmin = (c) => typeof c === 'string' && c.length === ADMIN_KEY.length && crypto.timingSafeEqual(Buffer.from(c), Buffer.from(ADMIN_KEY));

// ---------- storage: rooms live in memory and are saved to local/rooms.json ----------
let rooms = {};
try { rooms = JSON.parse(fs.readFileSync(DATA, 'utf8')); } catch {}
const WEEK = 7 * 24 * 3600_000;
for (const [code, r] of Object.entries(rooms)) if (!r?.state || Date.now() - (r.t || 0) > WEEK) delete rooms[code];
let saveT = null;
function save() {
  clearTimeout(saveT);
  saveT = setTimeout(() => {
    fs.writeFile(DATA + '.tmp', JSON.stringify(rooms), (err) => { if (!err) fs.rename(DATA + '.tmp', DATA, () => {}); });
  }, 300);
}

const rid = (n, abc = 'abcdefghijkmnpqrstuvwxyz23456789') => Array.from(crypto.randomBytes(n), (b) => abc[b % abc.length]).join('');
const KEY_RE = /^[A-Za-z0-9]{16,64}$/;
const CODE_RE = /^[a-z0-9]{6}$/;

// Node runs one request at a time, so each change is applied to the latest state with no clashes.
function mutate(code, fn) {
  const room = rooms[code];
  if (!room) return null;
  const S = structuredClone(room.state);
  let err = null, changed = false;
  try { changed = fn(S); } catch (e) { if (E.isGameError(e)) err = e.message; else throw e; }
  if (changed && !err) { room.state = S; room.rev += 1; room.t = Date.now(); save(); }
  return { rev: room.rev, S: room.state, err };
}

// ---------- HTTP ----------
const send = (res, status, body, type = 'application/json') => {
  res.writeHead(status, { 'content-type': type, 'cache-control': 'no-store' });
  res.end(type === 'application/json' ? JSON.stringify(body) : body);
};
const view = (res, rev, S, key, extra = {}) =>
  send(res, 200, { rev, ver: E.VERSION, now: Date.now(), you: (key && S.keys?.[key]) || null, state: E.publicState(S), ...extra });
const readBody = (req) => new Promise((resolve) => {
  let size = 0; const chunks = [];
  req.on('data', (c) => { size += c.length; if (size > 300_000) { req.destroy(); resolve({}); } else chunks.push(c); });
  req.on('end', () => { try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')); } catch { resolve({}); } });
  req.on('error', () => resolve({}));
});

// Real Wi-Fi / office addresses first; virtual adapters (VirtualBox, WSL, Docker, VPN tools) last.
function lanAddresses() {
  const found = [];
  for (const [name, list] of Object.entries(os.networkInterfaces())) {
    for (const a of list || []) {
      if (a.family !== 'IPv4' && a.family !== 4) continue;
      if (a.internal || a.address.startsWith('169.254.')) continue;
      const virt = /virtual|vbox|vmware|hyper-v|vethernet|wsl|docker|loopback|tailscale|zerotier|hamachi/i.test(name) || a.address.startsWith('192.168.56.') || /^172\.(1[6-9]|2\d|3[01])\./.test(a.address);
      found.push({ url: `http://${a.address}:${PORT}`, score: virt ? 2 : /^192\.168\./.test(a.address) ? 0 : 1 });
    }
  }
  return found.sort((x, y) => x.score - y.score).map((x) => x.url);
}

async function api(req, res, url) {
  const parts = url.pathname.replace(/^\/api\/?/, '').split('/').filter(Boolean);

  if (req.method === 'GET' && parts[0] === 'info') return send(res, 200, { local: true, lan: lanAddresses() });

  if (req.method === 'POST' && parts[0] === 'admin') {
    const b = await readBody(req);
    const ok = isAdmin(b.code);
    if (!ok) await new Promise((r) => setTimeout(r, 600));
    return send(res, 200, { ok, configured: true });
  }

  if (req.method === 'POST' && parts[0] === 'create') {
    const b = await readBody(req);
    if (!KEY_RE.test(b.key || '')) return send(res, 400, { error: 'Bad player key' });
    let code; do code = rid(6); while (rooms[code]);
    const pid = rid(10);
    const S = E.newState(code, pid, b.name, E.COLORS.includes(b.color) ? b.color : E.COLORS[0], Date.now(), b.av);
    S.keys = { [b.key]: pid };
    rooms[code] = { rev: 1, state: S, t: Date.now() };
    save();
    return send(res, 200, { code });
  }

  if (req.method === 'GET' && parts[0] === 'rooms') {
    const list = Object.entries(rooms)
      .filter(([, r]) => r.state.phase === 'lobby' && r.state.settings.pub && Date.now() - r.t < 3 * 3600_000)
      .sort((a, b) => b[1].t - a[1].t).slice(0, 20)
      .map(([code, r]) => ({ code, host: r.state.players.find((p) => p.id === r.state.host)?.name || 'Host', n: r.state.players.length, max: r.state.settings.max }));
    return send(res, 200, { rooms: list });
  }

  if (parts[0] === 'g' && CODE_RE.test(parts[1] || '')) {
    const code = parts[1];
    if (!rooms[code]) return send(res, 404, { error: 'Room not found' });

    if (req.method === 'GET') {
      const key = url.searchParams.get('key');
      const have = Number(url.searchParams.get('rev') ?? -1);
      advance(code);
      const r = rooms[code];
      if (r.rev === have) return send(res, 200, { rev: r.rev, ver: E.VERSION, now: Date.now(), same: true });
      return view(res, r.rev, r.state, key);
    }

    if (req.method === 'POST') {
      const b = await readBody(req);
      const key = String(b.key || '');
      if (!KEY_RE.test(key)) return send(res, 400, { error: 'Bad player key' });
      const type = String(b.type || '');
      const admin = type === 'setCash' && isAdmin(b.admin);
      const r = mutate(code, (S) => {
        const now = Date.now();
        E.tick(S, now);
        S.keys ||= {};
        let pid = S.keys[key];
        if (!pid) {
          if (admin) pid = 'admin';
          else if (type !== 'join') throw new E.GameError('Join the room first');
          else pid = rid(10);
        }
        E.apply(S, pid, type, b.a, { now, rnd: Math.random, admin });
        if (type === 'join') S.keys[key] = pid;
        return true;
      });
      return view(res, r.rev, r.S, key, r.err ? { error: r.err } : {});
    }
  }
  return send(res, 404, { error: 'Not found' });
}

// Auction clocks, bots and turn timers keep running even between polls.
function advance(code) {
  const S = rooms[code]?.state;
  if (!S || S.phase !== 'playing') return;
  const now = Date.now();
  if ((S.auction && now >= S.auction.end) || E.botDue(S, now)) {
    mutate(code, (X) => { const t = Date.now(); const a = E.tick(X, t); const b = E.botTick(X, t, Math.random); return a || b; });
  }
}
setInterval(() => { for (const code of Object.keys(rooms)) { try { advance(code); } catch (e) { console.error(e); } } }, 500);

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8' };
function staticFile(req, res, url) {
  let p = decodeURIComponent(url.pathname);
  if (p === '/' || p === '') p = '/index.html';
  const file = path.resolve(PUB, '.' + p);
  if (!file.startsWith(PUB + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return send(res, 404, 'Not found', 'text/plain');
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-cache' });
  fs.createReadStream(file).pipe(res);
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://local');
    if (url.pathname.startsWith('/api/')) return await api(req, res, url);
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, { error: 'Method not allowed' });
    staticFile(req, res, url);
  } catch (e) {
    console.error(e);
    if (!res.headersSent) send(res, 500, { error: 'Server error, please try again' });
  }
});

server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') console.error(`\nPort ${PORT} is already in use. Is Fortune Lane already running? Close it, or start with another port: set PORT=3001\n`);
  else console.error(e);
  process.exit(1);
});

server.listen(PORT, '0.0.0.0', () => {
  const lan = lanAddresses();
  console.log('\n  Fortune Lane is running (local network mode, no internet needed)\n');
  console.log(`  On this computer:      http://localhost:${PORT}`);
  if (lan.length) for (const a of lan) console.log(`  Workmates on your network: ${a}`);
  else console.log('  No network found. Connect this computer to Wi-Fi or a cable so others can join.');
  console.log('\n  Create a room, then press Copy next to the invite link and send it to your workmates.');
  console.log('  Keep this window open while you play. Press Ctrl+C to stop.\n');
  console.log(`  Admin code: ${ADMIN_KEY}   (type  /admin ${ADMIN_KEY}  in the game chat to unlock Edit money; keep it private)\n`);
});
