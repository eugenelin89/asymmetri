import Link from "next/link";
import { ConsultingPage, ContactActions } from "@/components/consulting-shell";
import { reviewArticles } from "@/content/insights";
import { pageMetadata } from "@/lib/metadata";
import { articleText, readingTime } from "@/lib/insights";
import { Filter } from "./filter";
import s from "../consulting.module.css";

const meta = pageMetadata({
  title: "Knowledge Base for small businesses | Asymmetri",
  description: "Practical writing on choosing, building and maintaining small-business technology from Metro Vancouver consultant Eugene Lin.",
}, "/insights", "/images/consulting-social.png");

export const metadata = {
  ...meta,
  alternates: { ...meta.alternates, types: { "application/rss+xml": "/rss.xml" } },
  ...(reviewArticles().some(post => post.status === "draft") && { robots: { index: false, follow: false } }),
};

export default function Insights() {
  const entries = reviewArticles().map(item => ({
    title: item.title, description: item.description, slug: item.slug, category: item.category,
    searchText: [item.title, item.description, item.category, ...item.tags, articleText(item)].join(" ").toLowerCase(),
    label: (item.seriesLabel ? item.seriesLabel + " · " : "") + (item.status === "draft" ? "Local draft" : item.published) + " · " + readingTime(item) + " min",
  }));
  return <ConsultingPage current="insights">
    <div className={s.intro}>
      <h1>Knowledge <em>Base</em></h1>
      <p>Field notes from building an AI team and practical guides to running small-business technology.</p>
    </div>
    <Filter entries={entries} />
    <div className={s.actions}>
      <a className={s.textLink} href="/rss.xml">RSS feed ↗</a>
      <Link prefetch={false} className={s.textLink} href="/resources">Downloads →</Link>
      <a className={s.textLink} href="/faq">Common questions →</a>
    </div>
    <ContactActions />
  </ConsultingPage>;
}
