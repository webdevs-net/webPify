// WebPify conversion counter, as a Cloudflare Worker.
//
// The count lives in a Durable Object (Cloudflare's own storage), so there is no
// outside database and no credentials to manage. A Durable Object handles one
// request at a time, so two conversions finishing together are both counted.
//
//   GET  /count  -> { "count": 1234 }
//   POST /count  -> adds 1 -> { "count": 1235 }
//
// Variable (wrangler.toml): ALLOWED_ORIGIN, e.g. https://webpify.webdevs.net
//
// The counter only ever holds a number. No image, file name or visitor data is sent.

import { DurableObject } from "cloudflare:workers";

export class Counter extends DurableObject {
  async read() {
    return (await this.ctx.storage.get("count")) || 0;
  }

  async increment() {
    const next = (await this.read()) + 1;
    await this.ctx.storage.put("count", next);
    return next;
  }
}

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
    if (request.method !== "GET" && request.method !== "POST") {
      return json({ error: "method not allowed" }, 405, cors);
    }
    // Only the site itself may add to the count.
    if (request.method === "POST" && !allowed.includes(origin)) {
      return json({ error: "forbidden" }, 403, cors);
    }

    try {
      const counter = env.COUNTER.get(env.COUNTER.idFromName("conversions"));
      const count = request.method === "POST" ? await counter.increment() : await counter.read();
      return json({ count }, 200, {
        ...cors,
        "Cache-Control": request.method === "GET" ? "public, max-age=30" : "no-store",
      });
    } catch (error) {
      console.error("counter error", error);
      return json({ error: "counter unavailable" }, 503, cors);
    }
  },
};

function json(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...headers },
  });
}
