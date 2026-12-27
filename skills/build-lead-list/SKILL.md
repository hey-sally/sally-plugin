---
name: build-lead-list
<!-- full -->
description: Build a list of prospects in Sally from an ideal customer profile, with a sample to review before saving. Use when the user wants to find leads, prospects or companies to contact, or to build a list for a campaign.
<!-- core -->
description: Build a list of prospects in Sally from an ideal customer profile, using the contacts and companies already in Sally, the connected CRM or the people the user brings. Use when the user wants to select who to contact or to build a list for a campaign.
<!-- end -->
metadata:
  version: "1.0.1"
---

# Build a lead list

The result is a named list the user has reviewed. Enrolling it in a workflow is a separate job: `launch-workflow`.

## Steps

1. Read `sally_get_team_context` and call `sally_get_playbook` with `topic: icp`. Follow that guide.
2. Agree on one buyer persona: titles, seniority, industry, company size and location. Ask only for what the team context doesn't answer.
<!-- full -->
3. Check what is already there with `sally_search_contacts` and `sally_search_companies`. Then get a sample of about 10 new people with `sally_search_linkedin` (`exclude_saved: true`), or with `sally_find_employees` if the target companies are already in Sally.
4. Show the sample as a table: name, title, company, location and why each one fits. If the response has `ignored_filters`, `unresolved_values` or `adjusted_filters`, say that the results are broader than asked.
5. Adjust one criterion at a time and show a new sample until the user approves it. Ask for few pages: each search uses the quota of the connected account.
6. Agree on the list name. Reuse one from `sally_list_lists` or create it with `sally_save_list`.
7. Save the approved people with `sally_save_linkedin_results` and `list_ids`, passing each result exactly as the search returned it. Leave `workflow_ids` empty.
8. Saving is asynchronous. After a few minutes, check the list with `sally_search_contacts` (`list_id`) and report how many arrived and how many were left out.
<!-- core -->
3. Pick the source with the user:
   - **Already in Sally:** `sally_search_contacts` or `sally_search_companies` with `filters`. `sally_aggregate_records` shows how many there are per group, such as country or industry, but not per owner or assignee.
   - **In the connected CRM:** `sally_pull_from_crm` reads it again. It is for team admins, and its dry run says whether it creates new records.
   - **Brought by the user:** look each person up with `sally_search_contacts`, then create the missing ones with `sally_create_records`.
4. Show a sample of about 10 as a table: name, title, company, location and why each one fits. Include the total that matches.
5. Adjust one criterion at a time and show a new sample until the user approves it.
6. Agree on the list name and create it with `sally_save_list`: `static` for a fixed selection, or `view` to keep the filters and always show who matches.
7. For a static list, add the approved records with `sally_update_list_membership`, up to 100 per call.
8. Check the list with `sally_search_contacts` (`list_id`) and report how many it has.

This connection doesn't search for new people outside Sally. If the user needs that, say it is done in the Sally app.
<!-- end -->

## Confirm separately

<!-- full -->
- Creating the list.
- Saving the people. It spends credits because they get enriched: show how many are new, how many already exist and get updated, and the balance from `sally_get_credits`.
<!-- core -->
- Reading from the CRM or creating records.
- Creating the list and adding its members.
<!-- end -->
