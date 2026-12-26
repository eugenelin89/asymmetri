"use client";

import { useState } from "react";
import { CopyButton } from "@/components/copy-button";
import s from "../consulting.module.css";

export function Inquiry({ email, topics }: { email: string; topics: readonly string[] }) {
  const [topic, setTopic] = useState(topics[0]);
  const [problem, setProblem] = useState("");
  const [today, setToday] = useState("");
  const subject = "Free 30-minute consultation · " + topic;
  const body = [
    "Hello Eugene,",
    "Could we arrange a free 30-minute conversation about " + topic.toLowerCase() + "?",
    problem.trim() && "The problem I’d like to discuss is " + problem.trim(),
    today.trim() && "Today we " + today.trim(),
    "Please let me know what times might work.",
  ].filter(Boolean).join("\r\n\r\n");

  return <fieldset className={s.inquiry}>
    <legend>Prepare your email</legend>
    <p>Use a fictional example. Leave out names, customer details, passwords and confidential information.</p>
    <label>Topic<select value={topic} onChange={e => setTopic(e.target.value)}>
      {topics.map(title => <option key={title}>{title}</option>)}
    </select></label>
    <label>Which step gets missed or takes too long? (optional)
      <textarea rows={2} maxLength={180} value={problem} onChange={e => setProblem(e.target.value)} placeholder="following up on quotes" />
    </label>
    <label>How do you handle it today? (optional)
      <textarea rows={2} maxLength={180} value={today} onChange={e => setToday(e.target.value)} placeholder="check a shared spreadsheet each Friday" />
    </label>
    <p>This page only prepares a draft. Review and send it in your email app. An appointment is confirmed only after we agree on a time.</p>
    <div className={s.actions}>
      <a className={s.button} href={`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.toWellFormed())}`}>Open email draft ↗</a>
      <CopyButton key={subject + body} label="Copy inquiry" text={`To: ${email}\nSubject: ${subject}\n\n${body}`} />
    </div>
  </fieldset>;
}
