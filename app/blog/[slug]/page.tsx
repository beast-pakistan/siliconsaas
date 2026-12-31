import { notFound } from "next/navigation";
import { articles, readingTime } from "../../../lib/articles";
import { meta, Schema, base, organization } from "../../../lib/seo";
import { Hero, Crumbs, Directory, Actions } from "../../../components/Shared";
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function getArticle({ params }: Props) {
  const { slug } = await params;
  return articles.find((a) => a.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const a = await getArticle(props);
  return meta("/blog/" + a.slug, a.title, a.lead, a.published);
}
export default async function Page(props: Props) {
  const a = await getArticle(props),
    path = "/blog/" + a.slug;
  return (
    <>
      <Schema
        data={[
          {
            "@type": "Article",
            headline: a.title,
            description: a.lead,
            datePublished: a.published,
            author: { "@id": organization["@id"] },
            publisher: { "@id": organization["@id"] },
            mainEntityOfPage: base + path,
            image: base + "/social/studio",
          },
        ]}
      />
      <Crumbs
        items={[
          ["Blog", "/blog"],
          [a.category, path],
        ]}
      />
      <Hero label={a.category} title={a.title} lead={a.lead}>
        <p>
          SiliconSaaS · <time dateTime={a.published}>{a.published}</time> ·{" "}
          {readingTime(a)}
        </p>
      </Hero>
      <div className="wrap reading block">
        <aside>
          <p className="kicker">Table of contents</p>
          <Directory
            links={a.sections.map(([title], i) => [title, "#section-" + i])}
          />
        </aside>
        <div className="prose">
          <article>
            {a.sections.map(([title, body], i) => (
              <section key={title} id={"section-" + i}>
                <h2>{title}</h2>
                {body.split("\n\n").map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </section>
            ))}
            <Actions
              items={a.secondaryAction ? [a.action, a.secondaryAction] : [a.action]}
            />
          </article>
          <section className="block">
            <h2>Related articles</h2>
            <Directory
              links={articles
                .filter((b) => b.category === a.category && b !== a)
                .map((b) => [b.title, "/blog/" + b.slug])}
            />
          </section>
        </div>
      </div>
    </>
  );
}
