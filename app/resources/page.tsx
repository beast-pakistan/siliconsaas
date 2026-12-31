import { Hero, Split, Directory } from "../../components/Shared";
import { meta } from "../../lib/seo";
export const metadata = meta(
  "/resources",
  "Resource library",
  "Practical guides and tools for agency offboarding, AI operating costs, software handover and planning an MVP.",
);
export default function Page() {
  return (
    <>
      <Hero
        label="Resources"
        title="Guides for the work behind the software."
        lead="Use a checklist, compare costs or work through an example before starting a project."
        actions={[
          ["Read the blog", "/blog"],
          ["Free tools", "/tools"],
        ]}
      />
      <Split title="For agencies">
        <Directory
          links={[
            [
              "Keep client approvals tied to the right file",
              "/blog/client-approval-workflow",
            ],
            ["How to offboard contractors", "/blog/offboard-contractors"],
            ["Hand over recurring automations", "/blog/hand-over-automations"],
            ["Access review checklist", "/blog/access-review-checklist"],
            ["Vespera demo guide", "/docs"],
          ]}
        />
      </Split>
      <Split title="For product teams">
        <Directory
          links={[
            ["Reduce Codex token usage", "/blog/reduce-codex-token-usage"],
            ["Calculate AI costs per customer", "/blog/ai-cost-per-customer"],
            ["Reduce token usage", "/blog/reduce-token-usage"],
            ["Software handover", "/blog/software-handover"],
            ["Define a SaaS MVP", "/blog/first-saas-mvp"],
          ]}
        />
      </Split>
      <Split title="Help and updates">
        <Directory
          links={[
            ["Frequently asked questions", "/faq"],
            ["Support", "/support"],
            ["Website changelog", "/changelog"],
          ]}
        />
      </Split>
    </>
  );
}
