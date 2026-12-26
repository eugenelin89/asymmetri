import { publishedOnly, type Article } from "@/lib/insights";

// Add approved, dated articles here. Private drafts live outside the checkout.
const catalogue: Article[] = [];
export const published = publishedOnly(catalogue);

export function reviewArticles(): Article[] {
  if (process.env.NODE_ENV !== "development" || !process.env.INSIGHTS_REVIEW) return published;
  const local: Article[] = JSON.parse(process.env.INSIGHTS_REVIEW);
  return [...published, ...local.filter(item => item.status === "draft" &&
    !published.some(post => post.slug === item.slug))];
}
