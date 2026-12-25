"use client";
import { useState } from "react";
const names = ["Morgan", "Ali", "Robin"];
function project(name: string, fee: number, steps: string[], files: string[]) {
  return {
    name,
    fee,
    files,
    tasks: steps.map((title, i) => ({ title, owner: names[i], done: i === 0 })),
    status: "Pending review",
    events: ["Morgan shared " + files[0], "Project created"],
  };
}
const initial = [
  project(
    "Northline website",
    2400,
    ["Approve sitemap", "Check mobile layout", "Transfer site files"],
    ["Sitemap.pdf", "Homepage.fig"],
  ),
  project(
    "Orchid identity",
    1200,
    ["Choose a direction", "Review colors", "Deliver brand kit"],
    ["Concepts.pdf", "Palette.svg"],
  ),
];
export function Portal() {
  const [all, save] = useState(initial),
    [index, select] = useState(0);
  const current = all[index];
  function update(change: Partial<typeof current>, event: string) {
    save(
      all.map((p, i) =>
        i === index ? { ...p, ...change, events: [event, ...p.events] } : p,
      ),
    );
  }
  const done = current.tasks.filter((t) => t.done).length;
  return (
    <section className="wrap block">
      <div className="product-window">
        <div className="window-top">
          <strong>Client dashboard</strong>Simulation · USD
        </div>
        <div className="app-paper">
          <div className="foot-top">
            {all.map((p, i) => (
              <button
                className={
                  "decision-button " + (i === index ? "approve" : "keep")
                }
                key={p.name}
                aria-pressed={index === i}
                onClick={() => select(i)}
              >
                {p.name}
              </button>
            ))}
            <button
              className="reset-demo"
              onClick={() => {
                save(initial);
                select(0);
              }}
            >
              Reset portal
            </button>
          </div>
          <div className="columns" key={index}>
            <div className="stack">
              <h2>{current.name}</h2>
              <label>
                Milestones · {done} of {current.tasks.length}
                <progress max={current.tasks.length} value={done} />
              </label>
              {current.tasks.map((task) => (
                <div className="foot-top" key={task.title}>
                  <label>
                    <input
                      type="checkbox"
                      checked={task.done}
                      onChange={() =>
                        update(
                          {
                            tasks: current.tasks.map((t) =>
                              t === task ? { ...t, done: !t.done } : t,
                            ),
                          },
                          (task.done ? "Reopened " : "Completed ") + task.title,
                        )
                      }
                    />
                    {task.title}
                  </label>
                  <select
                    aria-label={"Assigned to for " + task.title}
                    value={task.owner}
                    onChange={(e) =>
                      update(
                        {
                          tasks: current.tasks.map((t) =>
                            t === task ? { ...t, owner: e.target.value } : t,
                          ),
                        },
                        task.title + " assigned to " + e.target.value,
                      )
                    }
                  >
                    {names.map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </div>
              ))}
              <h3>Sample files</h3>
              <ul>
                {current.files.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <h3>Simulated invoices</h3>
              <p>
                Deposit · ${current.fee / 2} paid
                <br />
                Delivery · ${current.fee / 2} outstanding
              </p>
            </div>
            <div className="stack">
              <h3>Client approval</h3>
              <p role="status">
                {current.status} · {current.files[0]}
              </p>
              <div className="actions">
                {["Approve", "Request changes"].map((label, i) => (
                  <button
                    key={label}
                    className="decision-button keep"
                    onClick={() =>
                      update(
                        { status: i ? "Changes requested" : "Approved" },
                        (i ? "Requested changes to " : "Approved ") +
                          current.files[0],
                      )
                    }
                  >
                    {label}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const input = e.currentTarget.elements.namedItem(
                    "feedback",
                  ) as HTMLTextAreaElement;
                  if (input.value.trim()) {
                    update({}, "Client feedback: " + input.value);
                    input.value = "";
                  }
                }}
              >
                <label>
                  Client feedback
                  <textarea name="feedback" maxLength={500} required />
                </label>
                <button className="button">Post feedback</button>
              </form>
              <h3>Activity history</h3>
              <ol aria-live="polite">
                {current.events.map((event, i) => (
                  <li key={i}>{event}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
