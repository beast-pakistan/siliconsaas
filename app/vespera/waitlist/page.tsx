import { Hero } from "../../../components/Shared";
import { Intake } from "../../../components/Forms";
import { meta } from "../../../lib/seo";
import { product } from "../../../lib/site";
export const metadata = meta(
  product.waitlist,
  "Vespera private beta waitlist",
  "Register your interest in early access to Vespera for agency contractor reviews.",
);
export default function Page() {
  return (
    <>
      <Hero
        label={"Vespera · " + product.stage}
        title={product.signup + "."}
        lead="We’ll use your email to contact you about early access. Joining doesn’t reserve a place or commit you to a paid plan."
      />
      <Intake kind="waitlist" />
    </>
  );
}
