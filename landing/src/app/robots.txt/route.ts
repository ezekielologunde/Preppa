import { robotsTxt, siteForHost } from "@/lib/crawl";

// Reads the Host header, so it is dynamic per request. One deployment answers for
// preppa.live and help.preppa.live; anything else (previews, localhost) is disallowed.
export const dynamic = "force-dynamic";

export function GET(req: Request) {
  const body = robotsTxt(siteForHost(req.headers.get("host")));
  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=0, s-maxage=600", vary: "Host" },
  });
}
