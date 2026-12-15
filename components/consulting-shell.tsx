import Link from "next/link";
import { consulting, site } from "@/content/site";
import styles from "@/app/consulting.module.css";

export function ConsultingHeader({ directory = false }: { directory?: boolean }) {
  return <header className={styles.header}>
    <a className={styles.skip} href="#main-content">Skip to content</a>
    <Link prefetch={false} className={styles.wordmark} href="/" aria-label="Asymmetri home">
      <svg viewBox="0 0 96 96" aria-hidden="true"><path d="M10 80 39 17h14L26 68h31l8 12H10Z" fill="currentColor"/><path d="m48 39 10-12 29 53H72L52 45l-4-6Z" fill="currentColor"/></svg>
      asymmetri<span>.co</span>
    </Link>
    <nav aria-label="Main navigation">
      <a href={directory ? "/#services" : "#services"}>What we do</a>
      <a href={consulting.projects.href} aria-current={directory ? "page" : undefined}>{consulting.projects.label}</a>
      <a className={styles.navContact} href={directory ? "/#contact" : "#contact"}>Let’s talk</a>
    </nav>
  </header>;
}

export function ConsultingFooter() {
  return <footer className={styles.footer}>
    <Link prefetch={false} className={styles.footerBrand} href="/">asymmetri.co</Link>
    <p>Better tools. Thoughtful moves.</p>
    <div><a href={consulting.projects.href}>{consulting.projects.label}</a><a href={`mailto:${site.company.contactEmail}`}>{site.company.contactEmail}</a></div>
  </footer>;
}
