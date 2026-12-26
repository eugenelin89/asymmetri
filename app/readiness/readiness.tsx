"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CopyButton } from "@/components/copy-button";
import { dimensions, disclaimer, method, responses } from "@/content/readiness";
import { scoreReadiness } from "@/lib/readiness";
import s from "../consulting.module.css";
import a from "../assessment/assessment.module.css";
import r from "./readiness.module.css";

const empty = () => dimensions.map(area => area.questions.map(() => -1));

function Report({ answers, back, restart }: { answers: number[][]; back: () => void; restart: () => void }) {
  const { areas, title, total, pilot } = scoreReadiness(answers);
  const details = areas.map(({ label, points, blocked }, i) => {
    const dimension = dimensions[i];
    const gaps = dimension.questions.filter((_, j) => answers[i][j] < 2);
    const advice = blocked || points < 6 ? dimension.action : gaps.length ?
      "Confirm the remaining details before relying on this strength." : "Keep the evidence current and repeat these checks after changes.";
    return { label, points, name: dimension.name, gaps, advice };
  });
  const summary = [
    "Asymmetri · AI readiness", title, total + "/40", disclaimer,
    ...details.map(area => [area.name, area.points + "/8", area.label, area.advice, ...area.gaps].join("\n")),
    "Suggested first pilot", pilot, method,
  ].join("\n\n");

  return <div className={a.report}>
    <p className={s.eyebrow}>Asymmetri · AI readiness · {total}/40</p>
    <h1>{title}</h1><p>{disclaimer}</p>
    <h2>Strengths and next steps</h2>
    {details.map(area => <article key={area.name}>
      <p className={s.eyebrow}>{area.label} · {area.points}/8</p>
      <h3>{area.name}</h3>
      <progress className={r.bar} value={area.points} max={8} aria-label={area.name} />
      <p>{area.advice}</p>
      {area.gaps.length > 0 && <details className={r.gaps}><summary>Review open questions ({area.gaps.length})</summary>
        <ul className={s.ruled}>{area.gaps.map(q => <li key={q}>{q}</li>)}</ul>
      </details>}
    </article>)}
    <section className={a.pilot}><h2>Suggested first pilot</h2><p>{pilot}</p></section>
    <p>{method}</p>
    <div className={a.controls}>
      <div className={s.actions}>
        <button className={s.button} onClick={() => window.print()}>Print or save as PDF</button>
        <CopyButton label="Copy results" text={summary} />
        <button className={s.textLink} onClick={back}>Back to answers</button>
        <button className={s.textLink} onClick={restart}>Restart</button>
      </div>
      <p>Use the <Link prefetch={false} href="/resources/implementation">implementation checklist</Link> to assign each gap or check the costs in the <Link prefetch={false} href="/resources/roi">ROI worksheet</Link>.</p>
      <a href="/get-in-touch" className={s.textLink}>Request a free 30-minute consultation →</a>
    </div>
  </div>;
}

export function Readiness() {
  const [answers, setAnswers] = useState(empty);
  const [step, setStep] = useState(0);
  const container = useRef<HTMLDivElement>(null);
  const moving = useRef(false);
  function go(next: number) {
    moving.current = true;
    setStep(next);
  }
  function restart() {
    setAnswers(empty());
    go(0);
    if (step === 0) container.current?.focus();
  }
  useEffect(() => {
    if (moving.current) {
      moving.current = false;
      container.current?.focus({ preventScroll: true });
      container.current?.scrollIntoView({ block: "start" });
    }
  }, [step]);

  const area = dimensions[step];
  return <div className={a.container} ref={container} tabIndex={-1} aria-label={area?.name ?? "Readiness report"}>
    {area ? <div className={a.survey}>
      <div>
        <p className={s.eyebrow}>Free AI readiness assessment</p>
        <h1>Is your business <em>ready for AI?</em></h1>
        <p>Think of one workflow for all 20 questions. Answers stay in this page’s memory. Restart or reload to clear them.</p>
        <p className={a.privacy}>{disclaimer}</p>
        <details className={s.disclosure}><summary>How scoring works</summary><p>{method}</p></details>
      </div>
      <div key={step} className={a.form}>
        <p className={s.eyebrow}>Area {step + 1} of 5 · {area.name}</p>
        <progress max={20} value={answers.flat().filter(value => value !== -1).length} aria-label="Questions answered" />
        {area.questions.map((question, i) => <fieldset className={r.question} key={question}>
          <legend>{question}</legend>
          <div className={a.options}>{responses.map((text, value) => <label key={text}>
            <input type="radio" name={`question-${i}`} checked={answers[step][i] === value}
              onChange={() => setAnswers(current => current.with(step, current[step].with(i, value)))} />
            {text}
          </label>)}</div>
        </fieldset>)}
        <div className={s.actions}>
          {step > 0 && <button className={s.textLink} onClick={() => go(step - 1)}>← Back</button>}
          <button className={s.textLink} onClick={restart}>Restart</button>
          <button className={s.button} disabled={answers[step].includes(-1)} onClick={() => go(step + 1)}>
            {step === 4 ? "See my results" : "Continue"} →
          </button>
        </div>
      </div>
    </div> : <Report answers={answers} back={() => go(4)} restart={restart} />}
  </div>;
}
