import { siteForHost, sitemapXml } from "@/lib/crawl";

export const dynamic = "force-dynamic";

export function GET(req: Request) {
  const body = sitemapXml(siteForHost(req.headers.get("host")));
  if (body === null) return new Response("Not found", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  return new Response(body, {
    headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=0, s-maxage=600", vary: "Host" },
  });
}
