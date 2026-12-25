import { Split, Directory, Hero } from "../../components/Shared";
import { meta } from "../../lib/seo";
export const metadata = meta(
  "/tools",
  "Free tools",
  "Estimate token spend and track contractor handover tasks with free browser tools. No account required.",
);
export default function Page() {
  return (
    <>
      <Hero
        label="Free tools"
        title="Run the numbers. Check the handover."
        lead="Both tools work in your browser without an account. Use example data and keep sensitive details out."
      />
      <Split title="AI cost calculator">
        <p>
          Compare monthly and annual spend at your own token prices and model a
          percentage reduction.
        </p>
        <Directory links={[["Open calculator", "/tools/ai-cost-calculator"]]} />
      </Split>
      <Split title="Contractor offboarding">
        <p>
          Track the final handover across accounts, files and repositories.
          Print or export the list for your next review.
        </p>
        <Directory
          links={[["Start checklist", "/tools/offboarding-checklist"]]}
        />
      </Split>
    </>
  );
}
