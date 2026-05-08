const pool = require('../utils/db');
const { v4: uuidv4 } = require('uuid');
const createError = require('../utils/createError');

const applyForJob = async ({ job_id, cover_letter }, userId) => {
  const jobCheck = await pool.query(`SELECT id FROM jobs WHERE id = $1`, [job_id]);
  if (!jobCheck.rows.length) throw createError(404, 'Job not found');

  const id = `application-${uuidv4()}`;
  const result = await pool.query(
    `INSERT INTO applications (id, user_id, job_id, cover_letter)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [id, userId, job_id, cover_letter]
  );
  return result.rows[0];
};

const getAllApplications = async () => {
  const result = await pool.query(
    `SELECT a.*, u.username, u.fullname, u.email, j.title AS job_title, c.name AS company_name
     FROM applications a
     LEFT JOIN users u ON a.user_id = u.id
     LEFT JOIN jobs j ON a.job_id = j.id
     LEFT JOIN companies c ON j.company_id = c.id
     ORDER BY a.created_at DESC`
  );
  return result.rows;
};

const getApplicationById = async (id) => {
  const result = await pool.query(
    `SELECT a.*, u.username, u.fullname, u.email, j.title AS job_title, c.name AS company_name
     FROM applications a
     LEFT JOIN users u ON a.user_id = u.id
     LEFT JOIN jobs j ON a.job_id = j.id
     LEFT JOIN companies c ON j.company_id = c.id
     WHERE a.id = $1`,
    [id]
  );
  if (!result.rows.length) throw createError(404, 'Application not found');
  return result.rows[0];
};

const getApplicationsByUser = async (userId) => {
  const result = await pool.query(
    `SELECT a.*, j.title AS job_title, c.name AS company_name
     FROM applications a
     LEFT JOIN jobs j ON a.job_id = j.id
     LEFT JOIN companies c ON j.company_id = c.id
     WHERE a.user_id = $1
     ORDER BY a.created_at DESC`,
    [userId]
  );
  return result.rows;
};

const getApplicationsByJob = async (jobId) => {
  const result = await pool.query(
    `SELECT a.*, u.username, u.fullname, u.email
     FROM applications a
     LEFT JOIN users u ON a.user_id = u.id
     WHERE a.job_id = $1
     ORDER BY a.created_at DESC`,
    [jobId]
  );
  return result.rows;
};

const updateApplicationStatus = async (id, { status }, userId) => {
  const app = await getApplicationById(id);

  // check if user owns the company that posted the job
  const jobCheck = await pool.query(
    `SELECT c.owner_id FROM jobs j LEFT JOIN companies c ON j.company_id = c.id WHERE j.id = $1`,
    [app.job_id]
  );
  if (!jobCheck.rows.length || jobCheck.rows[0].owner_id !== userId) {
    throw createError(403, 'Forbidden: only the company owner can update application status');
  }

  const result = await pool.query(
    `UPDATE applications SET status=$1, updated_at=NOW() WHERE id=$2 RETURNING *`,
    [status, id]
  );
  return result.rows[0];
};

const deleteApplication = async (id, userId) => {
  const app = await getApplicationById(id);
  if (app.user_id !== userId) throw createError(403, 'Forbidden: not the application owner');
  await pool.query(`DELETE FROM applications WHERE id = $1`, [id]);
};

module.exports = {
  applyForJob, getAllApplications, getApplicationById,
  getApplicationsByUser, getApplicationsByJob, updateApplicationStatus, deleteApplication
};
