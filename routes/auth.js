'use strict';

const express = require('express');
const bcrypt = require('bcryptjs');
const { randomUUID } = require('node:crypto');
const { rateLimit } = require('express-rate-limit');
const { credentials, HttpError } = require('../lib/validation');
const { csrfToken, publicUser, signIn } = require('../lib/security');

module.exports = function authRoutes(store) {
  const router = express.Router();
  const loginLimit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, skipSuccessfulRequests: true, standardHeaders: 'draft-8', legacyHeaders: false, message: { error: 'Too many login attempts. Please try again in 15 minutes.' } });
  const registerLimit = rateLimit({ windowMs: 60 * 60 * 1000, limit: 10, standardHeaders: 'draft-8', legacyHeaders: false, message: { error: 'Too many registrations. Please try again later.' } });
  const dummyHash = bcrypt.hashSync(randomUUID(), 12);

  router.get('/', (request, response) => {
    const user = store.read().users.find(item => item.id === request.session.userId);
    response.json({ user: user ? publicUser(user) : null, csrfToken: csrfToken(request) });
  });

  router.post('/register', registerLimit, async (request, response) => {
    const { email, password } = credentials(request.body);
    const passwordHash = await bcrypt.hash(password, 12);
    const user = { id: randomUUID(), email, passwordHash, createdAt: new Date().toISOString() };
    await store.update(data => {
      if (data.users.some(item => item.email === email)) throw new HttpError(409, 'An account with that email already exists. Please log in.');
      data.users.push(user);
    });
    await signIn(request, user.id);
    response.status(201).json({ user: publicUser(user), csrfToken: csrfToken(request) });
  });

  router.post('/login', loginLimit, async (request, response) => {
    const { email, password } = credentials(request.body);
    const user = store.read().users.find(item => item.email === email);
    const correct = await bcrypt.compare(password, user ? user.passwordHash : dummyHash);
    if (!user || !correct) throw new HttpError(401, 'Email or password is incorrect.');
    await signIn(request, user.id);
    response.json({ user: publicUser(user), csrfToken: csrfToken(request) });
  });

  router.post('/logout', async (request, response) => {
    await new Promise((resolve, reject) => request.session.destroy(error => error ? reject(error) : resolve()));
    response.clearCookie('mymenu.sid', { path: '/' });
    response.json({ message: 'Logged out.' });
  });
  return router;
};
