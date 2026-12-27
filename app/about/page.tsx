import { ConsultingPage, ContactActions } from "@/components/consulting-shell";
import { about, consulting, divisions, motion } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import s from "../consulting.module.css";

export const metadata = pageMetadata(about.metadata, consulting.navigation.about.href, "/images/consulting-social.png");
export const viewport = { themeColor: "#f7f8f5", colorScheme: "light" };
const { founder } = consulting;

export default function AboutPage() {
  return <ConsultingPage current="about">
    <div id="founder" className={s.intro}>
      <p className={s.eyebrow}>Founder · {founder.location}</p>
      <h1>I’m <em>{founder.name}.</em></h1>
      <p>{founder.title}</p>
      <p>At a bank, there’s a whole team to figure out why a report didn’t arrive. At a small business, it might be the person who also answers the phone. I want that person to have access to the same kind of engineering help.</p>
      <p>I start by asking someone to show me the last time something went wrong. Sometimes a reminder is enough. If it takes judgement, I can design an assistant to prepare the work for that person to check.</p>
      <div className={s.actions}>
        <a className={s.textLink} href={consulting.explore.projectOne.href}>My Project One experiment →</a>
        <a className={s.textLink} href={founder.linkedIn}>Eugene on LinkedIn ↗</a>
        <a className={s.textLink} href={consulting.navigation.work.href}>See my work →</a>
      </div>
    </div>
    <section className={s.detail}>
      <div><p className={s.eyebrow}>Previous employment</p><h2>Before Asymmetri</h2><p>My technology career began in {founder.facts[2][0]}.</p>
        <p>These roles are part of my professional history. The project counts refer to financial systems integration. No consulting client relationship or endorsement is implied.</p>
      </div>
      <dl className={s.timeline}>{founder.career.map(([title, body]) => <div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}</dl>
    </section>
    <section className={s.detail}>
      <div><p className={s.eyebrow}>My practice today</p><h2>Who fixes it on Monday?</h2></div>
      <div><p>AI helps me draft code, explore alternatives and write tests. That makes it practical for one engineer to try an idea with a small business before asking the owner to commit to a larger build.</p>
        <p>My work includes the part after launch. You should know where your data goes, who can change a decision and how to get back to the old process. I want the person on duty on Monday to be able to tell whether the system is working and what to do if it stops.</p>
        <a className={s.textLink} href={consulting.explore.practice.href}>How I use AI →</a></div>
    </section>
    <section className={s.detail}>
      <div><p className={s.eyebrow}>Where it began</p><h2>{about.headline}</h2></div>
      <div>
        <p>{about.introduction}</p><p>{about.meaning}</p>
        <p>I founded and developed <a href={motion.path}>{motion.name}</a>, an iPhone app for reviewing pitching video, and released it on the App Store.</p>
        <a className={s.textLink} href="/sports#story">Read the Sports story →</a>
      </div>
    </section>
    <section className={s.detail}>
      <div>
        <h2>{about.eyebrow}?</h2><p>{about.origin}</p>
        <div className={s.actions}>{Object.values(divisions).map(d => <a key={d.path} className={s.textLink} href={d.path}>{d.name} →</a>)}</div>
      </div>
      <dl>{about.principles.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.body}</dd></div>)}</dl>
    </section>
    <ContactActions />
  </ConsultingPage>;
}
