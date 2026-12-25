import { Hero } from "../../components/Shared";
import { Intake } from "../../components/Forms";
import { meta } from "../../lib/seo";
export const metadata = meta(
  "/book-a-call",
  "Book a call",
  "Propose a date, local time and time zone for a project conversation with SiliconSaaS.",
);
export default function Page() {
  return (
    <>
      <Hero
        label="Book a call"
        title="Find a time to talk."
        lead="Suggest a time in your time zone. This is a request. Your meeting is confirmed only when we agree on a time by email."
      />
      <Intake kind="meeting" />
    </>
  );
}
