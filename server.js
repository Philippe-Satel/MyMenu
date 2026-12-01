'use strict';

const express = require('express');
const path = require('node:path');
const fs = require('node:fs/promises');
const session = require('express-session');
const FileStore = require('session-file-store')(session);
const helmet = require('helmet');
const multer = require('multer');
const { createStore } = require('./lib/store');
const { sessionSecret, checkCsrf, requireUser } = require('./lib/security');
const { HttpError } = require('./lib/validation');
const { publicDish } = require('./lib/photos');

async function createApp(options = {}) {
  const production = process.env.NODE_ENV === 'production';
  const dataDirectory = path.resolve(options.dataDirectory || process.env.DATA_DIR || path.join(__dirname, 'data'));
  const publicDirectory = path.join(__dirname, 'public');
  if (dataDirectory === publicDirectory || dataDirectory.startsWith(publicDirectory + path.sep)) {
    throw new Error('DATA_DIR must be outside the public web folder.');
  }
  const store = await createStore(dataDirectory);
  const uploads = path.join(dataDirectory, 'photos');
  await fs.mkdir(uploads, { recursive: true, mode: 0o700 });
  const app = express();
  app.disable('x-powered-by');
  if (production) app.set('trust proxy', 1);
  app.use(helmet({
    contentSecurityPolicy: { directives: { 'script-src': ["'self'"], 'style-src': ["'self'"], 'img-src': ["'self'", 'data:', 'blob:'], 'upgrade-insecure-requests': production ? [] : null } },
    strictTransportSecurity: production
  }));
  app.use(express.json({ limit: '32kb' }));
  app.use(express.urlencoded({ extended: false, limit: '32kb' }));

  const secret = await sessionSecret(dataDirectory, production);
  const sessionStore = new FileStore({ path: path.join(dataDirectory, 'sessions'), ttl: 7200, retries: 0, logFn: message => console.error('Session store:', message) });
  app.use(session({
    name: 'mymenu.sid', secret, store: sessionStore,
    resave: false, saveUninitialized: false, rolling: true,
    cookie: { httpOnly: true, sameSite: 'lax', secure: production, maxAge: 2 * 60 * 60 * 1000 }
  }));

  app.get('/health', (request, response) => response.json({ status: 'ok' }));
  app.use('/api', (request, response, next) => {
    response.set('Cache-Control', 'no-store');
    next();
  }, checkCsrf);
  app.use('/api/auth', require('./routes/auth')(store));
  app.get('/api/menu', requireUser, (request, response) => {
    const data = store.read();
    response.json({
      dishes: data.dishes.filter(dish => dish.ownerId === request.session.userId).map(publicDish),
      plans: data.plans.filter(plan => plan.ownerId === request.session.userId).map(({ ownerId, ...plan }) => plan)
    });
  });
  app.use('/api/dishes', requireUser, require('./routes/dishes')(store, uploads));
  app.use('/api/plans', requireUser, require('./routes/plans')(store));
  app.use('/api', (request, response) => response.status(404).json({ error: 'This address is not available.' }));

  app.get('/app', (request, response) => {
    response.set('Cache-Control', 'no-store');
    if (!request.session.userId) return response.redirect('/login.html');
    response.sendFile(path.join(__dirname, 'views', 'app.html'));
  });
  app.use(express.static(publicDirectory));
  app.use((request, response) => response.status(404).sendFile(path.join(publicDirectory, '404.html')));
  app.use((error, request, response, next) => {
    if (response.headersSent) return next(error);
    let status = error instanceof HttpError ? error.status : 500;
    let message = error instanceof HttpError ? error.message : 'Something went wrong. Please try again.';
    if (error instanceof multer.MulterError) {
      status = 400;
      message = error.code === 'LIMIT_FILE_SIZE' ? 'Photos must be 5 MB or smaller.' : 'The upload contains too many files or fields, or a field is too large.';
    }
    if (error.type === 'entity.parse.failed') { status = 400; message = 'The submitted JSON is invalid.'; }
    if (error.type === 'entity.too.large') { status = 413; message = 'The submitted information is too large.'; }
    if (status === 500) console.error(error);
    response.status(status).json({ error: message });
  });
  app.locals.store = store;
  app.locals.sessionStore = sessionStore;
  return app;
}

async function start() {
  const port = Number(process.env.PORT || 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be an integer between 1 and 65535.');
  const host = process.env.HOST || (process.env.NODE_ENV === 'production' ? '0.0.0.0' : '127.0.0.1');
  const app = await createApp();
  const server = app.listen(port, host);
  server.on('listening', () => console.log(`MyMenu is running at http://${host}:${port}`));
  server.on('error', error => { console.error(`Could not start MyMenu: ${error.message}`); process.exitCode = 1; });
}

if (require.main === module) start().catch(error => { console.error(`Could not start MyMenu: ${error.message}`); process.exitCode = 1; });
module.exports = { createApp };
