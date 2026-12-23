import { ConsultingPage } from "@/components/consulting-shell";
import { consulting, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { Assessment } from "./assessment";

export const metadata = pageMetadata(consulting.metadata.assessment, consulting.navigation.assessment.href, "/images/consulting-social.png");
export const viewport = { themeColor: "#f7f8f5", colorScheme: "light" };

export default function AssessmentPage() {
  return <ConsultingPage current="assessment">
    <noscript>Please enable JavaScript to run the assessment in your browser.</noscript>
    <Assessment email={site.company.contactEmail} draft={consulting.emailDraft} />
  </ConsultingPage>;
}
