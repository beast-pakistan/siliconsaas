import type { Metadata } from "next";
import { CaseStudyPage } from "../../../components/CaseStudyPage";

export const metadata: Metadata = { title: "AI efficiency case study — SiliconSaaS", description: "SiliconSaaS helps teams find hidden cost and security risk in AI applications." };

export default function AIEfficiencyStudy() { return <CaseStudyPage study={{ eyebrow: "AI systems · Practice", title: <>Lower the hidden<br />cost of AI.</>, lead: "AI applications can be expensive in ways that don’t show up in the first invoice: exposed keys, repeated work, and oversized requests.", labels: ["Look for", "Measure", "Improve"], sectionTitle: <>Follow the request<br />all the way through.</>, paragraphs: ["We examine what the app sends for one task, how often it runs, and which parts of the input the model actually needs.", "Then we compare output quality and token use before and after the change. The goal is not simply fewer tokens—it is a safer, more predictable system."], highlightKicker: "A useful first step", highlightTitle: <>Bring one expensive<br />AI workflow.</>, cta: "Discuss an app review" }} />; }
