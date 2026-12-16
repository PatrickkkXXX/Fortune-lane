import type { Config } from "@netlify/functions";
import { getDatabase } from "@netlify/database";
import { apply, tick, newState, publicState, isGameError, GameError, COLORS } from "../../public/engine.js";

const db = getDatabase();

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

const KEY_RE = /^[A-Za-z0-9]{16,64}$/;
const CODE_RE = /^[a-z0-9]{6}$/;
const rid = (n: number, abc = "abcdefghijkmnpqrstuvwxyz23456789") =>
  Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => abc[b % abc.length]).join("");

type Row = { rev: number; state: any };

// Run fn on the room's latest state and save it only if nobody else saved in between
// (row lock + version check). On a collision, re-read and try again, so no player's action is lost.
async function mutate(code: string, fn: (S: any) => boolean) {
  for (let attempt = 0; attempt < 8; attempt++) {
    const client = await db.pool.connect();
    try {
      await client.query("BEGIN");
      const r = await client.query<Row>("SELECT rev, state FROM games WHERE code = $1 FOR UPDATE", [code]);
      if (!r.rows.length) { await client.query("ROLLBACK"); return null; }
      const base = r.rows[0].rev;
      const S = structuredClone(r.rows[0].state);
      let err: string | null = null;
      let changed = false;
      try { changed = fn(S); } catch (e) {
        if (isGameError(e)) err = (e as Error).message; else throw e;
      }
      if (!changed || err) { await client.query("COMMIT"); return { rev: base, S: err ? r.rows[0].state : S, err }; }
      const u = await client.query(
        "UPDATE games SET state = $2::jsonb, rev = $3 + 1, phase = $4, pub = $5, updated_at = now() WHERE code = $1 AND rev = $3",
        [code, JSON.stringify(S), base, S.phase, !!S.settings.pub]
      );
      await client.query("COMMIT");
      if (u.rowCount === 1) return { rev: base + 1, S, err: null };
    } catch (e) {
      await client.query("ROLLBACK").catch(() => {});
      throw e;
    } finally {
      client.release();
    }
    await new Promise((res) => setTimeout(res, 15 + Math.random() * 60 * (attempt + 1)));
  }
  throw new Error("Room is busy, please try again");
}

const view = (rev: number, S: any, key: string | null, extra: object = {}) =>
  json({ rev, now: Date.now(), you: (key && S.keys?.[key]) || null, state: publicState(S), ...extra });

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
        const ins = await db.sql`INSERT INTO games (code, rev, phase, pub, state)
          VALUES (${code}, 1, 'lobby', false, ${JSON.stringify(S)}::jsonb)
          ON CONFLICT (code) DO NOTHING RETURNING code`;
        if (ins.length) {
          // Tidy up rooms nobody has touched for a week.
          await db.sql`DELETE FROM games WHERE updated_at < now() - interval '7 days'`;
          return json({ code });
        }
      }
      return json({ error: "Could not create a room, try again" }, 500);
    }

    // Open public lobbies
    if (req.method === "GET" && parts[0] === "rooms") {
      const rows = await db.sql<{ code: string; state: any }>`SELECT code, state FROM games
        WHERE phase = 'lobby' AND pub = true AND updated_at > now() - interval '3 hours'
        ORDER BY updated_at DESC LIMIT 20`;
      return json({
        rooms: rows.map((r) => ({
          code: r.code,
          host: r.state.players.find((p: any) => p.id === r.state.host)?.name || "Host",
          n: r.state.players.length,
          max: r.state.settings.max,
        })),
      });
    }

    // A room: poll or act
    if (parts[0] === "g" && CODE_RE.test(parts[1] || "")) {
      const code = parts[1];

      if (req.method === "GET") {
        const key = url.searchParams.get("key");
        const have = Number(url.searchParams.get("rev") || -1);
        const rows = await db.sql<Row>`SELECT rev, state FROM games WHERE code = ${code}`;
        if (!rows.length) return json({ error: "Room not found" }, 404);
        let { rev, state: S } = rows[0];
        // The auction clock advances whenever anyone polls.
        if (S.phase === "playing" && S.auction && Date.now() >= S.auction.end) {
          const r = await mutate(code, (X) => tick(X, Date.now()));
          if (r) ({ rev, S } = r);
        }
        if (rev === have) return json({ rev, now: Date.now(), same: true });
        return view(rev, S, key);
      }

      if (req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const key = String(b.key || "");
        if (!KEY_RE.test(key)) return json({ error: "Bad player key" }, 400);
        const type = String(b.type || "");
        const r = await mutate(code, (S) => {
          const now = Date.now();
          tick(S, now);
          S.keys ||= {};
          let pid = S.keys[key];
          if (!pid) {
            if (type !== "join") throw new GameError("Join the room first");
            pid = rid(10);
          }
          apply(S, pid, type, b.a, { now, rnd: Math.random });
          if (type === "join") S.keys[key] = pid;
          return true;
        });
        if (!r) return json({ error: "Room not found" }, 404);
        return view(r.rev, r.S, key, r.err ? { error: r.err } : {});
      }
    }

    return json({ error: "Not found" }, 404);
  } catch (e) {
    console.error(e);
    return json({ error: "Server error, please try again" }, 500);
  }
};

export const config: Config = { path: "/api/*" };
