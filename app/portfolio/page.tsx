import { ConsultingPage, ContactActions } from "@/components/consulting-shell";
import { consulting } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import s from "../consulting.module.css";

export const metadata = pageMetadata(consulting.metadata.work, consulting.navigation.work.href, "/images/consulting-social.png");
export const viewport = { themeColor: "#f7f8f5", colorScheme: "light" };

function FeedbackLoop() {
  return <figure className={s.loop}>
    <figcaption>How the plan changes</figcaption>
    <ol>
      <li>Owner sets a goal</li><li>AI proposes a task</li>
      <li>Owner approves it</li><li>Participant does the work</li>
      <li>AI reviews progress</li><li>Owner checks the revision</li>
    </ol>
    <p><span aria-hidden="true">↺</span> Repeat with the next assignment.</p>
  </figure>;
}

export default function Portfolio() {
  return <ConsultingPage current="work">
    <div className={s.intro}>
      <p className={s.eyebrow}>Selected work · {consulting.founder.name}</p>
      <h1>Practical experience <em>with AI.</em></h1>
      <p>My first internal case study is <a href={consulting.explore.projectOne.href}>Project One</a>. I’m testing how much work I can delegate in my own consultancy. The pilot is still in development.</p>
      <p>The projects below are my own products, demonstrations and experiments. The proposed business uses are untested. There are no client case studies here.</p>
      <a className={s.textLink} href={consulting.projects.href}>Browse all projects and product support →</a>
    </div>
    <nav className={s.index} aria-label="Selected work">{consulting.work.map(item =>
      <a href={`#${item.id}`} key={item.id}>{item.title}</a>
    )}</nav>
    {consulting.work.map(item => <section className={s.detail} key={item.id} id={item.id} tabIndex={-1}>
      <div>
        <p className={s.eyebrow}>{item.status}</p>
        <h2>{item.title}</h2><p>{item.problem}</p>
        {item.id === "systems" && <figure className={s.loop}>
          <figcaption>Illustrative maintenance check</figcaption>
          <ol>{["Start the scheduled check", "Read the backup log", "Flag a missing copy", "Summarize the likely cause", "Owner reviews the evidence", "Operator runs the approved correction", "Verify the new copy with a test restore"].map(step => <li key={step}>{step}</li>)}</ol>
        </figure>}
        {item.id === "briefing" && <figure className={s.loop}>
          <figcaption>08:00 · Fictional morning brief</figcaption>
          <ol>
            <li>09:30 · Supplier asks, “Can we deliver Friday?” Check the loading calendar before sending the draft.</li>
            <li>11:00 · Estimate review overlaps a site visit. Approve a proposed move to 14:00.</li>
            <li>16:00 · Tender closes tomorrow. Confirm eligibility before assigning a bid.</li>
          </ol>
          <p>Waiting for approval. No messages sent or bookings changed.</p>
        </figure>}
        {item.id === "adaptive-planning" && <FeedbackLoop />}
        {item.links.length > 0 && <div className={s.actions}>{item.links.map(link =>
          <a className={s.textLink} key={link.href} href={link.href}>{link.label} ↗</a>
        )}</div>}
      </div>
      <dl>
        <dt>Approach</dt><dd>{item.approach}</dd>
        <dt>Where AI helped</dt><dd>{item.ai}</dd>
        <dt>Human review</dt><dd>{item.human}</dd>
        <dt>What came out of it</dt><dd>{item.output}</dd>
        <dt>Potential business use</dt><dd>{item.use}</dd>
        <dt>Evidence and limits</dt><dd>{item.limit}</dd>
      </dl>
    </section>)}
    <ContactActions />
  </ConsultingPage>;
}
