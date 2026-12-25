import Link from "next/link";
export const metadata = { title: "Page not found — SiliconSaaS" };
export default function Missing() {
  return (
    <section className="page-hero simple">
      <div className="wrap narrow">
        <p className="kicker">404</p>
        <h1>We can’t find that page.</h1>
        <p className="lead">Check the link or start again from the studio.</p>
        <Link className="button" href="/">
          Back home
        </Link>
      </div>
    </section>
  );
}
