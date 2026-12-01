'use strict';

const express = require('express');
const { randomUUID } = require('node:crypto');
const { planFields, HttpError } = require('../lib/validation');

module.exports = function planRoutes(store) {
  const router = express.Router();
  // PUT replaces the one assignment for this owner's date and slot, or creates it.
  async function savePlan(request, response) {
    const fields = planFields(request.body);
    const plan = await store.update(data => {
      let saved;
      if (request.params.id) {
        saved = data.plans.find(item => item.id === request.params.id && item.ownerId === request.session.userId);
        if (!saved) throw new HttpError(404, 'Planned meal not found.');
        data.plans = data.plans.filter(item => item.id === saved.id || item.ownerId !== saved.ownerId || item.date !== fields.date || item.slot !== fields.slot);
      } else {
        saved = data.plans.find(item => item.ownerId === request.session.userId && item.date === fields.date && item.slot === fields.slot);
      }
      if (!data.dishes.some(item => item.id === fields.dishId && item.ownerId === request.session.userId)) {
        throw new HttpError(400, 'Choose a dish from your own menu.');
      }
      if (saved) Object.assign(saved, fields);
      else {
        saved = { id: randomUUID(), ownerId: request.session.userId, ...fields };
        data.plans.push(saved);
      }
      return structuredClone(saved);
    });
    response.json({ plan });
  }
  router.put('/', savePlan);
  router.put('/:id', savePlan);

  router.delete('/:id', async (request, response) => {
    await store.update(data => {
      const plan = data.plans.find(item => item.id === request.params.id && item.ownerId === request.session.userId);
      if (!plan) throw new HttpError(404, 'Planned meal not found.');
      data.plans = data.plans.filter(item => item.id !== plan.id);
    });
    response.json({ message: 'Meal removed.' });
  });
  return router;
};
