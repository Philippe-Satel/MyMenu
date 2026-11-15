const express = require('express'); //importing express
const path = require('node:path');

const app = express();//running the app
const port = Number(process.env.PORT || 3000);
// Keep this first development server on this laptop only.
const host = '127.0.0.1';

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535.'); //setting rules for the port
}

app.disable('x-powered-by');
// Only files inside public are available through a browser URL.
app.use(express.static(path.join(__dirname, 'public')));//actually calls for public/ => index.html no need for gets and puts and .... since the page is fully statick

// Requests that did not match a public file get a helpful missing-page response.
app.use((request, response) => {
  response.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

const server = app.listen(port, host); // running on port "port" and on enpoitn "host"

// Report success only after Node confirms the listening socket is ready.
server.on('listening', () => {
  console.log(`MyMenu is running at http://${host}:${port}`);
});

server.on('error', (error) => {
  console.error(`Could not start MyMenu: ${error.message}`);
  process.exitCode = 1;
});
