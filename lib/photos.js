'use strict';

const multer = require('multer');
const sharp = require('sharp');
const fs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const { HttpError } = require('./validation');

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024, files: 1, fields: 8, fieldSize: 20000, parts: 9 } });

async function savePhoto(file, directory) {
  if (!file) return null;
  let buffer;
  try {
    const image = sharp(file.buffer, { limitInputPixels: 25000000, failOn: 'warning' });
    const metadata = await image.metadata();
    if (!['jpeg', 'png', 'webp'].includes(metadata.format) || (metadata.pages && metadata.pages > 1)) {
      throw new Error('Unsupported image');
    }
    // Decode and re-encode the actual image, remove metadata, and bound its dimensions.
    buffer = await image.rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).webp({ quality: 85 }).toBuffer();
  } catch {
    throw new HttpError(400, 'Choose a valid, non-animated JPG, PNG, or WebP image up to 5 MB and 25 megapixels.');
  }
  const filename = `${randomUUID()}.webp`;
  await fs.writeFile(path.join(directory, filename), buffer, { flag: 'wx', mode: 0o600 });
  return filename;
}

async function removePhoto(filename, directory) {
  if (!filename) return;
  await fs.unlink(path.join(directory, filename)).catch(error => {
    if (error.code !== 'ENOENT') console.error('Could not remove an unused photo:', error.message);
  });
}

function publicDish(dish) {
  const { photo, ownerId, ...fields } = dish;
  return { ...fields, photoUrl: photo ? `/api/dishes/${dish.id}/photo?v=${dish.updatedAt}` : '' };
}

module.exports = { upload, savePhoto, removePhoto, publicDish };
