# MyMenu

A personal menu and manual weekly meal planner for SOEN 287, by Philippe Satel.

Current review step: a local Express server and a responsive, public sample menu with live name search and preparation-time filtering. The sample is read-only. Accounts, personal dishes, planning, JSON persistence, uploads, and deployment are not implemented in this step.

## Run on this laptop

Node.js 22 or newer and npm are required. Verified here with Node.js 24.16.0 and npm 11.13.0.

```sh
cd /Users/macbookairdephilippe/Desktop/CODING/soen287/MyMenu
npm ci --cache .npm-cache
npm start
```

Dependencies are already installed on this laptop, so you can skip `npm ci` for today's review. It reinstalls the versions recorded in `package-lock.json` when setting up again. The cache flag keeps npm's downloaded files and logs inside this project.

Open <http://127.0.0.1:3000>. Keep the terminal running; press Control+C in that terminal to stop the server. The development server listens only on this laptop.

If port 3000 is already in use, stop your existing MyMenu server or run:

```sh
PORT=3001 npm start
```

Then visit <http://127.0.0.1:3001>. `npm run dev` restarts Node when server code changes. Refresh the browser after changing HTML, CSS, or browser JavaScript. `npm run check` checks JavaScript syntax; it does not test the page's behaviour.

The `.env.example` file documents optional configuration. This app does not automatically read `.env`. `PORT=3001 npm start` sets the variable directly. There are no secrets or account/session settings yet.

## Read the code in this order

1. `server.js`: starts Express, exposes only `public`, and returns a 404 page for unmatched requests.
2. `public/index.html`: headings, links, labelled controls, and six sample dishes.
3. `public/css/styles.css`: colours, spacing, cards, keyboard focus, and phone layouts.
4. `public/js/sample-menu.js`: listens for input and hides cards that do not match both filters.

The browser asks Express for HTML, CSS, and JavaScript over HTTP. Search then runs inside the browser without another server request. [Express's static-file guide](https://expressjs.com/en/starter/static-files/) explains the server helper used here; its [installation guide](https://expressjs.com/en/starter/installing/) covers adding the dependency.

## Review together

- Type `  PASTA  `: only Garlic tomato pasta should remain.
- Select “Time not provided”: no dishes should match that combination.
- Clear the search: Veggie quesadillas should appear with no invented time.
- Try each time filter, then return to “All dishes”.
- Narrow the browser window: cards and controls should stack.
- Visit `/not-a-page`, then use the link home.

See `docs/FIRST_STEP.md` for the beginner walkthrough, `docs/CURRENT_STATUS.md` for verified recovery details and checks, and `docs/MyMenu_Master_Roadmap.md` for the local working roadmap. The root `PROJECT_STATUS.md` is the unchanged historical recovery note; some of its location/access statements are obsolete.

## Stack and project boundaries

Semantic HTML5, responsive CSS, browser JavaScript, Node.js, and Express. No front-end framework or external service is required. Future account records and private photos must stay outside `public`.

The original setup and older prototype remain unchanged at their original locations. Exact copies of the original four setup files are in `docs/recovery/initial-server`. Existing PDFs and the root recovery note were preserved. Dependencies, npm cache, and future private runtime folders are excluded from Git. Browser preview images in `docs/checks` are also excluded.

This step is ready for Philippe's review; it is not the complete November 12 milestone. We will review the code and behaviour before adding another feature.
