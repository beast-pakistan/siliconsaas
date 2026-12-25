import { createClient } from "@libsql/client";
import { readFileSync } from "node:fs";
const db = createClient({
  url: process.env.TURSO_DATABASE_URL || "file:local.db",
  authToken: process.env.TURSO_AUTH_TOKEN || undefined,
});
try {
  await db.executeMultiple(
    readFileSync(
      new URL("../migrations/001_intake.sql", import.meta.url),
      "utf8",
    ),
  );
} finally {
  db.close();
}
