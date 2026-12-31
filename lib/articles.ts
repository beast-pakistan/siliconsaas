import type { Pair } from "./site";
type SectionExtras = {
  figure?: { src: string; alt: string; side: "left" | "right"; label: string };
  sources?: Pair[];
  prompt?: string;
};
export type Article = {
  slug: string;
  title: string;
  category: string;
  published: string;
  lead: string;
  sections: [string, string, SectionExtras?][];
  cover?: { src: string; alt: string };
  action: Pair;
  secondaryAction?: Pair;
};
export const articles: Article[] = [
  {
    slug: "reduce-codex-token-usage",
    title: "Why Codex Uses So Many Tokens and How to Reduce Usage",
    category: "AI engineering",
    published: "2026-12-31",
    lead: "Reduce Codex token usage with a focused prompt, smaller test logs and the right CLI commands. Learn when to use /compact and when to start a new chat.",
    cover: {
      src: "/social/codex/cover.png",
      alt: "How to reduce Codex token usage — a SiliconSaaS debugging guide",
    },
    sections: [
      [
        "Why does Codex use so many tokens?",
        "“Fix the failing test” takes four words to type. To act on it, Codex may need to find the test, read the code it exercises, run a command, inspect the failure and try a patch. Each step can add text for the model to process or generate.\n\nTokens are the pieces of text a model works with. A long error log can add thousands of input tokens. Reasoning can also consume tokens even when the final reply is one sentence. Model choice and caching affect usage, so counting words in the reply won’t tell you what the whole task cost.\n\nStart by naming the failing test and the result you expected. That gives Codex a place to begin and a way to tell when the fix works.",
        {
          figure: {
            src: "/social/codex/context.png",
            alt: "Codex can read your request, project instructions, relevant files and command results while solving one task.",
            side: "right",
            label: "What Codex reads",
          },
          sources: [
            ["Codex usage and limits", "https://learn.chatgpt.com/docs/pricing"],
            ["How OpenAI counts tokens", "https://help.openai.com/en/articles/4936856-understanding-and-counting-tokens"],
          ],
        },
      ],
      [
        "How to check Codex token usage",
        "In the interactive Codex CLI, run /status. Check the active model, how much context the chat is using and any rate limits shown. If you signed in with ChatGPT, check your plan’s usage dashboard for remaining capacity and reset times.\n\nThe context window is the amount of information the model can work with at once. Your plan allowance tracks usage across work. A half-full context window doesn’t mean you’ve spent half your allowance. If you use an API key, check the API usage dashboard for that project before drawing conclusions about cost.",
        {
          sources: [
            ["Codex usage dashboard", "https://chatgpt.com/codex/settings/usage"],
            ["API usage dashboard", "https://platform.openai.com/usage"],
          ],
        },
      ],
      [
        "Give Codex a starting point and a finish line",
        "Suppose the checkout total is wrong after a customer removes a coupon. “Fix checkout” leaves several possibilities open, from payment processing to the order summary. If you already know how to reproduce the bug, include that evidence. Here’s a prompt you can adapt.",
        {
          prompt: "In CartSummary, removing the SAVE10 coupon leaves the discounted total on screen. Start with CartSummary.test.tsx and the total calculation. Add a regression test where a $50 cart drops to $45 and returns to $50 after removal. Keep the payment flow unchanged. Run the relevant tests and report the result and any remaining failures.",
          sources: [["OpenAI’s prompting best practices", "https://learn.chatgpt.com/guides/best-practices"]],
        },
      ],
      [
        "Trim the test output without losing the error",
        "For the coupon bug, the useful clue might be a single assertion — expected $50, received $45. Include the failing test name, the command you ran, the first useful error and the nearby lines that explain it. Remove customer details and secrets before sharing logs.\n\nAsk Codex to run the failing test first and inspect more output if the cause is unclear. Once the fix works, run the wider checks your project requires. You can keep the full log available locally and ask for a summary of failures. This saves the chat from filling up with hundreds of passing tests.",
        {
          sources: [["OpenAI’s guidance on tool output and verification", "https://developers.openai.com/cookbook/examples/codex/prompting/readme"]],
        },
      ],
      [
        "When to use /compact or /new",
        "If you’re still working on the coupon bug and the chat has grown long, use /compact in the Codex CLI. It summarizes earlier turns to free up context. Check that the summary kept the expected total and the requirement to leave payments alone. Compaction doesn’t restore plan usage you’ve already spent.\n\nIf you’ve finished checkout and want to update the blog, use /new to start a separate chat. Keeping the existing chat makes sense when your next question depends on the investigation you just finished.",
        {
          figure: {
            src: "/social/codex/commands.png",
            alt: "Codex CLI quick reference. Use /status to inspect usage, /compact to summarize the current chat and /new to start a separate chat.",
            side: "left",
            label: "Codex CLI quick reference",
          },
          sources: [["OpenAI’s Codex CLI command reference", "https://learn.chatgpt.com/docs/developer-commands?surface=cli"]],
        },
      ],
      [
        "Check what loads before you type",
        "If even a fresh chat feels expensive, look at your project instructions. Keep the commands, constraints and conventions that apply across the repository in the root AGENTS.md. Move guidance that only applies to one package into that directory’s AGENTS.md. Start a session in that directory to check which instructions apply.\n\nReview the tools connected through Model Context Protocol (MCP), too. Disable unused servers for the task if you control the configuration. Keep the tools you need to reproduce and verify the problem.",
        {
          sources: [["How Codex discovers AGENTS.md files", "https://learn.chatgpt.com/docs/agent-configuration/agents-md"]],
        },
      ],
      [
        "Measure the cost of a working fix",
        "Compare two runs from the same starting code in separate clean workspaces. Keep the model, reasoning effort and tests the same. Try the broad request in one and the focused prompt in the other. Record the usage shown, extra turns, test results and any unrelated edits. Repeat on a few typical bugs before making a team rule.\n\nA shorter run that leaves the coupon bug in place still needs another attempt. Count those retries. For routine edits, you can also test a smaller available model as a separate experiment and keep the same acceptance checks.",
      ],
      [
        "Where SiliconSaaS can help",
        "If your own AI feature has the same problem, start with one customer action. For example, a support tool might send an entire ticket history every time it chooses a routing label. One click can also trigger several paid retries.\n\nSiliconSaaS traces those calls, measures cost per successful result and tests a smaller request against the original on representative examples. We check which tickets get misrouted before recommending a change. Bring a redacted example and the outcome you need. Keep API keys and customer data out of the enquiry.",
      ],
    ],
    action: ["Discuss AI cost optimization", "/contact?service=ai-optimization"],
    secondaryAction: ["Try the support ticket experiment", "/work/ai-efficiency"],
  },
  {
    slug: "client-approval-workflow",
    title: "Which Version Did the Client Approve?",
    category: "Agency operations",
    published: "2026-12-31",
    lead: "When sign-off gets buried in email, your team can ship the wrong file. Here’s how SiliconSaaS helps agencies tie each approval to the right version.",
    sections: [
      [
        "One reply, two versions",
        "At 10 a.m., your designer sends a brochure to the client for approval. At noon, the sales team spots an old price. The designer corrects it and shares a new PDF. At 2 p.m., the client replies to the morning email with “Looks good. Send it to print.”\n\nThe printer needs a file in twenty minutes. The original has the wrong price, and nobody knows whether the client saw the correction. Hold the print run until the client confirms the revised file.",
      ],
      [
        "Make the next request unambiguous",
        "Send one link to a fixed version and name the person who can sign off. Put the change and the decision in the same message. For example, “Sam, can you approve brochure v4 for print by Thursday? We corrected the price on page 3. Please reply ‘Approve v4 for print’ or tell us what needs to change.”\n\nRecord the reviewer, file link, decision and date together. If the file changes, give the revision a new version number and mark it as awaiting review. Keep the earlier decision with the file it covered.",
      ],
      [
        "When is a client portal worth building?",
        "Try the message above on your next few jobs. If one project lead can keep the record current and everyone knows where to look, a shared sheet may be enough.\n\nConsider a portal when designers keep chasing account managers for permission to release work, clients review outdated attachments, or someone has to copy each decision into several systems. Look at your last ten jobs. Count how often work stopped while someone tracked down an approval, and how many files needed rework because the team used the wrong version.",
      ],
      [
        "How SiliconSaaS can help",
        "We build custom client portals for agencies. We start with one recent job and map who uploads a draft, who can comment, who can approve it and who releases it. Then we prototype the review screen with your team.\n\nFor the brochure, we’d show Sam the revised PDF and the price change together. An old link would flag the earlier version and direct Sam to v4. The production team would see which file Sam approved and when. If someone uploads v5, that file waits for its own decision.\n\nWe can keep your reporting spreadsheet through an export and build just the approval step. We test cases like a reviewer opening an old link or a client trying to view another account’s files. You receive the working application, source code, a permissions map and a handover guide.",
      ],
      [
        "Bring us one stalled approval",
        "Tell us what you deliver, where feedback arrives and who gives the final go-ahead. A short description with names and client details removed is enough to start. We’ll use it to scope the first workflow and identify which tools you can keep.\n\nYou can also try our sample portal below. Open the Northline website project, request changes to the sitemap and check the activity history. The demo uses fictional projects and resets when you reload.",
      ],
    ],
    action: ["Discuss your approval workflow", "/contact?service=custom-software"],
    secondaryAction: ["Try the client portal demo", "/work/client-platform"],
  },
  {
    slug: "hand-over-automations",
    title: "How to Hand Over Automations Before a Contractor Leaves",
    category: "Agency operations",
    published: "2026-12-31",
    lead: "The contractor left on Friday. Monday’s client report arrived on time, but the numbers were a week out of date. How would you catch that before handover?",
    sections: [
      [
        "Work backward from the client’s inbox",
        "Imagine a weekly report that arrives every Monday at 9 a.m. A scheduled job refreshes a spreadsheet at 8:30. Half an hour later, a second job turns the sheet into a PDF and emails it. If the first job loses access, the second can still send a perfectly formatted copy of stale data.\n\nOpen the last report with the contractor. Pick one number, such as new enquiries, and trace it back to the original records. At each step, ask whose account runs the job, where it reads and writes, and who hears about a failure. Include the time zone for both schedules.",
      ],
      [
        "Check who can run each step",
        "The agency might own the spreadsheet while the contractor’s account still connects it to the client’s sales system. A quick way to spot the gap is to ask the incoming owner to open the refresh settings and identify the account that reads the sales records.\n\nHave the client authorize a replacement connection with access to the records the report needs. Route failure alerts to a monitored team inbox. If you have to recreate a schedule under a new owner, leave the replacement paused until you’ve tested it.",
      ],
      [
        "Give the new owner a number to find",
        "In a test copy, point delivery at an internal inbox and start with 12 fictional enquiries from last week. Add one more dated Sunday evening and another dated Monday morning. For a Monday-to-Sunday report, the PDF should show 13. A result of 12 suggests the refresh missed a record. A result of 14 suggests the date filter included the new week.\n\nNow make the test source unavailable and run the sequence again. Check that the team receives an alert and that the old PDF stays in drafts. If the sender only checks whether a file exists, make it require a successful refresh for the expected reporting period before it sends.",
      ],
      [
        "Plan for the first Monday",
        "At the agreed cutoff, pause the old schedule, enable its replacement and remove the contractor’s access. Check that only one sender is active. Assign someone to compare the first scheduled report with the source before it goes out.\n\nLeave a note the account lead can act on. For example, “Mina checks the refresh every Monday by 8:45 a.m. London time. If it failed, she pauses the 9 a.m. email and tells the client the report will be late. Before sending a corrected copy, she checks the delivery log to avoid a duplicate.”",
      ],
    ],
    action: ["Open the offboarding checklist", "/tools/offboarding-checklist"],
  },
  {
    slug: "offboard-contractors",
    title: "How to Offboard Contractors After a Client Project",
    category: "Agency operations",
    published: "2026-12-24",
    lead: "An offboarding task is complete when the client can keep working and every remaining permission has a reason. Here’s an order of operations for a planned handover.",
    sections: [
      [
        "Agree on the cutoff",
        "Before the final day, write down the last task, who accepts it and when editing should stop. Include a time zone. A design contract might end on Friday while the designer still owes an export on Monday. Resolve that conflict now, while the project owner can still change the schedule.\n\nName one person to coordinate the handover and one administrator for each tool. If a workspace belongs to the client, record who can actually change membership there. A sent email is a request, not evidence that access changed.",
      ],
      [
        "Transfer work before removing accounts",
        "Follow the work from its source to its published destination. For a brand project that can mean a design file, linked assets, font licenses, exports and the client’s shared folder. Move editable originals into a location the client controls. Check whether linked assets still depend on a personal drive.\n\nAsk a second person to open the original, change a copy and export it from their own account. A PDF that opens successfully tells you very little about whether next month’s designer can edit the underlying file.",
      ],
      [
        "Close each path back in",
        "Use the onboarding record as a starting list. Compare it with current memberships, direct shares, repository teams, shared channels and invitations that were never accepted. Remove only access belonging to the finished engagement. A contractor may still work on another project in the same organization.\n\nCheck scheduled jobs and integrations before disabling a personal account. Move necessary jobs to an approved owner, replace shared secrets the departing contractor knew and verify the next run. Keep secrets out of the handover notes.",
      ],
      [
        "Verify and record exceptions",
        "Reopen each tool’s member or sharing view and check effective access. A direct permission can disappear while group membership still grants the same role. Record the tool, resource, reviewer, date and observed result.\n\nFor any exception, write down its purpose and next review date. “Viewer through Tuesday for export checks, project lead to confirm removal” is actionable. “Keep for now” leaves the next reviewer with the original problem. Send the client a short summary of completed transfers and unresolved items.",
      ],
    ],
    action: ["Open the offboarding checklist", "/tools/offboarding-checklist"],
  },
  {
    slug: "access-review-checklist",
    title: "Contractor Access Review Checklist for Agencies",
    category: "Agency operations",
    published: "2026-12-24",
    lead: "An access review asks whether someone still needs a particular permission. Run it when a project changes phase, even if the contractor is staying with the agency.",
    sections: [
      [
        "Build a row for each permission",
        "Start with the people assigned to a client. Add one row per person, tool and resource. Record the account identifier, role, source of access, responsible project owner, current task and next review date. Keep the register in an approved internal system.\n\nSeparate organization membership from project membership. One developer may need write access to a single repository, read access to shared documentation and no access to the client’s billing workspace. One yes or no per person cannot express that decision.",
      ],
      [
        "Collect evidence from both sides",
        "Ask the project lead which work remains and the administrator which rights are effective. Compare the two lists. Check direct invitations, inherited group permissions, shared links, guest accounts and old email aliases. If the client owns a tool, ask their administrator to confirm what the agency cannot see.\n\nTreat last activity as a clue. A copy editor might only work during monthly release week. Recent activity can also be an automated sync. Confirm what the signal represents before using it to remove access.",
      ],
      [
        "Choose the narrowest useful role",
        "Keep a permission when a named task still needs it. Reduce editor access to viewer when someone only needs to reference a document. Remove access once ownership is transferred and no task remains. Defer when evidence conflicts, with a named reviewer and a date.\n\nFor example, a designer may need to show a client how to find assets but should no longer edit the source. Verify that the viewer role actually allows the required export. A role name alone does not tell you which operations it permits.",
      ],
      [
        "Close the review with a second check",
        "After a change, look up the effective permission again and confirm the intended owner can still work. Record what you observed separately from what you requested. For high-impact resources, ask another administrator to check the result.\n\nCount unresolved rows, exceptions past their review date and resources with no named owner. Use those counts to plan follow-up. A long list of removed users can look reassuring while the one unresolved administrator account still matters most.",
      ],
    ],
    action: ["Practice a review in Vespera", "/vespera/demo"],
  },
  {
    slug: "ai-cost-per-customer",
    title: "How to Calculate AI API Costs Per Customer",
    category: "AI engineering",
    published: "2026-12-24",
    lead: "A provider invoice tells you what you spent. To understand which customer workflows drove it, connect billable usage to the account that started the work.",
    sections: [
      [
        "Choose the unit before collecting events",
        "Decide whether a customer means an organization, a paying workspace or an individual seat. Use the same unit as your pricing decision. A comparison with subscription revenue makes little sense if one subscription covers twenty accounts but only one account gets the cost.\n\nGive each business action a stable identifier. Record a separate usage event for each billable model call, including retries and background jobs. Keep the internal account ID, feature, provider, model, timestamp, usage counters and provider request ID. You can do this without logging prompts or customer messages.",
      ],
      [
        "Apply rates to matching units",
        "For rates quoted per million tokens, multiply uncached input tokens by the input rate and output tokens by the output rate. Add those products and divide by one million. Add separately billed categories using their own units. If the input total already includes cached tokens, subtract those before applying the uncached rate.\n\nAs an illustration, an account makes 2,000 calls averaging 800 input and 150 output tokens. That is 1.6 million input and 300,000 output tokens. At hypothetical rates of $2 and $8 per million respectively, input costs $3.20 and output costs $2.40. Total token cost is $5.60.",
      ],
      [
        "Account for retries and shared work",
        "Deduplicate repeated delivery of the same usage event by provider request ID. Two different paid attempts at the same job are two costs, even when only one answer reached the customer. Mark the final outcome separately so you can divide spend by successful jobs.\n\nKeep shared indexing or nightly summaries in a separate bucket until you have a defensible allocation rule. If you split indexing by documents processed, show the allocation separately from directly measured calls. Avoid presenting an arbitrary split as measured usage.",
      ],
      [
        "Reconcile before changing a plan",
        "Group by provider, date, model and billing category. Check the sum against the invoice using the same billing time zone. Look for delayed records, rate changes, credits, minimum fees and missing background traffic. Preserve the rates used for each period.\n\nFinally compare the median customer, heavy users and the most expensive feature. If one recurring import explains the difference, improving that job may be more useful than changing every customer’s plan.",
      ],
    ],
    action: ["Calculate monthly token spend", "/tools/ai-cost-calculator"],
  },
  {
    slug: "reduce-token-usage",
    title: "How to Reduce Unnecessary AI Token Usage",
    category: "AI engineering",
    published: "2026-12-24",
    lead: "Start with one expensive action and a way to tell whether the answer is still useful. A shorter prompt can increase total cost if it causes another call.",
    sections: [
      [
        "Measure a complete action",
        "Take a support routing workflow. A customer sends one message, but the system might classify it, retrieve similar cases, draft a reply and retry an invalid output. Put all those calls under one action ID and record input, output, model, latency and outcome.\n\nRank workflows by total spend and cost per successful action. A cheap classifier called repeatedly during every page render can deserve more attention than a long summary requested once a month.",
      ],
      [
        "Give each call a job",
        "For a routing label, start with the allowed labels, a short decision rule and the latest message. Remove duplicated instructions, old signatures, irrelevant profile fields and formatting that the model does not use. Keep constraints that protect privacy and define correct behavior.\n\nNow try a message like “It happened again.” The latest message is insufficient. Include the most recent relevant exchange or route uncertain cases to a second pass. Count the cost of that second pass in your comparison.",
      ],
      [
        "Avoid repeated work",
        "Before tuning wording, check whether navigation, retries or multiple workers trigger the same job. Store a successful result against the authorized workspace, record version, task, model and instruction version. Reuse it only when the caller still has permission and all relevant inputs match.\n\nFor long documents, compare sending the full text with selecting a few relevant passages. Include retrieval cost and test questions where the answer depends on two distant sections. A small context window can quietly exclude a crucial exception.",
      ],
      [
        "Run a paired evaluation",
        "Build a redacted test set with common cases, rare categories, ambiguous replies and examples that previously failed. Run both versions on the same inputs. Compare correct labels by category, invalid output, escalations, retries, latency and cost per accepted outcome.\n\nChoose an acceptable quality threshold before looking at savings. Investigate disagreements individually. Roll out the smallest change that meets the threshold and keep the previous version available if the mix of traffic changes.",
      ],
    ],
    action: ["Edit two sample requests", "/work/ai-efficiency"],
  },
  {
    slug: "software-handover",
    title: "What Should a Software Development Handover Include?",
    category: "Product development",
    published: "2026-12-24",
    lead: "A useful handover lets someone unfamiliar with the code make a small change, deploy it and recover if it goes wrong. Use that exercise as the acceptance test.",
    sections: [
      [
        "Make an ownership map",
        "List the repository, hosting organization, domains, database, file storage, email provider, billing system and monitoring accounts. For each, record the business owner, technical administrator, payment owner and recovery route. Include renewal dates where losing access would interrupt service.\n\nInvite the receiving team through its own accounts. Transfer secrets through an agreed password manager and rotate temporary credentials after the receiving team confirms access. The handover document should contain variable names and where to obtain values, never the values themselves.",
      ],
      [
        "Reproduce the build from a clean checkout",
        "Record the runtime and package manager versions, install command, environment template, migration sequence and a way to create non-sensitive sample data. Ask the recipient to start from a fresh directory. Missing global tools and undocumented flags tend to show up immediately.\n\nDocument how the website, workers and scheduled jobs fit together. Identify the source of truth for each record and explain what happens when a dependency is unavailable. A short example of one request moving through the system is often easier to use than a long architecture inventory.",
      ],
      [
        "Rehearse a release and recovery",
        "Have the new maintainer make a harmless text change in a test environment, run checks, deploy and locate the resulting logs. Then reverse it. If a database migration changes the schema, explain which application versions can safely run against it. Rolling code back may leave the data unchanged.\n\nRestore a backup into an isolated environment and verify a known record and an attached file. Write down the backup schedule, retention, restore procedure, last test and who is authorized to initiate recovery.",
      ],
      [
        "Agree on the boundary after launch",
        "Attach outstanding issues with severity, owner and next action. Separate defects covered by an agreement from future product changes. Record which channels are monitored, the support window and how urgent incidents are escalated.\n\nClose with a sign-off that names the delivered version, remaining exceptions and transfer date. Recheck contractor permissions once the receiving team has demonstrated independent access.",
      ],
    ],
    action: ["Discuss a handover", "/contact?service=maintenance"],
  },
  {
    slug: "first-saas-mvp",
    title: "How to Define the First Version of a SaaS MVP",
    category: "Product development",
    published: "2026-12-24",
    lead: "A first release should answer a question that changes what you build next. Start with a decision, then choose the smallest workflow that can give you credible evidence.",
    sections: [
      [
        "Name a user and a moment",
        "“Agencies need project management” is too broad to test. Try a specific moment instead. A project lead sends a draft and needs a client to approve one version before production begins. Today the decision is buried in a message thread.\n\nAsk what would make the lead use a new tool on the next project. If the answer is a clear approval record, the first version should test that outcome. A polished project dashboard cannot tell you whether a client will use the approval link.",
      ],
      [
        "Write the shortest complete path",
        "Map the trigger, action and result. The lead creates a request, selects a version, chooses a reviewer and sends an invitation. The reviewer opens it, approves or requests changes, and the lead sees a dated decision against that version.\n\nGive each step a concrete acceptance check. If a revision replaces a draft, the old approval must not silently apply to the new version. If an invitation expires, the reviewer needs a safe way to request another. These cases protect the meaning of the result.",
      ],
      [
        "Decide what can stay manual",
        "For a small trial, the founder might set up accounts and walk the first lead through the flow. Automated onboarding, multiple billing tiers and branded reports can wait unless one of them is the assumption under test. Record manual work so you can see how much time each account takes.\n\nKeep access boundaries, recovery, basic monitoring and deletion procedures in scope whenever real data is involved. Use fictional data in prototype tests. Before accepting client files, agree on where they live and who can retrieve them.",
      ],
      [
        "Choose a decision rule",
        "Track requests created, invitations opened, decisions recorded and repeat use on another project. For each abandoned request, ask where the user returned to their old process. Separate invitation delivery issues from reluctance to approve inside the tool.\n\nAgree before launch what evidence would lead to iteration, expansion or a pause. If leads repeatedly create requests but clients respond by email, test the reviewer experience before building more features for the lead.",
      ],
    ],
    action: ["Discuss your first version", "/contact?service=mvp"],
  },
];
export function readingTime(article: Article) {
  return (
    Math.ceil(article.sections.map(([title, body, extra]) =>
      [title, body, extra?.prompt].join(" ")
    ).join(" ").trim().split(/\s+/).length / 200) +
    " min read"
  );
}
