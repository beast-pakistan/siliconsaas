import Link from "next/link";
import { StudioHero, Feature } from "../components/Product";
import {
  Actions,
  Work,
  Process,
  Founder,
  FAQ,
  CTA,
} from "../components/Shared";
import { faq } from "../lib/faq";
import { meta } from "../lib/seo";
export const metadata = meta(
  "/",
  "Software product studio",
  "Meet Vespera, build a custom application with SiliconSaaS, or reduce the cost of running your AI product.",
);
export default function Home() {
  return (
    <>
      <StudioHero />
      <Feature home />
      <section className="services wrap" id="services">
        <p className="kicker">Client services</p>
        <h2>
          Build a product.
          <br />
          Improve an existing one.
        </h2>
        <div className="service-grid">
          <article>
            <h3>Software development</h3>
            <p>
              Replace a spreadsheet workflow, launch a first version or build a
              subscription product. We agree on ownership and handover before
              writing code.
            </p>
            <Link
              prefetch={false}
              className="under"
              href="/services/custom-software-development"
            >
              Explore custom software
            </Link>
          </article>
          <article>
            <h3>AI application improvements</h3>
            <p>
              Find out which requests drive your bill. We review data handling
              and reliability, then compare changes against examples your team
              trusts.
            </p>
            <Link
              prefetch={false}
              className="under"
              href="/services/ai-cost-optimization"
            >
              Explore AI optimization
            </Link>
          </article>
        </div>
        <Actions
          items={[
            ["Explore services", "/services"],
            ["View work", "/work"],
          ]}
        />
      </section>
      <div className="soft">
        <Work />
      </div>
      <section className="why-us wrap" id="why-us">
        <p className="kicker">Why SiliconSaaS</p>
        <h2>Software you can take over.</h2>
        <div className="why-us-grid">
          {[
            [
              "Clear ownership",
              "Know where the code lives, who can deploy it and which services you’ll pay for.",
            ],
            [
              "A working first release",
              "Review the task that matters most while there’s still time to change direction.",
            ],
            [
              "Measurable improvements",
              "Compare AI cost per successful task alongside quality and failure rates.",
            ],
          ].map(([title, text], i) => (
            <article key={title}>
              <span className="why-number">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <div className="soft">
        <Process />
      </div>
      <section className="contact" id="pricing">
        <div className="wrap">
          <div>
            <p className="kicker">Project pricing</p>
            <h2>A quote for your scope.</h2>
          </div>
          <div>
            <p>
              Choose the roles, features and integrations you need. Turn them
              into a brief for an individual quotation.
            </p>
            <Actions
              items={[
                ["Pricing", "/pricing"],
                ["Build a brief", "/pricing#estimate"],
              ]}
            />
          </div>
        </div>
      </section>
      <Founder />
      <FAQ
        rows={[
          faq["Custom development"][0],
          faq["Software ownership"][0],
          faq.Vespera[0],
          faq.Maintenance[0],
        ]}
      />
      <CTA title="Tell us what you’re working on." />
    </>
  );
}
