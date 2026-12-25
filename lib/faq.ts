import type { Pair } from "./site";
export const productFAQ: Pair[] = [
  [
    "Can I connect a workspace today?",
    "No. Vespera is in development. The public demo uses fictional records and has no connection to your tools.",
  ],
  [
    "Can AI revoke access?",
    "The intended workflow reserves decisions for an administrator. The demo uses written sample recommendations and only simulates changes.",
  ],
  [
    "What does joining the waitlist mean?",
    "We can contact you about private beta access. No release date, place in a cohort or price is guaranteed. You can ask to be removed by email.",
  ],
  [
    "What if a contractor still needs access?",
    "You can keep access, reduce it to viewer or defer the decision while you verify an exception with the project owner.",
  ],
];
export const faq: Record<string, Pair[]> = {
  SiliconSaaS: [
    [
      "What does SiliconSaaS do?",
      "We develop our own SaaS products and build, review and maintain software for clients. Vespera is our flagship product.",
    ],
    [
      "Can I see working examples?",
      "The Work page includes an interactive portal concept, a token experiment and the Vespera review demo. Each is labeled by development stage.",
    ],
  ],
  "Custom development": [
    [
      "What should I bring to a first call?",
      "Describe one task, who does it, the tools involved and what breaks today. A redacted example is enough.",
    ],
    [
      "Can you improve an existing product?",
      "Yes. We first check the current build, the handoff between systems and the specific outcome you need.",
    ],
  ],
  Pricing: [
    [
      "How much will my project cost?",
      "We quote after agreeing on workflows, integrations, acceptance checks and timing. The pricing page helps you assemble a brief.",
    ],
    [
      "Can the scope change?",
      "We can separate new requests from agreed deliverables and discuss cost and schedule changes before proceeding.",
    ],
  ],
  "Software ownership": [
    [
      "Who owns the code?",
      "Client-specific software is built for you. The agreement defines transfer, repository access and any third-party license obligations. SiliconSaaS retains its own products.",
    ],
  ],
  "AI application reviews": [
    [
      "Do you need access to customer messages?",
      "Begin with synthetic or redacted examples, request counts and provider usage totals. Do not send credentials or customer data through this site.",
    ],
  ],
  Vespera: productFAQ,
  Maintenance: [
    [
      "What happens after launch?",
      "We agree on documentation, ownership and any support period before development. Ongoing maintenance, monitoring and response coverage are separately scoped.",
    ],
  ],
  "Privacy and security": [
    [
      "Where does my enquiry go?",
      "The studio stores submissions privately to respond to requests. Optional analytics receive event names only.",
    ],
    [
      "How can I request deletion?",
      "Contact the studio using the address you submitted. Identify the form you used so we can locate the record and verify your request.",
    ],
  ],
};
