import { notFound } from "next/navigation";
import { pages } from "../../lib/pages";
import { meta } from "../../lib/seo";
import { Hero, Directory } from "../../components/Shared";
export function generateStaticParams() {
  return Object.keys(pages).map((section) => ({ section }));
}
export const dynamicParams = false;
type Props = { params: Promise<{ section: string }> };
export async function generateMetadata({ params }: Props) {
  const { section } = await params;
  const page = pages[section] ?? notFound();
  return meta("/" + section, page.title, page.lead);
}
export default async function Page({ params }: Props) {
  const { section } = await params;
  const page = pages[section] ?? notFound();
  return (
    <>
      <Hero label="SiliconSaaS" title={page.title} lead={page.lead} />
      <div className="wrap reading block">
        <aside>
          <p className="kicker">On this page</p>
          <Directory
            links={page.sections.map(([heading], i) => [heading, "#part-" + i])}
          />
        </aside>
        <div className="prose">
          {page.sections.map(([heading, body], i) => (
            <section key={heading} id={"part-" + i}>
              <h2>{heading}</h2>
              <p>{body}</p>
            </section>
          ))}
          <Directory links={page.links} />
        </div>
      </div>
    </>
  );
}
