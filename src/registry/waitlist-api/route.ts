/**
 * Waitlist and newsletter signups: the Tapas forms post here.
 *
 * Set RESEND_API_KEY and RESEND_SEGMENT_ID to store each email in a Resend segment,
 * or replace `store` with your own database or mail service.
 *
 * A plain form post is sent back to its page with `?joined=<result>`, which <WaitlistStatus /> reads.
 * A fetch with `Accept: application/json` gets JSON and a status code instead.
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Result = "1" | "invalid" | "error" | "demo";
const HTTP_STATUS: Record<Result, number> = { "1": 200, demo: 200, invalid: 400, error: 502 };

/** Saves one email. Throws when it could not be saved. */
async function store(email: string): Promise<Result> {
  const key = process.env.RESEND_API_KEY;
  const segment = process.env.RESEND_SEGMENT_ID;
  if (!key || !segment) {
    const message = "Waitlist: RESEND_API_KEY and RESEND_SEGMENT_ID are not set, so this email was not stored.";
    // Never tell a real visitor they joined when nothing was saved.
    if (process.env.NODE_ENV === "production") throw new Error(message);
    console.warn(message);
    return "demo";
  }
  const call = (path: string, body?: object) =>
    fetch(`https://api.resend.com${path}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: body && JSON.stringify(body),
    });
  let res = await call("/contacts", { email, segments: [{ id: segment }] });
  // A 4xx usually means the contact already exists: add it to this segment instead.
  if (res.status >= 400 && res.status < 500) {
    res = await call(`/contacts/${encodeURIComponent(email)}/segments/${encodeURIComponent(segment)}`);
  }
  if (!res.ok) throw new Error(`Waitlist: Resend answered ${res.status}.`);
  return "1";
}

export async function POST(request: Request) {
  // Browsers send Origin on form posts: refuse posts that come from other sites.
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? new URL(request.url).host;
  const hostOf = (header: string) => URL.parse(request.headers.get(header) ?? "")?.host;
  if (request.headers.has("origin") && hostOf("origin") !== host) return new Response("Forbidden", { status: 403 });

  const reply = (joined: Result) => {
    if (request.headers.get("accept")?.includes("application/json")) {
      return Response.json({ joined }, { status: HTTP_STATUS[joined] });
    }
    // Back to the page the form is on. Path only, so this can't redirect to another site.
    const path = hostOf("referer") === host ? new URL(request.headers.get("referer")!).pathname.replace(/^\/+/, "/") : "/";
    return new Response(null, { status: 303, headers: { Location: `${path}?joined=${joined}` } });
  };

  // A body that isn't a form counts as invalid input, not a server error.
  const form = await request.formData().catch(() => null);
  // The hidden "website" field is a spam trap: only bots fill it. Look successful, store nothing.
  if (String(form?.get("website") ?? "") !== "") return reply("1");
  const email = String(form?.get("email") ?? "").trim().toLowerCase();
  if (email.length > 254 || !EMAIL.test(email)) return reply("invalid");

  try {
    return reply(await store(email));
  } catch (error) {
    console.error(error);
    return reply("error");
  }
}
