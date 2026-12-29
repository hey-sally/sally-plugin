---
name: design-workflow
<!-- full -->
description: Plan and build a multichannel prospecting workflow in Sally as a paused draft, with its steps, waits, branches and messages. Use when the user wants to create a sequence, cadence, campaign or automation, or has one written in a file. It doesn't enroll anyone or activate it.
<!-- core -->
description: Plan and build a prospecting workflow in Sally with emails, calls, tasks and AI steps, as a paused draft with its waits, branches and messages. Use when the user wants to create a sequence, cadence, campaign or automation, or has one written in a file. It doesn't enroll anyone or activate it.
<!-- end -->
metadata:
  version: "1.1.1"
---

# Design a workflow

The result is a paused draft, ready to review. Never enroll or activate from here: that is `launch-workflow`.

## Steps

1. Call `sally_get_playbook` with `topic: sequence` and read `sally_get_team_context`.
2. Agree on the goal, the buyer persona and who enters. Check with `sally_list_connections` which accounts can send. Look for something to start from in `sally_list_workflows` and `sally_list_workflow_templates`, or in a sequence the user already has.
3. Show the plan before building anything: a table with day, step, purpose and what happens if there is no reply or data is missing. Include how people leave the workflow. Wait for approval.
4. Call `sally_get_step_catalog` for the step types in the plan. Take every field name and value from there. In an AI scoring step, `excellent` leaves through the `high` output.
<!-- core -->
   Use only the step types it lists. If the plan or a template needs another one, say so and offer an email, a call or a task in its place.
<!-- end -->
5. Create the draft with `sally_create_workflow`. Add each step with `sally_add_workflow_step`, using `after_step_id` and `delay`, and `handle` for branches.
6. Set the objectives and the automatic exit with `sally_update_workflow`, so whoever replies stops receiving messages.
7. Write the messages with the method of `write-messages`.
8. Order it with `sally_autolayout_workflow`. Read it again with `sally_get_workflow` and fix everything in `graph_issues`. It doesn't list message steps with no text or account: look for them in each `config`.
9. Preview each message with `sally_preview_step`, with one contact with complete data and one with a gap.
10. Hand over: the workflow name, its steps, the estimated credits per contact and what is still open.

## When the user already has a sequence

It can come in a document, a spreadsheet, an export of another tool or pasted in the chat. If the user mentions one, ask for it.

1. Read it and turn it into the plan of step 3, with the same order, days and texts. Don't improve it without asking.
2. Mark each step as **the same**, **adapted** (say how) or **not possible here** (say what you propose instead). Take what is possible from `sally_get_step_catalog`, not from memory.
3. Change the variables of the other tool to the ones Sally has, and list the ones without an equivalent. Never leave one of the old ones in a message.
4. Say what the file doesn't tell: who enters, who exits and what happens after a reply.
5. Bring the design only, never the people in it: who was active there could get the same message twice. Remind the user to stop it in the other tool before launching this one.

<!-- opt-outs -->

## Confirm separately

- The plan, before creating the workflow. That yes covers creating the draft and adding the steps shown.
- The settings that decide who exits and when.
- Any step that wasn't in the approved plan.

<!-- assistant -->
