---
name: design-workflow
<!-- full -->
description: Plan and build a multichannel prospecting workflow in Sally as a paused draft, with its steps, waits, branches and messages. Use when the user wants to create a sequence, cadence, campaign or automation. It doesn't enroll anyone or activate it.
<!-- core -->
description: Plan and build a prospecting workflow in Sally with emails, calls, tasks and AI steps, as a paused draft with its waits, branches and messages. Use when the user wants to create a sequence, cadence, campaign or automation. It doesn't enroll anyone or activate it.
<!-- end -->
metadata:
  version: "1.0.0"
---

# Design a workflow

The result is a paused draft, ready to review. Never enroll or activate from here: that is `launch-workflow`.

## Steps

1. Call `sally_get_playbook` with `topic: sequence` and read `sally_get_team_context`.
2. Agree on the goal, the buyer persona and who enters. Check with `sally_list_connections` which accounts can send. Look for something to start from in `sally_list_workflows` and `sally_list_workflow_templates`.
3. Show the plan before building anything: a table with day, step, purpose and what happens if there is no reply or data is missing. Include how people leave the workflow. Wait for approval.
4. Call `sally_get_step_catalog` for the step types in the plan. Take every field name and value from there.
<!-- core -->
   Use only the step types it lists. If the plan or a template needs another one, say so and offer an email, a call or a task in its place.
<!-- end -->
5. Create the draft with `sally_create_workflow`. Add each step with `sally_add_workflow_step`, using `after_step_id` and `delay`, and `handle` for branches.
6. Set the objectives and the automatic exit with `sally_update_workflow`, so whoever replies stops receiving messages.
7. Write the messages with the method of `write-messages`.
8. Order it with `sally_autolayout_workflow`. Read it again with `sally_get_workflow` and fix everything in `graph_issues`.
9. Preview each message with `sally_preview_step`, with one contact with complete data and one with a gap.
10. Hand over: the workflow name, its steps, the estimated credits per contact and what is still open.

<!-- opt-outs -->

## Confirm separately

- The plan, before creating the workflow. That yes covers creating the draft and adding the steps shown.
- The settings that decide who exits and when.
- Any step that wasn't in the approved plan.
