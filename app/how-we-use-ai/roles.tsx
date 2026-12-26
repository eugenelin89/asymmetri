"use client";

import { useState } from "react";
import { roles } from "@/content/practice";
import s from "../consulting.module.css";
import r from "./roles.module.css";

export function Roles({ founder }: { founder: string }) {
  const [active, setActive] = useState(0);
  const role = roles[active];
  return <div className={s.detail}>
    <figure className={r.map}>
      <figcaption>{founder} <span>sets the goal</span></figcaption>
      <svg viewBox="0 0 300 42" aria-hidden="true">
        <path d="M150 0V42M50 42V22H250V42" />
        <circle cx="150" cy="22" r="5" />
      </svg>
      <fieldset>
        <legend className="sr-only">Select an AI-assisted role</legend>
        {roles.map((item, i) => <label key={item.title}>
          <input type="radio" name="role" onChange={() => setActive(i)} checked={active === i} />
          {item.title}
        </label>)}
      </fieldset>
      <svg viewBox="0 0 300 42" aria-hidden="true">
        <path d="M50 0V20H250V0M150 0V42M145 36L150 41L155 36" />
      </svg>
      <p>Shared notes <span>→</span> Human approval</p>
    </figure>
    <div aria-live="polite" aria-atomic="true">
      <p className={s.eyebrow}>Role 0{active + 1} / 09 · Founder workflow</p>
      <h2>AI {role.title}</h2>
      <p>{role.work}</p>
      <dl className={r.notes}>
        <dt>What I share</dt><dd>{role.input}</dd>
        <dt>Illustrative task</dt><dd>{role.example}</dd>
        <dt>Where it can go wrong</dt><dd>{role.risk}</dd>
        <dt>My decision</dt><dd>{role.approval}</dd>
        <dt>Small-business use</dt><dd>{role.benefit}</dd>
      </dl>
    </div>
  </div>;
}
