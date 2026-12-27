import { ConsultingPage, ContactActions } from "@/components/consulting-shell";
import { consulting } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { Roles } from "./roles";
import s from "../consulting.module.css";

export const metadata = pageMetadata({
  title: "How Asymmetri uses AI in a small business | Eugene Lin",
  description: "Explore nine responsibilities, the information Eugene shares, where AI can make mistakes and which decisions remain human.",
}, consulting.explore.practice.href, "/images/consulting-social.png");

export default function Practice() {
  return <ConsultingPage current="practice">
    <div className={s.intro}>
      <p className={s.eyebrow}>Inside Asymmetri · How we use AI</p>
      <h1>Nine ways I <em>use AI today.</em></h1>
      <p>I’m {consulting.founder.name}. I use AI to help with nine parts of my work. Each role describes a responsibility I hold. I choose the information to share and check the result.</p>
      <p>Choose a role to see an example and the decision I keep. <a href={consulting.explore.projectOne.href}>Project One</a> is a separate proposal to test three assistants.</p>
    </div>
    <Roles founder={consulting.founder.name} />
    <section className={s.detail}>
      <div><p className={s.eyebrow}>Running the practice</p><h2>One change, several reviews.</h2></div>
      <div><p>When I work on this website, I use AI to compare technical documentation, draft copy, write software and test it. I check the claims against what I can demonstrate. A passing test tells me very little about whether a reader will understand an offer.</p>
        <p>Consider a change to a questionnaire. The planning task defines what an answer should mean. The engineering task turns that rule into a test. The content task explains it in plain language. I can carry the same agreed rule between tasks without giving each tool access to everything I do.</p>
        <p>Coordinating these roles automatically is a future possibility. Today I decide what moves between them and what gets released.</p>
        <a className={s.textLink} href="/portfolio#systems">See a maintenance example →</a>
      </div>
    </section>
    <ContactActions />
  </ConsultingPage>;
}
