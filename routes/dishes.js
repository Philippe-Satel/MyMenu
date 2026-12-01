'use strict';

const express = require('express');
const { randomUUID } = require('node:crypto');
const { dishFields, HttpError } = require('../lib/validation');
const { upload, savePhoto, removePhoto, publicDish } = require('../lib/photos');

module.exports = function dishRoutes(store, uploads) {
  const router = express.Router();
  function ownedDish(request) {
    const dish = store.read().dishes.find(item => item.id === request.params.id && item.ownerId === request.session.userId);
    if (!dish) throw new HttpError(404, 'Dish not found.');
    return dish;
  }
  function checkOwner(request, response, next) {
    ownedDish(request);
    next();
  }

  router.get('/:id/photo', (request, response, next) => {
    const dish = ownedDish(request);
    if (!dish.photo) throw new HttpError(404, 'Photo not found.');
    response.sendFile(dish.photo, { root: uploads }, error => {
      if (error) next(error.code === 'ENOENT' || error.status === 404 ? new HttpError(404, 'Photo unavailable. Please upload it again.') : error);
    });
  });

  router.get('/:id', (request, response) => response.json({ dish: publicDish(ownedDish(request)) }));

  router.post('/', upload.single('photo'), async (request, response) => {
    const fields = dishFields(request.body);
    const photo = await savePhoto(request.file, uploads);
    const dish = { id: randomUUID(), ownerId: request.session.userId, ...fields, photo, updatedAt: new Date().toISOString() };
    try {
      await store.update(data => data.dishes.push(dish));
    } catch (error) {
      await removePhoto(photo, uploads);
      throw error;
    }
    response.status(201).json({ dish: publicDish(dish) });
  });

  router.put('/:id', checkOwner, upload.single('photo'), async (request, response) => {
    const fields = dishFields(request.body);
    const remove = request.body.removePhoto;
    if (remove !== undefined && ![true, false, 'true', 'false'].includes(remove)) throw new HttpError(400, 'Invalid photo removal choice.');
    const removeExisting = remove === true || remove === 'true';
    if (request.file && removeExisting) throw new HttpError(400, 'Choose a replacement photo or remove the old photo.');
    const photo = await savePhoto(request.file, uploads);
    let result;
    try {
      result = await store.update(data => {
        const dish = data.dishes.find(item => item.id === request.params.id && item.ownerId === request.session.userId);
        if (!dish) throw new HttpError(404, 'Dish not found.');
        const oldPhoto = dish.photo;
        Object.assign(dish, fields, { photo: photo || (removeExisting ? null : oldPhoto), updatedAt: new Date().toISOString() });
        return { dish: structuredClone(dish), unusedPhoto: photo || removeExisting ? oldPhoto : null };
      });
    } catch (error) {
      await removePhoto(photo, uploads);
      throw error;
    }
    await removePhoto(result.unusedPhoto, uploads);
    response.json({ dish: publicDish(result.dish) });
  });

  router.delete('/:id', async (request, response) => {
    const result = await store.update(data => {
      const dish = data.dishes.find(item => item.id === request.params.id && item.ownerId === request.session.userId);
      if (!dish) throw new HttpError(404, 'Dish not found.');
      const removedPlans = data.plans.filter(item => item.dishId === dish.id).length;
      data.dishes = data.dishes.filter(item => item.id !== dish.id);
      data.plans = data.plans.filter(item => item.dishId !== dish.id);
      return { photo: dish.photo, removedPlans };
    });
    await removePhoto(result.photo, uploads);
    response.json({ message: 'Dish deleted.', removedPlans: result.removedPlans });
  });
  return router;
};
