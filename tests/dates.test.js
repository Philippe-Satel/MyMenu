'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');

test('Local calendar, next-meal, cooking-start, and filtering boundaries', async () => {
  const { dateKey, dateFromKey, addDays, weekStart, readableDate, cookingStart, nextMeal, matchesTime } = await import('../public/js/dates.js');
  assert.equal(dateKey(dateFromKey('2026-12-31')), '2026-12-31');
  assert.equal(dateKey(addDays(dateFromKey('2026-12-31'), 1)), '2027-01-01');
  assert.equal(dateKey(weekStart(dateFromKey('2026-12-06'))), '2026-11-30');
  const dish = { id: 'dish', prepMinutes: 30 };
  const plan = { date: '2026-12-08', eatingTime: '00:10', dishId: 'dish', slot: 'dinner' };
  assert.ok(cookingStart(plan, dish).endsWith(readableDate('2026-12-07')));
  assert.equal(cookingStart({ ...plan, eatingTime: '' }, dish), '');
  assert.equal(cookingStart(plan, { ...dish, prepMinutes: null }), '');
  const now = new Date(2026, 11, 8, 13, 0);
  assert.equal(nextMeal([plan], [dish], now), null);
  const untimed = { ...plan, eatingTime: '' };
  assert.equal(nextMeal([untimed], [dish], now), untimed);
  const future = { ...plan, date: '2026-12-09' };
  assert.equal(nextMeal([future, plan], [dish], now), future);
  assert.equal(nextMeal([future], [], now), null);
  assert.equal(matchesTime(null, 'all'), true);
  assert.equal(matchesTime(null, 'unknown'), true);
  assert.equal(matchesTime(null, 'under30'), false);
  assert.equal(matchesTime(29, 'under30'), true);
  assert.equal(matchesTime(30, 'under30'), false);
  assert.equal(matchesTime(30, '30to60'), true);
  assert.equal(matchesTime(60, '30to60'), true);
  assert.equal(matchesTime(61, 'over60'), true);
});
