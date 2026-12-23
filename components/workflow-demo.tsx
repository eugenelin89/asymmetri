"use client";

import { useState } from "react";
import { workflows } from "@/content/workflows";
import s from "@/app/consulting.module.css";

export function WorkflowDemo() {
  const [scenario, setScenario] = useState(0);
  const [step, setStep] = useState(0);
  const example = workflows[scenario];
  const [, heading, detail] = example.steps[step];

  return <>
    <div className={s.sectors} role="group" aria-label="Choose a fictional business">
      {workflows.map((item, i) =>
        <button key={item.sector} aria-pressed={i === scenario} onClick={() => { setScenario(i); setStep(0); }}>
          {item.sector}
        </button>
      )}
    </div>
    <div className={s.demo}>
      <div>
        <h3>Today</h3>
        <p>{example.before}</p>
        <h3>Incoming request</h3>
        <blockquote lang={scenario === 2 ? "es" : "en"}>“{example.message}”</blockquote>
      </div>
      <div>
        <h3>Proposed workflow</h3>
        <ol>{example.steps.map(([name], i) =>
          <li key={name}><button onClick={() => setStep(i)} aria-current={i === step ? "step" : undefined}>
            <span>0{i + 1}</span>{name}
          </button></li>
        )}</ol>
        <div className={s.output} aria-live="polite" aria-atomic="true">
          <h4>{heading}</h4><p>{detail}</p>
        </div>
        <button className={s.textLink} onClick={() => setStep((step + 1) % example.steps.length)}>
          {step + 1 === example.steps.length ? "Start again ↺" : "Next step →"}
        </button>
      </div>
    </div>
  </>;
}
