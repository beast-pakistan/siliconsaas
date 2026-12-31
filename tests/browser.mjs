// Only run against a production build started with this test's isolated local database.
import { chromium } from "playwright-core";
import { createClient } from "@libsql/client";
import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";
import { setTimeout as pause } from "node:timers/promises";
const folder = mkdtempSync(join(tmpdir(), "silicon-browser-"));
const url = "file:" + join(folder, "test.db");
const db = createClient({ url });
await db.executeMultiple(readFileSync("migrations/001_intake.sql", "utf8"));
const origin = "http://127.0.0.1:3149";
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-p", "3149", "-H", "127.0.0.1"],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_TELEMETRY_DISABLED: "1",
      TURSO_DATABASE_URL: url,
      TURSO_AUTH_TOKEN: "",
      VERCEL: "",
      RATE_LIMIT_SECRET: "isolated-qa",
      RESEND_API_KEY: "",
      WAITLIST_FROM_EMAIL: "",
      ANALYTICS_ENDPOINT: "",
    },
  },
);
let browser;
try {
  for (let i = 0; i < 90; i++) {
    if (server.exitCode !== null) throw Error("Test server unavailable");
    if (
      await fetch(origin + "/robots.txt")
        .then((r) => r.ok)
        .catch(() => false)
    )
      break;
    await pause(1000);
  }
  assert.equal(server.exitCode, null);
  const xml = await fetch(origin + "/sitemap.xml").then((res) => res.text());
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (m) => new URL(m[1]).pathname,
  );
  assert(paths.length >= 46);
  const errors = [],
    links = new Set(),
    titles = new Set(),
    descriptions = new Set(),
    ids = new Set();
  browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "/opt/brave.com/brave/brave",
    args: [
      "--disable-dev-shm-usage",
      "--disable-gpu",
      "--renderer-process-limit=2",
    ],
    timeout: 90000,
  });
  const page = await browser.newPage({
    reducedMotion: "reduce",
    viewport: { width: 1440, height: 960 },
    permissions: ["clipboard-read", "clipboard-write"],
  });
  page.setDefaultTimeout(30000);
  page.setDefaultNavigationTimeout(90000);
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (m) => {
    if (m.type() === "error" && !m.text().includes("Failed to load resource"))
      errors.push(m.text().slice(0, 300));
  });
  await page.route("**/*", (route) =>
    route.request().url().startsWith(origin) ? route.continue() : route.abort(),
  );
  const visit = async (path) => {
    const res = await page.goto(origin + path);
    assert.equal(res.status(), 200, path);
    await page.waitForFunction(() =>
      Object.keys(document.querySelector("header")).some((k) =>
        k.startsWith("__reactProps"),
      ),
    );
  };
  const button = (name) =>
    page.getByRole("button", { name, exact: true }).first();
  const click = async (name) => button(name).click();
  const field = (name) => page.locator('[name="' + name + '"]');
  const fill = async (name, value) => field(name).fill(value);
  const has = async (text) =>
    page.getByText(text, { exact: false }).first().waitFor();
  const size = async (width) => page.setViewportSize({ width, height: 900 });
  const post = async (body, from = origin) =>
    fetch(origin + "/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: from },
      body: JSON.stringify(body),
    }).then((r) => r.status);
  if (!process.env.PAGES_ONLY) {
    const waitlist = { kind: "waitlist", email: "test@example.test" };
    assert.equal(await post(waitlist, "https://unrelated.example"), 403);
    for (const body of [
      { ...waitlist, fax: "bot" },
      { ...waitlist, email: "invalid" },
      { ...waitlist, name: "a".repeat(101) },
      {
        kind: "meeting",
        name: "A",
        email: waitlist.email,
        date: "2000-02-02",
        time: "12:00",
        timezone: "UTC",
      },
      {
        kind: "contact",
        email: waitlist.email,
        name: "A",
        service: "unknown",
        description: "brief",
      },
    ])
      assert.equal(await post(body), 422);
    await visit("/");
    await page.waitForLoadState("networkidle");
    await click("Products");
    await page.keyboard.press("Escape");
    assert.equal(
      await button("Products").getAttribute("aria-expanded"),
      "false",
    );
    if (process.env.SCREEN_DIR)
      await page.screenshot({
        path: join(process.env.SCREEN_DIR, "after.png"),
      });
    await size(320);
    if (process.env.SCREEN_DIR)
      await page.screenshot({
        path: join(process.env.SCREEN_DIR, "mobile.png"),
      });
    await click("Menu");
    await click("Services");
    await page
      .locator("#site-nav")
      .getByText("AI application review", { exact: true })
      .click();
    await page.waitForURL("**/services/ai-app-review");
    await page.getByRole("link", { name: "Request AI review" }).first().click();
    await page.waitForURL("**/contact?service=ai-review");
    await page.waitForFunction(
      () =>
        document.querySelector("select[name=service]")?.value === "ai-review",
    );
    await click("Copy email address");
    await has("Copied");
    await visit("/pricing");
    await field("service").selectOption("mvp");
    await page.getByLabel("Staff", { exact: true }).check();
    await click("Generate brief");
    await click("Transfer to contact form");
    await page.waitForFunction(() =>
      document.querySelector("textarea")?.value.includes("Staff"),
    );
    assert.equal(await field("service").inputValue(), "mvp");
    await fill("name", "QA Tester");
    await fill("email", waitlist.email);
    await click("Send enquiry");
    await has("Your enquiry has been received");
    await visit("/vespera/waitlist");
    await click("Join waitlist");
    assert.equal(
      await field("email").evaluate((e) => e.validity.valueMissing),
      true,
    );
    await fill("email", waitlist.email);
    await click("Join waitlist");
    await has("You’re on the private beta waitlist");
    assert.equal(await post({ ...waitlist, email: "TEST@example.test" }), 200);
    await visit("/book-a-call");
    await fill("email", waitlist.email);
    await fill("name", "Test");
    await fill("date", "2035-09-01");
    await fill("time", "14:00");
    await fill("timezone", "UTC");
    await click("Request a meeting");
    await has("Meeting request received");
    assert.equal(
      (await db.execute("SELECT count(*) n FROM submissions")).rows[0].n,
      3,
    );
    for (let i = 0; i < 2; i++) assert.equal(await post(waitlist), 200);
    assert.equal(await post(waitlist), 429);
    await visit("/vespera/waitlist");
    await fill("email", waitlist.email);
    await click("Join waitlist");
    await has("Too many requests");
    await visit("/vespera/demo");
    for (const [name, access] of [
      ["Remove access", "None"],
      ["Keep access", "Editor"],
      ["Reduce permissions", "Viewer"],
      ["Review later", "Editor"],
    ]) {
      await click(name);
      await page.locator("textarea").fill("Handover checked");
      await click("Confirm decision");
      await has("Current access: " + access);
      await click("Decision history");
      await has("Handover checked");
      await click("Back to review");
      await click("Undo decision");
    }
    await click("People");
    await click("Alex Chen · Orchid");
    await has("Review Alex");
    await click("Reset demo");
    await has("Review Jamie");
    await visit("/");
    const flagship = page.locator("#vespera");
    const screenshot = flagship.locator(".vespera-preview img");
    await screenshot.scrollIntoViewIfNeeded();
    await screenshot.evaluate((img) => img.decode());
    assert.equal(await screenshot.getAttribute("src"), "/images/vespera-access-record.webp");
    assert.equal(await flagship.locator(".review").count(), 0);
    assert.equal(await flagship.getByText("Try demo", { exact: true }).getAttribute("href"), "/vespera/demo");
    await visit("/vespera");
    await page.locator(".review summary").click();
    await has("Uploaded final logo files");
    await click("Keep access");
    await click("Confirm decision");
    await has("Simulation complete");
    await visit("/work/client-platform");
    await page.getByLabel("Check mobile layout", { exact: true }).check();
    await has("2 of 3");
    await page.locator("select").first().selectOption("Robin");
    await has("assigned to Robin");
    await click("Request changes");
    await has("Changes requested");
    await click("Approve");
    await fill("feedback", "Example feedback");
    await click("Post feedback");
    await has("Client feedback: Example feedback");
    await click("Orchid identity");
    await has("Choose a direction");
    await click("Reset portal");
    await visit("/work/ai-efficiency");
    await page.locator("textarea").last().fill("1234");
    await has("→ 1 estimated tokens");
    await visit("/tools/ai-cost-calculator");
    await has("$38.40");
    await page.locator("input[type=number]").first().fill("20000");
    await has("$76.80");
    await page.locator("input").last().fill("101");
    await has("nonnegative");
    await click("Reset calculator");
    await click("Copy results");
    await has("Copied");
    await visit("/tools/offboarding-checklist");
    await fill("task", "Confirm handoff");
    await click("Add task");
    await page.getByLabel("Save progress on this device").check();
    for (const c of await page.locator(".task input").all()) await c.check();
    await page.reload();
    await has("10 of 10 complete");
    const dl = page.waitForEvent("download");
    await click("Export checklist");
    assert.match(
      readFileSync(await (await dl).path(), "utf8"),
      /\[x\] Confirm handoff/,
    );
    await page.evaluate(() => {
      window.print = () => (document.body.dataset.printed = "yes");
    });
    await click("Print");
    assert.equal(
      await page.locator("body").getAttribute("data-printed"),
      "yes",
    );
    page.once("dialog", (d) => d.accept());
    await click("Reset checklist");
    await has("0 of 9");
    console.log("Interactive flows passed");
  } else {
    await visit("/");
    await page.screenshot({ path: join(folder, "home.png") });
    if (process.env.SCREEN_DIR) {
      await page.screenshot({
        path: join(process.env.SCREEN_DIR, "after.png"),
      });
      await size(320);
      await page.screenshot({
        path: join(process.env.SCREEN_DIR, "mobile.png"),
      });
    }
  }
  await size(1280);
  if (!process.env.FLOWS_ONLY)
    for (const path of paths) {
      await visit(path);
      const details = await page.evaluate(() => ({
        title: document.title,
        h1: document.querySelectorAll("h1").length,
        desc: document.querySelector("meta[name=description]")?.content,
        canonical: document.querySelector("link[rel=canonical]")?.href,
        og: document.querySelector('meta[property="og:image"]')?.content,
        ids: [...document.querySelectorAll("[id]")].map((i) => i.id),
        links: [...document.links].map((a) => a.href),
      }));
      if (
        details.h1 !== 1 ||
        !details.desc ||
        !details.title ||
        !details.og ||
        !details.canonical ||
        new URL(details.canonical).pathname !== path ||
        titles.has(details.title) ||
        descriptions.has(details.desc)
      )
        errors.push("metadata " + path);
      titles.add(details.title);
      descriptions.add(details.desc);
      details.ids.forEach((id) => ids.add(path + "#" + id));
      details.links.forEach((l) => links.add(l));
      for (const width of [
        320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920,
      ]) {
        await size(width);
        const overflow = await page.evaluate(() => {
          const outside = [
            ...document.querySelectorAll("main *,footer *,header *"),
          ].find(
            (el) =>
              el.getBoundingClientRect().right > innerWidth + 2 &&
              !el.closest(".hero-window"),
          );
          return document.documentElement.scrollWidth > innerWidth || outside
            ? outside?.outerHTML.slice(0, 80) || "overflow"
            : "";
        });
        if (overflow) errors.push([path, width, overflow]);
      }
      console.log("Checked", path);
    }
  for (const link of links) {
    const target = new URL(link);
    if (
      target.origin === origin &&
      (!paths.includes(target.pathname) ||
        (target.hash && !ids.has(target.pathname + target.hash)))
    )
      errors.push("Broken link " + link);
  }
  for (const asset of [
    "/robots.txt",
    "/icon.svg",
    "/social/studio",
    "/social/vespera",
  ])
    assert.equal((await fetch(origin + asset)).status, 200, asset);
  assert.equal(
    (await fetch(origin + "/studio", { redirect: "manual" })).status,
    308,
  );
  assert.equal((await page.goto(origin + "/missing-page")).status(), 404);
  assert.equal((await page.goto(origin + "/blog/missing-page")).status(), 404);
  assert.deepEqual(errors, []);
  console.log("Passed", titles.size, "pages", links.size, "links");
} finally {
  await browser?.close();
  server.kill("SIGTERM");
  db.close();
  rmSync(folder, { recursive: true, force: true });
}
