import { Hero, Steps, Split, Beta } from "../../../components/Shared";
import { stages } from "../../../lib/product";
import { meta } from "../../../lib/seo";
import { product } from "../../../lib/site";
export const metadata = meta(
  "/vespera/roadmap",
  "Vespera roadmap",
  "Follow the intended stages from fictional access reviews to workspace connections, approvals and a private beta.",
);
export default function Page() {
  return (
    <>
      <Hero
        label={"Vespera · " + product.stage}
        title="From sample review to private beta."
        lead="The public demo lets you try the review design now. These development stages describe our direction. Order and scope may change as agencies give feedback."
        actions={[
          ["Try demo", product.demo],
          ["View integrations", "/vespera/integrations"],
        ]}
      />
      <Split title="Development stages">
        <Steps rows={stages} />
      </Split>
      <Beta />
    </>
  );
}
