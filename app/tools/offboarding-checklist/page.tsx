import { Hero, Beta } from "../../../components/Shared";
import { Checklist } from "../../../components/Tools";
import { meta } from "../../../lib/seo";
export const metadata = meta(
  "/tools/offboarding-checklist",
  "Contractor offboarding checklist",
  "Check workspace access, file ownership, handover and final verification. Customize, print or export your progress.",
);
export default function Page() {
  return (
    <>
      <Hero
        label="Free tool"
        title="Close out a contractor project."
        lead="Use one checklist per handover. Add tasks without names, secrets or client data. Progress is temporary unless you enable saving on this device."
      />
      <Checklist />
      <Beta />
    </>
  );
}
