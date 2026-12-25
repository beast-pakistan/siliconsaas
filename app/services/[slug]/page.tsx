import { notFound } from "next/navigation";
import { services } from "../../../lib/services";
import { meta, Schema, organization } from "../../../lib/seo";
import {
  Hero,
  Split,
  Directory,
  FAQ,
  CTA,
  Crumbs,
} from "../../../components/Shared";
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function service({ params }: Props) {
  const { slug } = await params;
  return services.find((s) => s.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const s = await service(props);
  return meta(s.path, s.name, s.lead);
}
export default async function Page(props: Props) {
  const s = await service(props);
  return (
    <>
      <Schema
        data={[
          {
            "@type": "Service",
            serviceType: s.name,
            description: s.scope,
            provider: { "@id": organization["@id"] },
          },
        ]}
      />
      <Crumbs
        items={[
          ["Services", "/services"],
          [s.name, s.path],
        ]}
      />
      <Hero
        label={s.name}
        title={s.title}
        lead={s.lead}
        actions={[
          [s.action, s.contact],
          ["Pricing", "/pricing"],
        ]}
      />
      <Split title="What’s included" label={s.name}>
        <p>{s.scope}</p>
        <h3>Deliverables</h3>
        <p>{s.delivery}</p>
      </Split>
      <div className="soft">
        <Split title="How we work">
          <p>{s.process}</p>
          <Directory links={[s.example]} />
        </Split>
      </div>
      <Split title="Pricing and timing">
        <p>{s.cost}</p>
        <p>{s.time}</p>
      </Split>
      <FAQ rows={s.faq} />
      <Split title="Related services">
        <Directory
          links={s.related.map((i) => [services[i].name, services[i].path])}
        />
      </Split>
      <CTA
        title={s.name}
        items={[
          [s.action, s.contact],
          ["Book a call", "/book-a-call"],
        ]}
      />
    </>
  );
}
