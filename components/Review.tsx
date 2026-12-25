"use client";
import Link from "next/link";
import { useState, useRef } from "react";
import { product } from "../lib/site";
import { track } from "./Analytics";
const people = [
  {
    name: "Jamie Lee",
    role: "Brand design contractor",
    space: "Meridian",
    status: "Completed",
    last: "12 days ago",
    evidence:
      "The project owner signed off on the brand kit. No further edits are scheduled.",
    activity: "Uploaded final logo files",
    advice: "Review editor access",
    why: "The project is complete. Confirm file ownership before removing Jamie’s access.",
  },
  {
    name: "Alex Chen",
    role: "Frontend contractor",
    space: "Orchid",
    status: "Active",
    last: "Yesterday",
    evidence:
      "A release task is still assigned to Alex. The owner expects another revision.",
    activity: "Updated the checkout layout",
    advice: "Keep access for now",
    why: "An open task still needs editing. Check again after release.",
  },
  {
    name: "Sam Ray",
    role: "Copywriting contractor",
    space: "Harbor",
    status: "In handover",
    last: "3 days ago",
    evidence:
      "The client owns the final copy. Sam needs to reference it during handover.",
    activity: "Resolved the final copy comment",
    advice: "Reduce to viewer",
    why: "Reading the final copy does not require editor access.",
  },
];
const choices = [
  "Keep access",
  "Remove access",
  "Reduce permissions",
  "Review later",
];
const results = [
  "Access kept",
  "Access removed",
  "Reduced to viewer",
  "Review deferred",
];
type Entry = {
  index: number;
  decision: number;
  reason: string;
  undone?: boolean;
};
export function Review({ full = false }: { full?: boolean }) {
  const [index, select] = useState(0),
    [choice, choose] = useState(-1),
    [reason, setReason] = useState(""),
    [history, save] = useState<Entry[]>([]),
    [panel, show] = useState("Reviews");
  const started = useRef(false);
  const person = people[index],
    last = history.find((item) => item.index === index);
  const entry = last && !last.undone ? last : null;
  const access =
    entry?.decision === 1
      ? "None"
      : entry?.decision === 2
        ? "Viewer"
        : "Editor";
  function clear() {
    choose(-1);
    setReason("");
    show("Reviews");
  }
  function start() {
    if (!started.current) {
      track("demo_start");
      started.current = true;
    }
  }
  function switchTo(i: number) {
    start();
    select(i);
    clear();
  }
  return (
    <section
      className={"review " + (full ? "full" : "compact")}
      aria-label="Interactive Vespera demonstration"
    >
      <div className="app-bar">
        <b>
          <span className="vmark" aria-hidden />
          Vespera
        </b>
        <span>Demo · Fictional data</span>
      </div>
      <div className="app-shell">
        <aside className="app-rail" aria-label="Demo navigation">
          <span className="rail-avatar">SN</span>
          {["Reviews", "People", "History"].map((item) => (
            <button
              key={item}
              className={"rail-item " + (panel === item ? "active" : "")}
              aria-pressed={panel === item}
              onClick={() => {
                start();
                show(item);
              }}
            >
              {item}
            </button>
          ))}
        </aside>
        <div className="app-paper">
          <div className="app-path">
            Studio North <span>/</span> {panel} <span>/</span> {person.space}
          </div>
          {panel === "People" ? (
            <div className="stack">
              <h3>Contractors</h3>
              {people.map((p, i) => (
                <button
                  key={p.name}
                  className="decision-button keep"
                  onClick={() => switchTo(i)}
                >
                  {p.name} · {p.space}
                </button>
              ))}
            </div>
          ) : panel === "History" ? (
            <div className="stack">
              <h3>Decision history</h3>
              {!history.length && <p>No simulated decisions yet.</p>}
              {history.map((item, i) => (
                <div className="review-result" key={i}>
                  <strong>
                    {people[item.index].name} · {item.undone ? "Undone — " : ""}
                    {results[item.decision]}
                  </strong>
                  {item.reason && <p>{item.reason}</p>}
                </div>
              ))}
              <button className="reset-demo" onClick={() => show("Reviews")}>
                Back to review
              </button>
            </div>
          ) : (
            <>
              <div className="review-heading">
                <div>
                  <span className="window-eyebrow">Access review</span>
                  <h3>Review {person.name.split(" ")[0]}’s access</h3>
                </div>
                <span className="review-status" aria-live="polite">
                  {entry ? results[entry.decision] : "Decision needed"}
                </span>
              </div>
              <div className="person">
                <span className="avatar" aria-hidden>
                  {person.name.split(" ").map((w) => w[0])}
                </span>
                <div>
                  <select
                    aria-label="Contractor scenario"
                    value={index}
                    onChange={(e) => switchTo(+e.target.value)}
                  >
                    {people.map((p, i) => (
                      <option key={p.name} value={i}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                  <small>{person.role}</small>
                </div>
              </div>
              <dl className="access-record">
                {[
                  ["Workspace", person.space],
                  ["Current access", access],
                  ["Project", person.status],
                  ["Last activity", person.last],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <details
                key={index}
                open={full}
                onToggle={(e) => {
                  if (!full && e.currentTarget.open) start();
                }}
              >
                <summary>Evidence and recent activity</summary>
                <div className="timeline">
                  {[
                    ["Project record", person.evidence],
                    [person.last, person.activity],
                  ].map(([key, value]) => (
                    <div className="timeline-step" key={key}>
                      <span className="timeline-dot" />
                      <div>
                        <strong>{key}</strong>
                        <small>{value}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </details>
              {!entry ? (
                <>
                  <div className="recommendation">
                    <span className="ai-label">AI recommendation · Sample</span>
                    <strong>{person.advice}</strong>
                    <p>{person.why}</p>
                  </div>
                  <div className="decisions">
                    {choices.map((item, i) => (
                      <button
                        className={
                          "decision-button " +
                          (choice === i ? "approve" : "keep")
                        }
                        aria-pressed={choice === i}
                        key={item}
                        onClick={() => {
                          start();
                          choose(i);
                          track("demo_decision");
                        }}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                  {choice >= 0 && (
                    <div className="stack">
                      <label>
                        Decision reason (optional)
                        <textarea
                          maxLength={500}
                          value={reason}
                          onChange={(e) => setReason(e.target.value)}
                        />
                      </label>
                      <button
                        className="button"
                        onClick={() => {
                          save([
                            { index, decision: choice, reason },
                            ...history,
                          ]);
                          clear();
                          track("demo_complete");
                        }}
                      >
                        Confirm decision
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="stack">
                  <div className="review-result" role="status">
                    Simulation complete. {results[entry.decision]}. Current
                    access: {access}. {entry.reason}
                  </div>
                  <button
                    className="decision-button keep"
                    onClick={() =>
                      save([{ ...entry, undone: true }, ...history])
                    }
                  >
                    Undo decision
                  </button>
                  <Link className="under" href={product.waitlist}>
                    {product.signup}
                  </Link>
                </div>
              )}
            </>
          )}
          <div className="foot-top">
            <button
              className="reset-demo"
              onClick={() => {
                select(0);
                save([]);
                clear();
                started.current = false;
              }}
            >
              Reset demo
            </button>
            {panel !== "History" && (
              <button className="reset-demo" onClick={() => show("History")}>
                Decision history
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
