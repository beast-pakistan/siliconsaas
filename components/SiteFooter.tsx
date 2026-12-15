import Link from "next/link";

export function SiteFooter() {
  return <footer className="wrap site-footer"><div><Link className="brand" href="/"><span className="symbol" aria-hidden="true"><i></i><i></i><i></i></span>SiliconSaaS</Link><p className="footer-meta">Founded in 2025 · Moeed Mirza</p></div><nav aria-label="Footer navigation"><Link href="/work">Work</Link><Link href="/story">Founding story</Link><Link href="/careers">Careers</Link><Link href="/contact">Contact</Link></nav></footer>;
}
