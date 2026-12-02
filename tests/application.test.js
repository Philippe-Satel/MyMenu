'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');
const { once } = require('node:events');
const { createApp } = require('../server');
const { createStore } = require('../lib/store');

test('Complete account, dish, upload, planning, and persistence workflow', async t => {
  const directory = await fs.mkdtemp(path.join(__dirname, '.runtime-app-'));
  let app;
  let server;
  let base;
  async function start() {
    app = await createApp({ dataDirectory: directory });
    server = app.listen(0, '127.0.0.1');
    await once(server, 'listening');
    base = `http://127.0.0.1:${server.address().port}`;
  }
  async function stop() {
    await new Promise(resolve => server.close(resolve));
    clearInterval(app.locals.sessionStore.options.reapIntervalObject);
  }
  function client() {
    return {
      cookie: '', token: '',
      async request(url, method = 'GET', body, extraHeaders = {}) {
        const headers = { ...extraHeaders };
        if (this.cookie) headers.Cookie = this.cookie;
        if (this.token && method !== 'GET') headers['X-CSRF-Token'] = this.token;
        if (body && !(body instanceof FormData) && typeof body !== 'string') {
          headers['Content-Type'] = 'application/json';
          body = JSON.stringify(body);
        }
        const response = await fetch(base + url, { method, headers, body, redirect: 'manual' });
        const cookies = response.headers.getSetCookie();
        if (cookies.length) this.cookie = cookies[0].split(';')[0];
        const result = response.headers.get('content-type')?.includes('application/json') ? await response.json() : await response.arrayBuffer();
        if (result.csrfToken) this.token = result.csrfToken;
        return { status: response.status, data: result, headers: response.headers };
      }
    };
  }
  const alice = client();
  const bob = client();
  let dish;
  let photoDish;
  let plan;
  await start();
  try {
    await t.test('Public files load, private pages and files are protected', async () => {
      assert.equal((await alice.request('/')).status, 200);
      assert.equal((await alice.request('/app')).status, 302);
      assert.equal((await alice.request('/api/menu')).status, 401);
      for (const url of ['/server.js', '/data/database.json', '/views/app.html', '/.env', '/nothing']) assert.equal((await alice.request(url)).status, 404);
      assert.equal((await alice.request('/api/auth/register', 'POST', { email: 'a@example.com', password: 'longpassword' })).status, 403);
    });

    await t.test('Registration validates input, hashes passwords, and renews sessions', async () => {
      await alice.request('/api/auth');
      const before = alice.cookie;
      assert.equal((await alice.request('/api/auth/register', 'POST', { email: 'bad', password: 'short' })).status, 400);
      const result = await alice.request('/api/auth/register', 'POST', { email: 'Alice@Example.com', password: 'Alice-strong-123' });
      assert.equal(result.status, 201);
      assert.equal(result.data.user.email, 'alice@example.com');
      assert.notEqual(alice.cookie, before);
      assert.ok(result.headers.get('set-cookie').includes('HttpOnly'));
      assert.ok(result.headers.get('set-cookie').includes('SameSite=Lax'));
      assert.equal((await alice.request('/app')).status, 200);
      const data = JSON.parse(await fs.readFile(path.join(directory, 'database.json'), 'utf8'));
      assert.ok(data.users[0].passwordHash.startsWith('$2'));
      assert.ok(!JSON.stringify(data).includes('Alice-strong-123'));
      await bob.request('/api/auth');
      assert.equal((await bob.request('/api/auth/register', 'POST', { email: 'ALICE@example.com', password: 'Other-strong-123' })).status, 409);
      assert.equal((await bob.request('/api/auth/register', 'POST', { email: 'bob@example.com', password: 'Bob-strong-123' })).status, 201);
    });

    await t.test('Dish CRUD validates direct input and preserves name-only dishes', async () => {
      for (const body of [[], { name: '' }, { name: 'rice', prepMinutes: -1 }, { name: 'rice', prepMinutes: true }, { name: 'rice', prepMinutes: 30.5 }, { name: 'rice', prepMinutes: 1441 }, { name: ['rice'] }, { name: 'x'.repeat(81) }, { name: 'rice', description: 'x'.repeat(241) }, { name: 'rice', ingredients: 'x'.repeat(5001) }, { name: 'rice', instructions: 'x'.repeat(10001) }]) {
        assert.equal((await alice.request('/api/dishes', 'POST', body)).status, 400);
      }
      const result = await alice.request('/api/dishes', 'POST', { name: 'Rice', ownerId: 'another-owner' });
      assert.equal(result.status, 201);
      dish = result.data.dish;
      assert.equal(dish.prepMinutes, null);
      assert.equal(dish.photoUrl, '');
      const changed = await alice.request(`/api/dishes/${dish.id}`, 'PUT', { name: '<img src=x onerror=alert(1)>', prepMinutes: 30, description: 'Saved as plain text', ingredients: 'Rice\nWater', instructions: 'Cook.' });
      assert.equal(changed.status, 200);
      assert.equal(changed.data.dish.prepMinutes, 30);
      assert.ok(changed.data.dish.name.startsWith('<img'));
      assert.equal((await bob.request(`/api/dishes/${dish.id}`)).status, 404);
      assert.equal((await bob.request(`/api/dishes/${dish.id}`, 'PUT', { name: 'Stolen' })).status, 404);
      assert.equal((await bob.request(`/api/dishes/${dish.id}`, 'DELETE')).status, 404);
      assert.equal((await bob.request('/api/menu')).data.dishes.length, 0);
    });

    await t.test('Photo uploads validate actual content and restrict private access', async () => {
      const invalid = new FormData();
      invalid.set('name', 'Invalid photo');
      invalid.set('photo', new Blob(['fake image'], { type: 'image/png' }), 'fake.png');
      assert.equal((await alice.request('/api/dishes', 'POST', invalid)).status, 400);
      const image = await sharp({ create: { width: 24, height: 24, channels: 3, background: '#244b3d' } }).png().toBuffer();
      const form = new FormData();
      form.set('name', 'Photo dish');
      form.set('photo', new Blob([image], { type: 'image/png' }), '../../unsafe.png');
      const result = await alice.request('/api/dishes', 'POST', form);
      assert.equal(result.status, 201);
      photoDish = result.data.dish;
      const photo = await alice.request(photoDish.photoUrl);
      assert.equal(photo.status, 200);
      assert.ok(photo.headers.get('content-type').includes('image/webp'));
      assert.equal(photo.headers.get('cache-control'), 'no-store');
      assert.equal((await bob.request(photoDish.photoUrl)).status, 404);
      assert.equal((await client().request(photoDish.photoUrl)).status, 401);
      const oldFiles = await fs.readdir(path.join(directory, 'photos'));
      const replacement = new FormData();
      replacement.set('name', 'Photo dish');
      replacement.set('photo', new Blob([image], { type: 'image/png' }), 'new.png');
      assert.equal((await alice.request(`/api/dishes/${photoDish.id}`, 'PUT', replacement)).status, 200);
      const newFiles = await fs.readdir(path.join(directory, 'photos'));
      assert.equal(newFiles.length, 1);
      assert.notEqual(newFiles[0], oldFiles[0]);
      const invalidEdit = new FormData();
      invalidEdit.set('name', '');
      invalidEdit.set('photo', new Blob([image], { type: 'image/png' }), 'new.png');
      assert.equal((await alice.request(`/api/dishes/${photoDish.id}`, 'PUT', invalidEdit)).status, 400);
      assert.deepEqual(await fs.readdir(path.join(directory, 'photos')), newFiles);
      const conflictingEdit = new FormData();
      conflictingEdit.set('name', 'Photo dish');
      conflictingEdit.set('removePhoto', 'true');
      conflictingEdit.set('photo', new Blob([image], { type: 'image/png' }), 'new.png');
      assert.equal((await alice.request(`/api/dishes/${photoDish.id}`, 'PUT', conflictingEdit)).status, 400);
      assert.deepEqual(await fs.readdir(path.join(directory, 'photos')), newFiles);
      const extraFile = new FormData();
      extraFile.set('name', 'Extra file');
      extraFile.append('photo', new Blob([image], { type: 'image/png' }), 'first.png');
      extraFile.append('photo', new Blob([image], { type: 'image/png' }), 'second.png');
      assert.equal((await alice.request('/api/dishes', 'POST', extraFile)).status, 400);
      const tooLarge = new FormData();
      tooLarge.set('name', 'Oversized');
      tooLarge.set('photo', new Blob([Buffer.alloc(5 * 1024 * 1024 + 1)], { type: 'image/png' }), 'large.png');
      assert.equal((await alice.request('/api/dishes', 'POST', tooLarge)).status, 400);
      assert.equal((await alice.request(`/api/dishes/${photoDish.id}`, 'PUT', { name: 'Photo dish', removePhoto: true })).status, 200);
      assert.equal((await fs.readdir(path.join(directory, 'photos'))).length, 0);
    });

    await t.test('Concurrent saves do not lose dishes', async () => {
      const responses = await Promise.all([1, 2, 3, 4].map(number => alice.request('/api/dishes', 'POST', { name: `Concurrent ${number}` })));
      assert.ok(responses.every(response => response.status === 201));
      assert.equal((await alice.request('/api/menu')).data.dishes.length, 6);
    });

    await t.test('JPEG and WebP uploads are normalized; SVG, missing photos, and excessive pixels are handled', async () => {
      const before = (await alice.request('/api/menu')).data;
      for (const format of ['jpeg', 'webp']) {
        const image = await sharp({ create: { width: 32, height: 24, channels: 3, background: '#28533f' } }).withMetadata()[format]().toBuffer();
        const form = new FormData();
        form.set('name', `Review ${format}`);
        form.set('photo', new Blob([image], { type: `image/${format}` }), `test.${format}`);
        const created = await alice.request('/api/dishes', 'POST', form);
        assert.equal(created.status, 201);
        const response = await alice.request(created.data.dish.photoUrl);
        const metadata = await sharp(Buffer.from(response.data)).metadata();
        assert.equal(metadata.format, 'webp');
        assert.equal(metadata.exif, undefined);
        const saved = app.locals.store.read().dishes.find(item => item.id === created.data.dish.id);
        await fs.unlink(path.join(directory, 'photos', saved.photo));
        const missing = await alice.request(created.data.dish.photoUrl);
        assert.equal(missing.status, 404);
        assert.match(missing.data.error, /Photo unavailable/);
        assert.equal((await alice.request(`/api/dishes/${saved.id}`, 'DELETE')).status, 200);
      }
      const oversized = await sharp({ create: { width: 5001, height: 5000, channels: 3, background: '#28533f' } }).png().toBuffer();
      for (const bytes of [Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="2" height="2"><rect width="2" height="2"/></svg>'), oversized]) {
        const form = new FormData();
        form.set('name', 'Reject disguised or oversized image');
        form.set('photo', new Blob([bytes], { type: 'image/png' }), 'looks-safe.png');
        assert.equal((await alice.request('/api/dishes', 'POST', form)).status, 400);
      }
      assert.deepEqual((await alice.request('/api/menu')).data, before);
      assert.equal((await fs.readdir(path.join(directory, 'photos'))).length, 0);
    });

    await t.test('Planner validates dates and ownership, then moves or replaces one slot', async () => {
      const fields = { date: '2026-12-08', slot: 'dinner', dishId: dish.id, eatingTime: '00:10' };
      for (const invalid of [{ date: '2026-02-30' }, { date: '1900-01-01' }, { slot: 'snack' }, { eatingTime: '25:00' }, { dishId: 'missing' }]) {
        assert.equal((await alice.request('/api/plans', 'PUT', { ...fields, ...invalid })).status, 400);
      }
      assert.equal((await bob.request('/api/plans', 'PUT', fields)).status, 400);
      const result = await alice.request('/api/plans', 'PUT', fields);
      assert.equal(result.status, 200);
      plan = result.data.plan;
      const replaced = await alice.request('/api/plans', 'PUT', { ...fields, dishId: photoDish.id, eatingTime: '' });
      assert.equal(replaced.data.plan.id, plan.id);
      assert.equal((await alice.request('/api/menu')).data.plans.length, 1);
      assert.equal((await alice.request('/api/plans', 'PUT', { ...fields, date: '2026-12-09', slot: 'lunch', dishId: photoDish.id })).status, 200);
      const moved = await alice.request(`/api/plans/${plan.id}`, 'PUT', { ...fields, date: '2026-12-09', slot: 'lunch' });
      assert.equal(moved.data.plan.date, '2026-12-09');
      assert.equal((await alice.request('/api/menu')).data.plans.length, 1);
      assert.equal((await bob.request(`/api/plans/${plan.id}`, 'PUT', fields)).status, 404);
      assert.equal((await bob.request(`/api/plans/${plan.id}`, 'DELETE')).status, 404);
    });

    await t.test('Removing a planned meal keeps its dish; deleting a photographed dish removes its file', async () => {
      const added = await alice.request('/api/plans', 'PUT', { date: '2028-02-29', slot: 'breakfast', dishId: photoDish.id });
      assert.equal(added.status, 200);
      assert.equal((await alice.request(`/api/plans/${added.data.plan.id}`, 'DELETE')).status, 200);
      assert.equal((await alice.request(`/api/plans/${added.data.plan.id}`, 'DELETE')).status, 404);
      assert.equal((await alice.request(`/api/dishes/${photoDish.id}`)).status, 200);
      const image = await sharp({ create: { width: 12, height: 12, channels: 3, background: '#28533f' } }).png().toBuffer();
      const form = new FormData();
      form.set('name', 'Delete with photo');
      form.set('photo', new Blob([image], { type: 'image/png' }), 'delete.png');
      const created = await alice.request('/api/dishes', 'POST', form);
      assert.equal(created.status, 201);
      assert.equal((await fs.readdir(path.join(directory, 'photos'))).length, 1);
      assert.equal((await alice.request(`/api/dishes/${created.data.dish.id}`, 'DELETE')).status, 200);
      assert.equal((await fs.readdir(path.join(directory, 'photos'))).length, 0);
      assert.equal((await alice.request(created.data.dish.photoUrl)).status, 404);
    });

    await t.test('Rejected moves preserve both meals and concurrent slot saves leave one assignment', async () => {
      const before = (await alice.request('/api/menu')).data;
      const fields = { date: '2026-12-10', slot: 'breakfast', dishId: photoDish.id, eatingTime: '' };
      const target = await alice.request('/api/plans', 'PUT', fields);
      assert.equal(target.status, 200);
      const withTarget = (await alice.request('/api/menu')).data;
      const failed = await alice.request(`/api/plans/${plan.id}`, 'PUT', { ...fields, dishId: 'missing-dish' });
      assert.equal(failed.status, 400);
      assert.deepEqual((await alice.request('/api/menu')).data, withTarget);
      for (const date of ['1999-12-31', '2101-01-01', '2100-02-29', '2026-04-31']) {
        assert.equal((await alice.request('/api/plans', 'PUT', { ...fields, date })).status, 400);
      }
      for (const date of ['2000-01-01', '2000-02-29', '2100-12-31']) {
        const created = await alice.request('/api/plans', 'PUT', { ...fields, date });
        assert.equal(created.status, 200);
        assert.equal((await alice.request(`/api/plans/${created.data.plan.id}`, 'DELETE')).status, 200);
      }
      const responses = await Promise.all([dish.id, photoDish.id, dish.id].map(dishId => alice.request('/api/plans', 'PUT', { ...fields, dishId })));
      assert.ok(responses.every(result => result.status === 200));
      assert.equal(new Set(responses.map(result => result.data.plan.id)).size, 1);
      assert.equal((await alice.request('/api/menu')).data.plans.filter(item => item.date === fields.date && item.slot === fields.slot).length, 1);
      assert.equal((await alice.request(`/api/plans/${target.data.plan.id}`, 'DELETE')).status, 200);
      assert.deepEqual((await alice.request('/api/menu')).data, before);
    });

    await t.test('Forged changes and malformed JSON fail without crashing', async () => {
      assert.equal((await alice.request('/api/dishes', 'POST', { name: 'Forged' }, { Origin: 'https://other.example' })).status, 403);
      assert.equal((await alice.request('/api/dishes', 'POST', '{bad-json', { 'Content-Type': 'application/json' })).status, 400);
      assert.equal((await alice.request('/api/dishes', 'POST', { name: 'x'.repeat(33000) })).status, 413);
      const correctToken = alice.token;
      alice.token = 'wrong-token';
      assert.equal((await alice.request('/api/dishes', 'POST', { name: 'Forged' })).status, 403);
      alice.token = correctToken;
      assert.equal((await alice.request('/health')).status, 200);
    });

    await t.test('Accounts, sessions, dishes, and plans survive an application restart', async () => {
      const before = (await alice.request('/api/menu')).data;
      await stop();
      await start();
      assert.deepEqual((await alice.request('/api/menu')).data, before);
      assert.equal((await alice.request('/api/auth')).data.user.email, 'alice@example.com');
    });

    await t.test('Deleting a dish removes references; logout invalidates the session', async () => {
      assert.equal((await alice.request(`/api/dishes/${dish.id}`, 'DELETE')).data.removedPlans, 1);
      assert.equal((await alice.request('/api/menu')).data.plans.length, 0);
      await alice.request('/api/auth/logout', 'POST');
      assert.equal((await alice.request('/api/menu')).status, 401);
      await alice.request('/api/auth');
      assert.equal((await alice.request('/api/auth/login', 'POST', { email: 'alice@example.com', password: 'Wrong-password-123' })).status, 401);
      assert.equal((await alice.request('/api/auth/login', 'POST', { email: 'alice@example.com', password: 'Alice-strong-123' })).status, 200);
    });

    await t.test('Repeated failed logins are limited without disabling the application', async () => {
      await bob.request('/api/auth/logout', 'POST');
      await bob.request('/api/auth');
      let result;
      for (let attempt = 0; attempt < 21; attempt += 1) {
        result = await bob.request('/api/auth/login', 'POST', { email: 'bob@example.com', password: 'Incorrect-password-123' });
        if (result.status === 429) break;
        assert.equal(result.status, 401);
      }
      assert.equal(result.status, 429);
      assert.match(result.data.error, /Too many login attempts/);
      assert.equal((await alice.request('/health')).status, 200);
      assert.equal((await alice.request('/api/menu')).status, 200);
    });

    await t.test('Password UTF-8 byte boundaries and case-normalized login work', async () => {
      const account = client();
      await account.request('/api/auth');
      const password = 'é'.repeat(36);
      assert.equal(Buffer.byteLength(password, 'utf8'), 72);
      assert.equal((await account.request('/api/auth/register', 'POST', { email: 'unicode@example.com', password: `${password}a` })).status, 400);
      assert.equal((await account.request('/api/auth/register', 'POST', { email: 'unicode@example.com', password })).status, 201);
      await account.request('/api/auth/logout', 'POST');
      await account.request('/api/auth');
      // Use a fresh app instance because the preceding rate-limit test deliberately exhausted its IP bucket.
      await stop();
      await start();
      assert.equal((await account.request('/api/auth/login', 'POST', { email: ' UNICODE@EXAMPLE.COM ', password })).status, 200);
      assert.equal((await account.request('/api/menu')).data.dishes.length, 0);
    });
  } finally {
    await stop();
    await fs.rm(directory, { recursive: true, force: true });
  }
});

test('Malformed stored JSON is preserved rather than replaced', async () => {
  const directory = await fs.mkdtemp(path.join(__dirname, '.runtime-corrupt-'));
  try {
    await fs.writeFile(path.join(directory, 'database.json'), 'broken-json');
    await assert.rejects(createStore(directory), /Original file preserved/);
    assert.equal(await fs.readFile(path.join(directory, 'database.json'), 'utf8'), 'broken-json');
  } finally { await fs.rm(directory, { recursive: true, force: true }); }
});

test('Production requires a secret and issues secure cookies behind HTTPS proxy', async () => {
  const directory = await fs.mkdtemp(path.join(__dirname, '.runtime-production-'));
  const oldEnvironment = process.env.NODE_ENV;
  const oldSecret = process.env.SESSION_SECRET;
  let app;
  let server;
  try {
    process.env.NODE_ENV = 'production';
    delete process.env.SESSION_SECRET;
    await assert.rejects(createApp({ dataDirectory: directory }), /Set SESSION_SECRET/);
    process.env.SESSION_SECRET = 'production-test-fixture-secret-at-least-32-characters';
    app = await createApp({ dataDirectory: directory });
    server = app.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const response = await fetch(`http://127.0.0.1:${server.address().port}/api/auth`, { headers: { 'X-Forwarded-Proto': 'https' } });
    assert.equal(response.status, 200);
    assert.ok(response.headers.get('set-cookie').includes('Secure'));
    assert.ok(response.headers.get('set-cookie').includes('HttpOnly'));
    assert.ok(response.headers.get('strict-transport-security'));
  } finally {
    if (server) await new Promise(resolve => server.close(resolve));
    if (app) clearInterval(app.locals.sessionStore.options.reapIntervalObject);
    if (oldEnvironment === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = oldEnvironment;
    if (oldSecret === undefined) delete process.env.SESSION_SECRET;
    else process.env.SESSION_SECRET = oldSecret;
    await fs.rm(directory, { recursive: true, force: true });
  }
});
