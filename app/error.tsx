"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="page-hero simple">
      <div className="wrap narrow">
        <h1>This page couldn’t load.</h1>
        <p role="alert">Please retry or return to the homepage.</p>
        <button className="button" onClick={reset}>
          Try again
        </button>{" "}
        <Link className="under" href="/">
          Back home
        </Link>
      </div>
    </section>
  );
}
