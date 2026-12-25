import { CaseStudyPage } from "../../../components/CaseStudyPage";
import { CTA, Split } from "../../../components/Shared";
import { Portal } from "../../../components/Portal";
import { meta } from "../../../lib/seo";
export const metadata = meta(
  "/work/client-platform",
  "Interactive client portal concept",
  "Manage sample milestones, assignments, invoices, feedback and approvals in a fictional agency dashboard.",
);
export default function Page() {
  return (
    <CaseStudyPage
      index={2}
      title="From scattered messages to a clear handoff."
      lead="A fictional portal for two agency projects. Assign a milestone, request a revision or approve a file. All changes stay in the demo and disappear on reload."
    >
      <Portal />
      <Split label="Design decision" title="Separate delivery from approval.">
        <p>
          Finishing the designer’s task doesn’t mean the client accepted it. The
          portal keeps milestones, feedback and the client’s decision separate.
          Each action leaves a visible entry in that project’s history.
        </p>
      </Split>
      <CTA
        items={[
          ["Discuss custom software", "/contact?service=custom-software"],
        ]}
      />
    </CaseStudyPage>
  );
}
