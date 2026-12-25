import { studio, type Pair } from "./site";
type Page = { title: string; lead: string; sections: Pair[]; links: Pair[] };
const contact: Pair = ["Email the studio", "mailto:" + studio.email];
export const pages: Record<string, Page> = {
  privacy: {
    title: "Privacy notice",
    lead: "What SiliconSaaS collects when you contact us, join the Vespera waitlist or use a tool, and how to ask about your information.",
    sections: [
      [
        "Enquiries and meetings",
        "We store your email, name and the project details or meeting preferences you submit. We use them to assess the work, schedule conversations and respond. Optional company, website, budget and timing information helps us scope the request.",
      ],
      [
        "Waitlist and applications",
        "For Vespera we store your work email and any optional agency, tool and workflow details you provide. We use them for beta planning and invitations. General applications arrive by email and are used to consider your introduction.",
      ],
      [
        "Where information goes",
        "Vercel hosts the website and may process IP addresses and request logs. Website submissions use a private database, with Turso as the supported hosted provider. If enabled, Resend receives your email for waitlist confirmation. Email and WhatsApp links open external services subject to their own privacy practices.",
      ],
      [
        "Tools, analytics and abuse prevention",
        "The demos and calculations run in your browser. Only optional checklist saving and a temporary project brief use storage for your work. With analytics enabled and your consent, we forward event names without form fields. A short-lived keyed network identifier limits submissions. We do not need passwords, API keys or confidential customer records.",
      ],
      [
        "Retention and requests",
        "We keep enquiries while handling the request and related business records as needed for the engagement or legal obligations. We keep waitlist details while managing invitations or until removal. Email " +
          studio.email +
          " to request access, correction, removal or withdrawal from future contact. We may need to confirm your identity.",
      ],
    ],
    links: [
      contact,
      ["Cookies and storage", "/cookies"],
      ["Security", "/security"],
    ],
  },
  terms: {
    title: "Website and service terms",
    lead: "How you may use this website, what the demos show and when a software engagement begins.",
    sections: [
      [
        "Using the website",
        "Use the site lawfully. Do not disrupt the service, impersonate someone, submit material you cannot share or attempt to access private records. You are responsible for the accuracy of your submissions.",
      ],
      [
        "Estimates and examples",
        "Tools use the assumptions and values shown. Check results against your provider invoices and account permissions. Simulations change no real access. A generated brief or proposed meeting does not create a contract.",
      ],
      [
        "Client work",
        "We agree on scope, fees, payment schedule, acceptance, support and changes in writing before work begins. Your signed agreement governs the project and takes priority for that engagement.",
      ],
      [
        "Intellectual property",
        "SiliconSaaS and its licensors retain rights in this website, branding and studio products. You may use the checklist and generated briefs in your work. Client software transfer terms, existing components and third-party licenses are defined in the project agreement.",
      ],
      [
        "Beta participation",
        "Joining the waitlist does not guarantee admission or a launch date. Features may change. Any beta conditions will be shared before participation. Contact us if something here is unclear.",
      ],
    ],
    links: [contact, ["Privacy notice", "/privacy"]],
  },
  cookies: {
    title: "Cookies and browser storage",
    lead: "The site works without advertising cookies. Here’s what stays in this browser and how to clear it.",
    sections: [
      [
        "Browser tools",
        "The review, client portal and calculator use temporary page memory. The checklist writes tasks and completion marks to local storage only if you enable saving. Uncheck saving to remove the stored copy.",
      ],
      [
        "Moving a brief",
        "Choosing Transfer to contact form uses this tab’s session storage. The form removes the stored brief after importing it. Closing the tab clears any remaining session copy. The website receives the brief only when you send the form.",
      ],
      [
        "Optional measurement",
        "Our application sets no tracking cookies. If analytics are configured, you can allow or decline event counting here. We store that choice in local storage. Only named actions such as a demo completion are forwarded to the configured receiver. Declining stops future events.",
      ],
      [
        "Clearing storage",
        "Your browser’s site data controls remove saved tasks and preferences. This does not delete a submitted form. External services such as WhatsApp manage their own cookies when you follow a link.",
      ],
    ],
    links: [
      ["Read the privacy notice", "/privacy"],
      ["Open the checklist", "/tools/offboarding-checklist"],
    ],
  },
  security: {
    title: "Security and access",
    lead: "How website submissions are handled, what the Vespera demo can do and where to raise a concern.",
    sections: [
      [
        "Website forms",
        "The server validates fields and limits submission volume. Database requests use bound values and server-side credentials. No public page lists enquiries or waitlist records. Share only the information needed to discuss the work.",
      ],
      [
        "Client access",
        "Start a review with synthetic examples or redacted information. Agree on any necessary permissions, transfer method and removal of access before sharing project material. Never send passwords, production credentials or customer data through the forms.",
      ],
      [
        "Vespera and administrator approval",
        "The demo has no connection to real accounts. Its recommendations are written examples and its history lasts only for the current session on the page. The proposed product requires an administrator to decide whether to change access.",
      ],
      [
        "AI processing",
        "The demo and calculators do not send inputs to AI providers. For client AI work, agree on the provider, permitted inputs and retention requirements before processing project data.",
      ],
      [
        "Responsible reporting",
        "If you notice a security issue, stop before accessing anyone else’s information and contact us privately.",
      ],
    ],
    links: [
      ["Report a security issue", "/security/report"],
      ["Privacy notice", "/privacy"],
    ],
  },
  support: {
    title: "Support",
    lead: "Get help with a demo, ask about a waitlist registration or report a problem with a client application.",
    sections: [
      [
        "Demos and tools",
        "For a browser issue, include the page address, browser and the last action before the problem occurred. Reset demo clears the fictional review history. Export a saved checklist before clearing site data.",
      ],
      [
        "Waitlist changes",
        "Email from the registered address to update or remove a signup. You do not need to submit another form.",
      ],
      [
        "Client projects",
        "Use the support channel in your agreement. If you need help locating it, email the project name, impact and when the issue started. Keep keys, private screenshots and production records out of the message.",
      ],
    ],
    links: [
      contact,
      ["Demo documentation", "/docs"],
      ["Security reporting", "/security/report"],
    ],
  },
  docs: {
    title: "Demo and tool documentation",
    lead: "A short guide to reviewing a fictional account, estimating AI spend and saving checklist progress.",
    sections: [
      [
        "Run a review",
        "Open the Vespera demo and choose a contractor under People. Compare the project status and last activity with the evidence. Select a decision, optionally explain it and confirm. A reduced editor becomes a viewer. Review later leaves access unchanged.",
      ],
      [
        "Inspect and undo",
        "History lists simulated actions for all three contractors. Return to Reviews and choose Undo decision to restore the original role. Reset demo clears every scenario and its history. Reloading also clears the demo.",
      ],
      [
        "Compare AI costs",
        "Enter requests per month and per-request input and output averages. Multiply each monthly token total by its respective price per million, divide by one million and add both costs. The annual view assumes twelve identical months.",
      ],
      [
        "Save or export tasks",
        "Check each verified item, add custom tasks and export a plain-text copy. Saving uses only the current browser. To reuse the list, reset it after exporting.",
      ],
    ],
    links: [
      ["Try demo", "/vespera/demo"],
      ["Open free tools", "/tools"],
      ["Get help", "/support"],
    ],
  },
  changelog: {
    title: "Website changelog",
    lead: "What you can use on the SiliconSaaS website today. Vespera product milestones are tracked separately on the roadmap.",
    sections: [
      [
        "Interactive access reviews",
        "The website demo includes three fictional contractors, evidence, four choices, optional notes, decision history and undo.",
      ],
      [
        "Project planning",
        "The pricing page now generates a brief that transfers to the contact form. You can also propose a call in your own time zone.",
      ],
      [
        "Free tools",
        "The cost calculator compares monthly and annual spend. The offboarding checklist supports custom tasks, local saving, print and export.",
      ],
    ],
    links: [
      ["Vespera roadmap", "/vespera/roadmap"],
      ["Explore tools", "/tools"],
      ["Estimate scope", "/pricing#estimate"],
    ],
  },
  customers: {
    title: "Customer stories and examples",
    lead: "We have no customer stories approved for publication. You can still try the workflows below using fictional data.",
    sections: [
      [
        "Agency handover",
        "Use a fictional project to compare an administrator’s access decision with the project owner’s evidence. The portal example shows client feedback and approval as separate steps.",
      ],
      [
        "AI product costs",
        "Compare two ticket classification requests using editable example rates. These are calculated examples, not customer savings.",
      ],
      [
        "Share a project",
        "If you worked with us and want to discuss publishing a story, email the project name and who can approve the details. Keep private records out of the email.",
      ],
    ],
    links: [
      ["Client portal example", "/work/client-platform"],
      ["AI efficiency experiment", "/work/ai-efficiency"],
      contact,
    ],
  },
  partners: {
    title: "Partner with SiliconSaaS",
    lead: "Discuss a shared development project, a complementary service or a workflow your agency wants to explore with Vespera.",
    sections: [
      [
        "Agency collaboration",
        "Describe the client outcome, the work you plan to own and where you need engineering support. We can discuss responsibilities, handover and communication before involving the client.",
      ],
      [
        "Product feedback",
        "If your team manages contractor access, tell us which tools matter most and how a review works today. A fictional example is enough. Please leave client names and access lists out.",
      ],
      [
        "Introductions",
        "Ask permission before sharing anyone’s details. We can agree how an introduction will work before exchanging information.",
      ],
    ],
    links: [
      [
        "Discuss a partnership",
        "mailto:" + studio.email + "?subject=Partnership%20enquiry",
      ],
      ["Vespera waitlist", "/vespera/waitlist"],
    ],
  },
};
