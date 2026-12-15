import Link from "next/link";

type CaseStudy = {
  eyebrow: string;
  title: React.ReactNode;
  lead: string;
  labels: [string, string, string];
  sectionTitle: React.ReactNode;
  paragraphs: [string, string];
  highlightKicker: string;
  highlightTitle: React.ReactNode;
  cta: string;
};

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  return <main><section className="page-hero simple"><div className="wrap narrow"><p className="kicker">{study.eyebrow}</p><h1>{study.title}</h1><p className="lead">{study.lead}</p></div></section><section className="case-story wrap"><div className="case-meta">{study.labels.map((label) => <span key={label}>{label}</span>)}</div><div className="case-columns"><div><h2>{study.sectionTitle}</h2></div><div><p>{study.paragraphs[0]}</p><p>{study.paragraphs[1]}</p></div></div></section><section className="case-highlight"><div className="wrap"><p className="kicker">{study.highlightKicker}</p><h2>{study.highlightTitle}</h2><Link className="button" href="/contact">{study.cta}</Link></div></section></main>;
}
