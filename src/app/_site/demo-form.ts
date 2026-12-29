/**
 * The forms on this site's previews and templates post here. Nothing is read or stored:
 * a form goes back to its page with `?joined=demo`, a fetch gets JSON.
 */
export function demoForm(request: Request) {
  if (request.headers.get("accept")?.includes("application/json")) return Response.json({ joined: "demo" });
  const referer = URL.parse(request.headers.get("referer") ?? "");
  const path = referer?.host === new URL(request.url).host ? referer.pathname.replace(/^\/+/, "/") : "/docs";
  return new Response(null, { status: 303, headers: { Location: `${path}?joined=demo` } });
}
