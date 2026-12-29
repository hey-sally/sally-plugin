---
name: enrich-and-score
description: Complete the missing emails, phones and data of contacts or companies in Sally and rate how well each one fits the ideal customer profile, with evidence. Use when the user wants to enrich, qualify, score or prioritize leads or a list. Can offer to check public company pages and to give the ratings in a spreadsheet.
metadata:
  version: "1.1.1"
---

# Enrich and score leads

## Steps

1. Resolve who to work on with `sally_search_contacts` or `sally_search_companies` (`list_id` or `filters`). Say how many there are. Work in batches of up to 100 and ask which to start with if there are more.
2. Check what is missing: `email_status`, `phone_status`, `information_status` and `qualification` come in the search results. Don't enrich what is already complete.
3. If data is missing, call `sally_enrich` with only the fields the user needs. Use `deep` only if they ask for it after a normal search found nothing, because it costs more.
4. Enrichment is asynchronous. Check the status fields with `sally_get_contact` or `sally_get_company`, 20 per call, and go on when they are `completed` or `failed`. Don't request it again while it is `pending` or `enriching`.
5. Read the buyer personas in `sally_get_team_context` and turn them into three to five criteria. Show them and let the user correct them before rating.
6. Rate each record with the values Sally uses: `excellent`, `high`, `medium`, `low`, `not_qualified` or `insufficient_information`. Use the last one when the data doesn't support an answer. Never fill a gap with a guess. If a criterion about the company stays open, see "Public evidence".
7. Show a table: name, company, rating, the evidence for it and what is missing. Best fits first. With more than 25 records, offer a spreadsheet too.
8. Offer to save the rating with `sally_update_records` (`updates`, with `qualification` and `qualification_summary` per record). With a single record this tool has no dry run and writes at once, even with `confirm: false`: show the change and wait for the yes before calling it.

To rate hundreds of records, or new ones as they arrive, propose an AI scoring step in a workflow instead (`design-workflow`).

## Public evidence

When Sally's data doesn't answer a criterion about the company, such as whether it has a team in a country, offer to check the company's website or recent news.

- Check only the companies with an open criterion, up to 20 per request. For more, propose the AI step in a workflow.
- Open the page: a search result is not evidence. Make sure it is about the same company, by its website and country.
- In the table, give the fact, the link and the date you read it. If there is no proof, the criterion stays open.
- In `qualification_summary`, write the reason, the fact, the name of the source and the date, in fewer than 500 characters and with no links. Sally's tools hide links and cut longer text when they read a record.

## Ratings in a spreadsheet

One row per record: Sally id, name, company, rating, evidence, source with its link, date and what is missing. Leave out emails and phones. Say which column to edit and that it accepts only the six ratings of step 6.

When the user returns it:

1. Match the rows by Sally id, never by name. Set apart the ids that weren't in the original file and the ratings that aren't one of the six.
2. Show only what changed: rating before and after, and the summary that would be saved.
3. Save it as in step 8, with a yes in the chat.

## Confirm separately

- Enriching. Show the records it covers, the ones it skips, the maximum cost from the dry run and the balance from `sally_get_credits`.
- Saving the ratings. If a record already has one, show the old value next to the new one. Show the summaries in the chat too, because the dry run cuts long text.

<!-- assistant -->
