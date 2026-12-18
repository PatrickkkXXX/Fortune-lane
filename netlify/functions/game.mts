import type { Config } from "@netlify/functions";
import { getStore } from "@netlify/blobs";
import { VERSION, MASH_RATE, DROP_GRACE, apply, tick, botTick, botDue, newState, publicState, isGameError, GameError, COLORS } from "../../public/engine.js";

// Rooms live in Netlify Blobs (available on every Netlify plan).
// Each room is one JSON blob; every write is a compare-and-swap on its ETag,
// so simultaneous moves from different players are retried, never lost.
const rooms = () => getStore({ name: "fortune-lane-rooms", consistency: "strong" });
const lobbies = () => getStore({ name: "fortune-lane-lobbies", consistency: "strong" });
// During a money fight each fighter's tap count is its own tiny blob, so fighters never wait on each
// other or on the (large) room save. The counts are folded into the room when the fight is decided.
const fights = () => getStore({ name: "fortune-lane-fights", consistency: "strong" });
const tapKey = (code: string, id: number, pid: string) => `${code}-${id}-${pid}`;
async function readTaps(code: string, d: any) {
  const out: Record<string, number> = {};
  await Promise.all(d.who.map(async (pid: string) => {
    const v: any = await fights().get(tapKey(code, d.id, pid), { type: "json" }).catch(() => null);
    out[pid] = Math.max(d.taps?.[pid] || 0, Number(v?.n) || 0);
  }));
  return out;
}
const fighting = (S: any) => S?.phase === "playing" && S.drop?.st === "fight";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

const KEY_RE = /^[A-Za-z0-9]{16,64}$/;
// The site admin's code (Netlify site setting ADMIN_KEY). Without it, nobody can edit money.
const adminKey = () => String((globalThis as any).Netlify?.env?.get?.("ADMIN_KEY") ?? process.env.ADMIN_KEY ?? "");
function isAdmin(code: unknown) {
  const k = adminKey();
  if (!k || typeof code !== "string" || code.length !== k.length) return false;
  let diff = 0;
  for (let i = 0; i < k.length; i++) diff |= k.charCodeAt(i) ^ code.charCodeAt(i);
  return diff === 0;
}
const CODE_RE = /^[a-z0-9]{6}$/;
const rid = (n: number, abc = "abcdefghijkmnpqrstuvwxyz23456789") =>
  Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => abc[b % abc.length]).join("");

type Room = { rev: number; state: any };

async function load(code: string) {
  const r = await rooms().getWithMetadata(code, { type: "json" });
  if (!r || !r.data) return null;
  return { room: r.data as Room, etag: r.etag as string };
}

// Keep the small "open rooms" index in step with the room.
async function syncLobby(code: string, S: any) {
  const store = lobbies();
  if (S.phase === "lobby" && S.settings.pub) {
    const host = S.players.find((p: any) => p.id === S.host)?.name || "Host";
    await store.setJSON(code, { code, host, n: S.players.length, max: S.settings.max, t: Date.now() });
  } else {
    await store.delete(code);
  }
}

async function save(code: string, room: Room, etag: string | null) {
  const opts = etag ? { onlyIfMatch: etag } : { onlyIfNew: true };
  const res = await rooms().setJSON(code, room, { ...opts, metadata: { rev: room.rev } });
  return res.modified;
}

// Apply fn to the room's latest state and save it only if nobody saved in between.
async function mutate(code: string, fn: (S: any) => boolean) {
  for (let attempt = 0; attempt < 12; attempt++) {
    const cur = await load(code);
    if (!cur) return null;
    const S = structuredClone(cur.room.state);
    if (fighting(S)) S.drop.taps = await readTaps(code, S.drop);
    const fid = fighting(S) ? S.drop.id : null;
    let err: string | null = null;
    let changed = false;
    try { changed = fn(S); } catch (e) {
      if (isGameError(e)) err = (e as Error).message; else throw e;
    }
    if (!changed || err) return { rev: cur.room.rev, S: err ? cur.room.state : S, err };
    const next = { rev: cur.room.rev + 1, state: S };
    if (await save(code, next, cur.etag)) {
      if (fid !== null && !(fighting(S) && S.drop.id === fid)) {
        // fight decided: tidy up its tap counters
        for (const pid of cur.room.state.drop.who) fights().delete(tapKey(code, fid, pid)).catch(() => {});
      }
      const wasListed = cur.room.state.phase === "lobby" && cur.room.state.settings.pub;
      if (wasListed || (S.phase === "lobby" && S.settings.pub)) await syncLobby(code, S).catch(() => {});
      return { rev: next.rev, S, err: null };
    }
    await new Promise((res) => setTimeout(res, 20 + Math.random() * 40 * (attempt + 1)));
  }
  throw new Error("Room is busy, please try again");
}

async function view(rev: number, S: any, key: string | null, extra: object = {}, code = "") {
  const state = publicState(S);
  if (code && fighting(S)) state.drop = { ...state.drop, taps: await readTaps(code, S.drop) };
  return json({ rev, ver: VERSION, now: Date.now(), you: (key && S.keys?.[key]) || null, state, ...extra });
}

export default async (req: Request) => {
  const url = new URL(req.url);
  const parts = url.pathname.replace(/^\/api\/?/, "").split("/").filter(Boolean);

  try {
    // Create a room
    if (req.method === "POST" && parts[0] === "create") {
      const b = await req.json().catch(() => ({}));
      if (!KEY_RE.test(b.key || "")) return json({ error: "Bad player key" }, 400);
      const now = Date.now();
      const pid = rid(10);
      for (let attempt = 0; attempt < 5; attempt++) {
        const code = rid(6);
        const S = newState(code, pid, b.name, COLORS.includes(b.color) ? b.color : COLORS[0], now, b.av);
        S.keys = { [b.key]: pid };
        if (await save(code, { rev: 1, state: S }, null)) return json({ code });
      }
      return json({ error: "Could not create a room, try again" }, 500);
    }

    // Check an admin code
    if (req.method === "POST" && parts[0] === "admin") {
      const b = await req.json().catch(() => ({}));
      const ok = isAdmin(b.code);
      if (!ok) await new Promise((r) => setTimeout(r, 600));
      return json({ ok, configured: !!adminKey() });
    }

    // Open public lobbies
    if (req.method === "GET" && parts[0] === "rooms") {
      const store = lobbies();
      const { blobs } = await store.list();
      const fresh: any[] = [];
      for (const { key } of blobs.slice(0, 60)) {
        const r: any = await store.get(key, { type: "json" });
        if (!r) continue;
        if (Date.now() - r.t > 3 * 3600_000) { await store.delete(key).catch(() => {}); continue; }
        fresh.push(r);
      }
      fresh.sort((a, b) => b.t - a.t);
      return json({ rooms: fresh.slice(0, 20).map(({ code, host, n, max }) => ({ code, host, n, max })) });
    }

    // A room: poll or act
    if (parts[0] === "g" && CODE_RE.test(parts[1] || "")) {
      const code = parts[1];

      if (req.method === "GET") {
        const key = url.searchParams.get("key");
        const have = Number(url.searchParams.get("rev") || -1);
        const cur = await load(code);
        if (!cur) return json({ error: "Room not found" }, 404);
        let { rev, state: S } = cur.room;
        const now = Date.now();
        // The auction clock and the bots advance whenever anyone in the room polls.
        const due = S.phase === "playing" && ((S.auction && now >= S.auction.end) || botDue(S, now));
        if (due) {
          const r = await mutate(code, (X) => {
            const t = Date.now();
            const a = tick(X, t);
            const b = botTick(X, t, Math.random);
            return a || b;
          });
          if (r) ({ rev, S } = r);
        }
        if (rev === have) return json({ rev, ver: VERSION, now: Date.now(), same: true, ...(fighting(S) ? { taps: await readTaps(code, S.drop), fid: S.drop.id } : {}) });
        return view(rev, S, key, {}, code);
      }

      if (req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const key = String(b.key || "");
        if (!KEY_RE.test(key)) return json({ error: "Bad player key" }, 400);
        const type = String(b.type || "");
        const admin = type === "setCash" && isAdmin(b.admin);
        if (type === "mash") {
          // Fast path: only this fighter's own counter is written; the room save is untouched.
          const cur = await load(code);
          if (!cur) return json({ error: "Room not found" }, 404);
          const S = cur.room.state, d = S.drop, pid = S.keys?.[key], now = Date.now();
          const a = b.a || {};
          if (!fighting(S) || d.id !== a.id) return json({ error: "The money fight is over" });
          if (!pid || !d.who.includes(pid)) return json({ error: "You are not in this fight" });
          if (a.via !== "space" && a.via !== "touch") return json({ error: "Refresh the page (Ctrl+Shift+R): only the space bar counts in money fights" });
          if (now > d.end + DROP_GRACE) return json({ error: "Time is up" });
          const k = tapKey(code, d.id, pid);
          const old: any = await fights().get(k, { type: "json" }).catch(() => null);
          const max = Math.ceil((Math.min(now, d.end) - d.start) / 1000 * MASH_RATE) + 4;
          const add = Math.max(0, Math.min(60, Math.floor(Number(a.n) || 0)));
          const n = Math.max(Number(old?.n) || 0, Math.min(max, (Number(old?.n) || 0) + add));
          await fights().setJSON(k, { n });
          return json({ rev: cur.room.rev, ver: VERSION, now: Date.now(), taps: await readTaps(code, d), fid: d.id });
        }
        const r = await mutate(code, (S) => {
          const now = Date.now();
          tick(S, now);
          S.keys ||= {};
          let pid = S.keys[key];
          if (!pid) {
            if (admin) pid = "admin";
            else if (type !== "join") throw new GameError("Join the room first");
            else pid = rid(10);
          }
          apply(S, pid, type, b.a, { now, rnd: Math.random, admin });
          if (type === "join") S.keys[key] = pid;
          return true;
        });
        if (!r) return json({ error: "Room not found" }, 404);
        return view(r.rev, r.S, key, r.err ? { error: r.err } : {}, code);
      }
    }

    return json({ error: "Not found" }, 404);
  } catch (e) {
    console.error(e);
    return json({ error: "Server error, please try again" }, 500);
  }
};

export const config: Config = { path: "/api/*" };
