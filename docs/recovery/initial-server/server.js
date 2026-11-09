const express = require('express');
const path = require('node:path');

const app = express();
const port = Number(process.env.PORT || 3000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535.');
}

app.disable('x-powered-by');
app.use(express.static(path.join(__dirname, 'public')));

app.use((request, response) => {
  response.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

const server = app.listen(port, () => {
  console.log(`MyMenu is running at http://localhost:${port}`);
});

server.on('error', (error) => {
  console.error(`Could not start MyMenu: ${error.message}`);
  process.exitCode = 1;
});
