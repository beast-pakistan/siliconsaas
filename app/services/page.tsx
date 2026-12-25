import Link from "next/link";
import { Hero, Process, CTA } from "../../components/Shared";
import { services } from "../../lib/services";
import { meta } from "../../lib/seo";
export const metadata = meta(
  "/services",
  "Software and AI services",
  "Find a development, product review or maintenance engagement for your team, from first prototype to ongoing operations.",
);
export default function Page() {
  return (
    <>
      <Hero
        label="Services"
        title="Build a product. Improve what exists."
        lead="Choose a starting point based on what you need next, from a first working prototype to a smaller AI bill."
      />
      <section className="service-detail wrap">
        {services.map((s, i) => (
          <article key={s.path}>
            <p className="kicker">0{i + 1}</p>
            <h2>{s.name}</h2>
            <p>{s.lead}</p>
            <Link className="under" href={s.path}>
              Explore {s.name.toLowerCase()}
            </Link>
          </article>
        ))}
      </section>
      <Process />
      <CTA />
    </>
  );
}
