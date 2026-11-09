# MyMenu project status

Recorded November 9, 2026 (America/Toronto).

## Baseline source and access limit

The user selected the ChatGPT conversation "Plan MyMenue Project" as this project's baseline:
chatgpt-conversation://6af1f2c0-cf28-83ea-a4d7-11879d03a061

The chat reader exposed only the final five exchanges and reported no older page. The web conversation required a login. The earlier requirements, learning plan, attachments, and technical decisions have therefore NOT been recovered. This note is a partial recovery record, not a replacement for the full conversation.

## Confirmed preferences from the accessible exchanges

- Keep project files in /Users/macbookairdephilippe/Desktop/CODING/soen287/MyMenu.
- Explain what is being done and why in plain language before introducing technical terms. The user wants to understand the process.
- The previous assistant reported an initial Git repository and server configuration, a dependency-installation network failure, and a blocked copy. These are historical reports; those files were not found in the two inspected MyMenu folders.

## Verified local state

- The preferred MyMenu folder was empty before this note.
- The current chat workspace, /Users/macbookairdephilippe/Documents/ChatGPT/MyMenu, is also empty.
- An earlier prototype exists at /Users/macbookairdephilippe/Desktop/CODING/soen287/mymenu_prototype with index.html, styles.css, and app.js. Its source was read; it has not been run or tested in this chat.
- The prototype contains dish creation, editing and deletion, optional photos and recipe details, search, preparation-time filters, a weekly planner, next-meal display, and cooking-start suggestions. It saves data in browser localStorage and has no server authentication.
- The original prototype and proposal files were left unchanged.

## Scope described in the existing proposal

Source: /Users/macbookairdephilippe/Desktop/CODING/soen287/MyMenu Project Final Proposal.pdf
Supporting pitch: /Users/macbookairdephilippe/Desktop/CODING/soen287/MyMenu_Pitch_Deck_Complete_Final.pdf
Both PDFs were read by text extraction. Their scope may have been revised in the missing conversation.

- Responsive semantic HTML, CSS, and browser JavaScript.
- A Node.js/Express server, JSON account and per-user data storage, and session-based registration and login.
- Private dishes and meal plans, with ownership checks on protected records and images.
- Name-only minimum dish entry; description, image, preparation time, ingredients, and instructions are optional.
- Search and preparation-time filtering; missing times remain explicit.
- Manual weekly planning by date and meal slot, with optional eating time.
- Suggested cooking start only when both preparation and eating times are supplied.
- Validated image uploads stored outside the public folder.
- A public sample menu; no billing, runtime AI, automatic meal planning, nutrition analysis, or external calendar integration in the course MVP.
- Small implementation steps with Git history, review, and time for the student to understand the code.

The proposal lists November 12 for a core milestone, November 26 as an internal integration target, December 1-3 for demonstrations, and December 3 for final delivery. Current course instructions and any later chat revisions have not been checked.

## Next work

1. Recover the earlier conversation and its relevant attachments before calling this the complete baseline or choosing an implementation sequence.
2. Reconcile its decisions with the proposal and prototype.
3. Work in the preferred Desktop folder. This chat currently runs from the different Documents folder, so writes to the preferred folder require the host's filesystem approval mechanism.
4. Recover or recreate the agreed initial server setup only after its decisions are known, then validate it and explain the first runnable step clearly.
