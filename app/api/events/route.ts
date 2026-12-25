import { sameOrigin } from "../../../lib/origin";
import { eventNames } from "../../../lib/site";
export async function POST(req: Request) {
  const endpoint = process.env.ANALYTICS_ENDPOINT;
  if (
    process.env.NEXT_PUBLIC_ANALYTICS_ENABLED !== "true" ||
    !endpoint?.startsWith("https://")
  )
    return new Response(null, { status: 404 });
  if (
    !sameOrigin(req) ||
    Number(req.headers.get("content-length") || 999) > 100
  )
    return new Response(null, { status: 403 });
  const event = (await req.json().catch(() => null))?.event;
  if (!eventNames.includes(event)) return new Response(null, { status: 400 });
  await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ event }),
    redirect: "error",
    signal: AbortSignal.timeout(2500),
  }).catch(() => {});
  return new Response(null, { status: 204 });
}
