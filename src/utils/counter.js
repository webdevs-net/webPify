// Conversion counter client. Talks only to the counter Worker (worker/counter.js),
// never to Redis, so no credentials are ever shipped to the browser.
// VITE_COUNTER_ENDPOINT is a public URL such as https://webpify-counter.example.workers.dev/count.
// When it is not set, the counter is turned off and hidden.

const endpoint = import.meta.env.VITE_COUNTER_ENDPOINT;

export const counterEnabled = Boolean(endpoint);

async function call(method) {
  if (!endpoint) return null;
  try {
    const res = await fetch(endpoint, { method });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { count } = await res.json();
    return Number.isFinite(count) ? count : null;
  } catch (error) {
    console.error("Counter unavailable:", error);
    return null;
  }
}

export const getCount = () => call("GET");
export const incrementCount = () => call("POST");
