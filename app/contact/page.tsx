import { Hero, Directory } from "../../components/Shared";
import { Copy, Intake } from "../../components/Forms";
import { studio } from "../../lib/site";
import { meta } from "../../lib/seo";
export const metadata = meta(
  "/contact",
  "Start a project",
  "Request a quotation, send SiliconSaaS a project brief or discuss software development by email or WhatsApp.",
);
export default function Contact() {
  return (
    <>
      <Hero
        label="Contact"
        title="Tell us what you’re working on."
        lead="Describe the work, the people doing it and the outcome you need. We’ll use your brief to discuss scope and timing."
      >
        <div className="contact-actions">
          <a className="button" href={"mailto:" + studio.email}>
            {studio.email}
          </a>
          <a className="whatsapp-button" href={studio.whatsapp}>
            Discuss on WhatsApp
          </a>
        </div>
        <Copy value={studio.email} label="Copy email address" />
      </Hero>
      <Intake kind="contact" />
      <div className="wrap narrow block">
        <Directory
          links={[
            ["Book a call", "/book-a-call"],
            ["Estimate project scope", "/pricing#estimate"],
          ]}
        />
      </div>
    </>
  );
}
