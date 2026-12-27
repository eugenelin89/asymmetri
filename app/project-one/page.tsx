import { ConsultingPage } from "@/components/consulting-shell";
import { published } from "@/content/insights";
import { consulting } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { BackupExample, Pilot } from "./pilot";
import s from "../consulting.module.css";

export const metadata = pageMetadata(consulting.metadata.projectOne, consulting.explore.projectOne.href, "/images/consulting-social.png");
export const viewport = { themeColor: "#f7f8f5", colorScheme: "light" };

export default function ProjectOne() {
  const reports = published.filter(post => post.finding);
  return <ConsultingPage current="projectOne">
    <div className={s.intro}>
      <p className={s.eyebrow}>Internal experiment · In development</p>
      <h1>Project <em>One.</em></h1>
      <p>I’m building a one-person consultancy and testing how much of the daily work I can delegate to AI. I’ll document where the assistants help, what they get wrong and what still needs my attention.</p>
      <a className={s.textLink} href="#backup">Try a fictional backup check ↓</a>
    </div>
    <Pilot founder={consulting.founder.name} />
    <BackupExample />
    <section className={s.detail}>
      <h2>What we’re testing</h2>
      <div>
        <p>I’ll compare similar weeks of manual and assisted work. I’ll count outputs I accept or reject, missed runs and interruptions. I’ll time reviews, corrections and recovery from incidents.</p>
        <p>To estimate hours recovered, I’ll subtract the time I still spend doing and checking the work from the manual baseline. That’s time I can use elsewhere. I’ll track operating costs separately and count cash savings only if an expense falls.</p>
        <p>Revenue, personnel information and prospect records stay private.</p>
        {reports.length === 0 && <p>I don’t have verified findings to share yet.</p>}
      </div>
    </section>
    {reports.length > 0 && <section className={s.detail}>
      <h2>Verified findings</h2>
      <div>{reports.map(post => <a className={s.sample} key={post.slug} href={`/insights/${post.slug}`}>
        {post.title} · {post.published} →
      </a>)}</div>
    </section>}
    <section className={s.detail}>
      <h2>Which task would you hand over?</h2>
      <div>
        <p>My <a href={consulting.explore.practice.href}>nine examples of using AI today</a> describe work I already do. The three roles above are proposals. I’ll consider expanding the pilot only after I’ve checked the results.</p>
        <div className={s.actions}>
          <a className={s.button} href={consulting.design.href}>{consulting.design.label} →</a>
          <a className={s.textLink} href="/services#opportunity-assessment">Explore a paid workflow review →</a>
        </div>
      </div>
    </section>
  </ConsultingPage>;
}
