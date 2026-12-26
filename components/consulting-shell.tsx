import type { ReactNode } from "react";
import Link from "next/link";
import { consulting, jobs, site, divisions } from "@/content/site";
import styles from "@/app/consulting.module.css";

const nav = consulting.navigation;
type Current = keyof typeof nav | keyof typeof consulting.explore | "jobs";

export function ConsultingHeader({ current }: { current?: Current }) {
  return <header className={styles.header}>
    <a className={styles.skip} href="#main-content">Skip to content</a>
    <Link prefetch={false} className={styles.wordmark} href="/" aria-label="Asymmetri home">
      <svg viewBox="0 0 96 96" aria-hidden="true"><path d="M10 80 39 17h14L26 68h31l8 12H10Z" fill="currentColor"/><path d="m48 39 10-12 29 53H72L52 45l-4-6Z" fill="currentColor"/></svg>
      asymmetri<span>.co</span>
    </Link>
    <nav aria-label="Main navigation">
      {Object.entries(nav).map(([key, item]) =>
        <a key={key} href={item.href} className={key === "assessment" ? styles.navContact : undefined}
          aria-current={current === key ? "page" : undefined}>{item.label}</a>
      )}
    </nav>
  </header>;
}

export function ConsultingFooter() {
  return <footer className={styles.footer}>
    <Link prefetch={false} className={styles.footerBrand} href="/">asymmetri.co</Link>
    <p>Metro Vancouver, BC</p>
    <div>
      {Object.values(consulting.explore).map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
      <a href="/motion">Motion</a>
      <a href={divisions.sports.path}>Sports</a>
      <a href={divisions.labs.path}>Labs</a>
      <a href={jobs.href}>{jobs.label}</a>
      <a href={`mailto:${site.company.contactEmail}`}>{site.company.contactEmail}</a>
    </div>
  </footer>;
}

export function ConsultingPage({ current, children }: { current: Current; children: ReactNode }) {
  return <div lang="en-CA" className={styles.page}>
    <ConsultingHeader current={current} />
    <main id="main-content" tabIndex={-1} className={styles.inner}>{children}</main>
    <ConsultingFooter />
  </div>;
}

export function ContactActions() {
  return <div className={styles.actions}>
    <a className={styles.button} href={nav.assessment.href}>Take the free AI assessment</a>
    <a className={styles.textLink} href={nav.contact.href}>Request a free consultation <span aria-hidden="true">→</span></a>
  </div>;
}
