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
      <div className={styles.directoryIntro}><p className={styles.eyebrow}>The directory</p><h1>Different ideas.<br/><em>Their own space.</em></h1><p>Products, experiments and useful resources. Each page stands on its own. Find what you came for below.</p></div>
      <nav className={styles.directoryNav} aria-label="Directory sections">{pageDirectory.map((group, index) => <a key={group.title} href={`#collection-${index}`}>{group.title}</a>)}</nav>
      {pageDirectory.map((group, index) => <section className={styles.directoryGroup} id={`collection-${index}`} key={group.title} aria-labelledby={`heading-${index}`}>
        <div><h2 id={`heading-${index}`}>{group.title}</h2><p>{group.description}</p></div>
        <div>{group.pages.map(page => <article key={page.href} className={styles.directoryEntry}><h3><a href={page.href}>{page.title}</a></h3>{page.description && <p>{page.description}</p>}{page.links.length > 0 && <nav aria-label={`${page.title} resources`}>{page.links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>}</article>)}</div>
      </section>)}
    </main><ConsultingFooter />
  </div>;
}
