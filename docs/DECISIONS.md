# Decisions

## December 2, 2026 - private tutoring and delivery focus

Philippe clarified that he is collaborating on the project with the AI and will study unclear code with a private tutor/professor. He explicitly requested removing code study from the shared roadmap. Remove the AI-led understanding checkpoint and proceed with app review, fixes, report preparation, repository/final-tag verification, and Moodle packaging/submission. Personal tutoring and defense preparation are Philippe's separate arrangements.

## December 2, 2026 - Moodle evidence and revised study order

Philippe supplied the Moodle assignment screenshot showing December 3, 2026 at 11:55 PM, and requested a ZIP containing the submission materials. The screenshot's description asks for the final report, but the upload controls and accepted formats are not visible. Verify those controls before choosing the final packaging. Preserve the PDF report, repository URL, and final tag required by the assignment. A clean archive, if accepted, excludes runtime/private data, .git, dependencies, secrets, caches, and temporary files.

The newly supplied Desktop course PDF differs from the earlier project copy. Its Section 7 adds explicit AI-use rules, including not submitting AI-generated content the student does not understand. Correct the earlier roadmap by reviewing Philippe's understanding before submission, with further defense/live-change practice before December 8. The new reference is preserved in docs/references/CourseProject2026_Moodle_2026-12-02.pdf; the earlier PDF is unchanged.

## December 2, 2026 - approved GitHub backup

Philippe explicitly said "yes go on push" in response to approval requested for sending the completed source, tests, documentation, and report draft to https://github.com/Philippe-Satel/MyMenu on main. The push succeeded. A fresh-clone install/test/start verification also passed. Website hosting remains deferred under his separate instruction. Keep the final tag aligned with the version actually submitted after the current app review.

## December 1, 2026 - final product rules and implementation

After reviewing the local app status, Philippe explicitly deferred online hosting: "we will do this later together." Keep deployment preparation available and continue local verification. No hosting purchase or public deployment is authorized at this stage.

Philippe confirmed a December 3 submission deadline and December 8 assigned demo, and authorized autonomous implementation of the full website. Retain MyMenu spelling, English, and the existing visual direction. The app now uses session-based accounts, a private JSON snapshot, ownership-checked dishes/plans/photos, and plain browser modules. Detailed study follows implementation.

Implemented defaults: Monday weeks, breakfast/lunch/dinner, one dish per local date/slot, replacement confirmation, duplicate names distinguished by UUIDs, and local YYYY-MM-DD/HH:MM values. Unknown time stays null and untimed meals remain eligible throughout their date. Sorting uses meal-slot defaults only to order unknown times. Photos accept validated non-animated JPEG/PNG/WebP up to 5 MB/25 megapixels, re-encoded privately to WebP. These product defaults were chosen by the AI from the previously proposed simple rules under Philippe's autonomy instruction.

Use one app process per data directory. A queued JSON snapshot update keeps dish deletion and dependent plan cleanup together. Image writes happen before record changes and rejected changes remove newly written images. A crash or failed cleanup can leave unused private image files. Render configuration prepares a paid persistent disk but no hosting purchase or deployment has been performed. The report is a reviewed-layout draft pending Philippe's content review and final submission.

## December 1, 2026 - implement the complete course project

Philippe has finished the introductory learning phase and asked the AI to implement the remaining app and project work. The AI is responsible for writing, integrating, debugging, and verifying the code, advising Philippe, and tracking progress against CourseProject2026.pdf and the accepted MyMenu proposal and pitch. Keep the code appropriate for a basic web programming class: semantic HTML, responsive CSS, browser JavaScript, Node/Express, JSON files, readable functions, and established libraries where needed.

Proceed through storage, accounts, dishes, search, private photos, planner, integrated verification, deployment, and submission preparation. Detailed student study follows implementation and must still prepare Philippe for the course's oral defense and live-change requirement. The earlier instruction to wait for the first-step lesson/review is superseded by this request.

Philippe handles course information from Moodle, product decisions requiring his input, browser/user acceptance review, any required paid-service approval, and final academic submission and defense. Check finished behaviour against the actual requirements before marking items complete. Preserve existing user edits and keep created files inside the chosen MyMenu project directory.

## November 9, 2026 - recover and complete only the first runnable step

Use the user's Desktop MyMenu folder and preserve originals. Keep a local working copy of the roadmap rather than editing outside the chosen folder. Keep the historical status note unchanged, with corrections in CURRENT_STATUS.md.

Use the recovered CommonJS Express setup, semantic HTML, CSS, and browser JavaScript. Add only Express. The development server binds to 127.0.0.1. Keep the public sample separate from personal data. No localStorage or account simulation is introduced.

Retain the prototype's visual direction and a few examples. Keep sample data explicit and read-only. Unknown preparation time is represented by null in JavaScript; sample filter boundaries are under 30, inclusive 30-60, and over 60. Final personal-menu rules still need review.

Philippe confirmed instructor approval and no known Moodle changes. Retain MyMenu spelling and English provisionally. Review and understanding are pending before advancing.

## December 2, 2026 - independent review before delivery

Completed the AI review and three fixes; see REVIEW_2026-12-02.md. Await Philippe's own passing tests before proceeding. ZIP packaging with links in PDF/README is the agreed plan.


## December 2, 2026 - review checkpoint completed

Philippe reported all his refreshed-app tests passed and asked for another AI review. That second pass corrected partial-first-week navigation and passed 18 automated tests plus targeted browser rechecks. Both review owners have completed their checks; proceed to report review after saving these results. No final tag or submission was created during the review.


## December 2, 2026 - report approved and final release authorized

Philippe approved all five report pages. Proceed with the roadmap's final export, grader-access verification, release tag, and clean ZIP. Final PDF retains approved content while replacing draft labels and making the final-tag label clickable. Public GitHub access is verified anonymously. Package committed files from the final reference; preserve original/draft files in the repository but omit them and all runtime/private data from the upload ZIP. Require exact source/report hash checks against the tested candidate before handoff. Actual Moodle submission awaits Philippe's upload and confirmation.


## December 2, 2026 - Moodle receipt and presentation phase

The user supplied proof of Submitted for grading for the exact ZIP filename. Record code/report submission as complete and retain the screenshot only in ignored local output. Do not replace the submitted package or move the final tag. Remaining course steps are slides, demo setup, rehearsal, and the assigned December 8 demo/defense. Tutor study remains outside the shared roadmap; hosting/pilot remain deferred.


## December 2, 2026 - five-minute presentation/demo

User confirmed a strict five-minute presentation and requested minimal information. The prepared talk is app-focused, with three brief slides and a 4:40 target plus 20-second transition buffer. Do not allocate five minutes to slides in addition to a demo, and do not add a prepared code walkthrough. Actual instructor questions cannot be predicted. Tutor preparation is separate; the submitted release stays frozen.
