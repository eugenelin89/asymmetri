import type { MetadataRoute } from "next";
import { published } from "@/content/insights";
import resources from "@/content/resources.json";
import { stanford } from "@/content/stanford";
import { botsquadStructure, consulting, jobs, gisApps, motion, site, tutorial, vancouver, surrey, richmond, ubc, cwru } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.company.siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.company.siteUrl}${motion.path}`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...published.map(post => ({
      url: `${site.company.siteUrl}/insights/${post.slug}`,
      lastModified: post.updated,
    })),
    ...[...Object.values(consulting.navigation).map(item => item.href),
      ...Object.values(consulting.explore).map(item => item.href),
      ...resources.map(item => `/resources/${item.slug}`),
      jobs.href, "/sports", "/labs", gisApps.path, vancouver.path, surrey.path, richmond.path, ubc.path, stanford.path, cwru.path, "/botsquad", botsquadStructure.research.href].map((path) => ({
      url: `${site.company.siteUrl}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${site.company.siteUrl}/labs/campus-privacy`,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    ...site.footerNavigation.map((item) => ({
      url:
        item.href === tutorial.path
          ? tutorial.canonical
          : `${site.company.siteUrl}${item.href}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
