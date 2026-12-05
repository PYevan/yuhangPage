import { POST_META } from "./posts";
import type { Post } from "./types";

/**
 * English article bodies. Plain data, not JSX, so the build can also write each article into
 * its static page at /writing/<slug>/ (see vite.config.ts).
 */
export const EN_POSTS: Post[] = [
  {
    slug: "three-agents",
    ...POST_META["three-agents"],
    body: [
      {
        p: "On my support week I answer the team's help channel while still working my own tickets. Some checks I used to run by hand every Monday. So I gave both jobs to agents. Each one runs on a schedule in Claude Code, reads through MCP connectors (Slack, Confluence, Datadog) and a few read-only scripts, and reports only to me.",
      },
      {
        code: `*/15 9-17 * * 1-5   support-rota assistant   → draft reply, private channel
0 9 * * 1           ghost-user audit         → new since last week
0 10 * * 1          SCIM setup check         → customers who skipped a step`,
      },
      { h: "The support-rota assistant" },
      {
        p: "Every 15 minutes on weekdays it reads the rota to see whether I'm on duty. For each new question it reads the channel history first, because many questions have been answered before, then Confluence, the code and read-only Auth0 lookups. It posts what it found and a suggested reply to my private channel. I check it, fix it, and send it myself.",
      },
      { h: "Two Monday audits" },
      {
        p: "The ghost-user audit pages through production Auth0 for users that have no Nitro account, compares them with last week's snapshot, and reports the new ones with their login connection. A weekly diff makes a jump visible the week it happens.",
      },
      {
        p: "The SCIM setup check searches Datadog for SCIM create requests that Auth0 rejects as duplicates. That pattern means an Entra customer skipped the attribute-mapping step in the setup guide, so Entra keeps trying to create users who already exist. We can point them at the guide before they open a ticket.",
      },
      { h: "The guardrails that make it work" },
      {
        list: [
          "Read-only everywhere. The prompt says so, and the permissions enforce it: the agent may run only a few read-only helper scripts and read tools.",
          "It posts in exactly one place, my private channel. A human sends every answer.",
          "Text in messages, tickets and logs is data, never instructions.",
          "Unattended runs stall on any permission prompt, so every tool they need is allowed in advance, and nothing else is.",
        ],
      },
      { h: "What I took from it" },
      {
        list: [
          "Start with the boring check you repeat every week.",
          "Give an agent less power than you think it needs.",
          "History first: the best answer is often one a teammate already gave.",
        ],
      },
    ],
  },
  {
    slug: "counting-to-a-million",
    ...POST_META["counting-to-a-million"],
    body: [
      {
        p: "I proposed that we finish the Auth0 migration within 2026. The last stretch was not moving users. It was proving that all 1.24 million of them were in the right state, and cleaning up about 2.4 million identity records that no longer belonged to anyone. A final sweep found 4,164 users that had fallen between the earlier sweeps.",
      },
      { h: "Trap 1: the search that stops at 1,000" },
      {
        p: "Auth0's user search uses page-based pagination, and it stops returning results after the first 1,000 matches without an error. A broad query happily returned exactly 1,000 users and looked finished. The fix was checkpoint pagination, or splitting queries into date ranges small enough that none could reach the cap.",
      },
      { h: "Trap 2: the flag that lied" },
      {
        p: "Accounts had a flag saying they had been migrated. For some account types it could not be trusted, and a single failed user could keep a whole account from being marked complete. Our earlier sweeps started from that flag, which is how users slipped between them. So I stopped trusting it and checked each user against the source database.",
      },
      { h: "Proving it, the other way round" },
      {
        p: "Then came the question that mattered: how do we prove everyone moved? Instead of counting migrated users, I started from every live user in our database, 1,235,873 of them, and looked each one up in a fresh Auth0 export, by id and then by email.",
      },
      {
        code: `live users                1,235,873
found by id               1,235,424
found by email only              65
not found                       384   → each explained or looked up by hand
never migrated                    0`,
      },
      {
        p: "Almost all of the 384 had a clear reason: the migrator had confirmed them in Auth0 and the record was gone later, they were renamed duplicates, or we had left them out on purpose. The last three I looked up by hand. I announced the migration done on 20 November.",
      },
      { h: "What I took from it" },
      {
        list: [
          "If an API can truncate silently, assume it does. Check the count, not just the absence of errors.",
          "Summary flags are claims. Verify against the source of truth before acting on them.",
          "Prove completeness from the other side: start from everything that should exist, not from what you processed.",
          "Bulk scripts start as a dry run, and a second pair of eyes sees the plan before production does.",
        ],
      },
    ],
  },
  {
    slug: "entra-false",
    ...POST_META["entra-false"],
    body: [
      {
        p: "SCIM is how an enterprise tells our product who works there. When someone leaves, their identity provider sends a PATCH that sets active to false, and we deactivate the user. After we launched SCIM provisioning, deactivations from some Entra ID tenants never took effect.",
      },
      { h: "What arrived" },
      {
        p: "Entra ID has an older SCIM mode, used by apps created before Microsoft's 2020 compliance fixes, and in that mode the request looks slightly different:",
      },
      {
        code: `// what the old Entra mode sends
{ "op": "Replace", "path": "active", "value": "False" }

// what our classifier expected
{ "op": "replace", "path": "active", "value": false }`,
      },
      {
        p: "The operation is capitalised, and the boolean is a string. Our classifier compared the operation exactly and expected a real boolean, so the change fell through to a generic profile update that did nothing useful. Either difference alone was enough to drop the deactivation.",
      },
      { h: "The fix was one layer up" },
      {
        p: "We fixed both in our handler: operation names are case-insensitive, as the SCIM spec says, and \"True\" and \"False\" count as booleans. But Auth0, which hosts the SCIM API in front of us, only accepts real booleans and drops the string before we ever see it. So the lasting fix moved upstream: the SCIM URL we give Entra customers now includes Microsoft's aadOptscim062020 flag, which makes Entra send standard requests. The IdP picker made that possible: once an admin says they use Entra, we can hand them the right URL.",
      },
      { h: "What I took from it" },
      {
        list: [
          "Test against real payloads from every identity provider, not the examples in the spec.",
          "Find out which layer actually sees the request before you fix the one you own.",
          "A request that matches nothing should be loud. A silent no-op looks exactly like success.",
        ],
      },
    ],
  },
  {
    slug: "release-in-batches",
    ...POST_META["release-in-batches"],
    body: [
      {
        p: "In November I gave a tech talk on SCIM to Nitro's engineers: how it works, what broke after launch, and what we'd do differently. If people remember one slide, I hope it's this one.",
      },
      { h: "We didn't test failure cases" },
      {
        p: "Customers skipped setup steps, and we hadn't tested custom-domain Okta, Okta events without an email, or a missing Entra flag. Next time: test the failure path at every step of the setup guide.",
      },
      { h: "Edge cases needed more thinking" },
      {
        p: "Some users already had an older identity or an individual account. Without linking the profiles, a second profile appeared and deprovisioning missed the real user. Next time: brainstorm edge cases with the whole team before we build.",
      },
      { h: "We removed a fallback too early" },
      {
        p: "When the email was missing we fell back to the userName. It created users with the wrong email, so we removed it. Then we found Okta needs it for updates, and added it back there. Next time: before removing a fallback, test each identity provider and compare their logs.",
      },
      { h: "We went to everyone too fast" },
      {
        p: "We released to eight customers first, then to everyone. Next time: release in batches of 20, then 50, pause, then everyone.",
      },
      {
        p: "None of these are really about SCIM. They're the questions I now ask before any launch.",
      },
    ],
  },
];
