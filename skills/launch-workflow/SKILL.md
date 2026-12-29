---
name: launch-workflow
description: Check a Sally workflow, review who enters and what it costs, enroll contacts or companies and activate it, with a separate confirmation for each. Use when the user wants to launch, start or activate a workflow, or add people to one.
metadata:
  version: "1.0.2"
---

# Launch a workflow

Enrolling and activating reach real people and can't be taken back. Never do either without a yes to that exact step.

## Steps

1. Read the workflow with `sally_get_workflow`: status, entity, steps, estimated credits per contact and `graph_issues`. A message step with no text or account isn't listed there: look for them in each `config`. If something is wrong, stop and fix it with `design-workflow`.
<!-- core -->
   If it has steps this connection doesn't cover, Sally rejects enrolling and activating. Say that it has to be launched from the Sally app.
<!-- end -->
2. Check the sending accounts with `sally_list_connections` and the balance with `sally_get_credits`.
3. Resolve the audience with `sally_search_contacts` or `sally_search_companies`, usually by `list_id`. Say how many there are.
4. Preview every message with `sally_preview_step`, with one contact with complete data and one with a gap.
5. Call `sally_enroll_in_workflow` with `confirm: false`, up to 100 per call. Show how many enter, how many are left out and why, and the estimated cost for the group against the balance.
6. After the yes, enroll. If the workflow is paused, nothing goes out until it is activated, so enroll first and activate last.
7. Call `sally_set_workflow_status` with `confirm: false`. Explain that activating starts the sending, also for people enrolled earlier. Activate after a separate yes.
8. Check with `sally_list_executions` and report enrolled, left out and failed.

If the workflow is already active, enrolling starts it right away. Say so in the question.

## Who stays out

- Never pass `blacklist` in `acknowledged_warnings`, even if asked: those people don't want to be contacted, or the team decided not to.
- For any other warning, explain what it means and include those records only if the user accepts that specific warning.

<!-- opt-outs -->

## Confirm separately

- Enrolling each batch, with its number of people and cost.
- Activating the workflow.
