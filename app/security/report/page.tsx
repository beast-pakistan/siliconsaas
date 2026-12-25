import { Hero, Split, Actions } from "../../../components/Shared";
import { meta } from "../../../lib/seo";
import { studio } from "../../../lib/site";
export const metadata = meta(
  "/security/report",
  "Report a security issue",
  "Privately report an observed issue to SiliconSaaS using a brief, redacted description.",
);
export default function Page() {
  return (
    <>
      <Hero
        label="Responsible reporting"
        title="Report a security issue."
        lead="Use our project inbox for a private initial report. Please do not include credentials, sensitive files or another person’s records."
      />
      <Split title="What to include">
        <p>
          Tell us the affected page, time and time zone, what you expected, what
          you observed and the potential impact. Redact personal information and
          use a contact address where we can follow up.
        </p>
        <p>
          Stop if you encounter private information. Do not copy records,
          disrupt services or test accounts you don’t own. Ask for a suitable
          channel before sharing sensitive evidence.
        </p>
        <Actions
          items={[
            [
              studio.email,
              "mailto:" + studio.email + "?subject=Security%20report",
            ],
            ["Security practices", "/security"],
          ]}
        />
      </Split>
    </>
  );
}
