import { CaseStudyPage } from "../../../components/CaseStudyPage";
import { CTA } from "../../../components/Shared";
import { Experiment } from "../../../components/Tools";
import { meta } from "../../../lib/seo";
export const metadata = meta(
  "/work/ai-efficiency",
  "AI request efficiency experiment",
  "Compare estimated tokens and input costs for two editable support ticket prompts and examine quality risks.",
);
export default function Page() {
  return (
    <CaseStudyPage
      index={1}
      title="What does a one-word answer cost?"
      lead="A classifier may return a single label but read a full support history on every call. Try removing the context that doesn’t affect routing."
    >
      <Experiment />
      <CTA
        title="Review a real workflow."
        items={[
          ["Request AI review", "/contact?service=ai-review"],
          ["Calculate AI costs", "/tools/ai-cost-calculator"],
        ]}
      />
    </CaseStudyPage>
  );
}
