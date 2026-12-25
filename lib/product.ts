export const stages = [
  [
    "Review design",
    "Test the evidence layout and decision controls with fictional agency projects. You can try this part in the public demo.",
  ],
  [
    "Workspace connections",
    "Validate read permissions, identity matching and how to flag incomplete or stale membership records.",
  ],
  [
    "Administrator review",
    "Develop decision history, confirmation and exception handling. Verify that a recommendation cannot authorize a change.",
  ],
  [
    "Private beta",
    "Invite agencies to test handover scenarios, review data boundaries and refine the workflow before broader access.",
  ],
] satisfies [string, string][];
type Connection = {
  name: string;
  status: "Available" | "In development" | "Planned" | "Under consideration";
  scope: string;
};
export const integrations: Connection[] = [
  {
    name: "Slack",
    status: "Planned",
    scope: "Workspace guests and shared client channels",
  },
  {
    name: "GitHub",
    status: "Planned",
    scope: "Repository collaborators and team membership",
  },
  {
    name: "Figma",
    status: "Planned",
    scope: "Editors and design file ownership",
  },
  {
    name: "Google Workspace",
    status: "Under consideration",
    scope: "Drive sharing and group membership",
  },
  {
    name: "Microsoft 365",
    status: "Under consideration",
    scope: "Team guests and SharePoint access",
  },
  {
    name: "Notion",
    status: "Under consideration",
    scope: "Workspace guests and shared pages",
  },
  {
    name: "Jira",
    status: "Under consideration",
    scope: "Project roles and unresolved assignments",
  },
];
