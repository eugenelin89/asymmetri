"use client";

import Link from "next/link";
import { useState } from "react";
import { categories, type Article } from "@/lib/insights";
import s from "../consulting.module.css";

type Listing = Pick<Article, "title" | "description" | "slug" | "category"> & {
  label: string;
  searchText: string;
};

export function Filter({ entries }: { entries: Listing[] }) {
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");
  const terms = query.toLowerCase().trim().split(/\s+/);
  const matches = entries.filter(item => (!category || item.category === category) &&
    terms.every(term => item.searchText.includes(term)));
  const topics = categories.filter(name => entries.some(entry => entry.category === name));

  return <section className={s.articleList} aria-label="Browse articles">
    <div className={s.inquiry}>
      <input type="search" aria-label="Search articles" placeholder="Search articles and tags"
        value={query} onChange={event => setQuery(event.target.value)} />
      <div className={s.sectors} role="group" aria-label="Filter by topic">
        {["", ...topics].map(name => <button key={name} type="button"
          aria-pressed={category === name} onClick={() => setCategory(name)}>{name || "All"}</button>)}
      </div>
    </div>
    <p role="status">{matches.length} {matches.length === 1 ? "article" : "articles"}</p>
    {matches.map(item => <a className={s.articleRow} key={item.slug} href={`/insights/${item.slug}`}>
      <div>
        <p className={s.eyebrow}>{item.category}</p>
        <p>{item.label}</p>
      </div>
      <div>
        <h2>{item.title} <span aria-hidden="true">→</span></h2>
        <p>{item.description}</p>
      </div>
    </a>)}
    {!matches.length && (entries.length ?
      <button className={s.button} onClick={() => { setQuery(""); setCategory(""); }}>Clear search and filters</button> :
      <p>Explore the <Link prefetch={false} href="/resources">free checklists and sample report</Link>.</p>)}
  </section>;
}
