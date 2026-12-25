import { CaseStudyPage } from "../../../components/CaseStudyPage";
import { Split, Directory, Beta } from "../../../components/Shared";
import { Feature } from "../../../components/Product";
import { meta } from "../../../lib/seo";
export const metadata = meta(
  "/work/vespera",
  "Designing Vespera",
  "Why an agency offboarding workflow needs human approval, visible evidence and a history of decisions.",
);
export default function Page() {
  return (
    <CaseStudyPage
      index={0}
      title="The handoff wasn’t the end."
      lead="An agency can deliver every file and still leave an outside editor in the client’s workspace. A list of active members tells only half the story."
    >
      <Split title="Start with a decision.">
        <p>
          We designed the review around a single person and workspace. A project
          can be complete while an editor is still transferring files. Putting
          the permission next to the last activity and handover status lets a
          reviewer spot that exception.
        </p>
        <p>
          We kept “review later” alongside removal. When the evidence is
          incomplete, the administrator needs a way to pause without guessing.
        </p>
      </Split>
      <Feature />
      <Split title="Approval stays with the administrator.">
        <p>
          The intended workflow records what the reviewer decided and why. A
          recommendation can flag stale access, but the administrator checks for
          active assignments and confirms the change.
        </p>
        <p>
          Today the demo uses fictional activity, local history and written
          recommendations. Live permission checks, connected tools and durable
          records remain development work.
        </p>
        <Directory
          links={[
            ["Explore the roadmap", "/vespera/roadmap"],
            ["Planned integrations", "/vespera/integrations"],
          ]}
        />
      </Split>
      <Beta />
    </CaseStudyPage>
  );
}
