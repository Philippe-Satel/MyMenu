# Submission verification - December 2, 2026

Philippe approved the five-page report after his own review and the AI's independent recheck. The final PDF preserves the approved content; only draft/final labels and the release link differ. All five final pages were rendered and inspected; page count, author, content comparison, and both GitHub links passed.

## Grader access

An unauthenticated request to GitHub's repository API returned HTTP 200 with `private: false` for Philippe-Satel/MyMenu. The `final` tag was confirmed absent before release preparation, so no existing release is replaced. The submission uses https://github.com/Philippe-Satel/MyMenu/tree/final.

## Fresh package checks

Built a candidate archive from committed source and extracted it into an isolated ignored folder inside MyMenu. No installed dependencies or local data were copied into that folder.

- `npm ci --cache .npm-cache --no-fund`: installed 111 packages; npm reported zero vulnerabilities at that time.
- `npm run check`: passed.
- `npm test`: all 18 tests passed, zero failures.
- Normal `npm start` on port 3002: started successfully.
- Public page, health, login/register pages, CSS, and dashboard JavaScript: HTTP 200.
- Anonymous `/app`: redirect to login; `/api/menu`: HTTP 401; `/server.js`: HTTP 404.
- Stopped that server, ran demo seeding twice, and restarted. The second seed preserved existing data; synthetic login returned HTTP 200, six dishes, and one planned meal.
- The regular project app remained available on port 3000. Temporary package servers and their extracted runtime data were removed after verification.

The fresh candidate used commit `5b695985e181ca72cbafd6b9e40f49a915d58b96`. Later release-preparation changes only add delivery documentation and include this verification record in the archive. Before handoff, compare the final archive's runtime files, lockfile, configuration, and approved PDF hashes with the tested candidate; then validate every archive entry against the final tag.

## Archive identity and contents

Run `python3 scripts/build_submission.py` from the Git checkout after creating the `final` tag. It reads committed files from that tag and produces `output/submission/MyMenu_SOEN287_Philippe_Satel_Final.zip`. Its `SUBMISSION_VERSION.json` records the exact source commit and per-file SHA-256 hashes. A sibling `.sha256` file records the archive checksum.

Before delivery, verify archive integrity, matching source/PDF hashes, one safe MyMenu folder, and exclusion of installed dependencies, `.git`, actual `.env`, private runtime data/photos/sessions, caches, temporary files, recovery snapshots, obsolete status notes, and report drafts. Verify the published tag resolves to the same commit as the archive manifest.

## Remaining delivery

Upload the ZIP and complete Moodle's submission confirmation by December 3, 2026, 11:55 PM. Moodle confirmation is not claimed by this verification. Prepare the 2-3 presentation slides for the December 8 demo separately. Hosting/pilot/physical-phone limits remain as stated in the approved report.
