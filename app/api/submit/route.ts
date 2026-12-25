import { sameOrigin } from "../../../lib/origin";
import "server-only";
import { createClient, type Client } from "@libsql/client";
import { createHmac } from "node:crypto";
import { validate } from "../../../lib/intake";
import { studio } from "../../../lib/site";
export const runtime = "nodejs";
let db: Client | undefined;
const reply = (status: number, message: string) =>
  Response.json(
    { message },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        ...(status === 429 ? { "Retry-After": "900" } : {}),
      },
    },
  );
async function confirm(email: string) {
  const { RESEND_API_KEY: key, WAITLIST_FROM_EMAIL: from } = process.env;
  if (!key || !from) return;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [email],
        subject: "Vespera private beta waitlist",
        text:
          "Thanks for joining the Vespera waitlist. We’ll email you about private beta access. To leave the list, contact " +
          studio.email +
          ".",
      }),
      signal: AbortSignal.timeout(5000),
      redirect: "error",
    });
    if (!res.ok) console.warn("Waitlist notification unavailable");
  } catch {
    console.warn("Waitlist notification failed");
  }
}
export async function POST(req: Request) {
  if (!sameOrigin(req)) return reply(403, "Submit from this website.");
  const length = Number(req.headers.get("content-length"));
  if (
    !length ||
    length > 32000 ||
    req.headers.get("content-type")?.split(";")[0] !== "application/json"
  )
    return reply(400, "Please check the submission size and format.");
  const raw = await req.json().catch(() => null);
  const record = raw && typeof raw === "object" ? validate(raw) : null;
  if (!record)
    return reply(
      422,
      "Check your email and required fields. Use a valid URL or a future meeting time where applicable.",
    );
  const {
    TURSO_DATABASE_URL: url,
    TURSO_AUTH_TOKEN: authToken,
    RATE_LIMIT_SECRET: secret,
  } = process.env;
  const unavailable = () =>
    reply(
      503,
      "We couldn’t save your request. Please try again later or email " +
        studio.email +
        ".",
    );
  if (
    !url ||
    !secret ||
    (process.env.VERCEL && (!url.startsWith("libsql://") || !authToken))
  )
    return unavailable();
  try {
    db ??= createClient({ url, authToken: authToken || undefined });
    const now = Math.floor(Date.now() / 1000);
    const ip = process.env.VERCEL
      ? req.headers.get("x-vercel-forwarded-for")?.split(",")[0]
      : "local";
    const bucket = createHmac("sha256", secret)
      .update((ip || "unknown") + ":" + Math.floor(now / 900))
      .digest("hex");
    const [, limit] = await db.batch(
      [
        { sql: "DELETE FROM rate_limits WHERE expires<=?", args: [now] },
        {
          sql: "INSERT INTO rate_limits VALUES(?,?,1) ON CONFLICT(bucket) DO UPDATE SET attempts=attempts+1 RETURNING attempts",
          args: [bucket, now + 900],
        },
      ],
      "write",
    );
    if (Number(limit.rows[0].attempts) > 6)
      return reply(429, "Too many requests. Please try again in 15 minutes.");
    const { kind, email, details } = record;
    const result = await db.execute({
      sql: "INSERT INTO submissions(kind,email,details) VALUES (?,?,?) ON CONFLICT(email) WHERE kind='waitlist' DO NOTHING",
      args: [kind, email, details],
    });
    if (kind === "waitlist" && result.rowsAffected) await confirm(email);
    return reply(
      200,
      kind === "waitlist"
        ? "You’re on the private beta waitlist. Each email is listed once."
        : kind === "meeting"
          ? "Meeting request received. We’ll confirm a time by email."
          : "Your enquiry has been received. We’ll reply by email.",
    );
  } catch {
    return unavailable();
  }
}
