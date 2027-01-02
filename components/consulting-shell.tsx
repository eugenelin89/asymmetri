import type { ReactNode } from "react";
import Link from "next/link";
import { Navigation } from "./site-navigation";
import { consulting, jobs, site, menuGroups, footerGroups, type NavItem } from "@/content/site";
import styles from "@/app/consulting.module.css";

const nav = consulting.navigation;
const destinations = { ...nav, ...consulting.explore, jobs };
type Current = keyof typeof destinations;

export function ConsultingHeader({ current }: { current?: Current }) {
  const path = current && destinations[current].href;
  const link = (item: NavItem, className?: string) =>
    <a key={item.href} href={item.href} className={className}
      aria-current={path === item.href ? "page" : undefined}>{item.label}</a>;
  const menu = (group: typeof menuGroups[keyof typeof menuGroups]) =>
    <details name="main-menu">
      <summary>{group.label}</summary>
      <div>{group.items.map(item => link(item, item === nav.contact ? styles.contactLink : undefined))}</div>
    </details>;
  return <header className={styles.header}>
    <a className={styles.skip} href="#main-content">Skip to content</a>
    <Link prefetch={false} className={styles.wordmark} href="/" aria-label="Asymmetri home">
      <svg viewBox="0 0 96 96" aria-hidden="true"><path d="M10 80 39 17h14L26 68h31l8 12H10Z" fill="currentColor"/><path d="m48 39 10-12 29 53H72L52 45l-4-6Z" fill="currentColor"/></svg>
      asymmetri<span>.co</span>
    </Link>
    <Navigation className={styles.navigation}>
      {link(nav.services)}
      {menu(menuGroups.work)}
      {menu(menuGroups.learn)}
      {link(consulting.projects)}
      {menu(menuGroups.company)}
      {link(nav.contact, styles.contactLink)}
      {link(nav.assessment, styles.navContact)}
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
