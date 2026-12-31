import { notFound } from "next/navigation";
import Image from "next/image";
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
  return meta("/blog/" + a.slug, a.title, a.lead, a.published, a.cover);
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
            image: base + (a.cover?.src ?? "/social/studio"),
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
      <div className={"wrap reading block" + (a.cover ? " illustrated" : "")}>
        <aside>
          <p className="kicker">Table of contents</p>
          <Directory
            links={a.sections.map(([title], i) => [title, "#section-" + i])}
          />
        </aside>
        <div className="prose">
          <article>
            {a.sections.map(([title, body, extra], i) => (
              <section key={title} id={"section-" + i}>
                <h2>{title}</h2>
                {extra?.figure && (
                  <figure className={"article-figure " + extra.figure.side}>
                    <Image
                      src={extra.figure.src}
                      alt={extra.figure.alt}
                      width={1080}
                      height={1080}
                      unoptimized
                    />
                    <figcaption>
                      <a
                        href={extra.figure.src}
                        aria-label={"Download PNG — " + extra.figure.label}
                        download={a.slug + "-" + extra.figure.src.split("/").pop()}
                      >
                        Download PNG
                      </a>
                    </figcaption>
                  </figure>
                )}
                {body.split("\n\n").map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {extra?.prompt && <blockquote className="article-prompt">{extra.prompt}</blockquote>}
                {extra?.sources && (
                  <div className="article-links">
                    {extra.sources.map(([text, href]) => (
                      <a key={href} href={href}>{text}</a>
                    ))}
                  </div>
                )}
              </section>
            ))}
            <Actions
              items={a.secondaryAction ? [a.action, a.secondaryAction] : [a.action]}
            />
            {a.cover && (
              <div className="article-links">
                <a href={a.cover.src} download={a.slug + ".png"}>
                  Download the social cover (1200 × 630 PNG)
                </a>
              </div>
            )}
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
