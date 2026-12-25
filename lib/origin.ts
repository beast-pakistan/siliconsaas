// Next can normalize 127.0.0.1 to localhost in request.url. Compare the
// browser's Origin against the HTTP authority, including the port.
export function sameOrigin(request: Request) {
  const host = request.headers.get("host");
  if (!host || request.headers.get("sec-fetch-site") === "cross-site")
    return false;
  const local = /^(127\.0\.0\.1|localhost|\[::1\])(:\d+)?$/.test(host);
  const origin = request.headers.get("origin");
  return origin === "https://" + host || (local && origin === "http://" + host);
}
