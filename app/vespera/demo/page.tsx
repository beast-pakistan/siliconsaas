import { Hero, Beta } from "../../../components/Shared";
import { Review } from "../../../components/Review";
import { meta } from "../../../lib/seo";
export const metadata = meta(
  "/vespera/demo",
  "Interactive Vespera demo",
  "Review fictional contractor activity, confirm an access decision and inspect its history without connecting an account.",
);
export default function Page() {
  return (
    <>
      <Hero
        label="Vespera demo"
        title="Run an access review."
        lead="Choose a contractor, inspect the evidence and confirm a decision. This simulation uses fictional data and resets when you leave. No real permissions change."
      />
      <div className="product">
        <div className="wrap narrow block">
          <Review full />
        </div>
      </div>
      <Beta />
    </>
  );
}
