import { StudioHero, Feature } from "../../components/Product";
import {
  Beta,
  FAQ,
  Split,
  Directory,
  Steps,
  ProductPricing,
} from "../../components/Shared";
import { productFAQ } from "../../lib/faq";
import { Schema, meta, organization } from "../../lib/seo";
import { product } from "../../lib/site";
export const metadata = meta(
  product.path,
  "Vespera for agencies",
  product.description,
);
export default function Vespera() {
  return (
    <>
      <Schema
        data={[
          {
            "@type": "SoftwareApplication",
            name: product.name,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description: product.stage + ". " + product.description,
            creator: { "@id": organization["@id"] },
          },
        ]}
      />
      <StudioHero vespera />
      <Feature />
      <Split label="For agencies" title="A handover can leave accounts behind.">
        <p>
          An agency owner knows the contract ended. The administrator sees an
          active editor. The project lead knows one file is still due. Today,
          resolving that conflict can mean checking a spreadsheet, a chat thread
          and each tool’s member list.
        </p>
        <p>
          Vespera’s planned review puts that context beside each permission, so
          the administrator can see what still needs checking.
        </p>
      </Split>
      <div className="soft">
        <Split
          label="How it will work"
          title="A recommendation you can question."
        >
          <Steps
            rows={[
              [
                "Gather evidence",
                "Match a contractor to a workspace, project status, permission level and last recorded activity. Inactivity alone cannot prove a role has ended.",
              ],
              [
                "Review the suggestion",
                "AI would explain why access might be unnecessary and highlight missing evidence. A person checks ongoing tasks and ownership before approving any change.",
              ],
              [
                "Record a decision",
                "Keep, reduce, remove or revisit access. The intended history pairs the decision and reason with the reviewer and time, so the next administrator can follow up.",
              ],
            ]}
          />
        </Split>
      </div>
      <Split title="What’s available today?" label="Security and development">
        <p>
          The interactive demo uses fictional records and prewritten
          recommendations. It never calls a model or connects to your workspace.
          Live connections, automated evidence gathering and persistent review
          history are future work.
        </p>
        <Directory
          links={[
            ["Integration plans", "/vespera/integrations"],
            ["Product roadmap", "/vespera/roadmap"],
            ["Security and privacy", "/security"],
            ["Vespera pricing", "/vespera/pricing"],
          ]}
        />
      </Split>
      <ProductPricing />
      <FAQ title="Vespera FAQ" rows={productFAQ} />
      <Beta />
    </>
  );
}
