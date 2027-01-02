import { published } from "@/content/insights";
import type { Viewport } from "next";
import Image from "next/image";
import { LegacyHomeFragments } from "@/components/legacy-home-fragments";
import { WorkflowDemo } from "@/components/workflow-demo";
import { ConsultingHeader, ConsultingFooter, ContactActions } from "@/components/consulting-shell";
import { capabilities, consulting, motion, site } from "@/content/site";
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
  return <div lang="en-CA" className={styles.page}>
    <ConsultingHeader />
    <main id="main-content" tabIndex={-1}>
      <LegacyHomeFragments />
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>{consulting.specialty}</p>
          <h1 id="hero-title">Small team.<br />Unfair<br /><em>advantage.</em></h1>
          <p className={styles.heroBody}>Which task keeps falling through the cracks? I help small businesses build AI assistants for recurring work, connect them to the tools they already use and check that the work gets done. Your team decides what needs approval.</p>
          <div className={styles.actions}>
            <a className={styles.button} href={consulting.explore.projectOne.href}>Explore Project One <span aria-hidden="true">→</span></a>
            <a className={styles.textLink} href={consulting.design.href}>{consulting.design.label} →</a>
          </div>
        </div>
        <AdvantageStudy />
      </section>
      <nav className={styles.shortcuts} aria-label="On this page">
        <span className={styles.eyebrow}>On this page</span>
        <a href="#services">Services</a>
        <a href="#examples-title">Demos</a>
        <a href="#experience">Experience</a>
        <a href="#latest">Latest insights</a>
        <a href="#engagement">How it works</a>
        <a href="#contact">Contact</a>
      </nav>
      <section className={styles.handoff} aria-labelledby="inquiry-example">
        <div><p className={styles.eyebrow}>A missed follow-up</p>
          <h2 id="inquiry-example">Who’s replying <em>to this one?</em></h2>
          <p>A new inquiry arrives. There’s no follow-up date and nobody has claimed it.</p>
        </div>
        <dl>
          <div><dt>Assistant</dt><dd>Proposes an owner, flags the missing date and drafts a reply asking for the details you need.</dd></div>
          <div><dt>Staff member</dt><dd>Checks the assignment and the reply, sets a follow-up date and sends the message.</dd></div>
          <div><dt>Daily check</dt><dd>At closing time, count how many inquiries still have no owner.</dd></div>
        </dl>
      </section>
      <section className={styles.credentials}>
        <div><p className={styles.eyebrow}>Eugene Lin · Founder</p>
          <h2>Enterprise experience.<br /><em>Small-business focus.</em></h2>
          <p>As a Technical Consultant at Thomson Reuters, I managed the financial systems integration projects shown here. Today I bring that experience to the work small teams handle every day.</p>
          <a className={styles.textLink} href={nav.about.href}>About Eugene →</a>
        </div>
        <dl>{consulting.founder.facts.map(([value, label]) => <div key={value}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </section>
      <section className={`${styles.belief} ${styles.problems}`} aria-labelledby="problems">
        <div><p className={styles.eyebrow}>Everyday bottlenecks</p><h2 id="problems">Where does <em>your time go?</em></h2>
          <p>Sometimes the answer is AI. Sometimes it’s a shorter form or a connection between two tools you already pay for.</p>
        </div>
        <dl>{consulting.problems.map(([problem, fix]) => <div key={problem}>
          <dt>{problem}</dt><dd>{fix}</dd>
        </div>)}</dl>
      </section>
      <section className={styles.split} aria-labelledby="services-heading" id="services">
        <div><p className={styles.eyebrow}>Services</p><h2 id="services-heading">Start with <em>one task.</em></h2>
          <p>A paid review of one workflow gives you a recommendation you can use even if you decide to keep the work manual.</p>
          <a className={styles.textLink} href={nav.services.href}>Explore our services →</a>
        </div>
        <ol className={styles.serviceList}>{capabilities.map((service, i) => <li key={service.id}>
          <a href={`${nav.services.href}#${service.id}`}>
            <span className={styles.number}>0{i + 1} / {service.verb}</span>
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
        <div><p className={styles.eyebrow}>About the founder</p><h2 id="experience">Meet <em>{consulting.founder.name}.</em></h2>
          <p>{consulting.founder.introduction}</p>
          <a className={styles.textLink} href={nav.about.href}>More about Eugene →</a>
          <div className={styles.motionExample}>
            <h3><Image src={motion.icon.src} alt="" width={56} height={56} />{motion.name}</h3>
            <p>{consulting.pitchComparison.description}</p>
            <a className={styles.textLink} href={consulting.pitchComparison.href}>{consulting.pitchComparison.label} →</a>
          </div>
        </div>
        <div>
          <p className={styles.eyebrow}>Independent projects</p>
          {consulting.featured.map(id => consulting.work.find(item => item.id === id)!).map(item => <a className={styles.sample} key={item.id} href={`${nav.work.href}#${item.id}`}>
            <p className={styles.eyebrow}>{item.status}</p><h3>{item.title} <span aria-hidden="true">↗</span></h3><p>{item.output}</p>
          </a>)}
          <a className={styles.textLink} href={nav.work.href}>View all selected work →</a>
        </div>
      </section>
      <section className={styles.examples}>
        <p className={styles.eyebrow}>Inside Asymmetri</p>
        <h2>Nine ways <em>I use AI.</em></h2>
        <p>I use AI to compare research, write and test software, adjust project plans and check scheduled work. Explore the information I share, the mistakes I look for and the decisions I keep.</p>
        <a className={styles.textLink} href={consulting.explore.practice.href}>How we use AI →</a>
        <p>In <a className={styles.textLink} href={consulting.explore.projectOne.href}>Project One</a>, I’m testing which responsibilities I can delegate next.</p>
      </section>
      <section className={styles.split} aria-labelledby="latest">
        <div><p className={styles.eyebrow}>For business owners</p>
          <h2 id="latest">{published.length ? "Latest insights" : "Practical resources"}</h2>
          <nav className={styles.library} aria-label="Learning resources">
            <a className={styles.textLink} href={nav.insights.href}>Browse all articles →</a>
            <a className={styles.textLink} href={consulting.explore.resources.href}>Get checklists and worksheets →</a>
            <a className={styles.textLink} href={consulting.explore.faq.href}>Read common questions →</a>
          </nav>
        </div>
        <div>{published.length ? published.slice(0, 3).map(post =>
          <a key={post.slug} className={styles.sample} href={`/insights/${post.slug}`}>
            <p className={styles.eyebrow}>{post.category} · {post.published}</p><h3>{post.title} →</h3><p>{post.description}</p>
          </a>) : [consulting.explore.resources, consulting.explore.readiness, consulting.explore.faq].map(item =>
          <a key={item.href} className={styles.sample} href={item.href}><h3>{item.label} →</h3></a>)}</div>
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
        <h2 id="contact-title">Bring one <em>business problem.</em></h2>
        <p>{consulting.process[0][0]} · {consulting.process[0][1]}</p>
        <ContactActions />
        <a className={styles.email} href={`mailto:${site.company.contactEmail}`}>{site.company.contactEmail}</a>
      </section>
      <noscript><nav className={styles.legacy} aria-label="Moved Sports sections"><a id="story" href="/sports#story">Sports story</a><a id="approach" href="/sports#approach">Sports approach</a><a id="product" href="/sports#product">Sports product</a></nav></noscript>
    </main>
    <ConsultingFooter />
  </div>;
}
