import { Hero, Split, Directory, Status } from "../../components/Shared";
import { products } from "../../lib/site";
import { meta } from "../../lib/seo";
export const metadata = meta(
  "/products",
  "Studio products",
  "Discover Vespera, the flagship SaaS product SiliconSaaS is developing for agency owners and administrators.",
);
export default function Page() {
  return (
    <>
      <Hero
        label="Our products"
        title="Software we build and operate."
        lead="Our first product tackles a question that comes up at the end of every agency project. Which contractors still need access?"
      />
      {products.map((p, i) => (
        <Split
          key={p.path}
          label={i ? "Studio product" : "Flagship product"}
          title={p.name}
        >
          <p>{p.description}</p>
          {i === 0 ? <Status /> : p.stage}
          <Directory
            links={[
              ["Explore " + p.name, p.path],
              ["Try demo", p.demo],
              [p.signup, p.waitlist],
            ]}
          />
        </Split>
      ))}
    </>
  );
}
