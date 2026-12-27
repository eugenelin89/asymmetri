import { ConsultingPage } from "@/components/consulting-shell";
import { CopyButton } from "@/components/copy-button";
import { consulting, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { Inquiry } from "./inquiry";
import s from "../consulting.module.css";

export const metadata = pageMetadata(consulting.metadata.contact, consulting.navigation.contact.href, "/images/consulting-social.png");
export const viewport = { themeColor: "#f7f8f5", colorScheme: "light" };

export default function Contact() {
  return <ConsultingPage current="contact">
    <div className={s.intro}>
      <p className={s.eyebrow}>{consulting.process[0][0]} · {consulting.founder.location}</p>
      <h1>Tell me where <em>work stalls.</em></h1>
      <p>{consulting.process[0][1]}</p>
      <p>We can talk through one task, what an assistant could prepare and who would catch a mistake. The call is free. A <a href="/services#opportunity-assessment">written workflow assessment</a>, implementation and ongoing support are separate, paid decisions.</p>
    </div>
    <section className={s.detail}>
      <div>
        <h2>Email Eugene</h2>
        <a className={s.address} href={consulting.emailDraft}>{site.company.contactEmail}</a>
        <CopyButton text={site.company.contactEmail} label="Copy email address" />
        <p>Email directly or use the draft builder. Nothing is sent or saved by this website.</p>
        <a className={s.textLink} href={consulting.navigation.assessment.href}>Try the free AI assessment first →</a>
      </div>
      <Inquiry email={site.company.contactEmail} topics={consulting.topics} />
    </section>
  </ConsultingPage>;
}
