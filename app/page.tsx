import { published } from "@/content/insights";
import type { Viewport } from "next";
import { questions } from "@/content/faq";
import { LegacyHomeFragments } from "@/components/legacy-home-fragments";
import { WorkflowDemo } from "@/components/workflow-demo";
import { ConsultingHeader, ConsultingFooter } from "@/components/consulting-shell";
import { capabilities, consulting, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import styles from "./consulting.module.css";

export const metadata = pageMetadata(consulting.metadata.home, "/", "/images/consulting-social.png");
export const viewport: Viewport = { themeColor: "#f7f8f5", colorScheme: "light" };

function AdvantageStudy() {
  return <figure className={styles.study}>
    <svg viewBox="0 0 580 510" role="img" aria-labelledby="advantage-title advantage-desc">
      <title id="advantage-title">A different kind of leverage</title>
      <desc id="advantage-desc">A small block balances a much larger block by choosing a longer lever. An illustration of getting more from a smaller starting point.</desc>
      <defs><pattern id="study-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M 32 0 L 0 0 0 32" fill="none" stroke="#e6eee5" strokeOpacity=".065" strokeWidth="1"/></pattern></defs>
      <rect x="0" y="0" width="580" height="510" fill="url(#study-grid)"/>
      <circle cx="345" cy="290" r="206" fill="none" stroke="#e6eee5" strokeOpacity=".17" strokeDasharray="3 8"/>
      <path d="M48 452H548" stroke="#e6eee5" strokeOpacity=".4"/>
      <path d="M365 452L412 348L459 452Z" fill="#e6eee5"/>
      <g transform="rotate(-12 412 348)">
        <rect x="59" y="335" width="479" height="13" fill="#e6eee5"/>
        <rect x="91" y="284" width="51" height="51" fill="#f5b885"/>
        <rect x="400" y="151" width="122" height="184" fill="#e6eee5"/>
        <path d="M418 174H504M418 192H504M418 210H504" stroke="#163d35" strokeOpacity=".3"/>
      </g>
      <path d="M115 311V273m-7 30 7 8 7-8" fill="none" stroke="#f5b885" strokeWidth="2.5"/>
      <path d="M92 301V194H159M474 130V80H404" fill="none" stroke="#e6eee5" strokeOpacity=".55"/>
      <text x="165" y="198" fontSize="21" fill="#e6eee5" fontFamily="Arial, sans-serif">A small effort</text>
      <text x="397" y="84" textAnchor="end" fontSize="21" fill="#e6eee5" fontFamily="Arial, sans-serif">A larger load</text>
      <circle cx="412" cy="348" r="5" fill="#163d35"/>
    </svg>
  </figure>;
}

const nav = consulting.navigation;

export default function HomePage() {
  return <div lang="en-CA" className={styles.page}>
    <ConsultingHeader />
    <main id="main-content" tabIndex={-1}>
      <LegacyHomeFragments />
      <section className={styles.hero} aria-labelledby="hero-title">
        <div>
          <p className={styles.eyebrow}>{consulting.specialty}</p>
          <h1 id="hero-title">Small team.<br /><em>Unfair advantage.</em></h1>
          <p className={styles.heroBody}>I help small businesses use AI to follow up on inquiries, prepare reports and check recurring work. Your team decides what to approve.</p>
          <div className={styles.actions}>
            <a className={styles.button} href={nav.contact.href}>Request a free consultation</a>
            <a className={styles.secondary} href={nav.insights.href}>Explore the knowledge base</a>
          </div>
          <a className={styles.textLink} href={nav.assessment.href}>Take the free AI assessment →</a>
        </div>
        <AdvantageStudy />
      </section>

      <section className={styles.updates} aria-labelledby="latest">
        <h2 id="latest">{published.length ? "Latest articles" : "Free resources"}</h2>
        {published.length ? <>
          {published.slice(0, 3).map(post => <a key={post.slug} href={`/insights/${post.slug}`}>
            <time dateTime={post.published}>{new Date(post.published).toLocaleDateString("en-US", {
              year: "numeric", month: "short", day: "numeric", timeZone: "UTC",
            })}</time>
            <div><p className={styles.eyebrow}>{post.category}</p><h3>{post.title}</h3></div>
            <span aria-hidden="true">→</span>
          </a>)}
          <a className={styles.textLink} href={nav.insights.href}>View all articles →</a>
        </> : <a className={styles.textLink} href={consulting.explore.resources.href}>Browse downloads →</a>}
      </section>

      <section id="services" className={styles.services} aria-labelledby="services-heading">
        <h2 id="services-heading">How I can help</h2>
        <div className={styles.areas}>
          {capabilities.map(service => <a key={service.id} href={`${nav.services.href}#${service.id}`}>
            <h3>{service.title} <span aria-hidden="true">→</span></h3>
            <p>{service.summary}</p>
          </a>)}
        </div>
        <a className={styles.textLink} href={nav.services.href}>View all services →</a>
        <div className={styles.more}>
          <details id="examples-title" className={styles.disclosure}>
            <summary id="inquiry-example">See how an inquiry becomes a follow-up</summary>
            <p>Choose a fictional inquiry and follow each step. No client data or live connections are used.</p>
            <WorkflowDemo />
          </details>
          <details id="problems" className={styles.disclosure}>
            <summary>Which tasks could I delegate?</summary>
            <dl>{consulting.problems.map(([problem, fix]) => <div key={problem}>
              <dt>{problem}</dt><dd>{fix}</dd>
            </div>)}</dl>
            <a className={styles.textLink} href={consulting.design.href}>{consulting.design.label} →</a>
          </details>
          <details id="engagement" className={styles.disclosure}>
            <summary>How does a consulting project work?</summary>
            <ol>{consulting.process.map(([title, body]) => <li key={title}>
              <strong>{title}</strong><p>{body}</p>
            </li>)}</ol>
          </details>
        </div>
      </section>

      <section className={styles.split} aria-labelledby="experience">
        <div><p className={styles.eyebrow}>About the founder</p>
          <h2 id="experience">{consulting.founder.name}</h2>
          <p>{consulting.founder.introduction}</p>
          <a className={styles.textLink} href={nav.about.href}>More about me →</a>
        </div>
        <div>
          <h3>What I’m working on</h3>
          <p>In Project One, I’m exploring which tasks AI assistants could handle in my own consultancy and which decisions I need to make myself.</p>
          <div className={styles.actions}>
            <a className={styles.textLink} href={consulting.explore.projectOne.href}>Explore Project One →</a>
            <a className={styles.textLink} href={nav.work.href}>View portfolio →</a>
          </div>
          <p>{consulting.pitchComparison.description}</p>
          <a className={styles.textLink} href={consulting.pitchComparison.href}>{consulting.pitchComparison.label} →</a>
        </div>
      </section>

      <section className={styles.faq} aria-labelledby="principles">
        <h2 id="principles">Common questions</h2>
        {questions.map(([group, entries]) => <details key={group} className={styles.disclosure}>
          <summary>{entries[0][0]}</summary><p>{entries[0][1]}</p>
        </details>)}
        <a className={styles.textLink} href={consulting.explore.faq.href}>View all FAQs →</a>
      </section>

      <section id="contact" className={styles.contact} aria-labelledby="contact-title">
        <h2 id="contact-title">Let’s talk about <em>one task.</em></h2>
        <p>{consulting.process[0][1]}</p>
        <div className={styles.actions}>
          <a className={styles.button} href={nav.contact.href}>Request a free consultation</a>
          <a className={styles.textLink} href={`mailto:${site.company.contactEmail}`}>{site.company.contactEmail}</a>
        </div>
      </section>
      <noscript><nav className={styles.legacy} aria-label="Moved Sports sections"><a id="story" href="/sports#story">Sports story</a><a id="approach" href="/sports#approach">Sports approach</a><a id="product" href="/sports#product">Sports product</a></nav></noscript>
    </main>
    <ConsultingFooter />
  </div>;
}
