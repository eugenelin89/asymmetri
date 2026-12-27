"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { frequency, questions } from "@/content/assessment";
import { recommend, type Answers, type Frequencies } from "@/lib/assessment";
import { Delegation } from "./delegation";
import { CopyButton } from "@/components/copy-button";
import s from "../consulting.module.css";
import a from "./assessment.module.css";

const empty: Answers = {
  industry: [], size: [], tasks: [], tools: [], hours: [], adoption: [], goal: [], review: [],
};
type Contact = { email: string; draft: string };

function label(key: keyof Answers, value: string) {
  const choices: Record<string, string> = questions.find(q => q.key === key)!.choices;
  return choices[value];
}

function Report({ answers, rates, email, draft, edit, restart }: Contact & {
  answers: Answers; rates: Frequencies; edit: () => void; restart: () => void;
}) {
  const result = recommend(answers, rates);
  const tasks = answers.tasks.map(task => task === "none" ? label("tasks", task) :
    `${label("tasks", task)} (${frequency[rates[task] ?? "weekly"].toLowerCase()})`).join(", ");
  const needs = [
    [label("industry", answers.industry[0]), answers.size[0] === "solo" ? "Just me" : label("size", answers.size[0]) + " people", label("hours", answers.hours[0]) + " per week"].join(" · "),
    tasks, "Main goal · " + label("goal", answers.goal[0]),
    "Tools · " + answers.tools.map(tool => label("tools", tool)).join(", "),
    "Current AI use · " + label("adoption", answers.adoption[0]),
    "Review · " + label("review", answers.review[0]),
  ];
  const reason = (item: typeof result.opportunities[number]) =>
    item.reason + (item.tool ? " Start with your " + label("tools", item.tool).replace(/^./, letter => letter.toLowerCase()) + "." : "");
  const summary = [
    "Asymmetri · Preliminary, illustrative assessment",
    ...needs, result.guardrail,
    ...result.opportunities.map((item, i) => `${i + 1}. ${item.title} (${item.complexity.toLowerCase()} complexity). ${item.action} ${reason(item)} ${item.approval}`),
    result.pilot, result.next,
  ].join("\n\n");

  return <div className={a.report}>
    <p className={s.eyebrow}>Asymmetri · Preliminary, illustrative report</p>
    <h1 id="report-title">{result.minimal ? "Keep it simple." : "Your first opportunities."}</h1>
    <p>A professional assessment requires a review of the actual workflow. This shortlist is a starting point.</p>
    <section className={a.needs}>
      <h2>Your business</h2>
      {needs.map(line => <p key={line}>{line}</p>)}
    </section>
    <p className={a.guard}>{result.guardrail}</p>
    <h2>{result.minimal ? "Low-cost steps in priority order" : "Opportunities in priority order"}</h2>
    {result.opportunities.map((item, i) => <article key={item.title}>
      <p className={s.eyebrow}>Priority {i + 1} · {item.complexity} complexity</p>
      <h3>{item.title}</h3>
      <p>{item.action}</p>
      <p><strong>Why this fits</strong> · {reason(item)}</p>
      <p><strong>Approval</strong> · {item.approval}</p>
    </article>)}
    <section className={a.pilot}>
      <h2>Suggested first pilot</h2><p>{result.pilot}</p>
      <h3>Next steps</h3><p>{result.next}</p>
    </section>
    <div className={a.controls}>
      <details>
        <summary>How did you rank these ideas?</summary>
        <p>Selected tasks start at 10 points, plus 0, 2 or 4 for frequency and 1 to 3 for weekly hours. Related steps start at 4. A matching goal adds 4, a relevant tool adds 2 and an industry match adds 1. Work that could expose more data loses 3 when extra review is needed. Ties follow the order of the task list.</p>
        <p>Very little repetition or less than two hours a week overrides the ranking with three simpler checks. Complexity reflects tool fit and review needs. Team size and AI experience guide the pilot and review.</p>
      </details>
      <div className={s.actions}>
        <button className={s.button} onClick={() => window.print()}>Print or save as PDF</button>
        <CopyButton label="Copy summary" text={summary} />
        <button className={s.textLink} onClick={edit}>Back to answers</button>
        <button className={s.textLink} onClick={restart}>Restart assessment</button>
      </div>
      <p>Printing and copying include the answers above. Check for sensitive details before sharing.</p>
      <h2>Discuss your results with Eugene</h2>
      <p>Request a consultation at {email}. The link opens a draft without your answers. Nothing is sent until you send the email yourself.</p>
      <a className={s.button} href={draft}>Request a consultation ↗</a>
    </div>
  </div>;
}

export function Assessment({ email, draft }: Contact) {
  const [answers, setAnswers] = useState<Answers>(empty);
  const [rates, setRates] = useState<Frequencies>({});
  const [step, setStep] = useState(0);
  const container = useRef<HTMLDivElement>(null);
  const question = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);
  const q = questions[step];

  function go(index: number) {
    moveFocus.current = true;
    setStep(index);
  }
  useEffect(() => {
    if (moveFocus.current) {
      moveFocus.current = false;
      container.current?.focus({ preventScroll: true });
      (question.current ?? container.current)?.scrollIntoView({ behavior: "instant", block: "start" });
    }
  }, [step]);

  function choose(value: string) {
    const current: string[] = answers[q.key];
    let next = [value];
    if (q.multi && current.includes(value)) next = current.filter(v => v !== value);
    else if (q.multi && value !== "none") next = [...current.filter(v => v !== "none"), value];
    setAnswers({ ...answers, [q.key]: next });
    if (q.key === "tasks") {
      setRates(Object.fromEntries(Object.entries(rates).filter(([key]) => next.includes(key))));
    }
  }

  return <>
    {step === 0 && <Delegation start={task => {
      if (task) {
        setAnswers({ ...answers, tasks: [task] });
        setRates({});
      }
      question.current?.focus({ preventScroll: true });
      question.current?.scrollIntoView({ block: "start" });
    }} />}
    <div ref={container} className={a.container} tabIndex={-1} aria-labelledby={q ? "question" : "report-title"}>
    {q ? <div className={a.survey}>
      <div>
        <p className={s.eyebrow}>Free online self-assessment</p>
        <h1>Find your AI <em>opportunities.</em></h1>
        <p>Answer eight questions for a shortlist of practical changes and a first trial. No contact information required.</p>
        <p>Already have a project in mind? <Link prefetch={false} href="/readiness">Check your readiness</Link>.</p>
        <p className={a.privacy}>Answers stay in this page’s memory. We don’t save or send them. Restart or reload to clear them.</p>
      </div>
      <div key={q.key} ref={question} tabIndex={-1} className={a.form}>
        <p className={s.eyebrow}>Question {step + 1} of {questions.length}</p>
        <progress value={step + 1} max={questions.length} aria-label="Assessment progress" />
        <fieldset aria-describedby="hint">
          <legend id="question">{q.title}</legend>
          <p id="hint">{q.hint}</p>
          <div className={a.options}>
            {Object.entries(q.choices).map(([value, title]) => <label key={value}>
              <input type={q.multi ? "checkbox" : "radio"} name={q.key} value={value}
                checked={(answers[q.key] as string[]).includes(value)} onChange={() => choose(value)} />
              {title}
            </label>)}
          </div>
        </fieldset>
        {q.key === "hours" && !answers.tasks.includes("none") && <fieldset className={a.rates}>
          <legend>How often do you do each task?</legend>
          {answers.tasks.map(task => task !== "none" && <label key={task}>
            {label("tasks", task)}
            <select value={rates[task] ?? "weekly"} onChange={e => setRates({ ...rates, [task]: e.target.value })}>
              {Object.entries(frequency).map(([key, title]) => <option key={key} value={key}>{title}</option>)}
            </select>
          </label>)}
        </fieldset>}
        <div className={s.actions}>
          {step > 0 && <button className={s.textLink} onClick={() => go(step - 1)}>← Back</button>}
          <button disabled={!answers[q.key].length} className={s.button} onClick={() => go(step + 1)}>
            {step + 1 === questions.length ? "See my results" : "Continue"} →
          </button>
        </div>
      </div>
    </div> : <Report answers={answers} rates={rates} draft={draft} email={email}
      edit={() => go(step - 1)} restart={() => { setAnswers(empty); setRates({}); go(0); }} />}
    </div>
  </>;
}
