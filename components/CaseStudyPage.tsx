import { Crumbs, Hero, work } from "./Shared";
export function CaseStudyPage({
  index,
  title,
  lead,
  children,
}: {
  index: number;
  title: string;
  lead: string;
  children: React.ReactNode;
}) {
  const [name, label, , path] = work[index];
  return (
    <>
      <Crumbs
        items={[
          ["Work", "/work"],
          [name, path],
        ]}
      />
      <Hero label={label} title={title} lead={lead} />
      {children}
    </>
  );
}
