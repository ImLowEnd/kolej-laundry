// A Vercel serverless function that checks a photo of a "broken" laundry
// machine. The web page sends us a base64 JPEG; we ask the ILMU vision
// model what the photo shows and send back a small JSON verdict.
// This replaces the old Cloudflare Worker (worker/index.js) because the
// Cloudflare login did not work. The logic is the same.
// The API key is a secret — never in this file. Set it once with:
//   npx vercel env add ILMU_API_KEY

// Only these pages may call this function (our site + local testing).
const ALLOWED_ORIGINS = [
  "https://kolej-laundry.web.app",
  "https://laundry-hackaton-1.web.app",
  "http://localhost:8080"
];

// The question we send with every photo. The model must answer with
// JSON only, so we can hand it straight back to the page.
const PROMPT = 'You check photos sent with "machine broken" reports in a student laundry room. Answer ONLY with JSON, no other text: {"machine":"washer"|"dryer"|"none","visible_fault":true|false,"summary":"max 15 words: what is visible, e.g. error code on display, door damage, water leak, out-of-order note"}. machine is "none" if the photo does not clearly show a washing machine or tumble dryer, or if it is blank, a plain colour, too dark or too blurry. Only describe what is really visible; never guess a fault. If you see no fault, visible_fault is false. Do not describe people.';

const MAX_IMAGE_CHARS = 280000;   // about 200 KB of photo data
const CHECK_TIMEOUT_MS = 9000;   // give the model 9 seconds (the page gives up at 10 s)

// Models to try, in order: primary first, fallback second.
const MODELS = ["ilmu-vision-v1.3", "ilmu-glm-5.3"];

// Simple abuse protection: at most 5 POSTs per IP per 60 seconds.
// It is best effort — kept in memory, so it resets whenever the
// function instance restarts.
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 60000;
const hitsByIp = new Map();   // ip -> array of recent POST timestamps

// The browser first asks "may I POST?" (preflight). Same origin rules:
// no Origin header or a page we do not know is turned away with 403.
export async function OPTIONS(request) {
  const origin = request.headers.get("Origin");
  if (!origin || !ALLOWED_ORIGINS.includes(origin)) {
    return reply({ error: "forbidden" }, 403, null);
  }
  return new Response(null, {
    status: 204,
    headers: {
      "access-control-allow-origin": origin,
      "access-control-allow-methods": "POST, OPTIONS",
      "access-control-allow-headers": "content-type",
      "access-control-max-age": "86400"
    }
  });
}

// The real request: POST /api/check with JSON like { "image": "<base64 jpeg>" }.
export async function POST(request) {
  // CORS: only calls from our own pages are allowed. A request with no
  // Origin header (e.g. curl) is turned away too.
  const origin = request.headers.get("Origin");
  if (!origin || !ALLOWED_ORIGINS.includes(origin)) {
    return reply({ error: "forbidden" }, 403, origin);
  }

  // No key configured? Tell the caller instead of failing strangely.
  const apiKey = process.env.ILMU_API_KEY;
  if (!apiKey) {
    return reply({ error: "not_configured" }, 500, origin);
  }

  // Basic rate limit per client IP. Best effort: the list lives only in
  // this function instance's memory.
  if (tooManyRequests(clientIp(request))) {
    return reply({ error: "too_many" }, 429, origin);
  }
  // A shared cap for all callers on this instance, so a script that fakes
  // our Origin from many addresses can't burn through the ILMU tokens.
  if (overGlobalCap()) {
    return reply({ error: "too_many" }, 429, origin);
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
  // Must look like base64 JPEG data (JPEG files always start with /9j/ in
  // base64), so junk never reaches the paid model.
  if (!/^\/9j\/[A-Za-z0-9+\/]+={0,2}$/.test(body.image)) {
    return reply({ error: "bad_request" }, 400, origin);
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
            "x-api-key": apiKey,               // the secret, set with vercel env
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
        if (!response.ok) {
          // log only the model and status code (never the key or photo)
          console.error("ILMU " + MODELS[i] + " answered " + response.status);
          // our request was rejected (4xx): the fallback would fail too, so
          // don't pay twice. Only server errors / rate limits try the next model.
          if (response.status < 500 && response.status !== 429) break;
          continue;                   // non-OK status -> try the next model
        }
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

// Count this IP's recent POSTs. Returns true when the IP is over the
// limit, and records the new hit otherwise. Old timestamps are dropped,
// and a map that has grown too big is simply emptied (start fresh).
function tooManyRequests(ip) {
  const now = Date.now();
  const hits = (hitsByIp.get(ip) || []).filter(function (t) {
    return now - t < RATE_LIMIT_WINDOW_MS;
  });
  if (hits.length >= RATE_LIMIT_MAX) {
    hitsByIp.set(ip, hits);   // keep the fresh list so the block persists
    return true;
  }
  hits.push(now);
  hitsByIp.set(ip, hits);
  if (hitsByIp.size > 1000) hitsByIp.clear();
  return false;
}

// The client IP, best effort: the first entry of x-forwarded-for
// (set by Vercel's proxy), or "unknown" when the header is missing.
// At most 20 checks per minute per instance, all callers together.
let globalHits = [];
function overGlobalCap() {
  const now = Date.now();
  globalHits = globalHits.filter(function (t) { return now - t < 60000; });
  if (globalHits.length >= 20) return true;
  globalHits.push(now);
  return false;
}

function clientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "unknown";
}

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
