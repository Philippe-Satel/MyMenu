'use strict';

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function text(value, label, maximum, required = false) {
  if (value === undefined || value === null) value = '';
  if (typeof value !== 'string') throw new HttpError(400, `${label} must be text.`);
  const result = value.trim();
  if (required && !result) throw new HttpError(400, `${label} is required.`);
  if (result.length > maximum) throw new HttpError(400, `${label} must be ${maximum} characters or fewer.`);
  return result;
}

function objectBody(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new HttpError(400, 'Send a valid form or JSON object.');
  }
  return body;
}

function credentials(body) {
  objectBody(body);
  const email = text(body.email, 'Email', 254, true).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new HttpError(400, 'Enter a valid email address.');
  if (typeof body.password !== 'string' || body.password.length < 10 || Buffer.byteLength(body.password, 'utf8') > 72) {
    throw new HttpError(400, 'Use a password of at least 10 characters and at most 72 UTF-8 bytes.');
  }
  return { email, password: body.password };
}

function dishFields(body) {
  objectBody(body);
  let prepMinutes = null;
  if (body.prepMinutes !== undefined && body.prepMinutes !== '' && body.prepMinutes !== null) {
    if (!['string', 'number'].includes(typeof body.prepMinutes)) throw new HttpError(400, 'Enter a valid preparation time.');
    prepMinutes = Number(body.prepMinutes);
    if (!Number.isInteger(prepMinutes) || prepMinutes < 1 || prepMinutes > 1440) {
      throw new HttpError(400, 'Preparation time must be a whole number from 1 to 1440 minutes.');
    }
  }
  return {
    name: text(body.name, 'Dish name', 80, true),
    description: text(body.description, 'Description', 240),
    prepMinutes,
    ingredients: text(body.ingredients, 'Ingredients', 5000),
    instructions: text(body.instructions, 'Cooking instructions', 10000)
  };
}

function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  if (year < 2000 || year > 2100) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function planFields(body) {
  objectBody(body);
  if (!validDate(body.date)) throw new HttpError(400, 'Choose a valid date between 2000 and 2100.');
  if (!['breakfast', 'lunch', 'dinner'].includes(body.slot)) throw new HttpError(400, 'Choose breakfast, lunch, or dinner.');
  const eatingTime = text(body.eatingTime, 'Eating time', 5);
  if (eatingTime && !/^([01]\d|2[0-3]):[0-5]\d$/.test(eatingTime)) throw new HttpError(400, 'Choose a valid eating time.');
  return { date: body.date, slot: body.slot, dishId: text(body.dishId, 'Dish', 80, true), eatingTime };
}

module.exports = { HttpError, text, objectBody, credentials, dishFields, validDate, planFields };
