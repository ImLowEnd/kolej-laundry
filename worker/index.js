// A Cloudflare Worker that checks a photo of a "broken" laundry machine.
// The web page sends us a base64 JPEG; we ask the ILMU vision model what
// the photo shows and send back a small JSON verdict.
// The API key is a secret — never in this file. Set it once with:
//   wrangler secret put ILMU_API_KEY

// Only these pages may call this worker (our site + local testing).
const ALLOWED_ORIGINS = [
  "https://kolej-laundry.web.app",
  "https://laundry-hackaton-1.web.app",
  "http://localhost:8080"
];

// The question we send with every photo. The model must answer with
// JSON only, so we can hand it straight back to the page.
const PROMPT = 'You check photos sent with "machine broken" reports in a student laundry room. Answer ONLY with JSON, no other text: {"machine":"washer"|"dryer"|"none","visible_fault":true|false,"summary":"max 15 words: what is visible, e.g. error code on display, door damage, water leak, out-of-order note"}. machine is "none" if the photo does not clearly show a washing machine or tumble dryer. Do not describe people.';

const MAX_IMAGE_CHARS = 280000;   // about 200 KB of photo data
const CHECK_TIMEOUT_MS = 15000;  // give the model 15 seconds, then give up

// Models to try, in order: primary first, fallback second.
const MODELS = ["ilmu-vision-v1.3", "ilmu-glm-5.3"];

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");

    // CORS: only calls from our own pages are allowed. A request with no
    // Origin header (e.g. curl) is turned away too.
    if (!origin || !ALLOWED_ORIGINS.includes(origin)) {
      return reply({ error: "forbidden" }, 403, null);
    }

    // Before the real request, the browser asks "may I POST?" (preflight).
    if (request.method === "OPTIONS") {
      const headers = {
        "access-control-allow-methods": "POST, OPTIONS",
        "access-control-allow-headers": "content-type",
        "access-control-max-age": "86400"
      };
      if (origin) headers["access-control-allow-origin"] = origin;
      return new Response(null, { status: 204, headers: headers });
    }

    // We serve exactly one route: POST /check.
    const path = new URL(request.url).pathname;
    if (request.method !== "POST" || path !== "/check") {
      return reply({ error: "not_found" }, 404, origin);
    }

    // The body must be JSON like { "image": "<base64 jpeg>" }.
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return reply({ error: "bad_request" }, 400, origin);
    }
    if (!body || typeof body.image !== "string" || body.image.length === 0) {
      return reply({ error: "bad_request" }, 400, origin);
    }
    if (body.image.length > MAX_IMAGE_CHARS) {
      return reply({ error: "too_large" }, 413, origin);
    }

    // Ask the model to look at the photo. One 15 second budget covers all
    // tries: the same AbortController/timer is shared, so a slow first
    // model leaves only the remaining time for the fallback.
    const controller = new AbortController();
    const deadline = Date.now() + CHECK_TIMEOUT_MS;
    const timer = setTimeout(function () { controller.abort(); }, CHECK_TIMEOUT_MS);
    let verdict = null;
    try {
      for (let i = 0; i < MODELS.length && !verdict; i++) {
        // A previous attempt may have used up part (or all) of the budget.
        const remaining = deadline - Date.now();
        if (remaining <= 0) break;
        try {
          const response = await fetch("https://api.ilmu.ai/anthropic/v1/messages", {
            method: "POST",
            headers: {
              "content-type": "application/json",
              "x-api-key": env.ILMU_API_KEY,      // the secret, set with wrangler
              "anthropic-version": "2023-06-01"
            },
            body: JSON.stringify({
              model: MODELS[i],
              max_tokens: 200,
              messages: [{
                role: "user",
                content: [
                  { type: "image", source: { type: "base64", media_type: "image/jpeg", data: body.image } },
                  { type: "text", text: PROMPT }
                ]
              }]
            }),
            signal: controller.signal
          });
          if (!response.ok) continue;   // non-OK status -> try the next model
          const data = await response.json();
          verdict = parseVerdict(data);   // null when the answer is unusable
        } catch (e) {
          // Timeout or network error — same result as a bad answer.
          verdict = null;
        }
      }
    } finally {
      clearTimeout(timer);
    }

    if (!verdict) return reply({ error: "check_failed" }, 502, origin);
    return reply(verdict, 200, origin);
  }
};

// A small JSON reply. Only allowed origins get the CORS header.
function reply(body, status, origin) {
  const headers = { "content-type": "application/json" };
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    headers["access-control-allow-origin"] = origin;
  }
  return new Response(JSON.stringify(body), { status: status, headers: headers });
}

// The model answers with text that should contain one JSON object.
// Join the text pieces, cut out the first {...} block, check its fields.
// Returns { machine, visible_fault, summary } or null on any problem.
function parseVerdict(data) {
  let text = "";
  if (Array.isArray(data.content)) {
    for (const part of data.content) {
      if (part && typeof part.text === "string") text += part.text;
    }
  }

  // Find the first {...} by counting braces.
  const start = text.indexOf("{");
  if (start === -1) return null;
  let depth = 0;
  let end = -1;
  for (let i = start; i < text.length; i++) {
    if (text[i] === "{") depth++;
    else if (text[i] === "}") {
      depth--;
      if (depth === 0) { end = i; break; }
    }
  }
  if (end === -1) return null;

  let parsed;
  try {
    parsed = JSON.parse(text.slice(start, end + 1));
  } catch (e) {
    return null;
  }

  // Check the three fields the page expects.
  if (!["washer", "dryer", "none"].includes(parsed.machine)) return null;
  if (typeof parsed.visible_fault !== "boolean") return null;
  if (typeof parsed.summary !== "string") return null;

  return {
    machine: parsed.machine,
    visible_fault: parsed.visible_fault,
    summary: parsed.summary.trim().slice(0, 200)
  };
}
