import { Hero, CTA, Directory } from "../../components/Shared";
import { studio } from "../../lib/site";
import { meta } from "../../lib/seo";
export const metadata = meta(
  "/story",
  "The founding story",
  "Why Moeed Mirza founded SiliconSaaS in 2025 and how the studio’s own products relate to its client work.",
);
export default function Page() {
  return (
    <>
      <Hero
        label="Founding story"
        title="Who looks after the work once it’s delivered?"
        lead={
          studio.founder +
          " founded SiliconSaaS in " +
          studio.founded +
          " around a simple idea. A good piece of software should leave its owner with fewer unanswered questions."
        }
      />
      <section className="story-timeline wrap">
        {[
          [
            String(studio.founded),
            "A product studio",
            "SiliconSaaS brings two kinds of work together. We build products we operate ourselves and develop systems that clients take over.",
          ],
          [
            "01",
            "The question behind Vespera",
            "When a project ends, agencies can lose track of the accounts they opened along the way. Our flagship product is in development to help administrators decide what should stay open.",
          ],
          [
            "02",
            "The client’s side of handover",
            "For a custom application, the same concern takes a different form. Can someone else deploy it, restore it and tell which accounts they control? That’s why we define ownership at the start.",
          ],
        ].map(([year, title, copy]) => (
          <article key={year}>
            <span>{year}</span>
            <div>
              <h2>{title}</h2>
              <p>{copy}</p>
            </div>
          </article>
        ))}
        <Directory
          links={[
            ["Meet the studio", "/about"],
            ["See the Vespera case study", "/work/vespera"],
          ]}
        />
      </section>
      <CTA />
    </>
  );
}
