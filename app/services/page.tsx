import { ConsultingPage } from "@/components/consulting-shell";
import { capabilities, consulting, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import s from "../consulting.module.css";

const { navigation } = consulting;
export const metadata = pageMetadata(consulting.metadata.services, navigation.services.href, "/images/consulting-social.png");
export const viewport = { themeColor: "#f7f8f5", colorScheme: "light" };

const serviceData = {
  "@context": "https://schema.org",
  "@graph": capabilities.flatMap(group => group.services.map(service => ({
    "@type": "Service",
    name: service.title,
    description: service.summary,
    url: `${site.company.siteUrl}${navigation.services.href}#${service.id}`,
    provider: { "@id": `${site.company.siteUrl}/#organization` },
  }))),
};

export default function Services() {
  return <ConsultingPage current="services">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceData).replace(/</g, "\\u003c") }} />
    <div className={s.intro}>
      <p className={s.eyebrow}>{consulting.specialty}</p>
      <h1>One workflow. <em>Five decisions.</em></h1>
      <p>Start with a paid review of one workflow. You decide after each step whether to go further.</p>
      <p>Still choosing a task? Try the <a href={navigation.assessment.href}>free online exercises</a> or <a href={navigation.contact.href}>request a free 30-minute call</a>. The written review is a separate service.</p>
    </div>
    <nav className={s.index} aria-label="Jump to a service area">
      {capabilities.map(item => <a key={item.id} href={`#${item.id}`}>{item.title} ↓</a>)}
    </nav>
    <ol className={s.decisions}>
      {consulting.decisions.map((stage, index) => <li key={stage.name}>
        <span className={s.number}>0{index + 1}</span>
        <h2>{stage.name}</h2>
        <div><h3>{stage.outcome}</h3><p>{stage.delivery}</p>
          <a className={s.textLink} href={`#${stage.service}`}>{stage.next} ↓</a>
        </div>
      </li>)}
    </ol>
    <h2 className={s.catalogue}>Service catalogue</h2>
    <nav className={s.index} aria-label="Planning tools">
      <a href={consulting.explore.readiness.href}>Check implementation readiness →</a>
      <a href={consulting.explore.resources.href}>See the sample assessment and worksheets →</a>
    </nav>
    {capabilities.map((group, index) => <section key={group.id} className={s.detail} id={group.id} tabIndex={-1}>
      <div>
        <p className={s.eyebrow}>0{index + 1} / {group.verb}</p>
        <h2>{group.title}</h2><p>{group.summary}</p>
        {group.id === "operations" && <p>We agree on a review schedule, response responsibilities and handover. This excludes round-the-clock coverage, uptime guarantees, managed cybersecurity and compliance certification.</p>}
        <a className={s.textLink} href={navigation.contact.href}>Request a free 30-minute consultation →</a>
      </div>
      <div>{group.services.map(item => <details className={s.disclosure} key={item.id} id={item.id}>
        <summary>{item.title}</summary>
        <p>{item.audience}</p>
        <dl>
          <dt>What we do</dt><dd>{item.scope}</dd>
          <dt>What you receive</dt><dd>{item.delivery}</dd>
          <dt>For example</dt><dd>{item.example}</dd>
          <dt>How to judge it</dt><dd>{item.measure}</dd>
        </dl>
        <a className={s.textLink} href={`mailto:${site.company.contactEmail}?subject=${encodeURIComponent(item.title)}`}>{item.action} by email ↗</a>
      </details>)}</div>
    </section>)}
  </ConsultingPage>;
}
