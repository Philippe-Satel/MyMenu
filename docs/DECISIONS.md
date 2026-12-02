# Decisions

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
