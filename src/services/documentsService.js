const pool = require('../utils/db');
const { v4: uuidv4 } = require('uuid');
const createError = require('../utils/createError');
const fs = require('fs');

const uploadDocument = async (file, userId) => {
  const id = `doc-${uuidv4()}`;
  const result = await pool.query(
    `INSERT INTO documents (id, user_id, filename, original_name, mimetype, size, path)
     VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
    [id, userId, file.filename, file.originalname, file.mimetype, file.size, file.path]
  );
  return result.rows[0];
};

const getAllDocuments = async () => {
  const result = await pool.query(
    `SELECT d.*, u.username, u.fullname FROM documents d
     LEFT JOIN users u ON d.user_id = u.id
     ORDER BY d.created_at DESC`
  );
  return result.rows;
};

const getDocumentById = async (id) => {
  const result = await pool.query(
    `SELECT d.*, u.username, u.fullname FROM documents d
     LEFT JOIN users u ON d.user_id = u.id
     WHERE d.id = $1`,
    [id]
  );
  if (!result.rows.length) throw createError(404, 'Document not found');
  return result.rows[0];
};

const deleteDocument = async (id, userId) => {
  const doc = await getDocumentById(id);
  if (doc.user_id !== userId) throw createError(403, 'Forbidden: not the document owner');

  try { fs.unlinkSync(doc.path); } catch {}

  await pool.query(`DELETE FROM documents WHERE id = $1`, [id]);
};

module.exports = { uploadDocument, getAllDocuments, getDocumentById, deleteDocument };
