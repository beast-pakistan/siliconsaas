"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { budgets, catalog, timelines, studio } from "../lib/site";
import { type Kind, limits, sizes } from "../lib/intake";
import { track } from "./Analytics";

export function Copy({
  value,
  label = "Copy results",
}: {
  value: string;
  label?: string;
}) {
  const [state, set] = useState("");
  return (
    <>
      <button
        type="button"
        className="reset-demo"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(value);
            set("Copied");
          } catch {
            set("Copy unavailable. Select the text to copy it.");
          }
          setTimeout(() => set(""), 3000);
        }}
      >
        {label}
      </button>
      <span role="status">{state}</span>
    </>
  );
}
function options(items: string[]) {
  return items.map((item) => <option key={item}>{item}</option>);
}
function Service({ optional = false }: { optional?: boolean }) {
  return (
    <label>
      {optional ? "Project type" : "Service required *"}
      <select
        name="service"
        required
        defaultValue={optional ? catalog[0].id : ""}
      >
        <option value="" disabled>
          Select a service
        </option>
        {catalog.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
        <option value="other">Other / unsure</option>
      </select>
    </label>
  );
}
function Timing() {
  return (
    <>
      <label>
        Budget range (USD)<select name="budget">{options(budgets)}</select>
      </label>
      <label>
        Preferred timeline<select name="timeline">{options(timelines)}</select>
      </label>
    </>
  );
}
export function Intake({ kind }: { kind: Kind }) {
  const form = useRef<HTMLFormElement>(null);
  const alert = useRef<HTMLParagraphElement>(null);
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [success, setSuccess] = useState("");
  const wait = kind === "waitlist",
    project = kind === "contact";
  useEffect(() => {
    const elements = form.current?.elements;
    if (!elements) return;
    function fill(key: string, value: string) {
      const field = elements?.namedItem(key);
      if (
        field instanceof HTMLInputElement ||
        field instanceof HTMLTextAreaElement ||
        field instanceof HTMLSelectElement
      )
        field.value = value;
    }
    if (project) {
      const service = new URLSearchParams(location.search).get("service");
      if (
        service &&
        (service === "other" || catalog.some((s) => s.id === service))
      )
        fill("service", service);
      if (location.hash === "#brief")
        try {
          const brief = JSON.parse(
            sessionStorage.getItem("project-brief") || "null",
          );
          if (brief) {
            for (const key of ["service", "description", "budget", "timeline"])
              fill(key, brief[key]);
            sessionStorage.removeItem("project-brief");
          }
        } catch {}
    } else if (kind === "meeting")
      fill("timezone", Intl.DateTimeFormat().resolvedOptions().timeZone);
  }, [project, kind]);
  useEffect(() => {
    if (success || error) alert.current?.focus();
  }, [error, success]);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, kind }),
        signal: AbortSignal.timeout(20000),
      });
      const { message } = await response.json();
      if (!response.ok) {
        setError(message);
        return;
      }
      setSuccess(message);
      track(
        wait
          ? "waitlist_submission"
          : project
            ? "contact_complete"
            : "meeting_request",
      );
      if (project && data.service !== "other") track("service_enquiry");
    } catch {
      setError(
        "Unable to confirm receipt. Check your connection or email " +
          studio.email +
          ".",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="wrap narrow block" id="brief">
      <h2>
        {wait
          ? "Private beta waitlist"
          : project
            ? "Project enquiry"
            : "Meeting request"}
      </h2>
      {success ? (
        <p ref={alert} tabIndex={-1} className="review-result" role="status">
          {success}
        </p>
      ) : (
        <form ref={form} className="fields" onSubmit={submit} aria-busy={busy}>
          <p className="wide">
            {wait
              ? "Only your email is required."
              : "Fields marked * are required."}
          </p>
          <label>
            {wait ? "Work email" : "Email"} *
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={limits.email}
            />
          </label>
          <label>
            Full name{!wait && " *"}
            <input
              name="name"
              autoComplete="name"
              required={!wait}
              maxLength={limits.name}
            />
          </label>
          {(wait || project) && (
            <label>
              {wait ? "Agency" : "Company"} name
              <input
                name="company"
                autoComplete="organization"
                maxLength={limits.company}
              />
            </label>
          )}
          {wait ? (
            <>
              <label>
                Agency size
                <select name="size">
                  <option value="">Choose a size</option>
                  {options(sizes)}
                </select>
              </label>
              <label className="wide">
                Tools currently used
                <input
                  name="tools"
                  placeholder="Slack, Figma, GitHub…"
                  maxLength={limits.tools}
                />
              </label>
              <label className="wide">
                Biggest contractor offboarding challenge
                <textarea name="challenge" maxLength={limits.challenge} />
              </label>
            </>
          ) : project ? (
            <>
              <label>
                Website
                <input
                  type="url"
                  name="website"
                  autoComplete="url"
                  placeholder="https://"
                  maxLength={limits.website}
                />
              </label>
              <Service />
              <Timing />
            </>
          ) : (
            <>
              <label>
                Preferred date *<input required name="date" type="date" />
              </label>
              <label>
                Preferred time *<input required name="time" type="time" />
              </label>
              <label className="wide">
                Time zone *
                <input
                  name="timezone"
                  list="zones"
                  placeholder="Asia/Karachi"
                  required
                  maxLength={limits.timezone}
                />
                <datalist id="zones">
                  {options(["UTC", ...Intl.supportedValuesOf("timeZone")])}
                </datalist>
              </label>
            </>
          )}
          {!wait && (
            <label className="wide">
              {project
                ? "Project description *"
                : "What would you like to discuss?"}
              <textarea
                name="description"
                maxLength={limits.description}
                required={project}
              />
            </label>
          )}
          <input
            tabIndex={-1}
            autoComplete="off"
            aria-label="Leave empty"
            className="trap"
            name="fax"
          />
          <p className="wide fine">
            Leave out passwords, API keys, production credentials and
            confidential customer data. We store your details to{" "}
            {wait ? "manage beta invitations" : "respond to your request"}.{" "}
            <Link className="under" href="/privacy">
              Privacy notice
            </Link>
          </p>
          {error && (
            <p ref={alert} tabIndex={-1} className="wide" role="alert">
              {error}
            </p>
          )}
          <div className="wide">
            <button className="button" disabled={busy}>
              {busy
                ? "Submitting…"
                : wait
                  ? "Join waitlist"
                  : project
                    ? "Send enquiry"
                    : "Request a meeting"}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
export function Estimator() {
  const router = useRouter();
  const [brief, setBrief] = useState<{
    description: string;
    service: string;
    budget: string;
    timeline: string;
  }>();
  const [error, setError] = useState(false);
  return (
    <section className="wrap block narrow" id="estimate">
      <p className="kicker">Scope estimator</p>
      <h2>Build a project brief.</h2>
      <p className="section-copy">
        Choose what the first release needs. We’ll use your brief to prepare a
        quote.
      </p>
      <form
        className="fields"
        onChange={() => setBrief(undefined)}
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          const service = String(f.get("service")),
            budget = String(f.get("budget")),
            timeline = String(f.get("timeline"));
          const description = [
            "Project: " +
              (catalog.find((s) => s.id === service)?.name || "Other"),
            ...[
              "User roles",
              "Main features",
              "Integrations",
              "Existing software",
            ].map((k) => k + ": " + (f.getAll(k).join(", ") || "To discuss")),
            "Budget (USD): " + budget,
            "Timeline: " + timeline,
          ].join("\n");
          setBrief({ description, service, budget, timeline });
        }}
      >
        <Service optional />
        <label>
          Existing software
          <select name="Existing software">
            {options([
              "Starting fresh",
              "Prototype",
              "Live application",
              "Legacy system",
            ])}
          </select>
        </label>
        {Object.entries({
          "User roles": ["Customers", "Staff", "Administrators", "Contractors"],
          "Main features": [
            "Accounts",
            "Dashboard",
            "Payments",
            "Approvals",
            "AI workflow",
            "Reporting",
          ],
          Integrations: [
            "CRM",
            "Email",
            "Workspace tools",
            "External API",
            "Payment provider",
          ],
        }).map(([key, items]) => (
          <fieldset className="wide" key={key}>
            <legend>{key}</legend>
            {items.map((item) => (
              <label key={item}>
                <input type="checkbox" name={key} value={item} />
                {item}
              </label>
            ))}
          </fieldset>
        ))}
        <Timing />
        <div className="wide">
          <button className="button">Generate brief</button>
        </div>
      </form>
      {brief && (
        <div className="review-result" role="status">
          <p className="pre">{brief.description}</p>
          <div className="actions">
            <button
              className="button"
              onClick={() => {
                try {
                  sessionStorage.setItem(
                    "project-brief",
                    JSON.stringify(brief),
                  );
                  router.push("/contact?service=" + brief.service + "#brief");
                } catch {
                  setError(true);
                }
              }}
            >
              Transfer to contact form
            </button>
            <Copy value={brief.description} label="Copy brief" />
          </div>
          {error && (
            <p>
              Browser storage is blocked. Copy the brief into the{" "}
              <Link className="under" href="/contact">
                contact form
              </Link>
              .
            </p>
          )}
        </div>
      )}
    </section>
  );
}
