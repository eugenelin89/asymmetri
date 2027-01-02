"use client";

import { useState } from "react";
import type { NavItem } from "@/content/site";
import styles from "../consulting.module.css";

type Collection = {
  title: string;
  description: string;
  pages: readonly {
    title: string;
    href: string;
    description: string;
    links: readonly NavItem[];
  }[];
};

export function Directory({ collections }: { collections: readonly Collection[] }) {
  const [query, setQuery] = useState("");
  const terms = query.trim().toLowerCase().split(/\s+/);
  const groups = collections.map((group, index) => ({
    ...group, index,
    pages: group.pages.filter(page => {
      const text = [group.title, page.title, page.description, page.href,
        ...page.links.map(link => link.label)].join(" ").toLowerCase();
      return terms.every(term => text.includes(term));
    }),
  })).filter(group => group.pages.length);
  const count = groups.reduce((total, group) => total + group.pages.length, 0);

  return <>
    <div className={styles.find} role="search" aria-label="Project directory">
      <label htmlFor="find-project">Search the directory</label>
      <input id="find-project" type="search" value={query} onChange={event => setQuery(event.target.value)}
        placeholder="Try Motion, support or a city" />
      <span role="status">{count ? `${count} ${count === 1 ? "entry" : "entries"}` : "No matches. Try a shorter search."}</span>
    </div>
    {count > 0 && <nav className={styles.directoryNav} aria-label="Directory sections">
      {groups.map(group => <a key={group.title} href={`#collection-${group.index}`}>{group.title}</a>)}
    </nav>}
    {groups.map(group => <section className={styles.directoryGroup} id={`collection-${group.index}`}
      key={group.title} aria-labelledby={`heading-${group.index}`}>
      <div>
        <h2 id={`heading-${group.index}`}>{group.title}</h2>
        <p>{group.description}</p>
        <a className={styles.textLink} href="#find-project">Back to search ↑</a>
      </div>
      <div>{group.pages.map(page => <article key={page.href} className={styles.directoryEntry}>
        <h3><a href={page.href}>{page.title}</a></h3>
        {page.description && <p>{page.description}</p>}
        {page.links.length > 0 && <nav aria-label={`${page.title} resources`}>
          {page.links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>}
      </article>)}</div>
    </section>)}
  </>;
}
