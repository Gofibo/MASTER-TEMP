CREATE TABLE IF NOT EXISTS events (
 link TEXT NOT NULL, session TEXT NOT NULL, seq INTEGER NOT NULL,
 proposal TEXT NOT NULL, section TEXT NOT NULL, kind TEXT NOT NULL,
 seconds INTEGER NOT NULL DEFAULT 0, depth INTEGER NOT NULL DEFAULT 0,
 target TEXT NOT NULL DEFAULT '', device TEXT NOT NULL DEFAULT '',
 created TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
 PRIMARY KEY(link, session, seq)
);
CREATE INDEX IF NOT EXISTS events_link ON events(link,created);

CREATE TABLE IF NOT EXISTS links (
 id TEXT PRIMARY KEY, proposal TEXT NOT NULL, name TEXT NOT NULL,
 recipient TEXT NOT NULL, url TEXT NOT NULL, created TEXT NOT NULL, sent TEXT,
 expires_at TEXT, revoked INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS mobile_pairs (token TEXT PRIMARY KEY, expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS mobile_sessions (token TEXT PRIMARY KEY, expires INTEGER NOT NULL);
