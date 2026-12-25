"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { eventNames } from "../lib/site";
const enabled = process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "true";
const key = "silicon:analytics";
export function track(event: (typeof eventNames)[number]) {
  if (!enabled) return;
  try {
    if (localStorage.getItem(key) === "allow")
      void fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event }),
        keepalive: true,
        credentials: "omit",
        referrerPolicy: "no-referrer",
      }).catch(() => {});
  } catch {}
}
export function Analytics() {
  const path = usePathname();
  const [choice, setChoice] = useState<string>();
  useEffect(() => {
    if (!enabled) return;
    try {
      const saved = localStorage.getItem(key) || "ask";
      queueMicrotask(() => setChoice(saved));
    } catch {}
    function onClick(e: MouseEvent) {
      const href = (e.target as Element).closest?.("a")?.href || "";
      if (href.startsWith("mailto:")) track("email_click");
      if (href.startsWith("https://wa.me/")) track("whatsapp_click");
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  useEffect(() => {
    if (choice !== "allow") return;
    if (path === "/products" || path === "/vespera") track("product_view");
    if (path.endsWith("/pricing")) track("pricing_view");
  }, [path, choice]);
  if (!enabled || !choice || (choice !== "ask" && path !== "/cookies"))
    return null;
  function save(value: string) {
    try {
      localStorage.setItem(key, value);
      setChoice(value);
    } catch {
      setChoice("deny");
    }
  }
  return (
    <aside className="consent wrap">
      Optional anonymous feature counts.{" "}
      <Link className="under" href="/cookies">
        Storage details
      </Link>{" "}
      <button aria-pressed={choice === "allow"} onClick={() => save("allow")}>
        Allow analytics
      </button>{" "}
      <button aria-pressed={choice === "deny"} onClick={() => save("deny")}>
        Decline analytics
      </button>
    </aside>
  );
}
