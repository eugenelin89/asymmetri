import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ConsultingPage, ContactActions } from "@/components/consulting-shell";
import { published, reviewArticles } from "@/content/insights";
import { capabilities, consulting, site } from "@/content/site";
import { readingTime } from "@/lib/insights";
import { pageMetadata } from "@/lib/metadata";
import s from "../../consulting.module.css";
import a from "./article.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return published.map(({ slug }) => ({ slug }));
}

function lookup(slug: string) {
  const article = reviewArticles().find(item => item.slug === slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = lookup((await params).slug);
  const base = pageMetadata({ title: item.title, description: item.description },
    `/insights/${item.slug}`, "/images/consulting-social.png");
  if (item.status === "draft") return { ...base, robots: { index: false, follow: false } };
  return {
    ...base,
    openGraph: { ...base.openGraph, type: "article", publishedTime: item.published,
      modifiedTime: item.updated, authors: [item.author], section: item.category, tags: item.tags },
  };
}

export default async function ArticlePage({ params }: Props) {
  const item = lookup((await params).slug);
  const related = reviewArticles().filter(post => item.related.includes(post.slug) &&
    (item.status === "draft" || post.status === "published"));
  const schema = item.status === "published" && {
    "@context": "https://schema.org", "@type": "Article", headline: item.title,
    description: item.description, datePublished: item.published, dateModified: item.updated,
    author: { "@type": "Person", name: item.author }, articleSection: item.category,
    url: `${site.company.siteUrl}/insights/${item.slug}`,
  };
  return <ConsultingPage current="insights">
    {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />}
    <article className={a.story}>
      <header className={s.intro}>
        <a className={s.textLink} href={consulting.navigation.insights.href}>← Knowledge Base</a>
        <p className={s.eyebrow}>{item.status === "draft" ? "Local draft · Awaiting approval" : item.published} / {item.category}</p>
        <h1>{item.title}</h1>
        <p>{item.description}</p>
        <p>{item.author} · Updated {item.updated} · {readingTime(item)} min read</p>
      </header>
      <figure>
        <ol>{item.illustration.stages.map(stage => <li key={stage}>{stage}</li>)}</ol>
        <figcaption>{item.illustration.caption}</figcaption>
      </figure>
      <div className={a.body}>
        <nav aria-label="Contents"><strong>In this article</strong>
          {item.sections.map((section, i) => <a key={section.heading} href={`#part-${i + 1}`}>{section.heading}</a>)}
        </nav>
        <div>
          {item.finding && <section>
            <h2>Project One · {item.finding.start} to {item.finding.end}</h2>
            <p>Sample size · {item.finding.sampleSize}</p>
            <p>Manual baseline · {item.finding.baseline}</p>
            <p>Method · {item.finding.method}</p>
            <p>Result · {item.finding.result}</p>
            <p>Limitations · {item.finding.limitations}</p>
          </section>}
          {item.sections.map((section, i) => <section key={section.heading} id={`part-${i + 1}`}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map(text => <p key={text}>{text}</p>)}
          </section>)}
          {item.sources.length > 0 && <><h2>References</h2>
            {item.sources.map(ref => <a key={ref.url} href={ref.url}>{ref.title} ↗</a>)}</>}
          <p>{item.tags.join(" / ")}</p>
          <h2>Explore further</h2>
          {related.map(post => <a key={post.slug} href={`/insights/${post.slug}`}>{post.title} →</a>)}
          {capabilities.map(group => group.services.filter(service => item.services.includes(service.id))
            .map(service => <a key={service.id} href={`/services#${service.id}`}>{service.title} →</a>))}
          <ContactActions />
        </div>
      </div>
    </article>
  </ConsultingPage>;
}
