import Link from "next/link";
import { type ReactNode } from "react";
import { product, studio, type Pair } from "../lib/site";
import { Schema, base } from "../lib/seo";
import { vesperaPlans } from "../lib/services";
export function Actions({ items }: { items: Pair[] }) {
  return (
    <div className="actions">
      {items.map(([text, url], i) => (
        <Link
          prefetch={false}
          className={i ? "under" : "button"}
          key={url}
          href={url}
        >
          {text}
        </Link>
      ))}
    </div>
  );
}
export function Hero({
  label,
  title,
  lead,
  actions,
  children,
}: {
  label: string;
  title: string;
  lead: string;
  actions?: Pair[];
  children?: ReactNode;
}) {
  return (
    <section className="page-hero simple">
      <div className="wrap narrow">
        <p className="kicker">
          <span className="rule" /> {label}
        </p>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {actions && <Actions items={actions} />}
        {children}
      </div>
    </section>
  );
}
export function Crumbs({ items }: { items: Pair[] }) {
  const links: Pair[] = [["Home", "/"], ...items];
  return (
    <>
      <nav className="crumbs wrap" aria-label="Breadcrumb">
        {links.map(([label, path], i) =>
          i === links.length - 1 ? (
            <span key={path} aria-current="page">
              {label}
            </span>
          ) : (
            <Link prefetch={false} key={path} href={path}>
              {label}
            </Link>
          ),
        )}
      </nav>
      <Schema
        data={[
          {
            "@type": "BreadcrumbList",
            itemListElement: links.map(([name, path], i) => ({
              "@type": "ListItem",
              position: i + 1,
              name,
              item: base + path,
            })),
          },
        ]}
      />
    </>
  );
}
export function CTA({
  title = "What would you like to build?",
  items = [
    ["Start a project", "/contact"],
    ["Book a call", "/book-a-call"],
  ],
}: {
  title?: string;
  items?: Pair[];
}) {
  return (
    <section className="page-cta">
      <div className="wrap">
        <h2>{title}</h2>
        <Actions items={items} />
      </div>
    </section>
  );
}
export function Beta() {
  return (
    <CTA
      title="Interested in early access?"
      items={[
        [product.signup, product.waitlist],
        ["Explore Vespera", product.path],
      ]}
    />
  );
}
export function FAQ({
  title = "Frequently asked questions",
  rows,
}: {
  title?: string;
  rows: Pair[];
}) {
  return (
    <section className="scoping">
      <div className="wrap scope-layout">
        <h2>{title}</h2>
        <div className="scope-list">
          {rows.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Split({
  title,
  label,
  children,
  id,
}: {
  title: string;
  label?: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section className="wrap block columns split" id={id}>
      <div>
        {label && <p className="kicker">{label}</p>}
        <h2>{title}</h2>
      </div>
      <div className="copy">{children}</div>
    </section>
  );
}
export function Steps({ rows }: { rows: Pair[] }) {
  return (
    <div className="rows">
      {rows.map(([title, text]) => (
        <div key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}
export function Directory({ links }: { links: Pair[] }) {
  return (
    <div className="directory">
      {links.map(([label, url]) => (
        <Link prefetch={false} key={url} href={url}>
          {label}
          <span aria-hidden>↗</span>
        </Link>
      ))}
    </div>
  );
}
export async function Founder() {
  const Image = studio.portrait ? (await import("next/image")).default : null;
  return (
    <Split label="Founder" title={studio.founder}>
      {Image && (
        <Image
          src={studio.portrait}
          alt={studio.founder}
          width={240}
          height={240}
        />
      )}
      <p>
        {studio.founder} founded {studio.name} in {studio.founded} to build
        software around the decisions people make at work. Today that includes
        our own agency product, Vespera, and systems clients can run themselves.
      </p>
      <Directory links={[["Read our story", "/story"], ...studio.socials]} />
    </Split>
  );
}
export function Status() {
  return (
    <span className="status">
      {product.stage} —{" "}
      <Link prefetch={false} className="under" href={product.waitlist}>
        {product.signup}
      </Link>
      .
    </span>
  );
}
export function Plan({
  title,
  price,
  scope,
  children,
}: {
  title: string;
  price?: string;
  scope: string;
  children?: ReactNode;
}) {
  return (
    <article>
      <p className="kicker">{price || "Scoped quotation"}</p>
      <h3>{title}</h3>
      <p>{scope}</p>
      {children}
    </article>
  );
}
export function ProductPricing() {
  return (
    <Split title="Vespera pricing" label="Early access">
      {vesperaPlans.length ? (
        vesperaPlans.map((p) => <Plan key={p.name} title={p.name} {...p} />)
      ) : (
        <p>
          Plans and prices haven’t been finalized. Joining the private beta
          waitlist is free and requires no payment details. We’ll share terms
          before you choose to participate.
        </p>
      )}
      <Status />
    </Split>
  );
}
export const work = [
  [
    "Vespera",
    "Product · " + product.stage,
    "Deciding what happens to a contractor’s access after the final handover.",
    "/work/vespera",
  ],
  [
    "AI efficiency",
    "Engineering experiment",
    "Edit two requests and compare the input cost of classifying the same support ticket.",
    "/work/ai-efficiency",
  ],
  [
    "Client portal",
    "Internal demonstration",
    "Run a fictional project from assignment to client approval.",
    "/work/client-platform",
  ],
];
export function Work() {
  return (
    <section className="wrap block">
      <p className="kicker">Selected work</p>
      <div className="case-grid">
        {work.map(([title, label, copy, url]) => (
          <article className="case-card" key={url}>
            <p className="kicker">{label}</p>
            <h2>{title}</h2>
            <p>{copy}</p>
            <Link prefetch={false} className="under" href={url}>
              Explore {title}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
export function Process() {
  return (
    <Split
      title="From first question to handover."
      label="How we work"
      id="process"
    >
      <Steps
        rows={[
          [
            "01 / Map the work",
            "Show us a task, who owns it and what happens when it goes wrong.",
          ],
          [
            "02 / Agree on scope",
            "Choose the first release, acceptance criteria, price and timeline together.",
          ],
          [
            "03 / Build and verify",
            "Review a working flow, test real exceptions and resolve issues before rollout.",
          ],
          [
            "04 / Transfer ownership",
            "Hand over code, deployment notes and access. Agree on who handles updates and support.",
          ],
        ]}
      />
    </Split>
  );
}
