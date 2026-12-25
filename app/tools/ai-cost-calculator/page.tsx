import { Hero, CTA } from "../../../components/Shared";
import { Calculator } from "../../../components/Tools";
import { meta } from "../../../lib/seo";
export const metadata = meta(
  "/tools/ai-cost-calculator",
  "AI cost calculator",
  "Enter monthly requests, token counts and manual rates to compare spend, optimized costs and annual savings.",
);
export default function Page() {
  return (
    <>
      <Hero
        label="Free tool"
        title="AI cost calculator"
        lead="What would a smaller request or a lower rate mean for your monthly bill? Test a scenario using your own numbers."
      />
      <Calculator />
      <CTA
        title="Find the source of your AI costs."
        items={[
          ["Discuss AI optimization", "/contact?service=ai-optimization"],
          ["See the experiment", "/work/ai-efficiency"],
        ]}
      />
    </>
  );
}
