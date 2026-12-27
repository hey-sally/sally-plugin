---
name: build-lead-list
<!-- full -->
description: Build a list of prospects in Sally from an ideal customer profile, with a sample to review before saving. Use when the user wants to find leads, prospects or companies to contact, has a spreadsheet of them, or wants to build a list for a campaign. Can read a file the user shares and offer to look for companies on the web.
<!-- core -->
description: Build a list of prospects in Sally from an ideal customer profile, using the contacts and companies already in Sally, the connected CRM or the people the user brings, also in a spreadsheet. Use when the user wants to select who to contact, has a spreadsheet of them, or wants to build a list for a campaign. Can read a file the user shares.
<!-- end -->
metadata:
  version: "1.1.0"
---

# Build a lead list

The result is a named list the user has reviewed. Enrolling it in a workflow is a separate job: `launch-workflow`.

## Steps

1. Read `sally_get_team_context` and call `sally_get_playbook` with `topic: icp`. Follow that guide.
2. Agree on one buyer persona: titles, seniority, industry, company size and location. Ask only for what the team context doesn't answer.
<!-- full -->
   If the user brings a file, go to "When the user brings a file". If the target can't be described with filters, go to "Companies that filters can't find".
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
   - **Brought by the user:** follow "When the user brings a file", also for people pasted in the chat.
4. Show a sample of about 10 as a table: name, title, company, location and why each one fits. Include the total that matches.
5. Adjust one criterion at a time and show a new sample until the user approves it.
6. Agree on the list name and create it with `sally_save_list`: `static` for a fixed selection, or `view` to keep the filters and always show who matches.
7. For a static list, add the approved records with `sally_update_list_membership`, up to 100 per call.
8. Check the list with `sally_search_contacts` (`list_id`) and report how many it has.

This connection doesn't search for new people or companies outside Sally, and the web is not a replacement for that. If the user needs it, say it is done in the Sally app.
<!-- end -->

## When the user brings a file

1. Read it and say how many rows it has. With more than 300, send the user to the import in the Sally app, which is made for that.
2. Show which column goes to which Sally field, which columns are left out and a few example rows. For custom fields, take the ids from `sally_get_record_schema`. Let the user correct it.
3. Remove the rows repeated in the file and say what is missing. Never fill in an email, a title or a company that the file doesn't have.
4. Set apart whoever is marked as "do not contact", unsubscribed or similar, whatever the column is called. They never go into the list.
5. Agree on a static list: reuse one from `sally_list_lists` or create it with `sally_save_list`.
6. Create the rest with `sally_create_records` and `list_ids`, up to 100 per call. Each batch has its own dry run and its own yes. Say also which companies it would create (`companies_created`): a name written in another way than in Sally creates a second one. Sally recognizes a contact it already has by email or profile link, and a company by website or profile link. Rows without any of those would be created again: search them first by name and company, and ask about the doubtful ones.
7. The ones that already exist come back in `skipped_duplicates` and are not changed or added to the list. If the user wants them in it, use `sally_update_list_membership`.
8. For the people set apart in step 4, propose the blacklist. Create the new ones in a separate call, with `blacklisted: true` and no `list_ids`, and say that they will be blocked, because the dry run doesn't show it. For the ones already in Sally, follow "Opt-outs come first".
9. Report how many were created, already existed, were blocked and were left out, and why.

<!-- opt-outs -->
<!-- full -->

## Companies that filters can't find

For a target such as the exhibitors of a trade show or companies that just opened an office, offer to look for the companies on the web.

1. Look for up to 20 companies per request. Open the page that proves the reason: a search result is not enough.
2. Show a table: company, website, why it fits, link and the date you read it. Leave out the ones you couldn't confirm and say how many they were.
3. Check which ones are already in Sally with `sally_search_companies`. Create the approved ones with `sally_create_records` (`entity_type: company`, with name and website). Without a website, Sally can't tell duplicates or find who works there.
4. Look for the people with `sally_find_employees`, passing the ids of those companies and the titles agreed in step 2 of "Steps". Go on from step 4 of "Steps". Never take people or their contact details from the web.
<!-- end -->

## Confirm separately

<!-- full -->
- Creating the list.
- Creating the records of a file or the companies found on the web, one batch at a time.
- Saving the people. It spends credits because they get enriched: show how many are new, how many already exist and get updated, and the balance from `sally_get_credits`.
<!-- core -->
- Reading from the CRM.
- Creating records, one batch at a time.
- Creating the list and adding its members.
<!-- end -->
- Blocking people who asked not to be contacted.

<!-- assistant -->
