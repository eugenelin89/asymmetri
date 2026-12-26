import Link from "next/link";
import { notFound } from "next/navigation";
import { ConsultingPage, ContactActions } from "@/components/consulting-shell";
import resources from "@/content/resources.json";
import { pageMetadata } from "@/lib/metadata";
import s from "../../consulting.module.css";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => resources.map(({ slug }) => ({ slug }));

function lookup(slug: string) {
  return resources.find(item => item.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const { title, description, slug } = lookup((await params).slug);
  return pageMetadata({ title, description }, `/resources/${slug}`, "/images/consulting-social.png");
}

export default async function Guide({ params }: Props) {
  const item = lookup((await params).slug);
  return <ConsultingPage current="resources">
    <div className={s.intro}>
      <Link prefetch={false} className={s.textLink} href="/resources">← All resources</Link>
      <h1>{item.title}</h1><p>{item.description}</p>
      <a className={s.button} download href={`/resources/${item.slug}.pdf`}>Download PDF ↓</a>
    </div>
    <section className={s.detail}>
      <div><h2>{item.type === "report" ? "Recommendation" : "How to use it"}</h2><p>{item.next}</p>
        {item.notes && <p>Use the fields for your own notes. Entries stay on this page and clear on reload. Formulas are for manual calculation.</p>}
      </div>
      <div className={s.inquiry}>{item.rows.map(([label, text]) =>
        item.type === "report" ? <div key={label} className={s.sample}><h3>{label}</h3><p>{text}</p></div> :
          <label key={label} className={s.sample}>
            {item.type === "checklist" && <input type="checkbox" />} {label}
            <span>{text}</span>
            {item.type === "worksheet" && <input type="text" inputMode="decimal" autoComplete="off" />}
          </label>)}
        {item.notes && <label>{item.notes}<textarea rows={3} autoComplete="off" /></label>}
      </div>
    </section>
    <ContactActions />
  </ConsultingPage>;
}
