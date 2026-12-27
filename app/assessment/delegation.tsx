"use client";

import { useState } from "react";
import { questions } from "@/content/assessment";
import { roleCard, toggleTask, type Task } from "@/lib/assessment";
import s from "../consulting.module.css";
import a from "./assessment.module.css";

const choices = questions.find(question => question.key === "tasks")!.choices;
const responsibilities = (Object.keys(choices) as (keyof typeof choices)[]).filter(key => key !== "none");

export function Delegation({ start }: { start: (task?: Task) => void }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [first, prioritize] = useState<Task>();
  const card = first && roleCard(first);

  function toggle(task: Task) {
    const next = toggleTask(tasks, task);
    setTasks(next);
    if (!first || !next.includes(first)) prioritize(next[0]);
  }

  return <section id="design-your-team" className={a.design} aria-labelledby="design-title">
    <div>
      <p className={s.eyebrow}>Design your AI team · Optional</p>
      <h2 id="design-title">If you could hire three additional employees tomorrow, <em>what would you ask them to do?</em></h2>
      <p>Pick up to three responsibilities. Start with one you could check yourself. Your choices stay in this page’s memory.</p>
      <button className={s.textLink} onClick={() => start()}>Skip to the eight questions ↓</button>
    </div>
    <fieldset>
      <legend>What would you hand over?</legend>
      <div className={a.options}>{responsibilities.map(task =>
        <label key={task}><input type="checkbox" checked={tasks.includes(task)}
          disabled={tasks.length >= 3 && !tasks.includes(task)}
          onChange={() => toggle(task)} />{choices[task]}</label>)}</div>
      <p role="status">{tasks.length} of 3 selected. {tasks.length === 3 && "Remove one to change your choices."}</p>
    </fieldset>
    {card && <div className={a.preview}>
      <fieldset>
        <legend>Which comes first?</legend>
        <div className={a.options}>
          {tasks.map(task => <label key={task}>
            <input type="radio" name="priority" checked={first === task} onChange={() => prioritize(task)} />{choices[task]}
          </label>)}
        </div>
        <button className={s.textLink} onClick={() => { setTasks([]); prioritize(undefined); }}>Clear choices</button>
      </fieldset>
      <div aria-live="polite" aria-atomic="true">
        <p className={s.eyebrow}>Preliminary role</p>
        <h3>{card.title}</h3>
        <dl>
          <dt>Input</dt><dd>{card.input}</dd>
          <dt>Expected output</dt><dd>{card.action}</dd>
          <dt>Human check</dt><dd>{card.approval}</dd>
          <dt>What to count</dt><dd>{card.measure}</dd>
          <dt>Before delegating</dt><dd>For rare or highly sensitive work, keep it manual. Review the steps with a colleague or try a simple checklist or reminder first.</dd>
        </dl>
        <button className={s.button} onClick={() => start(first)}>Use this task in question 3 ↓</button>
        <p>You can change it during the eight questions.</p>
      </div>
    </div>}
  </section>;
}
