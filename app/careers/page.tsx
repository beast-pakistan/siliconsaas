import { Hero, Split, Actions } from "../../components/Shared";
import { meta } from "../../lib/seo";
import { studio } from "../../lib/site";
export const metadata = meta(
  "/careers",
  "Careers and general applications",
  "Read about working principles at SiliconSaaS, current openings and how to introduce yourself privately.",
);
export default function Page() {
  return (
    <>
      <Hero
        label="Careers"
        title="Care about the details of everyday work."
        lead="We value clear writing, small testable changes and the patience to understand a workflow before building around it."
      />
      <Split label="Current openings" title="No open positions.">
        <p>
          We welcome general introductions. Share a public example of your work,
          a decision you made and what you’d like to build next.
        </p>
        <p>
          We use your email and links to consider your introduction. Leave out
          identity documents, private repositories and client material. You can
          request deletion by email.
        </p>
        <Actions
          items={[
            [
              "Introduce yourself",
              "mailto:" + studio.email + "?subject=General%20application",
            ],
            ["Candidate privacy", "/privacy"],
          ]}
        />
      </Split>
    </>
  );
}
