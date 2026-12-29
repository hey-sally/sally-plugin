---
name: workflow-performance
description: Compare how Sally workflows perform, find the step where prospects are lost and propose what to test next. Use when the user asks which workflow, sequence or campaign works best, why replies are low or what to improve. Read-only in Sally. Can offer a visual report.
metadata:
  version: "1.1.2"
---

# Analyze workflow performance

This skill only reads from Sally. If the user wants to apply a change, go on with `write-messages` or `design-workflow`.

## Steps

1. Agree on the period (30 days by default) and the outcome that matters: replies, interested or meetings.
2. List the workflows with `sally_list_workflows` and pick the ones with enrollments. If there are many, ask which to compare.
3. Call `sally_get_dashboard` once per workflow with the same dates and its id in `workflow_ids`. Use the conversion funnel, not the activity totals: they count different things and can't be mixed.
4. Compare in one table: enrolled, contacted, replied, interested, meetings, and each rate with its base. Contacted is the base for replies.
5. For the workflows that stand out, call `sally_get_workflow` with `include_metrics: true` and the same dates. Find the step with the largest loss, and separate its causes: errors, skipped for missing data, bounced, not opened or not answered.
6. Read the content of that step and compare it with `sally_get_playbook` (`messages` or `sequence`).
7. Propose up to three tests, the most useful first. For each one: what you saw, what to change, only one variable, and which number should move.

## Visual report

Offer it after the answer in the chat when you compared three workflows or more, or when the user wants to show the results to someone. Make it one page, in this order:

1. The period, the date you read the data and the answer in two sentences.
2. The conversion funnel of each workflow, with bars in percent of the enrolled, so workflows of different sizes can be compared. Next to each rate, its base.
3. The step where the most prospects are lost, with its causes.
4. The proposed tests.

Use the same numbers as in the chat, and keep the early signs marked as such. Leave out the names and details of contacts. Say that the page doesn't update by itself. Don't add averages from the internet: they measure other things.

## Read the numbers with care

- With fewer than 100 contacted, call a rate an early sign, not a result.
- Recent enrollments haven't finished. Don't compare a workflow from this week with one from last month as equals.
- Workflows with different channels lose people in different places. One based on calls has answered calls, not replies: compare it by interested and meetings, and say so. A stage that is missing in the response is zero.
- A difference between workflows can come from the audience. Check it with `sally_get_dashboard` and `include_audience: true` before crediting the message.
- Never promise an improvement. A test says what to try, not what will happen.
- The step metrics cover only the steps the workflow has today. If the funnel shows emails, calls or messages that no step accounts for, steps were removed later: say so, and don't call the last step you see the largest loss.
- The team totals also count archived workflows, which `sally_list_workflows` and `sally_get_workflow` don't show. If you split the total by workflow, group the ids that aren't in the list as archived.
- In a workflow of companies, the enrolled are companies: use `audience_entity: company`. The audience of contacts leaves them out, so its total can be lower than the enrolled.
<!-- core -->
- Report by workflow, step or segment. The numbers here are for the whole team: `sally_get_dashboard` doesn't filter or split them by user, and `sally_aggregate_records` doesn't group by owner or assignee. If the user asks for results per person, say they are in the Sally app. Don't rebuild them by counting tasks, contacts or conversations.
<!-- end -->

## Output

Start with the answer in two sentences: which one performs best and where the most prospects are lost. Then the table, the diagnosis and the tests.

<!-- assistant -->
