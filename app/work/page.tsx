import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Work — SiliconSaaS", description: "Products and software systems built by SiliconSaaS." };

const studies = [
  { href: "/work/vespera", label: "Own product · In beta", title: "Vespera", text: "An access review system for agencies that need to close the loop after a project ends." },
  { href: "/work/ai-efficiency", label: "AI systems · Practice", title: "Make every token count.", text: "A practical approach to finding exposed credentials, oversized requests, and hidden AI operating cost." },
  { href: "/work/client-platform", label: "Client software · Representative", title: "A clearer client handoff.", text: "A representative platform pattern for turning a scattered agency workflow into one dependable workspace." }
];

export default function WorkPage() { return <main><section className="page-hero simple"><div className="wrap narrow"><p className="kicker">Selected work</p><h1>Useful software,<br/>made deliberate.</h1><p className="lead">Our own products and client systems start with a real problem, a clear owner, and a first version worth shipping.</p></div></section><section className="case-grid wrap">{studies.map((study) => <article className="case-card" key={study.href}><p className="kicker">{study.label}</p><h2>{study.title}</h2><p>{study.text}</p><Link className="under" href={study.href}>Read the case study</Link></article>)}</section><section className="page-cta"><div className="wrap"><h2>Have a problem<br/>worth solving?</h2><Link className="button" href="/contact">Discuss a project</Link></div></section></main>; }
