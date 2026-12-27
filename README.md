# Sally plugins

Work with [Sally](https://www.heysally.io), the B2B prospecting platform, from your AI assistant. Each plugin brings the Sally connector and a set of skills that know which Sally tools to use, in what order, and what to ask you before writing, spending or sending.

## Two versions

| | Sally MCP Full (`sally`) | Sally MCP Core (`sally-core`) |
| -- | -- | -- |
| Server | `https://app.heysally.io/api/mcp` | `https://app.heysally.io/api/mcp/core` |
| Channels | Every channel connected in Sally | Email, calls and tasks |
| Finding prospects | New people and companies, and what is already in Sally | What is already in Sally, your CRM and the people you bring |
| Conversations it reads | Every channel in the Sally inbox | Email |
| Performance reports | By workflow, step or segment | By workflow, step or segment, for the whole team, with no numbers per person |

Core leaves out social network automation with personal sessions, messaging with linked devices and rankings of people by name. **The Core server enforces its tools and channels**: the excluded tools don't exist there, and shared tools reject or leave out excluded channels and numbers per person. It doesn't depend on the skills.

Install one of the two, not both: they share the same skills.

## Skills

| Skill | What it does | Writes or spends |
| -- | -- | -- |
| `getting-started` | Checks connection, accounts and credits, and picks the next step | No |
| `build-lead-list` | Turns an ideal customer profile or your spreadsheet into a reviewed list | Yes |
| `enrich-and-score` | Completes data and rates fit with evidence | Yes |
| `write-messages` | Writes and saves messages, and previews them with real contacts | Yes |
| `design-workflow` | Builds a workflow as a paused draft | Yes |
| `launch-workflow` | Enrolls and activates, the only one that does | Yes |
| `reply-triage` | Handles opt-outs first, then drafts and sends approved replies | Yes |
| `workflow-performance` | Finds what works, where prospects are lost and what to test, with an optional visual report | No |

## Install

You need a Sally account. When you connect, Sally asks you to sign in and approve the access.

**Claude (web and desktop).** Go to Customize > Plugins > Add marketplace, enter `hey-sally/sally-plugin`, add the plugin and connect Sally from its Connectors tab.

**Claude Code.**

```
/plugin marketplace add hey-sally/sally-plugin
/plugin install sally@heysally
```

For Core, install `sally-core@heysally`. Then run `/mcp` to sign in to Sally.

**Team and Enterprise.** If your organization blocks other sources, an owner has to add the marketplace in the organization settings.

**Other assistants.** Add the server URL as a remote MCP server with OAuth. The skills use the open [Agent Skills](https://agentskills.io) format, and each release has a zip per skill.

## What your assistant adds

Some skills offer something your assistant may already be able to do. They ask first, and they work without it.

| Skill | What it may offer | What it uses |
| -- | -- | -- |
| `build-lead-list` | Reading your spreadsheet. In Full, looking for companies on the web | The rows of your file, and public pages of companies |
| `enrich-and-score` | Checking the website or news of a company. A spreadsheet with the ratings | Names of companies to search. Names, companies and ratings in the file, with no emails or phones |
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
2. Text for one version goes between `<!-- full -->` or `<!-- core -->` and `<!-- end -->`.
3. Raise `version` in the `plugin.json` of each plugin that changes. Without it, people who already installed the plugin don't get the change.
4. Run `node scripts/build.mjs` and commit the result.

`tools.json` lists the tools of each server. The build fails if a skill names one that its server doesn't have, or if a Core skill names an excluded channel. Update it when the Sally server adds or removes tools.
