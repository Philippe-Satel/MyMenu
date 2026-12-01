'use strict';

const path = require('node:path');
const { randomUUID } = require('node:crypto');
const bcrypt = require('bcryptjs');
const { createStore } = require('../lib/store');

async function seed() {
  if (process.env.NODE_ENV === 'production') throw new Error('Demo seeding is available only in local development.');
  const store = await createStore(path.resolve(process.env.DATA_DIR || path.join(__dirname, '..', 'data')));
  const email = 'demo@mymenu.test';
  if (store.read().users.some(user => user.email === email)) {
    console.log('The demo account already exists. Existing data was preserved.');
    return;
  }
  const user = { id: randomUUID(), email, passwordHash: await bcrypt.hash('Demo-menu-2026!', 12), createdAt: new Date().toISOString() };
  const examples = [
    ['Garlic tomato pasta', 'Bright tomatoes, garlic, and a little parmesan.', 25, 'Pasta\nTomatoes\nGarlic\nOlive oil\nParmesan', 'Boil the pasta. Cook the garlic and tomatoes in olive oil. Toss together and add parmesan.'],
    ['Egg fried rice', 'A quick favourite for leftover rice.', 18, 'Cooked rice\nEggs\nPeas\nSoy sauce', 'Scramble the eggs. Stir-fry the rice and peas, then stir in the eggs and soy sauce.'],
    ['Chickpea curry', 'Cozy, budget-friendly, and great for leftovers.', 40, '', ''],
    ['Baked potatoes', 'A familiar favourite with time for the oven.', 90, '', ''],
    ['Veggie quesadillas', 'Crisp tortillas with vegetables and cheese.', null, '', ''],
    ['Lemon chicken rice', 'A simple dinner with a fresh lemon finish.', 55, '', '']
  ];
  const dishes = examples.map(([name, description, prepMinutes, ingredients, instructions]) => ({ id: randomUUID(), ownerId: user.id, name, description, prepMinutes, ingredients, instructions, photo: null, updatedAt: new Date().toISOString() }));
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const date = `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, '0')}-${String(tomorrow.getDate()).padStart(2, '0')}`;
  await store.update(data => {
    data.users.push(user);
    data.dishes.push(...dishes);
    data.plans.push({ id: randomUUID(), ownerId: user.id, date, slot: 'dinner', dishId: dishes[0].id, eatingTime: '19:00' });
  });
  console.log('Local demo prepared. Email: demo@mymenu.test | Password: Demo-menu-2026!');
  console.log('Restart the server before using this new data. These credentials are for local sample data only.');
}
seed().catch(error => { console.error(error.message); process.exitCode = 1; });
