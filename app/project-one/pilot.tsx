"use client";

import { useReducer, useState } from "react";
import { pilot } from "@/content/project-one";
import { checkBackup, examples, initialRun, updateRun } from "@/lib/backup-example";
import s from "../consulting.module.css";
import p from "./project.module.css";

export function Pilot({ founder }: { founder: string }) {
  const [selected, select] = useState<typeof pilot[number]["id"]>(pilot[0].id);
  const role = pilot.find(item => item.id === selected)!;
  return <section aria-labelledby="pilot-title" className={p.pilot}>
    <h2 id="pilot-title">Proposed pilot</h2>
    <p>Choose a role to inspect its instructions. Every recommendation comes back to me.</p>
    <div className={p.chart}>
      <div className={p.owner}>
        <strong>{founder}</strong> Founder · Final decisions and approvals
      </div>
      <fieldset>
        <legend className="sr-only">Proposed roles reporting to {founder}</legend>
        {pilot.map(item => <label key={item.id}>
          <input name="pilot" type="radio" value={item.id}
            checked={item.id === selected} onChange={() => select(item.id)} />
          <span className={s.number}>{item.id}</span>
          <strong>{item.name}</strong>
        </label>)}
      </fieldset>
    </div>
    <div aria-live="polite" aria-atomic="true" className={p.charter}>
      <div><p className={s.eyebrow}>Role {role.id} · Purpose</p>
        <h3>{role.name}</h3><p>{role.purpose}</p>
        <p><strong>Reviewer</strong> · {founder}</p>
      </div>
      <dl>
        <div><dt>Inputs</dt><dd>{role.input}</dd></div>
        <div><dt>Tools</dt><dd>{role.tools}</dd></div>
        <div><dt>Deliverable</dt><dd>{role.output}</dd></div>
        <div><dt>Off limits</dt><dd>{role.limit}</dd></div>
        <div><dt>Likely mistake</dt><dd>{role.failure}</dd></div>
        <div><dt>When to escalate</dt><dd>{role.escalation}</dd></div>
        <div><dt>How I’ll judge it</dt><dd>{role.measure}</dd></div>
      </dl>
    </div>
  </section>;
}

export function BackupExample() {
  const [run, dispatch] = useReducer(updateRun, initialRun);
  const { report } = examples[run.scenario];
  const result = checkBackup(report);
  return <section className={p.example} id="backup" aria-labelledby="backup-title">
    <p className={s.eyebrow}>Fictional example</p>
    <h2 id="backup-title">Can we restore the files?</h2>
    <p>Try the Systems Administrator’s morning check. This simulation runs in your browser. No system is connected and no action is sent.</p>
    <div className={s.sectors} role="group" aria-label="Sample report">
      {(Object.keys(examples) as (keyof typeof examples)[]).map(key =>
        <button key={key} aria-pressed={run.scenario === key} onClick={() => dispatch(key)}>{examples[key].label}</button>)}
    </div>
    <div className={p.readout} aria-live="polite" aria-atomic="true">
      <div>
        <h3>Input · Overnight report</h3>
        <p>{report ? `Copy job · ${report.copy}. Test restore · ${report.restore}.` : "No report received by 08:00."}</p>
        <h3>Checks</h3>
        <p>Is the report present? Did the copy finish successfully? Did the test restore pass?</p>
        <strong>{result.status}</strong>
      </div>
      <div><h3>Proposed assistant summary</h3><p>{result.summary}</p>
        <h3>Eugene’s decision</h3><p>{result.decision}</p>
        {run.revealed && <><h3>Next check · Simulation only</h3><p>{result.next}</p></>}
      </div>
    </div>
    <div className={s.actions}>
      <button className={s.button} aria-expanded={run.revealed} disabled={run.revealed}
        onClick={() => dispatch("reveal")}>Reveal next check</button>
      <button className={s.textLink} onClick={() => dispatch("reset")}>Reset</button>
    </div>
  </section>;
}
