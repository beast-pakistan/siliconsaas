import type { Metadata } from "next";
import { CaseStudyPage } from "../../../components/CaseStudyPage";

export const metadata: Metadata = { title: "Client platform case study — SiliconSaaS", description: "A representative client-owned software pattern from SiliconSaaS." };

export default function ClientPlatformStudy() { return <CaseStudyPage study={{ eyebrow: "Client software · Representative pattern", title: <>From scattered work<br />to one clear handoff.</>, lead: "A representative example of how we turn a multi-tool client workflow into software the client owns.", labels: ["Before", "Build", "After"], sectionTitle: <>Make the work<br />visible.</>, paragraphs: ["The starting point is often a workflow spread across messages, spreadsheets, and manual reminders. We map the people, decisions, and handoffs before writing software.", "The first version focuses on the smallest useful loop, then grows with the team. Ownership, handover, and support are agreed before development begins."], highlightKicker: "Client-owned by design", highlightTitle: <>Build the system<br />your team can keep.</>, cta: "Discuss a build" }} />; }
