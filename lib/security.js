'use strict';

const { randomBytes, timingSafeEqual } = require('node:crypto');
const fs = require('node:fs/promises');
const path = require('node:path');
const { HttpError } = require('./validation');

async function sessionSecret(directory, production) {
  if (process.env.SESSION_SECRET) {
    if (process.env.SESSION_SECRET.length < 32) throw new Error('SESSION_SECRET must contain at least 32 characters.');
    return process.env.SESSION_SECRET;
  }
  if (production) throw new Error('Set SESSION_SECRET before starting in production.');
  // A generated local secret survives restarts, and stays in the ignored private data folder.
  const filename = path.join(directory, 'session-secret');
  try {
    return await fs.readFile(filename, 'utf8');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    const secret = randomBytes(48).toString('hex');
    await fs.writeFile(filename, secret, { flag: 'wx', mode: 0o600 });
    return secret;
  }
}

function csrfToken(request) {
  if (!request.session.csrfToken) request.session.csrfToken = randomBytes(32).toString('hex');
  return request.session.csrfToken;
}

function checkCsrf(request, response, next) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(request.method)) return next();
  const expected = request.session.csrfToken;
  const received = request.get('x-csrf-token');
  if (!expected || !received || !/^[a-f0-9]{64}$/.test(received) || !timingSafeEqual(Buffer.from(received), Buffer.from(expected))) {
    return next(new HttpError(403, 'Your security token expired. Refresh the page and try again.'));
  }
  const origin = request.get('origin');
  if (origin && origin !== `${request.protocol}://${request.get('host')}`) {
    return next(new HttpError(403, 'This request must come from MyMenu.'));
  }
  next();
}

function requireUser(request, response, next) {
  if (!request.session.userId) return response.status(401).json({ error: 'Please log in to continue.' });
  next();
}

function publicUser(user) {
  return { id: user.id, email: user.email };
}

async function signIn(request, userId) {
  await new Promise((resolve, reject) => request.session.regenerate(error => error ? reject(error) : resolve()));
  request.session.userId = userId;
  csrfToken(request);
  await new Promise((resolve, reject) => request.session.save(error => error ? reject(error) : resolve()));
}

module.exports = { sessionSecret, csrfToken, checkCsrf, requireUser, publicUser, signIn };
