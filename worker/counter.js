// WebPify conversion counter, as a Cloudflare Worker.
//
// The browser never sees the Upstash token: it lives here as a Worker secret.
// The page calls this Worker, and the Worker talks to Upstash.
//
//   GET  /count  -> { "count": 1234 }
//   POST /count  -> adds 1 atomically (Redis INCR) -> { "count": 1235 }
//
// Secrets (wrangler secret put ...): UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN
// Variable (wrangler.toml):          ALLOWED_ORIGIN, e.g. https://webpify.webdevs.net
//
// The counter only ever holds a number. No image, file name or visitor data is sent.

const KEY = "counter";

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGIN || "").split(",").map((s) => s.trim()).filter(Boolean);
    const cors = {
      "Access-Control-Allow-Origin": allowed.includes(origin) ? origin : allowed[0] || "",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Max-Age": "86400",
      Vary: "Origin",
    };

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });

    const url = new URL(request.url);
    if (!url.pathname.endsWith("/count")) return json({ error: "not found" }, 404, cors);

    let command;
    if (request.method === "GET") command = ["GET", KEY];
    else if (request.method === "POST") {
      // Only the site itself may add to the count.
      if (!allowed.includes(origin)) return json({ error: "forbidden" }, 403, cors);
      command = ["INCR", KEY];
    } else return json({ error: "method not allowed" }, 405, cors);

    const res = await fetch(env.UPSTASH_REDIS_REST_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${env.UPSTASH_REDIS_REST_TOKEN}` },
      body: JSON.stringify(command),
    });
    if (!res.ok) return json({ error: "counter unavailable" }, 502, cors);

    const { result } = await res.json();
    return json({ count: parseInt(result, 10) || 0 }, 200, {
      ...cors,
      "Cache-Control": request.method === "GET" ? "public, max-age=30" : "no-store",
    });
  },
};

function json(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...headers },
  });
}
