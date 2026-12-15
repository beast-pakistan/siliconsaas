import { readFileSync } from "node:fs";
import path from "node:path";

export function legacyMain(page: string) {
  const file = path.join(process.cwd(), "dist", page, "index.html");
  const html = readFileSync(file, "utf8");
  const match = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  return (match?.[1] ?? "")
    .replace(/href="(?:\.\.\/)?(vespera|services|studio|contact)\/index\.html(#[^"]*)?"/g, 'href="/$1$2"')
    .replace(/href="\.\.\/index\.html"/g, 'href="/"');
}
