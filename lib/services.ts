import { catalog, type Pair } from "./site";
type Offer = {
  title: string;
  lead: string;
  scope: string;
  delivery: string;
  process: string;
  example: Pair;
  cost: string;
  time: string;
  faq: Pair[];
  related: number[];
  action: string;
  price?: string;
};
const offers: Offer[] = [
  {
    title: "Give your team one place to finish the job.",
    lead: "For operations teams who move the same request between spreadsheets, inboxes and client calls. We build business applications around the handoffs that slow you down.",
    scope:
      "Custom dashboards, internal tools, client portals and workflow automation. We map who can see, edit and approve each record.",
    delivery:
      "A working application, role and permission map, tested data flows, source code and a handover guide.",
    process:
      "Follow one request from intake to approval. Prototype the busiest screen, test exceptions with users, then migrate agreed records and rehearse the switch.",
    example: [
      "Try a client portal with milestones and approvals",
      "/work/client-platform",
    ],
    cost: "We quote by workflow, permission model, integration and migration. A single approvals queue is a smaller scope than replacing a full operations system.",
    time: "Data cleanup and access to third-party systems often determine the rollout date.",
    faq: [
      [
        "Can we keep our spreadsheet?",
        "Yes. An import or export can keep a working reporting process intact while the new application handles approvals.",
      ],
      [
        "Who controls the repository?",
        "We agree where the code will live and who has access before development. Client-specific software is handed over to you.",
      ],
    ],
    related: [1, 5],
    action: "Discuss custom software",
  },
  {
    title: "Build the product behind the subscription.",
    lead: "For founders turning a repeatable service into a SaaS application. A paying customer needs an account, a workspace and a reliable way to manage both.",
    scope:
      "Customer dashboards, invitations, account management and subscription workflows, with data boundaries between organizations and a foundation sized for expected demand.",
    delivery:
      "A deployable application, account and role tests, billing state map, environment setup and operating notes.",
    process:
      "Map signup through cancellation. Model workspaces and roles, build the core paid action, then test upgrades, failed payments and recovery before launch.",
    example: ["Explore the design of an agency SaaS product", "/work/vespera"],
    cost: "Plans, billing events, data isolation and administrator tools shape the quote. We separate launch requirements from later scale work.",
    time: "Provider setup, subscription edge cases and cross-account tests add time beyond the first working dashboard.",
    faq: [
      [
        "Can we launch with manual billing?",
        "Yes. Start with manually assigned plans if volume allows, and define how an account changes state when payment arrives.",
      ],
      [
        "How do you scope capacity?",
        "We ask about active accounts, peak concurrency and large jobs, then agree on a representative load test.",
      ],
    ],
    related: [2, 5],
    action: "Discuss SaaS development",
  },
  {
    title: "Test one product decision first.",
    lead: "For founders with more feature requests than evidence. We help you choose the smallest useful product a real user can complete a task with.",
    scope:
      "Product scoping, feature prioritization, prototyping, development, testing, launch preparation and a plan for the first iteration.",
    delivery:
      "A prioritized backlog, clickable flow, working first release, acceptance checks and a feedback plan.",
    process:
      "Write the riskiest assumption as a question. Test a prototype with intended users, build the narrowest end-to-end path, and review where users stop after launch.",
    example: ["Define a first version for a SaaS MVP", "/blog/first-saas-mvp"],
    cost: "We price one agreed user journey and call out optional features separately. A prototype and production release have different testing needs.",
    time: "The number of platforms and the turnaround on user feedback set the pace. A fixed launch window calls for a smaller feature list.",
    faq: [
      [
        "What should we cut?",
        "Defer features that do not change the launch decision. Manual onboarding is often enough for a small trial.",
      ],
      [
        "Can a prototype become the product?",
        "Sometimes. We check authentication, data handling and failure recovery before treating prototype code as production code.",
      ],
    ],
    related: [1, 0],
    action: "Scope an MVP",
  },
  {
    title: "Find the AI requests worth changing.",
    lead: "For teams whose AI bill grows faster than usage. We trace spend to the customer action that triggered it and measure the quality tradeoff before changing a model.",
    scope:
      "Token usage, oversized requests, repeated processing, retries, model selection and cost visibility by feature.",
    delivery:
      "A cost baseline, ranked changes, an agreed implementation and a side-by-side evaluation on representative inputs.",
    process:
      "Measure cost per successful task. Remove irrelevant context, test reuse within the right data boundary, then compare model options against the same quality criteria.",
    example: [
      "Compare two ticket classification requests",
      "/work/ai-efficiency",
    ],
    cost: "Scope depends on the number of workflows, available usage records and how much evaluation or implementation is needed.",
    time: "Existing evaluation sets shorten the first comparison. Rare failure cases may need a longer observation window.",
    faq: [
      [
        "Can you guarantee a saving?",
        "No. The result depends on traffic and the quality threshold. A stable baseline comes first.",
      ],
      [
        "Do we have to switch models?",
        "No. Duplicate calls, retry loops or oversized context can be addressed independently.",
      ],
    ],
    related: [4, 5],
    action: "Discuss AI optimization",
  },
  {
    title: "Know what your AI application sends.",
    lead: "For product owners preparing to launch or investigating unreliable answers. Follow a single action from the browser through your backend to the model and back.",
    scope:
      "Application architecture, credential handling, data minimization, reliability, provider usage, cost controls and the treatment of failed responses.",
    delivery:
      "A request map, prioritized findings with examples, recommended fixes and checks to confirm each improvement.",
    process:
      "Agree on boundaries, inspect a sanitized example and relevant code, review failure handling, then walk through findings by impact and effort.",
    example: ["See how request content affects cost", "/work/ai-efficiency"],
    cost: "A focused review covers one feature. Additional providers, background jobs, data stores or follow-up implementation expand the quote.",
    time: "A current diagram and redacted traces help us start quickly. Multiple services require time to follow the handoffs.",
    faq: [
      [
        "Do you need production keys?",
        "No. Start with a redacted trace and architecture description. Share approved material through an agreed channel.",
      ],
      [
        "Does a review include fixes?",
        "The review delivers recommendations. We can scope implementation and verification separately.",
      ],
    ],
    related: [3, 0],
    action: "Request AI review",
  },
  {
    title: "Keep a working system dependable.",
    lead: "For teams maintaining software after launch or taking it over from another developer. We scope ongoing support around the failures that would interrupt your work.",
    scope:
      "Bug fixes, dependency upgrades, performance improvements and agreed monitoring, backups and recovery checks.",
    delivery:
      "A maintenance backlog, tested changes, release notes and an operating guide for the agreed support scope.",
    process:
      "Reproduce a clean build, identify critical flows, check recovery options, then prioritize fixes and schedule updates around your release windows.",
    example: [
      "Check what belongs in a software handover",
      "/blog/software-handover",
    ],
    cost: "We distinguish a one-off repair from recurring support. Environments, coverage hours, response expectations and recovery needs affect the quote.",
    time: "An undocumented system needs an initial discovery pass. Release freezes and backup verification influence scheduling.",
    faq: [
      [
        "Can you maintain another developer’s code?",
        "We can assess it first. We need to understand build instructions, ownership and deployment access before agreeing to support it.",
      ],
      [
        "Is emergency coverage included?",
        "Coverage hours, escalation and response targets must be agreed in writing. A general enquiry does not create an on-call arrangement.",
      ],
    ],
    related: [0, 4],
    action: "Discuss maintenance",
  },
];
export const services = catalog.map((entry, i) => ({ ...entry, ...offers[i] }));
export const vesperaPlans: { name: string; price: string; scope: string }[] =
  [];
