CREATE TABLE IF NOT EXISTS submissions (
 id INTEGER PRIMARY KEY,
 kind TEXT NOT NULL CHECK(kind IN ('contact','meeting','waitlist')),
 email TEXT NOT NULL COLLATE NOCASE,
 details TEXT NOT NULL CHECK(json_valid(details)),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX IF NOT EXISTS waitlist_email ON submissions(email) WHERE kind='waitlist';
CREATE TABLE IF NOT EXISTS rate_limits (
 bucket TEXT PRIMARY KEY,
 expires INTEGER NOT NULL,
 attempts INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS expired ON rate_limits(expires);
