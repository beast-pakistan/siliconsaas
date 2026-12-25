import { Hero, FAQ, CTA } from "../../components/Shared";
import { meta } from "../../lib/seo";
import { faq } from "../../lib/faq";
export const metadata = meta(
  "/faq",
  "Frequently asked questions",
  "Answers about development, handover, pricing, AI reviews, Vespera, support and how we handle enquiries.",
);
export default function Page() {
  return (
    <>
      <Hero
        label="FAQ"
        title="Questions before you start."
        lead="Find out what to bring to a project discussion, what you’ll own and how to try Vespera."
      />
      {Object.entries(faq).map(([title, rows]) => (
        <FAQ key={title} title={title} rows={rows} />
      ))}
      <CTA title="Still have a question?" items={[["Contact", "/contact"]]} />
    </>
  );
}
