"use client";

import Link from "next/link";
import { useState } from "react";
import { categories, type Article } from "@/lib/insights";
import s from "../consulting.module.css";

type Listing = Pick<Article, "title" | "description" | "slug" | "category"> & { label: string };

export function Filter({ entries }: { entries: Listing[] }) {
  const [category, setCategory] = useState("");
  const matches = entries.filter(item => !category || item.category === category);
  return <section className={s.detail}>
    <div className={s.inquiry}>
      <h2>Browse articles</h2>
      <label>Category<select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">All categories</option>
        {categories.filter(name => entries.some(entry => entry.category === name)).map(name => <option key={name}>{name}</option>)}
      </select></label>
    </div>
    <div aria-live="polite">
      {matches.map(item => <a className={s.sample} key={item.slug} href={`/insights/${item.slug}`}>
        <p className={s.eyebrow}>{item.category} · {item.label}</p>
        <h3>{item.title} →</h3><p>{item.description}</p>
      </a>)}
      {!matches.length && <p>No articles published {category && "in this category "}yet. Explore the <Link prefetch={false} href="/resources">free checklists and sample report</Link> or see <a href="/how-we-use-ai">how we use AI</a>.</p>}
    </div>
  </section>;
}
