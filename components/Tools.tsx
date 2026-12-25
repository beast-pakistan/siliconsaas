"use client";
import { useState, useEffect, useRef } from "react";
import { Copy } from "./Forms";
import { track } from "./Analytics";
import { costs } from "../lib/costs";
const defaults = ["10000", "1200", "300", "2", "8", "20"];
const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 6,
});
const labels = [
  "Monthly AI requests",
  "Average input tokens",
  "Average output tokens",
  "Input price per million (USD)",
  "Output price per million (USD)",
  "Estimated optimization (%)",
];
function Meter({ value }: { value: number }) {
  return (
    <div className="meter" aria-hidden>
      <div style={{ width: value + "%" }} />
    </div>
  );
}
export function Calculator() {
  const [inputs, set] = useState(defaults),
    used = useRef(false);
  const result = costs(inputs.map(Number));
  const invalid = (v: string, i: number) =>
    !v ||
    !Number.isFinite(+v) ||
    +v < 0 ||
    +v > (i === 5 ? 100 : 1e12) ||
    (i === 0 && !Number.isInteger(+v));
  const lines = [
    "Monthly input tokens",
    "Monthly output tokens",
    "Input cost",
    "Output cost",
    "Total monthly expenditure",
    "Annual expenditure",
    "Optimized monthly expenditure",
    "Monthly savings",
    "Annual savings",
  ].map((label, i) => [
    label,
    i < 2
      ? Object.values(result)[i].toLocaleString("en-US")
      : money.format(Object.values(result)[i]),
  ]);
  return (
    <section className="wrap block columns">
      <div>
        <h2>Usage and pricing</h2>
        <p>
          Example rates in USD. Enter your provider’s prices. Savings apply to
          combined token spend at constant traffic. Other fees are excluded.
        </p>
        <div className="fields">
          {labels.map((label, i) => (
            <label key={label}>
              {label}
              <input
                type="number"
                min={0}
                max={i === 5 ? 100 : 1e12}
                step={i === 0 ? 1 : "any"}
                required
                value={inputs[i]}
                aria-invalid={invalid(inputs[i], i)}
                onChange={(e) => {
                  if (!used.current) {
                    track("calculator_usage");
                    used.current = true;
                  }
                  set(inputs.map((v, j) => (i === j ? e.target.value : v)));
                }}
              />
            </label>
          ))}
        </div>
        <button className="reset-demo" onClick={() => set(defaults)}>
          Reset calculator
        </button>
      </div>
      <div className="product-window app-paper" aria-live="polite">
        {inputs.some(invalid) ? (
          <p role="alert">
            Enter a nonnegative number in every field, whole requests and a
            percentage from 0 to 100.
          </p>
        ) : (
          <>
            <p className="kicker">Monthly spend · USD</p>
            <h2>{money.format(result.monthly)}</h2>
            <Meter value={result.monthly ? 100 : 0} />
            After optimization · {money.format(result.optimized)}
            <Meter value={result.monthly ? 100 - Number(inputs[5]) : 0} />
            <dl>
              {lines.map(([k, v]) => (
                <div className="stat" key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <Copy value={lines.map((pair) => pair.join(": ")).join("\n")} />
          </>
        )}
      </div>
    </section>
  );
}
const original =
  "You are a helpful support assistant. Classify the latest ticket as billing, technical or other. Return one label only. Account created in March. Customer asked about dark mode last year. Agent sent the preferences guide. Customer replied thanks. Newsletter language: English. Ticket: I was charged twice for my renewal.";
const optimized =
  "Classify as billing, technical or other. Return one label only. Ticket: I was charged twice for my renewal.";
export function Experiment() {
  const [before, setBefore] = useState(original),
    [after, setAfter] = useState(optimized),
    [rate, setRate] = useState("2");
  const a = Math.ceil(before.trim().length / 4),
    b = Math.ceil(after.trim().length / 4);
  return (
    <section className="wrap block">
      <h2>One ticket, two requests.</h2>
      <p className="section-copy">
        Illustrative estimate for 10,000 calls. We round up at four characters
        per input token and exclude output and overhead. Actual token counts
        depend on the tokenizer. Edit either request to compare.
      </p>
      <div className="fields">
        <label>
          Original AI request
          <textarea
            rows={8}
            maxLength={4000}
            value={before}
            onChange={(e) => setBefore(e.target.value)}
          />
        </label>
        <label>
          Optimized AI request
          <textarea
            rows={8}
            maxLength={4000}
            value={after}
            onChange={(e) => setAfter(e.target.value)}
          />
        </label>
        <label>
          Example USD per million input tokens
          <input
            type="number"
            min={0}
            step="any"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
          />
        </label>
      </div>
      <div className="review-result" role="status">
        {a && b && +rate > 0 && +rate <= 1e9 ? (
          <>
            {a} → {b} estimated tokens per call ·{" "}
            {money.format((a * +rate) / 100)} →{" "}
            {money.format((b * +rate) / 100)} input cost ·{" "}
            {Math.abs(((a - b) / a) * 100).toFixed(1)}%{" "}
            {a >= b ? "reduction" : "increase"}
            <Meter value={(100 * a) / Math.max(a, b)} />
            <Meter value={(100 * b) / Math.max(a, b)} />
          </>
        ) : (
          "Enter both requests and a positive price up to one billion."
        )}
      </div>
      <p className="section-copy">
        Both sample requests should return “billing”. Check ambiguous replies
        such as “it happened again” against labeled examples before removing
        conversation history. Track misroutes and retries alongside cost.
      </p>
    </section>
  );
}
const initialTasks = [
  "Project completion — confirm final acceptance and outstanding fixes.",
  "Account access — revoke individual invitations and rotate shared access where needed.",
  "Workspace membership — check guests, groups and shared links.",
  "Repository permissions — review teams, deploy access and personal integrations.",
  "File ownership — transfer source files and verify the new owner can edit.",
  "Communication platforms — remove channel guests and shared inbox access.",
  "Documentation — assign an owner to runbooks and open issues.",
  "Client handover — confirm the client can open, change and export deliverables.",
  "Final verification — recheck effective access and date any exceptions.",
].map((text) => ({ text, done: false }));
const storageKey = "silicon:checklist";
export function Checklist() {
  const [tasks, update] = useState(initialTasks),
    [persist, setPersist] = useState(false),
    [error, warn] = useState("");
  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        const value = JSON.parse(stored);
        if (
          Array.isArray(value) &&
          value.length &&
          value.every(
            (t) => typeof t.text === "string" && typeof t.done === "boolean",
          )
        )
          queueMicrotask(() => {
            update(value);
            setPersist(true);
          });
      }
    } catch {
      queueMicrotask(() => warn("Saved progress unavailable."));
    }
  }, []);
  const done = tasks.filter((t) => t.done).length;
  function change(next: typeof tasks, save = persist) {
    if (next.every((t) => t.done) && done < tasks.length)
      track("checklist_complete");
    update(next);
    setPersist(save);
    if (save || persist)
      try {
        if (save) localStorage.setItem(storageKey, JSON.stringify(next));
        else localStorage.removeItem(storageKey);
        warn("");
      } catch {
        warn("Browser storage unavailable. Export a copy instead.");
        setPersist(false);
      }
  }
  function download() {
    const file = URL.createObjectURL(
      new Blob(
        [tasks.map((t) => (t.done ? "[x] " : "[ ] ") + t.text).join("\n")],
        { type: "text/plain" },
      ),
    );
    const a = document.createElement("a");
    a.href = file;
    a.download = "offboarding.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(file), 1000);
  }
  return (
    <section className="wrap narrow block checklist">
      <h2>Contractor offboarding</h2>
      <p role="status">
        {done} of {tasks.length} complete ·{" "}
        {Math.round((done / tasks.length) * 100)}%
      </p>
      <progress aria-label="Tasks completed" value={done} max={tasks.length} />
      {tasks.map((t, i) => (
        <label className="task" key={i}>
          <input
            type="checkbox"
            checked={t.done}
            onChange={() =>
              change(
                tasks.map((task, j) =>
                  i === j ? { ...t, done: !t.done } : task,
                ),
              )
            }
          />
          {t.text}
        </label>
      ))}
      <div className="stack no-print">
        <form
          className="actions"
          onSubmit={(e) => {
            e.preventDefault();
            const input = e.currentTarget.elements.namedItem(
              "task",
            ) as HTMLInputElement;
            if (input.value.trim()) {
              change([...tasks, { text: input.value.trim(), done: false }]);
              input.value = "";
            }
          }}
        >
          <label>
            Custom task
            <input required name="task" maxLength={180} />
          </label>
          <button className="button">Add task</button>
        </form>
        <label>
          <input
            type="checkbox"
            checked={persist}
            onChange={(e) => change(tasks, e.target.checked)}
          />
          Save progress on this device
        </label>
        {error && <p role="alert">{error}</p>}
        <div className="actions">
          <button
            className="decision-button keep"
            onClick={() => window.print()}
          >
            Print
          </button>
          <button className="decision-button keep" onClick={download}>
            Export checklist
          </button>
          <button
            className="reset-demo"
            onClick={() => {
              if (confirm("Clear progress and remove custom tasks?"))
                change(initialTasks);
            }}
          >
            Reset checklist
          </button>
        </div>
      </div>
    </section>
  );
}
