import { published } from "@/content/insights";
import { site } from "@/content/site";
import { rss } from "@/lib/insights";

export const dynamic = "force-static";

export function GET() {
  return new Response(rss(published, site.company.siteUrl), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
