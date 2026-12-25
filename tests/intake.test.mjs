import { test } from "node:test";
import assert from "node:assert/strict";
import { createClient } from "@libsql/client";
import { readFileSync } from "node:fs";
import { costs } from "../lib/costs.ts";
test("token prices and annual savings", () => {
  const { annualSavings, ...totals } = costs([10000, 1200, 300, 2, 8, 20]);
  assert.equal(annualSavings.toFixed(2), "115.20");
  assert.deepEqual(totals, {
    inputTokens: 12000000,
    outputTokens: 3000000,
    inputCost: 24,
    outputCost: 24,
    monthly: 48,
    annual: 576,
    optimized: 38.4,
    saved: 9.6,
  });
  assert.equal(costs([0, 50, 3, 4, 5, 100]).annualSavings, 0);
  assert.equal(costs([1, 1000000, 1000000, 2, 3, 100]).optimized, 0);
});
test("schema is idempotent, deduplicates waitlist emails and allows repeat enquiries", async () => {
  const db = createClient({ url: "file::memory:" });
  const sql = readFileSync(
    new URL("../migrations/001_intake.sql", import.meta.url),
    "utf8",
  );
  try {
    await db.executeMultiple(sql);
    await db.executeMultiple(sql);
    const add = (kind, email) =>
      db.execute({
        sql: "INSERT INTO submissions(kind,email,details) VALUES(?,?,'{}')",
        args: [kind, email],
      });
    await add("waitlist", "Test@example.test");
    await assert.rejects(add("waitlist", "test@example.test"), /UNIQUE/);
    await add("contact", "Test@example.test");
    await add("contact", "Test@example.test");
    await assert.rejects(add("other", "test@example.test"), /CHECK/);
    assert.equal(
      (await db.execute("SELECT count(*) AS n FROM submissions")).rows[0].n,
      3,
    );
  } finally {
    db.close();
  }
});
import { sameOrigin } from "../lib/origin.ts";
test("form origins match authority and require HTTPS off loopback", () => {
  const check = (origin, host) =>
    sameOrigin(
      new Request("http://localhost/api/submit", { headers: { origin, host } }),
    );
  assert(check("http://127.0.0.1:3149", "127.0.0.1:3149"));
  assert(check("https://siliconsaas.vercel.app", "siliconsaas.vercel.app"));
  assert(!check("http://siliconsaas.vercel.app", "siliconsaas.vercel.app"));
  assert(!check("https://another.example", "siliconsaas.vercel.app"));
});
