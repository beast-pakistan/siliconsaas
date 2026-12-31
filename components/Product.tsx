import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { Review } from "./Review";
import { Actions, Status } from "./Shared";
import { product } from "../lib/site";
export function StudioHero({ vespera = false }: { vespera?: boolean }) {
  return (
    <section className="hero product-hero">
      <div className="wrap hero-inner">
        <div className="intro">
          <p className="kicker">
            <span className="rule" />{" "}
            {vespera ? "Vespera by SiliconSaaS" : "Software product studio"}
          </p>
          <h1>
            {vespera
              ? "Know who still has access."
              : "We build software businesses can depend on."}
          </h1>
          <p className="lead">
            {vespera
              ? "When a client project ends, agency owners and administrators need to know which contractors still have access. Vespera is being built to bring those decisions into one review."
              : "SiliconSaaS builds its own SaaS products and develops custom software for businesses. We also help teams improve AI applications and reduce running costs."}
          </p>
          {vespera && (
            <p className="hero-note">
              <span className="signal-dot" />
              {product.stage}
            </p>
          )}
          <Actions
            items={
              vespera
                ? [
                    [product.signup, product.waitlist],
                    ["Try demo", product.demo],
                  ]
                : [
                    ["Start a project", "/contact"],
                    ["Explore our products", "/products"],
                  ]
            }
          />
        </div>
        <figure className="vespera-preview">
          <a href="/images/vespera-overview.webp" aria-label="View the full-size Vespera dashboard">
            <Image
              src="/images/vespera-overview.webp"
              width={1440}
              height={810}
              alt="Vespera dashboard showing recorded access by person, tool, status and deadline in an example workspace"
              preload
              unoptimized
            />
          </a>
          <figcaption>
            <span>Vespera · Example workspace</span>
            <Link prefetch={false} href={product.demo}>Try demo</Link>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
export function Feature({ home = false }: { home?: boolean }) {
  return (
    <section className="product" id="vespera">
      <div className="wrap">
        <div className="product-bar">
          <span className="product-name">
            <span className="vmark" aria-hidden />
            Vespera
          </span>
          <Status />
        </div>
        <div className="product-grid">
          <div>
            <p className="kicker">
              {home ? "Our flagship product" : "Interactive preview"}
            </p>
            <h2>
              {home
                ? "The project ended. Who still has access?"
                : "Make the call on Jamie’s access."}
            </h2>
            <p className="section-copy">
              {home
                ? "Marta’s Slack access was due to end on December 17. The activity history shows the removal failed. Vespera brings those records together so your team knows what to check in Slack."
                : "Studio North has delivered the Meridian brand kit. Check the evidence, read the sample recommendation and decide whether Jamie still needs to edit files. Only the demo changes."}
            </p>
            <Actions
              items={
                home
                  ? [
                      ["Explore Vespera", product.path],
                      ["Try demo", product.demo],
                    ]
                  : [
                      ["Try demo", product.demo],
                      ["View roadmap", "/vespera/roadmap"],
                    ]
              }
            />
          </div>
          {home ? (
            <figure className="vespera-preview">
              <a href="/images/vespera-access-record.webp" aria-label="View the full-size Vespera access record">
                <Image
                  src="/images/vespera-access-record.webp"
                  width={1440}
                  height={810}
                  alt="Vespera shows Marta Jansen’s Slack access marked for review and a failed removal in her activity history."
                  unoptimized
                />
              </a>
              <figcaption>
                <span>Example access record</span>
                <a href="/images/vespera-access-record.webp">View full size</a>
              </figcaption>
            </figure>
          ) : (
            <Suspense fallback={null}>
              <Review />
            </Suspense>
          )}
        </div>
      </div>
    </section>
  );
}
