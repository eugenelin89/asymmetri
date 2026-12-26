import Link from "next/link";
import { ConsultingPage, ContactActions } from "@/components/consulting-shell";
import { reviewArticles } from "@/content/insights";
import { pageMetadata } from "@/lib/metadata";
import { readingTime } from "@/lib/insights";
import { Filter } from "./filter";
import s from "../consulting.module.css";

const meta = pageMetadata({
  title: "Insights on AI and automation for small businesses | Asymmetri",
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
    label: (item.status === "draft" ? "Local draft" : item.published) + " · " + readingTime(item) + " min",
  }));
  return <ConsultingPage current="insights">
    <div className={s.intro}>
      <p className={s.eyebrow}>Insights</p>
      <h1>Notes from <em>the work.</em></h1>
      <p>How to choose a tool, test it on a difficult case and keep it useful after launch.</p>
      <div className={s.actions}>
        <a className={s.textLink} href="/rss.xml">RSS feed ↗</a>
        <Link prefetch={false} className={s.textLink} href="/resources">Resources →</Link>
        <a className={s.textLink} href="/faq">Common questions →</a>
      </div>
    </div>
    <Filter entries={entries} />
    <ContactActions />
  </ConsultingPage>;
}
