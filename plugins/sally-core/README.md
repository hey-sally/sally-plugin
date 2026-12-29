# Sally

Run your B2B prospecting in [Sally](https://www.heysally.io) from a conversation: choose who to contact, complete their data, write the emails, build and launch the workflow, answer the replies and see what works.

The plugin brings the Sally connector and ten skills. Each skill knows which Sally tools to use, in what order, and what to ask you before it writes, spends or sends.

## What you need

- A Sally account with an active plan or trial. When you connect, Sally asks you to sign in and approve the access.
- To send emails, an email account connected in Sally.
- To enrich data and run AI steps, credits in your Sally team.

## Install in Claude Code

```
/plugin install sally-core --marketplace hey-sally/sally-plugin
```

## Try it

- "Check that Sally is connected and tell me what I can do next"
- "Which contacts in my Supermarkets list have no email? Tell me how many credits it would take to complete them"
- "Build a paused workflow for that list: a first email, a follow-up three days later and a call task"
- "Go through my unread email replies, opt-outs first, and draft the answers"
- "Which workflow got the most replies this month, and where do we lose people?"

## Skills

| Skill | What it does | Writes or spends |
| -- | -- | -- |
| `getting-started` | Checks connection, accounts and credits, and picks the next step | No |
| `icp-definer` | Defines the ideal customer and the context Sally's AI uses | Yes |
| `build-lead-list` | Turns an ideal customer profile or your spreadsheet into a reviewed list | Yes |
| `enrich-and-score` | Completes data and rates fit with evidence | Yes |
| `write-messages` | Writes emails and call scripts, and previews them with real contacts | Yes |
| `design-workflow` | Builds a workflow as a paused draft | Yes |
| `launch-workflow` | Enrolls and activates, with a separate confirmation for each | Yes |
| `reply-triage` | Handles opt-outs first, then drafts and sends approved email replies | Yes |
| `meeting-brief` | Prepares a meeting with the history in Sally and news of the company | Only notes, if you ask |
| `workflow-performance` | Finds what works, where prospects are lost and what to test | No |

## What it covers

Core works with email, calls, tasks and AI steps, and with the contacts and companies already in Sally, in your connected CRM or in the file you bring. Performance reports are for the whole team, with no numbers per person. Other channels are used in the Sally app.

## What it may use from your assistant

Some skills offer to use something your assistant can already do. They ask first, and they work without it.

- **Web search and public pages:** `icp-definer` can read your company's website, and `enrich-and-score`, `write-messages` and `meeting-brief` can look up a company or its recent news. They search by company name, never for people or their contact details.
- **Files:** `build-lead-list` and `design-workflow` can read a spreadsheet or a sequence you bring, and `enrich-and-score` can create a spreadsheet with the ratings.
- **Calendar:** `reply-triage` can check when you are free, if your calendar is connected to your assistant.
- **Pages:** `meeting-brief` can make a page with the brief, which includes the history with that contact, and `workflow-performance` one with the funnels, with no contact data.

Those files and pages are kept by your assistant, not by Sally.

## Permissions and data

- It acts as your Sally user, with your role and only in your teams.
- Before deleting, sending, enrolling, activating or spending credits, it shows you the plan and waits for your answer. A yes covers only that step.
- It can't change your billing or plan, or connect and disconnect accounts.
- The skills are text. The plugin has no secrets and runs no code on your computer.
- To remove the access, go to Settings > Integrations > MCPs in Sally and revoke it.

[Privacy policy](https://www.heysally.io/privacy) · [Terms](https://www.heysally.io/terms) · [Help](https://www.heysally.io/en/help/ai-agent/use-sally-in-claude)

All rights reserved. You can install and use the plugin for free. See [LICENSE](LICENSE).
