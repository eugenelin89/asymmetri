import type { Viewport } from "next";
import { ConsultingFooter, ConsultingHeader } from "@/components/consulting-shell";
import { divisions, jobs, motion, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import shared from "../consulting.module.css";
import styles from "./jobs.module.css";

export const metadata = pageMetadata(
  { title: `${jobs.title} | ${divisions.labs.name}`, description: jobs.description },
  jobs.href,
  "/images/consulting-social.png",
);
export const viewport: Viewport = { themeColor: "#f7f8f5", colorScheme: "light" };

export default function JobsPage() {
  const email = `mailto:${site.company.contactEmail}?subject=${encodeURIComponent(jobs.title)}`;

  return <div className={shared.page}>
    <ConsultingHeader current="jobs" />
    <main id="main-content" tabIndex={-1} className={styles.posting}>
      <div className={styles.intro}>
        <p className={shared.eyebrow}>{jobs.label} · {divisions.labs.name}</p>
        <h1>{jobs.title}</h1>
        <p>Sports technology &amp; baseball biomechanics</p>
      </div>
      <section className={styles.proposal} aria-label="The opportunity">
        <div>
          <p className={styles.lead}>Help pitching coaches put better evidence to work.</p>
          <p>We’re looking for a business development partner to work directly with our technical founder, {jobs.founder}. You’ll talk with instructors and academies, test what they’ll pay for and help decide what we build next.</p>
          <p>We’d start with a 90-day collaboration focused on {motion.name}. If we work well together, this could grow into a commercial co-founder role.</p>
          <a className={shared.button} href="#introduce">Introduce yourself</a>
        </div>
        <div className={styles.terms}>
          <h2>First 90 days</h2>
          <dl>{jobs.terms.map(([label, value]) => <div key={label}>
            <dt>{label}</dt><dd>{value}</dd>
          </div>)}</dl>
        </div>
      </section>
      <section className={styles.row}>
        <h2>About the partnership</h2>
        <div>
          <p>{divisions.labs.name} is looking for a partner who wants to bring sports science, computer vision and AI into everyday player development.</p>
          <p>Our starting point is {motion.name}, an iPhone app from {divisions.sports.name} released on the App Store in November 2026. Players, coaches and instructors can review pitching mechanics, document movement patterns and track changes over time.</p>
          <p>Commercial traction is limited and product-market fit remains unproven. We’ll use the first 90 days to test demand, look for sustainable revenue and see how we work together. Any longer-term partnership, ownership and compensation will depend on mutual agreement.</p>
          <nav aria-label="Explore the work" className={styles.links}>
            <a href={divisions.labs.path}>{divisions.labs.name}</a>
            <a href={motion.path}>{motion.name}</a>
            <a href={motion.access.appStoreUrl}>{motion.name} on the App Store</a>
          </nav>
        </div>
      </section>
      <p className={styles.quote}>Great coaching stays human. <em>Better evidence makes it stronger.</em></p>
      {jobs.sections.map(section => <section className={styles.row} key={section.title}>
        <h2>{section.title}</h2>
        <div>
          {section.description && <p>{section.description}</p>}
          {section.groups.map(group => <div key={group.heading}>
            {group.heading && <h3>{group.heading}</h3>}
            <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
          </div>)}
        </div>
      </section>)}
      <section className={styles.row} id="introduce" tabIndex={-1}>
        <h2>Interested?</h2>
        <div>
          <p>You’ll have a say in pricing, partnerships and product direction from the start. We’d especially like to hear from people who’ve built businesses or lasting relationships in baseball.</p>
          <p>Send a brief introduction with your background, experience in business and baseball, and what interests you about building a sports technology company. An informal coffee conversation would be a great place to start.</p>
          <p><strong>{jobs.founder}</strong><br />Founder, {divisions.labs.name}<br />Vancouver, British Columbia</p>
          <a href={email} className={shared.button}>{site.company.contactEmail}</a>
        </div>
      </section>
    </main>
    <ConsultingFooter />
  </div>;
}
