# Demo and submission checklist

Philippe confirmed the submission deadline is December 3 and his demo is December 8, 2026. Follow the current Moodle submission location and any later official updates.

## Prepare local demonstration data

Stop MyMenu first. Run `npm run seed:demo`, then start one server with `npm start` (or `PORT=3001 npm start` if 3000 is occupied). The local demo account is demo@mymenu.test with password Demo-menu-2026!. The script adds six examples and tomorrow's dinner only if that account does not exist. It preserves existing accounts and refuses production use. These synthetic credentials are public development fixtures. Choose your own account for personal data.

## Suggested 8-10 minute demonstration and defense

1. Public landing/sample menu and purpose: familiar meals, name-only entry, manual weekly planning.
2. Login and personal menu. Add a name-only dish, then add time/notes/photo. Show persistence after refresh.
3. Search and combine time filters. Show the missing-estimate group as an edge case.
4. Plan a meal with an eating time, show the next meal and suggested start, then move the meal.
5. Delete a planned dish after the warning and show consistent cleanup.
6. Demonstrate isolation using a second account or an automated cross-account request. Explain why checking a session and owner on the server matters.
7. Use the three planned slides: product/workflow; architecture/data; hardest issue and security evidence.
8. Be ready to explain a selected function and make a small live change. Study the final implementation before the December 8 defense.

## Final submission

- Review the finished app and the report's actual feature/limitation claims.
- Verify `npm ci --cache .npm-cache`, `npm run check`, `npm test`, and `npm start` from a fresh checkout.
- Review the final report, especially the authentic AI examples and personal explanation. No pilot results or online deployment are claimed before they are measured.
- Verify grader access to https://github.com/Philippe-Satel/MyMenu.
- Commit and push the verified state. Create/push the tag `final` pointing at the code you actually submit. Inspect any existing tag before changing it.
- Submit the repository URL and PDF report through Moodle by December 3.
- Have 2-3 slides and rehearse for December 8. Public deployment and volunteer feedback require the actions recorded in DEPLOYMENT.md.
