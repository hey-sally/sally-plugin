---
name: write-messages
<!-- full -->
description: Write or improve prospecting messages in Sally, such as first messages, follow-ups, call scripts and full sequences, with variables and AI blocks. Use when the user asks for outreach copy, a cold email, a follow-up or a better version of a workflow message. Can offer to look for recent news of the company.
<!-- core -->
description: Write or improve prospecting emails and call scripts in Sally, such as first emails, follow-ups and full sequences, with variables and AI blocks. Use when the user asks for outreach copy, a cold email, a follow-up or a better version of a workflow message. Can offer to look for recent news of the company.
<!-- end -->
metadata:
  version: "1.1.1"
---

# Write prospecting messages

This skill writes and saves copy. It never sends: use `launch-workflow` to start a workflow or `reply-triage` to answer someone.

## Steps

1. Call `sally_get_playbook` with `topic: messages`, and also `topic: follow_up` if there are follow-ups. Those guides set length, tone and variables. Follow them instead of your own habits.
2. Read `sally_get_team_context`. Use only the products, customers and results it has. If a claim needs proof that isn't there, ask the user for it or leave it out.
3. Agree on who receives it, the one thing it asks for, the channel and the language. If it is for one person, read `sally_get_contact` and `sally_get_contact_activity` first, and follow "One-to-one messages" after step 4.
<!-- core -->
   The activity here leaves out messages on other channels, so don't write that this is the first contact unless the user confirms it.
<!-- end -->
4. Write one version of each message. Offer a second only if the user wants to compare two angles, and say what is different.
5. If the message belongs to a workflow, read the workflow with `sally_get_workflow` and the fields of the step with `sally_get_step_catalog`. Show the text before and after.
6. After the user approves, save it with `sally_update_workflow_step`. An active workflow has to be paused first with `sally_set_workflow_status`, which stops its sending: ask for that on its own.
7. Call `sally_preview_step` with two real contacts: one with complete data and one that lacks a field the message uses. Fix every entry of `unknown_variables`, and rewrite any sentence that breaks with `missing_variables`.

## One-to-one messages

For messages to specific people, up to 10 companies per request. For a whole list, use the AI blocks of a workflow, which research each contact.

1. Leave out whoever is in the blacklist or asked not to be contacted. `sally_get_contact` doesn't show the blacklist: check it with `sally_search_contacts` and `columns: ["blacklisted", "company.blacklisted"]`.
2. Offer to look for a recent public fact about each company, such as a launch, an opening or a change of strategy. Use it only if it gives a real reason to write. If there is none, write from the person's role and don't force it.
3. Show each draft with its recipient and, next to it, the fact, the link and the date you read it. Don't use personal information about the prospect, even if it is public.
4. Offer to save the approved emails as pending tasks with `sally_create_task` (`type: automatedEmail`), with the `channel_id` of an email account from `sally_list_connections`. The text is used as is, so write it without variables or AI blocks. Nothing is sent until someone completes the task in Sally.

<!-- opt-outs -->

## Confirm separately

- Pausing an active workflow.
- Saving each changed message.
- Activating it again, if you paused it.
- Creating the tasks. You can group them in one question if you show every recipient, account and text.

<!-- assistant -->
