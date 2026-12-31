import Link from "next/link";
import { Hero } from "../../components/Shared";
import { articles, readingTime } from "../../lib/articles";
import { meta } from "../../lib/seo";
export const metadata = meta(
  "/blog",
  "Studio blog",
  "Practical guides to contractor offboarding, automation handovers, AI costs, software maintenance and planning a first release.",
);
export default function Blog() {
  return (
    <>
      <Hero
        label="Studio blog"
        title="Notes on building and running software."
        lead="Practical guides for agency owners, product teams and the people who maintain their software."
      />
      <section className="wrap block">
        {Array.from(new Set(articles.map((a) => a.category))).map(
          (category) => (
            <div className="category" key={category}>
              <h2>{category}</h2>
              <div className="service-grid">
                {articles
                  .filter((a) => a.category === category)
                  .map((a) => (
                    <article key={a.slug}>
                      <p className="kicker">
                        <time dateTime={a.published}>{a.published}</time> ·{" "}
                        {readingTime(a)}
                      </p>
                      <h3>
                        <Link href={"/blog/" + a.slug}>{a.title}</Link>
                      </h3>
                      <p>{a.lead}</p>
                      <Link
                        className="under"
                        href={"/blog/" + a.slug}
                        aria-label={"Read " + a.title}
                      >
                        Read article
                      </Link>
                    </article>
                  ))}
              </div>
            </div>
          ),
        )}
      </section>
    </>
  );
}
