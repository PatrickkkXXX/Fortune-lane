CREATE TABLE games (
  code TEXT PRIMARY KEY,
  rev INTEGER NOT NULL DEFAULT 0,
  phase TEXT NOT NULL,
  pub BOOLEAN NOT NULL DEFAULT false,
  state JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX games_open_lobbies ON games (phase, pub, updated_at);
CREATE INDEX games_updated ON games (updated_at);
