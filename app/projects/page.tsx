import { Directory } from "./directory";
import { published } from "@/content/insights";
import resources from "@/content/resources.json";
import type { Viewport } from "next";
import { ConsultingHeader, ConsultingFooter } from "@/components/consulting-shell";
import { consulting, pageDirectory } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import styles from "../consulting.module.css";

export const metadata = pageMetadata(
  { title: `${consulting.projects.label} | Asymmetri`, description: consulting.projects.description },
  consulting.projects.href,
  "/images/consulting-social.png",
);
export const viewport: Viewport = { themeColor: "#f7f8f5", colorScheme: "light" };

export default function ProjectsPage() {
  return <div className={styles.page}>
    <ConsultingHeader current="projects" />
    <main id="main-content" tabIndex={-1} className={styles.directory}>
      <div className={styles.directoryIntro}>
        <p className={styles.eyebrow}>Directory</p>
        <h1>Projects <em>&amp; support.</em></h1>
        <p>Find an app, open a virtual world or look up a support page. You can also search our articles and guides.</p>
      </div>
      <Directory collections={pageDirectory.map(group => ({
        ...group,
        pages: group.pages.map(page => {
          if (page.href === consulting.navigation.insights.href) {
            return { ...page, links: published.map(post => ({ label: post.title, href: `/insights/${post.slug}` })) };
          }
          if (page.href === consulting.explore.resources.href) {
            return { ...page, links: resources.map(guide => ({ label: guide.title, href: `/resources/${guide.slug}` })) };
          }
          return page;
        }),
      }))} />
    </main><ConsultingFooter />
  </div>;
}
