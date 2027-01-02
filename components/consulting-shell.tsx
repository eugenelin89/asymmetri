import type { ReactNode } from "react";
import Link from "next/link";
import { Navigation } from "./site-navigation";
import { consulting, jobs, site, consultingLinks, footerGroups } from "@/content/site";
import styles from "@/app/consulting.module.css";

const nav = consulting.navigation;
const destinations = { ...nav, ...consulting.explore, jobs };
type Current = keyof typeof destinations;

export function ConsultingHeader({ current }: { current?: Current }) {
  const path = current && destinations[current].href;
  const links = consultingLinks.map(item =>
    <a key={item.href} href={item.href} className={item.href === nav.contact.href ? styles.navContact : undefined}
      aria-current={path === item.href ? "page" : undefined}>{item.label}</a>
  );
  return <header className={styles.header}>
    <a className={styles.skip} href="#main-content">Skip to content</a>
    <Link prefetch={false} className={styles.wordmark} href="/" aria-label="Asymmetri home">
      <svg viewBox="0 0 96 96" aria-hidden="true"><path d="M10 80 39 17h14L26 68h31l8 12H10Z" fill="currentColor"/><path d="m48 39 10-12 29 53H72L52 45l-4-6Z" fill="currentColor"/></svg>
      asymmetri<span>.co</span>
    </Link>
    <Navigation className={styles.navigation}>
      <div className={styles.desktopLinks}>{links}</div>
      <details className={styles.mobileMenu}>
        <summary>Menu <span aria-hidden="true" /></summary>
        <div>{links}</div>
      </details>
    </Navigation>
  </header>;
}

export function ConsultingFooter() {
  return <footer className={styles.footer}>
    <div>
      <Link prefetch={false} className={styles.footerBrand} href="/">asymmetri.co</Link>
      <p>Metro Vancouver, BC</p>
      <a href={`mailto:${site.company.contactEmail}`}>{site.company.contactEmail}</a>
    </div>
    {footerGroups.map(group => <nav key={group.label} aria-label={group.label}>
      <p className={styles.eyebrow}>{group.label}</p>
      {group.items.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
    </nav>)}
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
