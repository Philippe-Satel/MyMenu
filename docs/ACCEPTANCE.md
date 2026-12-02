# Acceptance evidence - updated December 2, 2026

The independent December 2 review is recorded in REVIEW_2026-12-02.md. It found and fixed a stale planner hint, a stale empty-state message, and long-name phone overflow. The expanded suite now passes 18 tests after a second pass that also corrected navigation to January 1-2, 2000. Core workflows were checked in the in-app browser, with additional Chrome login/planner/session/keyboard/layout checks. Philippe has since reported that his own refreshed-app tests passed, and the requested second AI pass also passed. App review is complete; report review is next.

## Automated checks

Run `npm run check` for JavaScript syntax and `npm test` for the meaningful application regressions. Tests create isolated temporary data under tests/.runtime-*, use temporary localhost ports, and remove their own data. They do not edit your real accounts or menu. The integrated suite currently has 18 passing tests, counting its subtests. Reinstallation from the project-local offline cache succeeded on December 1. Earlier on December 2, a fresh clone of the then-pushed GitHub repository also passed `npm ci --cache .npm-cache --no-fund`, syntax checks, the earlier 13-test suite, and the normal npm start entry point. Its public page and health endpoint returned HTTP 200 on an isolated port. The verification server and clone were then removed.

Covered by tests:

- Public page available, private dashboard redirects, private API requires login, server/data/config files are unavailable through public URLs.
- Registration input, duplicate/case-normalized email, password hashes, session renewal, HttpOnly/SameSite cookies, invalid login, logout invalidation.
- Name-only dish creation, optional fields, invalid preparation times and field types/lengths, updates and deletion.
- Two-account isolation for menu, dish reads/edits/deletion, private photos, and planned-meal edits/deletion. A forged ownerId cannot select another owner.
- Real PNG upload, re-encoding to WebP, unsafe original filenames, invalid image bytes, oversized files, replacement/removal cleanup, rejected changes preserving existing images.
- Concurrent dish saves retain all records.
- Invalid calendar dates/times/slots, references to missing/foreign dishes, one meal per slot, replacing and moving plans, dependent reference cleanup.
- CSRF token and origin checks, malformed JSON, application availability after rejected input.
- Saved accounts, sessions, dishes, and plans survive creation of a new app instance using the same data directory.
- Invalid stored JSON is preserved and causes a diagnostic startup failure.
- Additional second-pass checks cover JPEG/WebP metadata removal, SVG and excessive pixel rejection, graceful missing photos, failed planner moves retaining both meals, same-slot concurrent saves, supported date limits, and 72/73-byte Unicode password boundaries.
- Production startup requires a configured secret; an HTTPS-proxy request receives Secure/HttpOnly cookies and HSTS.
- Local calendar/year/week boundaries, missing estimates/times, previous-day cooking start, past/future and untimed next-meal selection, filter thresholds at 30 and 60.

## Browser evidence

Verified in the in-app browser against the real local server:

- Public navigation to registration; create an account and arrive at an empty dashboard.
- Save a dish with only a name; edit description and preparation time.
- Select a dish from the menu, assign an eating time, and see 19:00 minus 25 minutes displayed as 18:35.
- Move the meal to another date/slot and refresh; the rescheduled assignment remains in the next-meal preview.
- Create an unknown-time dish and select the missing-estimate filter.
- Enter `<img src=x onerror=alert(1)>` as a dish name. The title displayed literally and no image element was created by that text. Rename it afterwards.
- Upload a valid PNG through the file picker, see its preview, save, and display the private converted image.
- Logout, login again, and recover the same saved menu and plan.
- At measured 375px width the menu/planner document width is 375px. At 1028px width the menu uses three columns without document overflow. Also checked 268px. Temporary viewport overrides were reset.
- No captured browser warnings or errors during these workflows.
- Refreshed the final port-3000 app and verified that an uploaded image stays inside its art region, with the card text below it.
- Corrected a CSS specificity/order conflict that displayed a hidden photo-removal checkbox. After reload, it is absent when the dish has no photo.

Browser screenshot exports can crop the right edge in the in-app browser. Layout measurements and observed controls are recorded separately. Chrome was subsequently checked at 320, 375, 768, and 1280 pixels, including a long name, login, planning, and expired sessions. Chrome's automated upload was limited by extension permission; in-app uploads and server upload tests passed. A real phone and deployed HTTPS service remain untested.

## Manual final acceptance

1. Open the public menu while logged out. Search/filter examples, then register.
2. Save one name-only dish and another with all fields and a photo. Refresh and confirm both remain.
3. Search with mixed case and spaces; combine search/time filters, including zero results.
4. Plan dishes for several dates/slots. Change date/time/slot and replace an occupied slot after confirmation. Remove one assignment.
5. Try a meal just after midnight with a longer preparation time; verify the previous date is shown for the cooking start.
6. Delete a dish with plans; confirm the warning, remaining menu, plan cleanup, and removed photo.
7. Sign in with another account and verify an empty private collection and rejected copied private URLs.
8. Restart one server, log in, and confirm persisted data.
9. Repeat core flows at phone width with keyboard navigation. Test in a second browser.
10. Repeat on the hosted URL and after a hosting restart once deployment is available.


## Approved final package preflight - December 2

Philippe approved the report. A clean ZIP candidate from commit 5b695985e181ca72cbafd6b9e40f49a915d58b96 was extracted into docs/checks/final-package; npm ci, syntax checks, all 18 tests, and normal startup on port 3002 passed. Public/auth/private route checks passed. With the server stopped, demo seeding twice preserved data, and login after restart returned six dishes and one planned meal. The normal port-3000 app stayed available. See SUBMISSION_CHECKS.md for the final archive/tag identity checks and remaining Moodle confirmation.
