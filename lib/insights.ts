export const categories = [
  "Asymmetri One", "Practical AI", "Business Automation", "AI Engineering", "AI Operations",
  "Small Business Technology", "AI Experiments", "Founder Notes",
] as const;

export type Finding = {
  status: "draft" | "owner-approved";
  start: string;
  end: string;
  sampleSize: number;
  baseline: string;
  method: string;
  result: string;
  limitations: string;
};

export type ArticleBlock = string
  | { image: string; alt: string; width: number; height: number }
  | { quote: string }
  | { prompt: string }
  | { headers: string[]; rows: string[][] };

export type Article = {
  finding?: Finding;
  slug: string;
  title: string;
  description: string;
  author: string;
  updated: string;
  category: typeof categories[number];
  tags: string[];
  seriesLabel?: string;
  illustration?: { caption: string; stages: string[] };
  sections: { heading: string; paragraphs: ArticleBlock[] }[];
  sources: { title: string; url: string }[];
  related: string[];
  services: string[];
} & ({ status: "draft" } | { status: "published"; published: string });

export function publishedOnly(items: Article[]) {
  return items.filter(item => item.status === "published")
    .filter(({ finding }) => !finding || (
      finding.status === "owner-approved" && Number.isInteger(finding.sampleSize) && finding.sampleSize > 0 &&
      finding.start <= finding.end && [finding.start, finding.end, finding.baseline, finding.method,
        finding.result, finding.limitations].every(value => value?.trim())
    ))
    .sort((a, b) => b.published.localeCompare(a.published));
}

// Restrict manuscript links to local article slugs.
export const articleLink = /\[([^\]\n]+)\]\((\/insights\/[a-z0-9-]+)\)/g;

export function articleText(article: Article) {
  return article.sections.flatMap(({ heading, paragraphs }) => [
    heading, ...paragraphs.map(block => {
      if (typeof block === "string") return block;
      if ("prompt" in block) return block.prompt;
      if ("quote" in block) return block.quote;
      if ("image" in block) return block.alt;
      return [...block.headers, ...block.rows.flat()].join(" ");
    }),
  ]).join(" ").replace(articleLink, "$1").replace(/[*`]/g, "").trim();
}

export function readingTime(article: Article) {
  const words = articleText(article).split(/\s+/);
  return Math.max(1, Math.ceil(words.length / 200));
}

function xml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export function rss(items: Article[], base: string) {
  const entries = publishedOnly(items).map(item => {
    const url = xml(`${base}/insights/${item.slug}`);
    return `<item><title>${xml(item.title)}</title><link>${url}</link><guid>${url}</guid>
      <description>${xml(item.description)}</description><category>${xml(item.category)}</category>
      <pubDate>${new Date(item.published).toUTCString()}</pubDate></item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0"><channel><title>Asymmetri Insights</title><link>${xml(base)}/insights</link>
    <description>Practical AI and engineering for small businesses.</description>
    <language>en-CA</language>${entries.join("\n")}</channel></rss>`;
}
