import Link from "next/link";
import { ConsultingPage, ContactActions } from "@/components/consulting-shell";
import { questions } from "@/content/faq";
import { published } from "@/content/insights";
import { pageMetadata } from "@/lib/metadata";
import s from "../consulting.module.css";

export const metadata = pageMetadata({
  title: "Small business AI consulting FAQ | Asymmetri",
  description: "Questions about pilot costs, existing software, employee approvals, privacy and technical support for small businesses in Surrey and Metro Vancouver.",
}, "/faq", "/images/consulting-social.png");

export default function FAQ() {
  return <ConsultingPage current="faq">
    <div className={s.intro}>
      <p className={s.eyebrow}>Frequently asked questions</p>
      <h1>Before you <em>commit.</em></h1>
      <p>Compare <a href="/services">services</a>, check your assumptions with the <Link prefetch={false} href="/resources/roi">ROI worksheet</Link> or explore <Link href="/insights">Insights</Link>.</p>
    </div>
    {questions.map(([group, entries]) => <section className={s.detail} key={group}>
      <h2>{group}</h2>
      <div>{entries.map(([question, answer]) => <details key={question} className={s.disclosure}>
        <summary>{question}</summary><p>{answer}</p>
      </details>)}</div>
    </section>)}
    {published.slice(0, 3).map(item => <a className={s.sample} key={item.slug} href={`/insights/${item.slug}`}>{item.title} →</a>)}
    <ContactActions />
  </ConsultingPage>;
}
