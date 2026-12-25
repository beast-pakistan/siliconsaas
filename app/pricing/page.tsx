import {
  Hero,
  Plan,
  ProductPricing,
  FAQ,
  Actions,
} from "../../components/Shared";
import { Estimator } from "../../components/Forms";
import { services } from "../../lib/services";
import { meta } from "../../lib/seo";
export const metadata = meta(
  "/pricing",
  "Project pricing and scope estimator",
  "Compare scope, deliverables and timing for six software services. Generate a project brief and request a tailored quotation.",
);
export default function Page() {
  return (
    <>
      <Hero
        title="What goes into your quote?"
        label="Pricing"
        lead="We price development and review work around the agreed deliverables, systems involved and timeline. Choose a service or start with one workflow."
        actions={[
          ["Build a project brief", "#estimate"],
          ["Vespera pricing", "/vespera/pricing"],
        ]}
      />
      <section className="wrap block">
        <h2>Service quotations</h2>
        <div className="service-grid">
          {services.map((s) => (
            <Plan key={s.id} title={s.name} price={s.price} scope={s.cost}>
              <p>{s.delivery}</p>
              <p>{s.time}</p>
              <Actions
                items={[
                  [s.action, s.contact],
                  ["Service details", s.path],
                ]}
              />
            </Plan>
          ))}
        </div>
      </section>
      <div className="soft">
        <Estimator />
      </div>
      <ProductPricing />
      <FAQ
        title="Before you commit"
        rows={[
          [
            "What will the quote specify?",
            "Deliverables, out-of-scope items, acceptance criteria, timeline, fees, currency and payment dates. We agree on any milestone payments and third-party costs before work starts.",
          ],
          [
            "Who owns the software?",
            "Client-specific software is yours under the agreed transfer terms. We identify third-party licenses and existing components separately.",
          ],
          [
            "Can we add support?",
            "Yes. Discuss fixes, upgrades, response expectations and maintenance separately so you know what happens after handover.",
          ],
        ]}
      />
    </>
  );
}
