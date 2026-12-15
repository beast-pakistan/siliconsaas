import type { Metadata } from "next";
import { CaseStudyPage } from "../../../components/CaseStudyPage";

export const metadata: Metadata = { title: "Vespera case study — SiliconSaaS", description: "How SiliconSaaS is building Vespera for agency access reviews." };

export default function VesperaStudy() { return <CaseStudyPage study={{ eyebrow: "Own product · Coming to beta", title: <>Access decisions,<br />with evidence.</>, lead: "Vespera started with a simple agency problem: access given for a project often outlives the project itself.", labels: ["Problem", "Product", "Stage"], sectionTitle: <>The handoff<br />wasn’t the end.</>, paragraphs: ["Agencies work across client accounts, contractors, and connected tools. When a project closes, someone still has to decide who needs access and why.", "Vespera brings project status, current permission, recent activity, and supporting evidence into one review. AI recommends what to do; an administrator makes the decision."], highlightKicker: "Product principle", highlightTitle: <>Recommend clearly.<br />Decide deliberately.</>, cta: "Join the beta conversation" }} />; }
