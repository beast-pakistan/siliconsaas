import { Hero, ProductPricing, FAQ, Beta } from "../../../components/Shared";
import { meta } from "../../../lib/seo";
import { productFAQ } from "../../../lib/faq";
import { product } from "../../../lib/site";
export const metadata = meta(
  "/vespera/pricing",
  "Vespera pricing and early access",
  "Learn what the private beta waitlist covers and how Vespera pricing will be communicated.",
);
export default function Page() {
  return (
    <>
      <Hero
        label={"Vespera · " + product.stage}
        title="Early access for agencies."
        lead="Explore the workflow with fictional data while we develop the product. The demo is open without registration."
        actions={[["Try demo", product.demo]]}
      />
      <ProductPricing />
      <FAQ title="Early access questions" rows={productFAQ.slice(0, 3)} />
      <Beta />
    </>
  );
}
