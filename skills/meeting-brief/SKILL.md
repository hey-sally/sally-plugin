---
name: meeting-brief
description: Prepare a sales meeting with a contact or company in Sally, with what was said so far, recent news of the company, questions to ask and risks. Use when the user has a call, demo or meeting coming up and wants to prepare it. It only writes in Sally if the user wants to save notes.
metadata:
  version: "1.0.0"
---

# Prepare a meeting

The result is one page that can be read in two minutes before the call.

## Steps

1. Agree on who the meeting is with and what the user wants from it. Find the contact with `sally_search_contacts` or the company with `sally_search_companies`. If several match, ask.
2. Read `sally_get_contact`, `sally_get_company` and `sally_get_contact_activity`. If more people from that company are in Sally, find them with `sally_search_contacts` (`company_name`) and read the activity of those who talked with the team, up to 5.
<!-- core -->
   The activity here only has emails, calls, meetings and notes. Say that messages on other channels are in the Sally app, and don't write that something was never discussed.
<!-- end -->
3. The activity shows only the subject of each email. If the last conversation matters, find it with `sally_list_conversations` and read it with `sally_get_conversation`.
4. Read `sally_get_team_context` to know which product and value fit this company.
5. Offer to look for news of the company from the last six months, on its website and in the press. Only about the company: nothing about the person that isn't in Sally.
6. Write the brief. Offer it as a page or a document if the user wants to keep it or share it.

## The brief

- **In two sentences:** who they are, how they got here and what the user wants from the meeting.
- **What was said:** interest, objections, promises and open questions, with dates. Promises that weren't kept go first.
- **The company:** what it does, size, country and up to three pieces of news that change the conversation, each with its link and date.
- **Five questions,** from the most important. Leave out the ones whose answer is already in Sally.
- **Risks:** what can go wrong and how to answer it. Mark what is a guess.
- **Next step** to propose before the call ends.

Leave out personal details that don't help the meeting, even if they are in a note. If someone from that company asked not to be contacted, say it at the top.

After the meeting, offer to save the notes that the user dictates with `sally_create_note`. Show the text and wait for a yes.

<!-- assistant -->
