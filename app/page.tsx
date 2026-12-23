import type { Viewport } from "next";
import { LegacyHomeFragments } from "@/components/legacy-home-fragments";
import { WorkflowDemo } from "@/components/workflow-demo";
import { ConsultingHeader, ConsultingFooter, ContactActions } from "@/components/consulting-shell";
import { consulting, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import styles from "./consulting.module.css";

export const metadata = pageMetadata(consulting.metadata.home, "/", "/images/consulting-social.png");
export const viewport: Viewport = { themeColor: "#f7f8f5", colorScheme: "light" };

function AdvantageStudy() {
  return <figure className={styles.study}>
    <svg viewBox="0 0 580 510" role="img" aria-labelledby="advantage-title advantage-desc">
      <title id="advantage-title">A different kind of leverage</title>
      <desc id="advantage-desc">A small vermilion block balances a much larger green block by choosing a longer lever. An illustration of getting more from a smaller starting point.</desc>
      <defs><pattern id="study-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M 32 0 L 0 0 0 32" fill="none" stroke="#163d35" strokeOpacity=".13" strokeWidth="1"/></pattern></defs>
      <rect x="0" y="0" width="580" height="510" fill="url(#study-grid)"/>
      <circle cx="345" cy="290" r="206" fill="none" stroke="#163d35" strokeOpacity=".17" strokeDasharray="3 8"/>
      <path d="M48 452H548" stroke="#163d35" strokeOpacity=".4"/>
      <path d="M365 452L412 348L459 452Z" fill="#163d35"/>
      <g transform="rotate(-12 412 348)">
        <rect x="59" y="335" width="479" height="13" fill="#163d35"/>
        <rect x="91" y="284" width="51" height="51" fill="#ac3c27"/>
        <rect x="400" y="151" width="122" height="184" fill="#163d35"/>
        <path d="M418 174H504M418 192H504M418 210H504" stroke="#f7f8f5" strokeOpacity=".3"/>
      </g>
      <path d="M115 311V273m-7 30 7 8 7-8" fill="none" stroke="#ac3c27" strokeWidth="2.5"/>
      <path d="M92 301V194H159M474 130V80H404" fill="none" stroke="#163d35" strokeOpacity=".55"/>
      <text x="165" y="198" fontSize="18" fill="#163d35" fontFamily="Arial, sans-serif">A small effort</text>
      <text x="397" y="84" textAnchor="end" fontSize="18" fill="#163d35" fontFamily="Arial, sans-serif">A larger load</text>
      <circle cx="412" cy="348" r="5" fill="#f7f8f5"/>
    </svg>
    <figcaption><span>Fig. 01  /  The Asymmetri principle</span><span>Leverage in practice</span></figcaption>
  </figure>;
}

const nav = consulting.navigation;

export default function HomePage() {
  return <div className={styles.page}>
    <ConsultingHeader />
    <main id="main-content" tabIndex={-1}>
      <LegacyHomeFragments />
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Independent AI consulting</p>
          <h1 id="hero-title">Small team.<br />Unfair<br /><em>advantage.</em></h1>
          <p className={styles.heroBody}>Asymmetri helps small and midsize businesses put AI to work. We simplify repetitive tasks, connect the software you use and build tools around how your team works.</p>
          <div className={styles.actions}>
            <a className={styles.button} href={nav.assessment.href}>Find your AI opportunities <span aria-hidden="true">→</span></a>
            <a className={styles.textLink} href={nav.services.href}>Explore our services</a>
          </div>
        </div>
        <AdvantageStudy />
      </section>
      <section className={styles.belief} aria-labelledby="problems">
        <div><p className={styles.eyebrow}>Everyday bottlenecks</p><h2 id="problems">Where does <em>your time go?</em></h2>
          <p>Sometimes the answer is AI. Sometimes it’s a shorter form or a connection between two tools you already pay for.</p>
        </div>
        <dl>{consulting.problems.map(([problem, fix]) => <div key={problem}>
          <dt>{problem}</dt><dd>{fix}</dd>
        </div>)}</dl>
      </section>
      <section className={styles.split} aria-labelledby="services-heading" id="services">
        <div><p className={styles.eyebrow}>Services</p><h2 id="services-heading">How we <em>can help.</em></h2>
          <p>Start with a paid review of one workflow or talk to Eugene about a specific project.</p>
        </div>
        <ol className={styles.serviceList}>{consulting.services.map((service, i) => <li key={service.id}>
          <a href={`${nav.services.href}#${service.id}`}>
            <span className={styles.number}>0{i + 1}</span>
            <div><h3>{service.title}</h3><p>{service.summary}</p></div>
            <span aria-hidden="true">↗</span>
          </a>
        </li>)}</ol>
      </section>
      <section className={styles.examples} aria-labelledby="examples-title">
        <p className={styles.eyebrow}>Workflow demonstrations</p>
        <h2 id="examples-title">From inquiry <em>to follow-up.</em></h2>
        <p>Choose a fictional inquiry and follow it step by step. These examples use no live connections or client data.</p>
        <WorkflowDemo />
      </section>
      <section className={styles.split} aria-labelledby="experience">
        <div><p className={styles.eyebrow}>Selected work</p><h2 id="experience">Meet <em>{consulting.founder.name}.</em></h2>
          <p>I’m an independent consultant in Metro Vancouver. I’ve connected financial systems, worked on conversational AI and built an iPhone app from an idea I had while coaching baseball.</p>
          <a className={styles.textLink} href={nav.about.href}>More about Eugene →</a>
        </div>
        <div>
          <p className={styles.eyebrow}>Independent projects</p>
          {consulting.work.slice(0, 3).map(item => <a className={styles.sample} key={item.id} href={`${nav.work.href}#${item.id}`}>
            <h3>{item.title} <span aria-hidden="true">↗</span></h3><p>{item.output}</p>
          </a>)}
          <a className={styles.textLink} href={nav.work.href}>View all selected work →</a>
        </div>
      </section>
      <section className={styles.split} aria-labelledby="engagement">
        <div><p className={styles.eyebrow}>How an engagement works</p><h2 id="engagement">One step <em>at a time.</em></h2>
          <p>The free online self-assessment gives you a shortlist. An initial conversation helps us decide whether to work together. A professional review of your workflow is a separate, paid service.</p>
        </div>
        <ol className={styles.process}>{consulting.process.map(([title, body], i) => <li key={title}>
          <span className={styles.number}>0{i + 1}</span><div><h3>{title}</h3><p>{body}</p></div>
        </li>)}</ol>
      </section>
      <section className={styles.belief} aria-labelledby="principles">
        <div><p className={styles.eyebrow}>Responsible AI</p><h2 id="principles">You stay <em>in charge.</em></h2></div>
        <dl>
          <div><dt>Know where the information goes.</dt><dd>Map which tools receive data. Use as little as possible and limit access to the people and tasks that need it.</dd></div>
          <div><dt>Make the result easy to check.</dt><dd>Keep people responsible for important decisions. Test accuracy and reliability on exceptions as well as routine cases. Compare time, errors and rework with the old process.</dd></div>
          <div><dt>Keep a way back.</dt><dd>Document how to run, pause and change the workflow. Hand it over to your team and favour portable formats to limit reliance on one vendor.</dd></div>
        </dl>
      </section>
      <section id="contact" className={styles.contact} aria-labelledby="contact-title">
        <p className={styles.eyebrow}>Your next step</p>
        <h2 id="contact-title">What is taking <em>more time</em> than it should?</h2>
        <ContactActions />
        <a className={styles.email} href={`mailto:${site.company.contactEmail}`}>{site.company.contactEmail}</a>
      </section>
      <noscript><nav className={styles.legacy} aria-label="Moved Sports sections"><a id="story" href="/sports#story">Sports story</a><a id="approach" href="/sports#approach">Sports approach</a><a id="product" href="/sports#product">Sports product</a></nav></noscript>
    </main>
    <ConsultingFooter />
  </div>;
}
