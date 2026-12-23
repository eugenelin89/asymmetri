import { ConsultingPage } from "@/components/consulting-shell";
import { consulting, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import s from "../consulting.module.css";

const { navigation, services } = consulting;
export const metadata = pageMetadata(consulting.metadata.services, navigation.services.href, "/images/consulting-social.png");
export const viewport = { themeColor: "#f7f8f5", colorScheme: "light" };

const serviceData = {
  "@context": "https://schema.org",
  "@graph": services.map(service => ({
    "@type": "Service",
    name: service.title,
    description: service.summary,
    url: `${site.company.siteUrl}${navigation.services.href}#${service.id}`,
    provider: { "@id": `${site.company.siteUrl}/#organization` },
  })),
};

export default function Services() {
  return <ConsultingPage current="services">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceData).replace(/</g, "\\u003c") }} />
    <div className={s.intro}>
      <p className={s.eyebrow}>Consulting services</p>
      <h1>Start with <em>one process.</em></h1>
      <p>Unsure where to begin? Try the <a href={navigation.assessment.href}>free online self-assessment</a> or have an initial conversation with Eugene. The paid AI Opportunity Assessment starts when we agree to review an actual workflow.</p>
      <p>Implementation is a separate decision. We scope and quote it according to complexity, business requirements and expected value.</p>
    </div>
    <nav className={s.index} aria-label="Services">{services.map(item =>
      <a key={item.id} href={`#${item.id}`}>{item.title}</a>
    )}</nav>
    {services.map((item, index) => <section key={item.id} className={s.detail} id={item.id} tabIndex={-1}>
      <div>
        <p className={s.eyebrow}>0{index + 1} {index === 0 && " / Paid starting point"}</p>
        <h2>{item.title}</h2><p>{item.audience}</p>
      </div>
      <div>
        <dl>
          <dt>What we do</dt><dd>{item.scope}</dd>
          <dt>What you receive</dt><dd>{item.delivery}</dd>
          <dt>For example</dt><dd>{item.example}</dd>
        </dl>
        <a className={s.textLink} href={`mailto:${site.company.contactEmail}?subject=${encodeURIComponent(item.title)}`}>{item.action} by email <span aria-hidden="true">↗</span></a>
      </div>
    </section>)}
  </ConsultingPage>;
}
