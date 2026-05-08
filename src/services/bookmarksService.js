const pool = require('../utils/db');
const { v4: uuidv4 } = require('uuid');
const createError = require('../utils/createError');

const createBookmark = async (jobId, userId) => {
  const jobCheck = await pool.query(`SELECT id FROM jobs WHERE id = $1`, [jobId]);
  if (!jobCheck.rows.length) throw createError(404, 'Job not found');

  const id = `bookmark-${uuidv4()}`;
  const result = await pool.query(
    `INSERT INTO bookmarks (id, user_id, job_id) VALUES ($1, $2, $3) RETURNING *`,
    [id, userId, jobId]
  );
  return result.rows[0];
};

const getBookmarkById = async (id, jobId) => {
  const result = await pool.query(
    `SELECT b.*, j.title AS job_title FROM bookmarks b
     LEFT JOIN jobs j ON b.job_id = j.id
     WHERE b.id = $1 AND b.job_id = $2`,
    [id, jobId]
  );
  if (!result.rows.length) throw createError(404, 'Bookmark not found');
  return result.rows[0];
};

const deleteBookmarkByUserAndJob = async (jobId, userId) => {
  const result = await pool.query(
    `DELETE FROM bookmarks WHERE job_id = $1 AND user_id = $2 RETURNING id`,
    [jobId, userId]
  );
  if (!result.rows.length) throw createError(404, 'Bookmark not found');
};

const getAllBookmarksForUser = async (userId) => {
  const result = await pool.query(
    `SELECT b.*, j.title AS job_title, j.location, j.job_type, c.name AS company_name
     FROM bookmarks b
     LEFT JOIN jobs j ON b.job_id = j.id
     LEFT JOIN companies c ON j.company_id = c.id
     WHERE b.user_id = $1
     ORDER BY b.created_at DESC`,
    [userId]
  );
  return result.rows;
};

module.exports = { createBookmark, getBookmarkById, deleteBookmarkByUserAndJob, getAllBookmarksForUser };
