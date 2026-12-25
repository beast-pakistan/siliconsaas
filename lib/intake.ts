import { budgets, timelines, catalog } from "./site";
export const kinds = ["contact", "waitlist", "meeting"] as const;
export type Kind = (typeof kinds)[number];
export const sizes = ["Solo", "2–10", "11–50", "51–200", "201+"];
export const limits = {
  email: 254,
  name: 100,
  company: 150,
  website: 500,
  service: 50,
  budget: 50,
  timeline: 50,
  description: 4000,
  size: 30,
  tools: 500,
  challenge: 1500,
  date: 10,
  time: 5,
  timezone: 80,
};
const allowed: Record<Kind, (keyof typeof limits)[]> = {
  waitlist: ["email", "name", "company", "size", "tools", "challenge"],
  contact: [
    "email",
    "name",
    "company",
    "website",
    "service",
    "budget",
    "timeline",
    "description",
  ],
  meeting: ["email", "name", "date", "time", "timezone", "description"],
};
export function validate(raw: Record<string, unknown>) {
  const kind = raw.kind as Kind;
  if (!kinds.includes(kind) || raw.fax) return null;
  const fields: Record<string, string> = {};
  for (const key of allowed[kind]) {
    const value = raw[key] ?? "";
    if (
      typeof value !== "string" ||
      value.length > limits[key] ||
      value.includes("\0")
    )
      return null;
    if (value.trim()) fields[key] = value.trim();
  }
  const {
    email,
    name,
    website,
    service,
    budget,
    timeline,
    description,
    size,
    date,
    time,
    timezone,
  } = fields;
  if (
    !email ||
    !/^[^\s@<>,;]+@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,63}$/.test(email) ||
    (!name && kind !== "waitlist")
  )
    return null;
  if (size && !sizes.includes(size)) return null;
  if (kind === "contact") {
    if (
      !description ||
      !(service === "other" || catalog.some((s) => s.id === service)) ||
      (budget && !budgets.includes(budget)) ||
      (timeline && !timelines.includes(timeline))
    )
      return null;
    if (website) {
      try {
        const url = new URL(website);
        if (
          !["https:", "http:"].includes(url.protocol) ||
          url.username ||
          url.password
        )
          return null;
      } catch {
        return null;
      }
    }
  }
  if (kind === "meeting") {
    if (
      !date ||
      !time ||
      !timezone ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)
    )
      return null;
    try {
      if (new Date(date).toISOString().slice(0, 10) !== date) return null;
      const now = new Intl.DateTimeFormat("sv-SE", {
        timeZone: timezone,
        dateStyle: "short",
        timeStyle: "short",
      }).format(new Date());
      if (date + " " + time <= now) return null;
    } catch {
      return null;
    }
  }
  delete fields.email;
  return { kind, email: email.toLowerCase(), details: JSON.stringify(fields) };
}
