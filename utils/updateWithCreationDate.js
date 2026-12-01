/**
 * Persists an update that may change the user-chosen date.
 *
 * The client sends that date as `creationDate`. Create stores it on `createdAt`.
 * `createdAt` comes from `timestamps` and is immutable, so `findByIdAndUpdate`
 * drops both `creationDate` (unknown path) and `createdAt` without an error.
 * On this Mongoose version the `overwriteImmutable` query option never reaches
 * that check. Setting the path on the document and saving is what actually writes it.
 */
async function updateWithCreationDate(Model, id, body) {
  const doc = await Model.findById(id);
  if (!doc) {
    return null;
  }

  const payload = body ?? {};
  const { creationDate, createdAt, ...fields } = payload;
  doc.set(fields);

  const date =
    creationDate != null && creationDate !== '' ? creationDate : createdAt;
  if (date != null && date !== '') {
    doc.$set('createdAt', date, undefined, { overwriteImmutable: true });
  }

  await doc.save();
  return doc;
}

module.exports = updateWithCreationDate;
