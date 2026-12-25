export type Pair = [string, string];
export const studio = {
  name: "SiliconSaaS",
  founder: "Moeed Mirza",
  founded: 2025,
  portrait: "",
  socials: [] as Pair[],
  email: "project@siliconsaas.com",
  whatsapp:
    "https://wa.me/923049949048?text=Hi%20SiliconSaaS%2C%20I%27d%20like%20to%20discuss%20a%20project.",
};
export const product = {
  name: "Vespera",
  path: "/vespera",
  stage: "In development",
  signup: "Join the private beta waitlist",
  waitlist: "/vespera/waitlist",
  demo: "/vespera/demo",
  description:
    "Access reviews and contractor offboarding for agencies managing client workspaces.",
};
export const products = [product];
export const catalog = [
  ["custom-software", "custom-software-development", "Custom software"],
  ["saas", "saas-development", "SaaS development"],
  ["mvp", "mvp-development", "MVP development"],
  ["ai-optimization", "ai-cost-optimization", "AI cost optimization"],
  ["ai-review", "ai-app-review", "AI application review"],
  ["maintenance", "maintenance", "Maintenance and support"],
].map(([id, slug, name]) => ({
  id,
  slug,
  name,
  path: "/services/" + slug,
  contact: "/contact?service=" + id,
}));
export const serviceLinks: Pair[] = catalog.map((s) => [s.name, s.path]);
export const groups: Record<string, Pair[]> = {
  Products: [
    ["All products", "/products"],
    ["Vespera", product.path],
    ["Interactive demo", product.demo],
    ["Integrations", "/vespera/integrations"],
    ["Roadmap", "/vespera/roadmap"],
    ["Product pricing", "/vespera/pricing"],
    ["Waitlist", product.waitlist],
  ],
  Services: [["All services", "/services"], ...serviceLinks],
  Company: [
    ["About", "/about"],
    ["Story", "/story"],
    ["Work", "/work"],
    ["Careers", "/careers"],
    ["Customers", "/customers"],
    ["Partners", "/partners"],
    ["Contact", "/contact"],
    ["Book a call", "/book-a-call"],
  ],
  Resources: [
    ["Resources", "/resources"],
    ["Blog", "/blog"],
    ["Free tools", "/tools"],
    ["FAQ", "/faq"],
    ["Documentation", "/docs"],
    ["Changelog", "/changelog"],
    ["Support", "/support"],
  ],
  Legal: [
    ["Privacy", "/privacy"],
    ["Terms", "/terms"],
    ["Cookies", "/cookies"],
    ["Security", "/security"],
    ["Security reporting", "/security/report"],
  ],
};
export const nav = [
  "Products",
  "Services",
  "Work",
  "Pricing",
  "Resources",
  "Company",
];
export const budgets = [
  "To be discussed",
  "Under $5,000",
  "$5,000–$15,000",
  "$15,000–$50,000",
  "Over $50,000",
];
export const timelines = [
  "Flexible",
  "Within a month",
  "1–3 months",
  "3–6 months",
  "6+ months",
];
export const eventNames = [
  "product_view",
  "demo_start",
  "demo_decision",
  "demo_complete",
  "waitlist_submission",
  "service_enquiry",
  "pricing_view",
  "contact_complete",
  "meeting_request",
  "calculator_usage",
  "checklist_complete",
  "email_click",
  "whatsapp_click",
] as const;
