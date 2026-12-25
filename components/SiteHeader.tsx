"use client";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { nav, groups } from "../lib/site";
export function SiteHeader() {
  const [open, setOpen] = useState(false),
    [menu, setMenu] = useState("");
  const head = useRef<HTMLElement>(null);
  function close() {
    setOpen(false);
    setMenu("");
  }
  useEffect(() => {
    function outside(e: Event) {
      if (!head.current?.contains(e.target as Node)) close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  return (
    <header
      ref={head}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          head.current
            ?.querySelector<HTMLButtonElement>(
              menu ? "#nav-" + menu : ".menu-toggle",
            )
            ?.focus();
          if (menu) setMenu("");
          else close();
        }
      }}
    >
      <div className="wrap nav">
        <Link prefetch={false} className="brand" href="/" onClick={close}>
          <span className="symbol" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          SiliconSaaS
        </Link>
        <button
          className="menu-toggle page-menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => (open ? close() : setOpen(true))}
        >
          Menu
          <span className="menu-icon" aria-hidden />
        </button>
        <nav
          id="site-nav"
          className={open ? "is-open" : ""}
          aria-label="Main navigation"
        >
          {nav.map((key) =>
            groups[key] ? (
              <div
                className="drop"
                key={key}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setMenu("");
                }}
              >
                <button
                  id={"nav-" + key}
                  aria-controls={"links-" + key}
                  aria-expanded={menu === key}
                  onClick={() => setMenu(menu === key ? "" : key)}
                >
                  {key}
                </button>
                <div className="fly" id={"links-" + key} hidden={menu !== key}>
                  {groups[key].map(([label, url]) => (
                    <Link prefetch={false} key={url} href={url} onClick={close}>
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                prefetch={false}
                key={key}
                href={"/" + key.toLowerCase()}
                onClick={close}
              >
                {key}
              </Link>
            ),
          )}
          <Link
            prefetch={false}
            className="contact-nav"
            href="/contact"
            onClick={close}
          >
            Start a project
          </Link>
        </nav>
      </div>
    </header>
  );
}
