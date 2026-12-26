import { ConsultingPage } from "@/components/consulting-shell";
import { consulting } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { Readiness } from "./readiness";

export const metadata = pageMetadata({
  title: "Free AI readiness assessment for small businesses | Asymmetri",
  description: "Check your processes, software, data, people and privacy controls in 20 questions. Get a private readiness report and a suggested first pilot.",
}, consulting.explore.readiness.href, "/images/consulting-social.png");

export default function ReadinessPage() {
  return <ConsultingPage current="readiness"><Readiness /></ConsultingPage>;
}
