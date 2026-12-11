import type { Viewport } from "next";
import { LegacyHomeFragments } from "@/components/legacy-home-fragments";
import { ConsultingHeader, ConsultingFooter } from "@/components/consulting-shell";
import { consulting, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import styles from "./consulting.module.css";

export const metadata = pageMetadata(consulting.metadata, "/", "/images/consulting-social.png");
export const viewport: Viewport = { themeColor: "#f7f8f5", colorScheme: "light" };

function AdvantageStudy() {
  return <figure className={styles.study}>
    <svg viewBox="0 0 580 570" role="img" aria-labelledby="advantage-title advantage-desc">
      <title id="advantage-title">A different kind of leverage</title>
      <desc id="advantage-desc">A small vermilion block balances a much larger green block by choosing a longer lever. An illustration of getting more from a smaller starting point.</desc>
      <defs><pattern id="study-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M 32 0 L 0 0 0 32" fill="none" stroke="#163d35" strokeOpacity=".09" strokeWidth="1"/></pattern></defs>
      <rect x="0" y="0" width="580" height="570" fill="url(#study-grid)"/>
      <circle cx="345" cy="325" r="206" fill="none" stroke="#163d35" strokeOpacity=".17" strokeDasharray="3 8"/>
      <path d="M48 452H548" stroke="#163d35" strokeOpacity=".4"/>
      <path d="M365 452L412 348L459 452Z" fill="#163d35"/>
      <g transform="rotate(-12 412 348)">
        <rect x="59" y="335" width="479" height="13" fill="#163d35"/>
        <rect x="91" y="284" width="51" height="51" fill="#b8442b"/>
        <rect x="400" y="151" width="122" height="184" fill="#163d35"/>
        <path d="M418 174H504M418 192H504M418 210H504" stroke="#f7f8f5" strokeOpacity=".3"/>
      </g>
      <path d="M92 249V194H159M474 130V80H404" fill="none" stroke="#163d35" strokeOpacity=".55"/>
      <text x="165" y="198" fontSize="14" fill="#163d35" fontFamily="Arial, sans-serif">A smarter move.</text>
      <text x="397" y="84" textAnchor="end" fontSize="14" fill="#163d35" fontFamily="Arial, sans-serif">A bigger budget.</text>
      <circle cx="412" cy="348" r="5" fill="#f7f8f5"/>
    </svg>
    <figcaption><span>The Asymmetri principle</span><span>Position changes possibility.</span></figcaption>
  </figure>;
}

export default function HomePage() {
  return <div className={styles.page}>
    <ConsultingHeader />
    <main id="main-content" tabIndex={-1}>
      <LegacyHomeFragments />
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Independent thinking. Practical AI.</p>
          <h1 id="hero-title">Small team.<br/>Unfair<br/><em>advantage.</em></h1>
          <p className={styles.lead}>You don’t need the biggest team to make the smartest move.</p>
          <p className={styles.heroBody}>AI consulting for small and midsize businesses. We help you turn everyday bottlenecks into better ways of working.</p>
          <a className={styles.button} href="#contact">Find your advantage</a>
        </div>
        <AdvantageStudy />
        <div className={styles.heroFoot}><span>Strategy / Automation / Custom tools</span><span>Built around your business.</span></div>
      </section>
      <section className={styles.belief} aria-labelledby="belief-title">
        <p className={styles.eyebrow}>Why Asymmetri</p>
        <div><h2 id="belief-title">The bigger budget<br/>doesn’t always win.</h2>
          <p>Asymmetri is about finding an advantage through a different approach. When you can’t outspend a larger company, you can outthink a process, shorten a handoff, or serve a customer better.</p>
          <p>AI makes more of those moves possible. Our job is to find the ones that make sense for your business, then help you put them to work.</p>
        </div>
      </section>
      <section id="services" className={styles.services} aria-labelledby="services-title">
        <div className={styles.sectionHead}><p className={styles.eyebrow}>What we do</p><h2 id="services-title">Less busywork.<br/><em>More room to move.</em></h2></div>
        <div>{consulting.services.map(service => <article className={styles.service} key={service.title}>
          <p className={styles.serviceLabel}>{service.label}</p><div><h3>{service.title}</h3><p>{service.body}</p><p className={styles.outcome}>{service.outcome}</p></div>
        </article>)}</div>
      </section>
      <section className={styles.examples} aria-labelledby="examples-title">
        <div className={styles.examplesHead}><div><p className={styles.eyebrow}>Start with the everyday</p><h2 id="examples-title">What could that<br/>look like for you?</h2></div><p>A few possible starting points.<br/>The right one depends on your business.</p></div>
        <div className={styles.exampleGrid}>{consulting.examples.map(example => <article key={example.title}>
          <p className={styles.serviceLabel}>{example.category}</p><h3>{example.title}</h3><p>{example.before}</p><div className={styles.possibility}><span>With a better workflow</span><p>{example.after}</p></div>
        </article>)}</div>
        <p className={styles.note}>Illustrative workflows, not client results. Important decisions stay with people.</p>
      </section>
      <section className={styles.principles} aria-labelledby="principles-title">
        <h2 id="principles-title">Useful beats<br/><em>impressive.</em></h2>
        <div><p>Start small enough to learn. Keep what works. Leave your team with something they can actually use.</p>
          <ul><li>Work with the tools you already have, where practical.</li><li>Be clear about cost, data access and human review.</li><li>Measure the change before making it bigger.</li><li>Make the handover part of the work.</li></ul>
        </div>
      </section>
      <section id="contact" className={styles.contact} aria-labelledby="contact-title">
        <p className={styles.eyebrow}>Your next move</p><h2 id="contact-title">What’s taking more<br/>time than it should?</h2>
        <p>Tell us what your business does, what slows you down, and what you wish worked better. We’ll start there.</p>
        <a className={styles.button} href={consulting.contact.href}>{consulting.contact.label}</a>
        <a className={styles.email} href={`mailto:${site.company.contactEmail}`}>{site.company.contactEmail}</a>
      </section>
      <noscript><nav className={styles.legacy} aria-label="Moved Sports sections"><a id="story" href="/sports#story">Sports story</a><a id="approach" href="/sports#approach">Sports approach</a><a id="product" href="/sports#product">Sports product</a></nav></noscript>
    </main>
    <ConsultingFooter />
  </div>;
}
