import { formatEnquiry, parseEnquiry, validateEnquiry, type Enquiry } from "@/lib/enquiry";
import { site } from "@/lib/site";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MAX_BODY_BYTES = 20_000;

/** Best-effort, per server instance. Put a shared store here if spam becomes a problem. */
const attempts = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  if (attempts.size > 5000) attempts.clear();
  const recent = (attempts.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  attempts.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

async function post(url: string, body: unknown, headers: Record<string, string> = {}) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Delivery failed with status ${response.status}`);
}

/** One entry per configured destination. Add a CRM or database here. */
function deliveries(enquiry: Enquiry): Promise<void>[] {
  const { RESEND_API_KEY, ENQUIRY_FROM, ENQUIRY_TO, ENQUIRY_WEBHOOK_URL } = process.env;
  const jobs: Promise<void>[] = [];
  if (RESEND_API_KEY && ENQUIRY_FROM) {
    jobs.push(
      post(
        "https://api.resend.com/emails",
        {
          from: ENQUIRY_FROM,
          to: [ENQUIRY_TO || site.email],
          reply_to: enquiry.email,
          subject: `Website enquiry: ${enquiry.requirement} (${enquiry.company.replace(/\s+/g, " ")})`,
          text: formatEnquiry(enquiry),
        },
        { Authorization: `Bearer ${RESEND_API_KEY}` },
      ),
    );
  }
  if (ENQUIRY_WEBHOOK_URL) {
    jobs.push(post(ENQUIRY_WEBHOOK_URL, { ...enquiry, receivedAt: new Date().toISOString() }));
  }
  return jobs;
}

const fail = (status: number, code: string, extra: object = {}) => Response.json({ ok: false, code, ...extra }, { status });

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) return fail(429, "rate_limited");

  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return fail(413, "too_large");
    body = JSON.parse(raw);
  } catch {
    return fail(400, "invalid_json");
  }

  // Hidden field that people never see. Anything in it means a bot.
  if (body && typeof body === "object" && (body as Record<string, unknown>).website) return fail(400, "rejected");

  const enquiry = parseEnquiry(body);
  const errors = validateEnquiry(enquiry);
  if (Object.keys(errors).length > 0) return fail(422, "validation", { errors });

  const jobs = deliveries(enquiry);
  if (jobs.length === 0) {
    console.error("Enquiry not delivered: set RESEND_API_KEY and ENQUIRY_FROM, or ENQUIRY_WEBHOOK_URL.");
    return fail(503, "not_configured");
  }

  const results = await Promise.allSettled(jobs);
  results.forEach((result) => result.status === "rejected" && console.error("Enquiry delivery:", result.reason));
  // One successful destination is enough for the enquiry to have been received.
  return results.some((result) => result.status === "fulfilled") ? Response.json({ ok: true }) : fail(502, "delivery_failed");
}
