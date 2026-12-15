"use client";

import Link from "next/link";
import { useState } from "react";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header><div className="wrap nav">
    <Link className="brand" href="/" onClick={close}><span className="symbol" aria-hidden="true"><i></i><i></i><i></i></span>SiliconSaaS</Link>
    <button className="menu-toggle page-menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}><span className="menu-icon" aria-hidden="true"></span></button>
    <nav id="site-nav" className={open ? "is-open" : ""} aria-label="Main navigation">
      <Link href="/vespera" onClick={close}>Vespera</Link><Link href="/work" onClick={close}>Work</Link><Link href="/services" onClick={close}>Services</Link><Link href="/story" onClick={close}>Story</Link><Link href="/contact" onClick={close}>Pricing</Link><Link className="contact-nav" href="/contact" onClick={close}>Email us</Link>
    </nav>
  </div></header>;
}
