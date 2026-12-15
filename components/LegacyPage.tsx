import { legacyMain } from "../lib/staticPage";

export function LegacyPage({ page }: { page: string }) {
  return <div dangerouslySetInnerHTML={{ __html: legacyMain(page) }} />;
}
