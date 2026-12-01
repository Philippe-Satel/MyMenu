'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const { dishFields, planFields } = require('./validation');

function validateDatabase(data) {
  if (data.schemaVersion !== 1 || !Array.isArray(data.users) || !Array.isArray(data.dishes) || !Array.isArray(data.plans)) {
    throw new Error('The database has an unsupported structure.');
  }
  const ids = new Set();
  const emails = new Set();
  for (const record of [...data.users, ...data.dishes, ...data.plans]) {
    if (typeof record.id !== 'string' || !/^[a-f0-9-]{36}$/.test(record.id) || ids.has(record.id)) throw new Error('Invalid or duplicate record ID.');
    ids.add(record.id);
  }
  for (const user of data.users) {
    if (typeof user.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email) || emails.has(user.email)) throw new Error('Invalid account record.');
    if (typeof user.passwordHash !== 'string' || !/^\$2[aby]\$\d\d\$[./A-Za-z0-9]{53}$/.test(user.passwordHash)) throw new Error('Invalid password hash.');
    emails.add(user.email);
  }
  const owners = new Set(data.users.map(user => user.id));
  for (const dish of data.dishes) {
    dishFields(dish);
    if (!owners.has(dish.ownerId) || (dish.photo && !/^[a-f0-9-]{36}\.webp$/.test(dish.photo))) throw new Error('Invalid dish ownership or photo.');
  }
  const slots = new Set();
  for (const plan of data.plans) {
    planFields(plan);
    const dish = data.dishes.find(item => item.id === plan.dishId && item.ownerId === plan.ownerId);
    const slotKey = `${plan.ownerId}/${plan.date}/${plan.slot}`;
    if (!dish || slots.has(slotKey)) throw new Error('Invalid or duplicate planned meal.');
    slots.add(slotKey);
  }
}

async function createStore(directory) {
  await fs.mkdir(directory, { recursive: true, mode: 0o700 });
  const filename = path.join(directory, 'database.json');
  let data;
  try {
    data = JSON.parse(await fs.readFile(filename, 'utf8'));
    validateDatabase(data);
  } catch (error) {
    if (error.code !== 'ENOENT') throw new Error(`Cannot read database. Original file preserved: ${error.message}`);
    data = { schemaVersion: 1, users: [], dishes: [], plans: [] };
    await fs.writeFile(filename, JSON.stringify(data, null, 2), { flag: 'wx', mode: 0o600 });
  }

  let pending = Promise.resolve();
  return {
    read() {
      return structuredClone(data);
    },
    // One process writes one whole snapshot at a time. Rename keeps partial JSON invisible.
    update(change) {
      const operation = pending.then(async () => {
        const next = structuredClone(data);
        const result = change(next);
        validateDatabase(next);
        const temporary = path.join(directory, `${randomUUID()}.tmp`);
        try {
          await fs.writeFile(temporary, JSON.stringify(next, null, 2), { flag: 'wx', mode: 0o600 });
          await fs.rename(temporary, filename);
          data = next;
        } finally {
          await fs.rm(temporary, { force: true }).catch(() => {});
        }
        return result;
      });
      pending = operation.catch(() => {});
      return operation;
    }
  };
}

module.exports = { createStore };
