import { ConsultingPage, ContactActions } from "@/components/consulting-shell";
import resources from "@/content/resources.json";
import { pageMetadata } from "@/lib/metadata";
import s from "../consulting.module.css";

export const metadata = pageMetadata({
  title: "Free AI checklists, ROI worksheet and sample report | Asymmetri",
  description: "Plan a small-business AI pilot with four free web guides and downloadable PDFs. No registration or email required.",
}, "/resources", "/images/consulting-social.png");

export default function Resources() {
  return <ConsultingPage current="resources">
    <div className={s.intro}>
      <p className={s.eyebrow}>Free resources</p>
      <h1>Bring a question. <em>Leave with a plan.</em></h1>
      <p>Read online or download a PDF to use with your team. No sign-up required. For a guided review, try the <a href="/readiness">AI readiness assessment</a>.</p>
    </div>
    {resources.map((item, i) => <section className={s.detail} key={item.slug}>
      <div><p className={s.eyebrow}>Field guide / 0{i + 1}</p><h2>{item.title}</h2></div>
      <div><p>{item.description}</p>
        <div className={s.actions}>
          <a className={s.button} href={`/resources/${item.slug}`}>Read online →</a>
          <a className={s.textLink} download href={`/resources/${item.slug}.pdf`}>Download PDF ↓</a>
        </div>
      </div>
    </section>)}
    <ContactActions />
  </ConsultingPage>;
}
