import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const post = (fields: Record<string, string>, headers: Record<string, string> = {}) =>
  POST(
    new Request("https://app.test/api/waitlist", {
      method: "POST",
      headers: { host: "app.test", referer: "https://app.test/launch?x=1", ...headers },
      body: new URLSearchParams(fields),
    }),
  );
const location = async (res: Promise<Response>) => (await res).headers.get("location");
const json = { accept: "application/json" };

beforeEach(() => {
  vi.stubEnv("RESEND_API_KEY", "key");
  vi.stubEnv("RESEND_SEGMENT_ID", "seg");
  vi.stubGlobal("fetch", vi.fn(async () => new Response("{}")));
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("waitlist-api route", () => {
  it("stores the email and sends a form post back to its own page", async () => {
    const res = await post({ email: " Sam@Example.com " });
    expect(res.status).toBe(303);
    expect(res.headers.get("location")).toBe("/launch?joined=1");
    expect(JSON.parse(vi.mocked(fetch).mock.calls[0][1]!.body as string)).toEqual({ email: "sam@example.com", segments: [{ id: "seg" }] });
  });
  it("answers a fetch with JSON and a status code", async () => {
    expect((await post({ email: "sam@example.com" }, json)).status).toBe(200);
    const bad = await post({ email: "nope" }, json);
    expect(bad.status).toBe(400);
    expect(await bad.json()).toEqual({ joined: "invalid" });
  });
  it("adds an existing contact to the segment", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(new Response("", { status: 409 }));
    expect(await location(post({ email: "sam@example.com" }))).toBe("/launch?joined=1");
    expect(vi.mocked(fetch).mock.calls[1][0]).toBe("https://api.resend.com/contacts/sam%40example.com/segments/seg");
  });
  it("reports a failed save, and never claims success without a mail service in production", async () => {
    vi.mocked(fetch).mockRejectedValueOnce(new Error("down"));
    expect((await post({ email: "sam@example.com" }, json)).status).toBe(502);
    vi.stubEnv("RESEND_API_KEY", "");
    expect(await location(post({ email: "sam@example.com" }))).toBe("/launch?joined=demo");
    vi.stubEnv("NODE_ENV", "production");
    expect(await location(post({ email: "sam@example.com" }))).toBe("/launch?joined=error");
  });
  it("drops spam-trap hits quietly", async () => {
    expect(await location(post({ email: "bot@example.com", website: "x" }))).toBe("/launch?joined=1");
    expect(fetch).not.toHaveBeenCalled();
  });
  it("refuses other sites and never redirects off site", async () => {
    expect((await post({ email: "sam@example.com" }, { origin: "https://evil.test" })).status).toBe(403);
    expect((await post({ email: "sam@example.com" }, { origin: "null" })).status).toBe(403);
    expect(await location(post({ email: "nope" }, { referer: "https://evil.test/x" }))).toBe("/?joined=invalid");
    expect(await location(post({ email: "nope" }, { referer: "https://app.test//evil.test" }))).toBe("/evil.test?joined=invalid");
  });
  it("works behind a proxy that forwards the public host", async () => {
    const res = await post({ email: "sam@example.com" }, { host: "10.0.0.1:3000", "x-forwarded-host": "app.test", origin: "https://app.test" });
    expect(res.status).toBe(303);
  });
});
