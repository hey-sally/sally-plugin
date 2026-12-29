# Sally plugins

Work with [Sally](https://www.heysally.io), the B2B prospecting platform, from your AI assistant. Each plugin brings the Sally connector and a set of skills that know which Sally tools to use, in what order, and what to ask you before writing, spending or sending.

## Two versions

| | Sally (`sally-core`) | Sally Full (`sally`) |
| -- | -- | -- |
| Server | `https://app.heysally.io/api/mcp/core` | `https://app.heysally.io/api/mcp` |
| Channels | Email, calls and tasks | Every channel connected in Sally |
| Finding prospects | What is already in Sally, your CRM and the people you bring | New people and companies, and what is already in Sally |
| Conversations it reads | Email | Every channel in the Sally inbox |
| Performance reports | By workflow, step or segment, for the whole team, with no numbers per person | By workflow, step or segment |

The `sally-core` plugin leaves out social network automation with personal sessions, messaging with linked devices and rankings of people by name. **Its server enforces its tools and channels**: the excluded tools don't exist there, and shared tools reject or leave out excluded channels and numbers per person. It doesn't depend on the skills.

Install one of the two, not both: they share the same skills.

## Skills

| Skill | What it does | Writes or spends |
| -- | -- | -- |
| `getting-started` | Checks connection, accounts and credits, and picks the next step | No |
| `icp-definer` | Defines the ideal customer and the context Sally's AI uses | Yes |
| `build-lead-list` | Turns an ideal customer profile or your spreadsheet into a reviewed list | Yes |
| `enrich-and-score` | Completes data and rates fit with evidence | Yes |
| `write-messages` | Writes and saves messages, and previews them with real contacts, or leaves one-to-one emails as tasks | Yes |
| `design-workflow` | Builds a workflow as a paused draft, also from a sequence you already have | Yes |
| `launch-workflow` | Enrolls and activates, the only one that does | Yes |
| `reply-triage` | Handles opt-outs first, then drafts and sends approved replies | Yes |
| `meeting-brief` | Prepares a meeting with the history in Sally and news of the company | Only notes, if you ask |
| `workflow-performance` | Finds what works, where prospects are lost and what to test, with an optional visual report | No |

## Install

You need a Sally account. When you connect, Sally asks you to sign in and approve the access.

**Claude (web and desktop).** Go to Customize > Plugins > Add marketplace, enter `hey-sally/sally-plugin`, add the plugin and connect Sally from its Connectors tab.

**Claude Code.**

```
/plugin marketplace add hey-sally/sally-plugin
/plugin install sally@heysally
```

That is Sally Full. For Sally, install `sally-core@heysally`. Then run `/mcp` to sign in.

**One skill in Claude, on any plan.** Download its zip from the [releases](https://github.com/hey-sally/sally-plugin/releases) and upload it in Customize > Skills. It needs code execution turned on in the settings.

**Team and Enterprise.** If your organization blocks other sources, an owner has to add the marketplace in the organization settings.

**Other assistants.** Add the server URL as a remote MCP server with OAuth. The skills use the open [Agent Skills](https://agentskills.io) format, and each release has a zip per skill. For assistants that take a whole plugin as a file, such as Copilot Cowork, the [plugins release](https://github.com/hey-sally/sally-plugin/releases/tag/plugins) has one zip per plugin.

## What your assistant adds

Some skills offer something your assistant may already be able to do. They ask first, and they work without it.

| Skill | What it may offer | What it uses |
| -- | -- | -- |
| `icp-definer` | Reading the website of your company | Public pages, and what you tell it |
| `build-lead-list` | Reading your spreadsheet. In Sally Full, looking for companies on the web | The rows of your file, and public pages of companies |
| `enrich-and-score` | Checking the website or news of a company. A spreadsheet with the ratings | Names of companies to search. Names, companies and ratings in the file, with no emails or phones |
| `write-messages` | Looking for recent news of a company | Names of companies to search |
| `design-workflow` | Reading a sequence you already have | Its steps and texts |
| `reply-triage` | Free times from your calendar | When you are busy, not your events |
| `meeting-brief` | News of the company. A page with the brief | Name of the company to search. The history with that contact in the page |
| `workflow-performance` | A page with the funnels, to compare or to show | Totals per workflow, with no contact data |

A file or a page made this way is kept by your assistant, not by Sally. Check what it contains before you share it.

## Permissions and data

- The connector acts as your Sally user, with your role and only in your teams.
- Enriching, saving, enrolling, activating and sending are confirmed one by one. A yes covers only the step you were shown.
- When someone asks to stop being contacted, the skills don't write to them. They propose pausing that person's enrollments and adding them to the blacklist.
- This repository has no secrets and runs no code on your computer. The skills are text.
- [Privacy policy](https://www.heysally.io/privacy) · [Terms](https://www.heysally.io/terms)

## Contributing

`skills/` is the only source. `plugins/*/skills/` is generated: don't edit it by hand.

1. Edit `skills/<name>/SKILL.md` and raise its `metadata.version`. The common rules are in `skills/_shared/`, inserted with markers, and changing them changes every skill that includes them.
2. Text for one version goes between `<!-- full -->` (Sally Full) or `<!-- core -->` (Sally) and `<!-- end -->`. Every skill goes in both plugins.
3. Raise `version` in the `plugin.json` of each plugin that changes. Without it, people who already installed the plugin don't get the change.
4. Run `node scripts/build.mjs` and commit the result.

`tools.json` lists the tools of each server. The build fails if a skill names one that its server doesn't have, or if a skill of `sally-core` names an excluded channel. Update it when the Sally server adds or removes tools.

## License

All rights reserved. You can read this repository, and install and use the plugins and skills for free. You can't copy, adapt or redistribute them without permission. See [LICENSE](LICENSE).
