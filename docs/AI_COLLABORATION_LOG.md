# AI collaboration log

## December 1, 2026 - complete website implementation

User request: "i want you to finish the website with every feature that is intented to be in it" and "i want you to try to be as autonnamous as possible." The user retained the basic-course complexity constraint and deferred detailed study until after implementation.

Generated work: session accounts, one private JSON snapshot, dish CRUD, real-data search, content-validated private images, manual weekly planning, next-meal/start-time logic, browser screens, deployment configuration, and regression checks.

Observed correction 1: a later `.checkbox-row { display: flex !important; }` rule overrode the equally specific `[hidden]` declaration. Browser inspection showed the remove-photo checkbox on a dish without a photo. Moved the hidden rule after display rules in app.css and verified the control is absent after reload. This is a CSS cascade correction grounded in an actual visible defect.

Observed correction 2: private photo retrieval failed with 404 after a valid test upload. The original absolute sendFile path passed through a hidden temporary-test directory. Changed delivery to the validated filename with an explicit private root, retaining the ownership check. Verified valid delivery, foreign/anonymous denial, replacement, removal, and rejected edits preserving the old image.

Observed correction 3: a cross-account plan edit was rejected based on the foreign dish first, producing 400. Moved the targeted plan's ownership check ahead of its dish relationship check, yielding unavailable-record 404 for an inaccessible plan. Verified cross-account edit/deletion and moving into an occupied slot without duplicate assignments.

Observed correction 4: image layout inspection showed a photo extending beyond its intended art region. Gave the art container explicit clipping/positioning and positioned the image within it. A refreshed browser check confirmed the image rectangle stays within the art region and the text body starts below it.

The XSS browser check entered `<img src=x onerror=alert(1)>` as a dish name, observed literal text with zero generated dish-image elements, and renamed the test dish afterwards. Automated checks additionally verify stored hashes, invalid/forged requests, two-account isolation, concurrency, restart persistence, production cookie settings, and date/filter boundaries. Student understanding is still to be reviewed before the December 8 defense. The PDF report includes four authentic collaboration examples for Philippe's review.

## November 9, 2026 - judging the recovered starting point

User request: recover the project, verify historical claims, preserve originals, and complete only the smallest runnable Express/public-menu step with explanations.

Observed incomplete earlier output: the setup's start/check commands referred to Express and public files, but package.json did not declare Express and the public folder was empty. The historical status note also described the server setup as not found and the preferred folder as inaccessible. Inspection and an actual create/remove test disproved those location/access claims for this session.

Correction: copied the existing setup without replacing original project files, retained an exact snapshot, installed Express with a lockfile, created the referenced HTML/CSS/browser script/404 page, and verified the actual start command, browser filters, phone layout, and HTTP responses. Bound the development server to the local loopback address. Documented current facts separately from the historical note.

Judgment: the larger prototype's localStorage workflows do not establish private accounts or server ownership checks. Reused only the public design and small sample/filter ideas. Changed the overnight-oats sample because a ten-minute total omitted overnight chilling; a baked-potato sample also exercises the over-60 filter.

Another observed correction: the recovered Express listen callback printed a success URL even when the sandbox rejected the socket. Changed the success message to Node's `listening` event so it only appears when the server actually starts.

Verification limits: Philippe's review and understanding are pending. This is an authentic recorded correction, not yet a student-selected final-report example. Screenshot exports were clipped; successful DOM width checks are recorded separately rather than claiming full visual proof.
