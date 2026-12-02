# Remaining work - December 2, 2026

The intended local application features are implemented and verified. Submission is December 3; Philippe's assigned demo is December 8. Both December 2 AI passes and Philippe's own review are complete. Four display/state/calendar bugs were fixed in total and all 18 tests pass; see REVIEW_2026-12-02.md. Report review is next.

- Philippe should review the app and five-page report draft.
- Philippe explicitly deferred hosting until a later session together. Deployment configuration is prepared. That later session needs an authorized account, review of charges, and hosted persistence checks.
- Test a real phone. Chrome core checks passed; its automated file chooser needs optional extension permission, so that Chrome-only upload path is unverified. In-app browser and server uploads passed.
- Run the proposed volunteer pilot and record only actual findings.
- Finish/review 2-3 presentation slides and rehearse the oral defense/live code change.
- Code is pushed with Philippe's explicit approval. Confirm grader access, push any review fixes, create/push the final tag for the submitted version, and submit through Moodle.
- Operational limit: one Node process per DATA_DIR. Stop it before CLI seeding or manual data maintenance.
- A crash between photo writing and record commit, or failed cleanup, can leave an unused private file. Keep private backups and do not expose DATA_DIR.
- In-app screenshot exports may crop the right edge. Use the live interface and recorded DOM measurements when reviewing responsiveness.


## Final submission handoff update

Philippe approved the report. The final PDF, public repository access, published final tag, and clean exact-tag ZIP are ready and verified. Fresh-package syntax checks and all 18 tests passed. No code/report review or release-preparation blocker remains. Await Philippe's actual Moodle upload confirmation before marking submission complete; then prepare the December 8 slides. See CURRENT_STATUS.md and output/submission/VERIFICATION.json. The final tag remains frozen while subsequent main-branch documentation or slides are added.


## Moodle submission confirmed

The December 2 screenshot shows Submitted for grading, matching the prepared ZIP, last modified at 6:06 PM. The code/report upload is complete. Remaining course work: three slides, demo setup/sequence, timed rehearsal, and December 8 demo/defense. Hosting/pilot remain deferred. Earlier pending-upload notes are historical; preserve the existing final tag and submitted ZIP.
