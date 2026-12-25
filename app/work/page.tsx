import { Hero, Work, CTA } from "../../components/Shared";
import { meta } from "../../lib/seo";
export const metadata = meta(
  "/work",
  "Selected work",
  "Try our agency access review, compare AI requests and explore a simulated client handover.",
);
export default function Page() {
  return (
    <>
      <Hero
        label="Portfolio"
        title="See the software at work."
        lead="Explore a product in development, an engineering experiment and a fictional client portal. Each lets you make a decision and see the result."
      />
      <Work />
      <CTA />
    </>
  );
}
