import { Beta, Hero, Split } from "../../../components/Shared";
import { integrations } from "../../../lib/product";
import { meta } from "../../../lib/seo";
export const metadata = meta(
  "/vespera/integrations",
  "Vespera integration plans",
  "Check the proposed coverage for Slack, GitHub, Figma and other agency tools. No live workspace connection is required.",
);
export default function Page() {
  return (
    <>
      <Hero
        label="Vespera integrations"
        title="Where access can linger."
        lead="No live connectors are available. Planned tools are our proposed starting points. Tools under consideration still need agency feedback."
      />
      <Split label="Proposed coverage" title="Tools and permissions">
        <div className="rows">
          {integrations.map((c) => (
            <div key={c.name}>
              <h3>{c.name}</h3>
              <p>{c.scope}</p>
              <span className="review-status">{c.status}</span>
            </div>
          ))}
        </div>
      </Split>
      <Beta />
    </>
  );
}
