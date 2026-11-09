# First runnable step: read, run, observe

## 1. The folder and terminal

The terminal runs commands in a current folder. `pwd` prints that folder. `cd` changes it. We verified that the `SOEN287` and `soen287` paths identify the same folder on this laptop, then created and removed a small file to prove write access.

All project work is under `/Users/macbookairdephilippe/Desktop/CODING/soen287/MyMenu`. The source setup, external roadmap, and earlier prototype were only read, never moved or edited.

## 2. Node, npm, and Express

JavaScript normally runs in a browser. Node.js also runs JavaScript as a program on your laptop. Here, Node runs `server.js`, which waits for browser requests.

Express is a library that helps Node answer those requests. `npm install express --cache .npm-cache` downloaded it into `node_modules` and added it to `package.json`. `package-lock.json` records the exact dependency versions for repeatable installation. We install Express and the smaller packages it relies on; we do not write their code ourselves.

`package.json` is also a list of shortcuts. `npm start` runs `node server.js`. `npm run check` checks the two JavaScript files for syntax errors, without starting the application. `npm run dev` uses Node's watch mode to restart when the server file changes.

## 3. Read server.js from top to bottom

- `require('express')` loads the installed library. `require('node:path')` loads Node's built-in file-path helper.
- `express()` creates the application object. Think of it as an object whose methods configure how requests are handled.
- `process.env.PORT` reads configuration supplied when starting Node. If absent, the server uses port 3000. A port identifies the program that should receive a request to this laptop.
- The integer/range check rejects an invalid server setting early. It is configuration validation; we have no submitted account or dish data yet.
- `127.0.0.1` means this laptop. Binding to it keeps this development server local.
- `express.static(path.join(__dirname, 'public'))` maps browser requests to files inside `public`. `__dirname` is the folder containing `server.js`, so the file lookup does not depend on where you started Node.
- `app.use(...)` registers request-handling steps in order. If a public file matches, Express sends it. Otherwise, the last handler sends `404.html` with HTTP status 404, meaning “not found”.
- `app.listen(...)` starts listening. The `listening` event prints the URL only after startup succeeds. The error handler reports a startup failure, such as a port already in use.

Only the `public` folder is exposed. A request for `/server.js` does not reveal the server source. Future private JSON and images will also belong outside that public folder.

## 4. Follow one page request

1. You enter `http://127.0.0.1:3000` in the browser.
2. The browser requests `/` from Express, which sends `public/index.html`.
3. The HTML tells the browser to request `/css/styles.css` and `/js/sample-menu.js`.
4. The browser applies the CSS and runs the JavaScript. The script uses `defer`, so it runs after the HTML has been parsed.
5. The server keeps waiting for more requests until stopped.

This is different from double-clicking an HTML file: you are now using the server and HTTP, which later account and saving requests will need.

## 5. Read the HTML and CSS

HTML describes the content: `header`, `nav`, `main`, `section`, `article`, and `footer` give it meaningful structure. The `label` elements use `for` values matching the controls' IDs, so names and controls are connected. Sample cards are written directly in HTML, so they remain readable with JavaScript disabled.

CSS describes the presentation. Variables beginning with `--` hold shared colours. Grid arranges the cards in three columns, then two, then one as space decreases. `@media` rules apply at smaller widths. `[hidden]` ensures filtered cards are not displayed. `:focus-visible` marks the keyboard's current control.

The warm colours and card treatment came from our earlier prototype. We did not copy its personal-menu forms, planner, photos, or localStorage into this public sample. Those workflows need accounts and proper server ownership checks later.

## 6. Trace one search in sample-menu.js

`document.querySelector(...)` finds a specific HTML element. `querySelectorAll(...)` finds all matching elements. The spread syntax in `[...document.querySelectorAll(...)]` collects the cards into an array, similar to keeping a list of object references in Java.

`addEventListener('input', filterDishes)` tells the browser to call `filterDishes` whenever the search changes. The select uses a `change` event. We pass the function itself, without parentheses, because it should run when the event happens.

Inside `filterDishes`:

1. `trim()` removes spaces at the ends, and `toLowerCase()` makes matching ignore case.
2. A `for...of` loop visits each card.
3. `dataset.prepMinutes` reads the card's `data-prep-minutes` HTML attribute. Attributes are strings, so `Number(...)` converts a known time to a number. An empty string becomes `null` deliberately, meaning “unknown”, instead of zero.
4. `includes(query)` checks the dish name. `matchesTimeFilter(...)` checks the selected time rule. `&&` requires both to be true.
5. `card.hidden = !matches` hides cards that fail. This changes the page's DOM, the browser's in-memory representation of the HTML. It does not delete dishes or write a file.
6. `textContent` updates the result count as plain text, and an empty-state message appears when the count is zero.

An unknown time appears only under All or Time not provided. Known times use `< 30`, `>= 30 && <= 60`, and `> 60`, so 30 and 60 belong to the middle group. These are provisional sample rules for review, not yet a decision about every future product rule.

## 7. Your review exercise

Keep the server running. In `public/index.html`, change one sample description, save, and refresh the browser. Observe that HTML changes need a browser refresh. Undo the wording change afterwards if you prefer the original.

Then explain aloud: “When I type pasta, does the browser ask the server again?” For this sample, the answer is no: the event handler filters cards already loaded in the browser. Later, saving a personal dish will require a server request and persistent storage.

We have verified the behaviour mechanically. Philippe's understanding and code review are still pending; running code alone does not complete the learning step.
