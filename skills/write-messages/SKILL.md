---
name: write-messages
<!-- full -->
description: Write or improve prospecting messages in Sally, such as first messages, follow-ups, call scripts and full sequences, with variables and AI blocks. Use when the user asks for outreach copy, a cold email, a follow-up or a better version of a workflow message.
<!-- core -->
description: Write or improve prospecting emails and call scripts in Sally, such as first emails, follow-ups and full sequences, with variables and AI blocks. Use when the user asks for outreach copy, a cold email, a follow-up or a better version of a workflow message.
<!-- end -->
metadata:
  version: "1.0.2"
---

# Write prospecting messages

This skill writes and saves copy. It never sends: use `launch-workflow` to start a workflow or `reply-triage` to answer someone.

## Steps

1. Call `sally_get_playbook` with `topic: messages`, and also `topic: follow_up` if there are follow-ups. Those guides set length, tone and variables. Follow them instead of your own habits.
2. Read `sally_get_team_context`. Use only the products, customers and results it has. If a claim needs proof that isn't there, ask the user for it or leave it out.
3. Agree on who receives it, the one thing it asks for, the channel and the language. If it is for one person, read `sally_get_contact` and `sally_get_contact_activity` first.
<!-- core -->
   The activity here leaves out messages on other channels, so don't write that this is the first contact unless the user confirms it.
<!-- end -->
4. Write one version of each message. Offer a second only if the user wants to compare two angles, and say what is different.
5. If the message belongs to a workflow, read the workflow with `sally_get_workflow` and the fields of the step with `sally_get_step_catalog`. Show the text before and after.
6. After the user approves, save it with `sally_update_workflow_step`. An active workflow has to be paused first with `sally_set_workflow_status`, which stops its sending: ask for that on its own.
7. Call `sally_preview_step` with two real contacts: one with complete data and one that lacks a field the message uses. Fix every entry of `unknown_variables`, and rewrite any sentence that breaks with `missing_variables`.

<!-- opt-outs -->

## Confirm separately

- Pausing an active workflow.
- Saving each changed message.
- Activating it again, if you paused it.
