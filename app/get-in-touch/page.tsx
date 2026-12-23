import { ConsultingPage } from "@/components/consulting-shell";
import { CopyButton } from "@/components/copy-button";
import { consulting, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import s from "../consulting.module.css";

export const metadata = pageMetadata(consulting.metadata.contact, consulting.navigation.contact.href, "/images/consulting-social.png");
export const viewport = { themeColor: "#f7f8f5", colorScheme: "light" };

export default function Contact() {
  return <ConsultingPage current="contact">
    <div className={s.intro}>
      <p className={s.eyebrow}>Contact · {consulting.founder.location}</p>
      <h1>Tell me where <em>work stalls.</em></h1>
      <p>I’m {consulting.founder.name}. A short note about a task you did this week is enough to start a conversation.</p>
    </div>
    <section className={s.detail}>
      <div>
        <h2>Email Eugene</h2>
        <a className={s.address} href={consulting.emailDraft}>{site.company.contactEmail}</a>
        <CopyButton text={site.company.contactEmail} label="Copy email address" />
        <p>The email link opens a draft in your email app. You decide what to include and when to send it.</p>
      </div>
      <div>
        <h2>What would help?</h2>
        <ul className={s.ruled}>
          <li>What does your business do?</li>
          <li>Which step takes too long or gets missed?</li>
          <li>Which software do you use today?</li>
          <li>What would you like to change?</li>
        </ul>
        <p>Use a fictional example. Please leave out customer details, documents, passwords and other private information.</p>
        <a className={s.textLink} href={consulting.navigation.assessment.href}>Try the free AI assessment first →</a>
      </div>
    </section>
  </ConsultingPage>;
}
