import Link from "next/link";
import { groups, studio } from "../lib/site";
export function SiteFooter() {
  return (
    <footer className="wrap site-footer">
      <div className="foot-top">
        <Link prefetch={false} className="brand" href="/">
          <span className="symbol" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          {studio.name}
        </Link>
        <a href={"mailto:" + studio.email}>{studio.email}</a>
        <a href={studio.whatsapp}>WhatsApp</a>
        {studio.socials.map(([key, url]) => (
          <a key={url} href={url}>
            {key}
          </a>
        ))}
      </div>
      <nav aria-label="Footer navigation">
        {Object.entries(groups).map(([name, links]) => (
          <div key={name}>
            <p className="kicker">{name}</p>
            {links.map(([label, href]) => (
              <Link prefetch={false} key={href} href={href}>
                {label}
              </Link>
            ))}
          </div>
        ))}
      </nav>
      <div className="foot-top">
        <span>
          © {new Date().getFullYear()} {studio.name}
        </span>
        <Link prefetch={false} href="/pricing">
          Pricing
        </Link>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
