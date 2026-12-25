import { Suspense } from "react";
import Link from "next/link";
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
        <Link
          prefetch={false}
          href={product.demo}
          className="product-window hero-window"
          aria-label="Try the Vespera demo with Jamie Lee"
        >
          <div className="window-top">
            <span className="window-brand">
              <span className="vmark" aria-hidden />
              Vespera
            </span>
            <span className="window-state">Access review · Demo</span>
          </div>
          <div className="window-body">
            <div className="window-crumb">
              Meridian workspace <span>/</span> Access review
            </div>
            <div className="window-title">
              <div>
                <span className="window-eyebrow">Review 04</span>
                <h2>Jamie Lee</h2>
                <p>Brand design contractor</p>
              </div>
              <span className="review-status">Decision needed</span>
            </div>
            <div className="window-split">
              <div>
                <span className="window-label">Current access</span>
                <strong className="window-value">Editor</strong>
              </div>
              <div>
                <span className="window-label">Last activity</span>
                <strong className="window-value">12 days ago</strong>
              </div>
            </div>
            <div className="window-callout">
              <span className="ai-label">AI recommendation</span>
              <strong>Review editor access</strong>
              <p>
                The Meridian project is complete. Jamie still has access to the
                workspace.
              </p>
            </div>
            <div className="window-foot">
              <span>
                <span className="signal-dot" />
                Evidence ready
              </span>
              <span>Try demo ↗</span>
            </div>
          </div>
        </Link>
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
              Studio North has delivered the Meridian brand kit. Check the
              evidence, read the sample recommendation and decide whether Jamie
              still needs to edit files. Only the demo changes.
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
          <Suspense fallback={null}>
            <Review />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
