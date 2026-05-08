const pool = require('../utils/db');
const { v4: uuidv4 } = require('uuid');
const createError = require('../utils/createError');

const getAllJobs = async ({ title, 'company-name': companyName } = {}) => {
  let query = `
    SELECT j.*, c.name AS company_name, c.industry, cat.name AS category_name
    FROM jobs j
    LEFT JOIN companies c ON j.company_id = c.id
    LEFT JOIN categories cat ON j.category_id = cat.id
    WHERE 1=1
  `;
  const params = [];

  if (title) {
    params.push(`%${title}%`);
    query += ` AND j.title ILIKE $${params.length}`;
  }

  if (companyName) {
    params.push(`%${companyName}%`);
    query += ` AND c.name ILIKE $${params.length}`;
  }

  query += ` ORDER BY j.created_at DESC`;
  const result = await pool.query(query, params);
  return result.rows;
};

const getJobById = async (id) => {
  const result = await pool.query(
    `SELECT j.*, c.name AS company_name, c.address AS company_address,
            c.website AS company_website, c.industry,
            cat.name AS category_name
     FROM jobs j
     LEFT JOIN companies c ON j.company_id = c.id
     LEFT JOIN categories cat ON j.category_id = cat.id
     WHERE j.id = $1`,
    [id]
  );
  if (!result.rows.length) throw createError(404, 'Job not found');
  return result.rows[0];
};

const getJobsByCompany = async (companyId) => {
  const result = await pool.query(
    `SELECT j.*, c.name AS company_name, cat.name AS category_name
     FROM jobs j
     LEFT JOIN companies c ON j.company_id = c.id
     LEFT JOIN categories cat ON j.category_id = cat.id
     WHERE j.company_id = $1
     ORDER BY j.created_at DESC`,
    [companyId]
  );
  return result.rows;
};

const getJobsByCategory = async (categoryId) => {
  const result = await pool.query(
    `SELECT j.*, c.name AS company_name, cat.name AS category_name
     FROM jobs j
     LEFT JOIN companies c ON j.company_id = c.id
     LEFT JOIN categories cat ON j.category_id = cat.id
     WHERE j.category_id = $1
     ORDER BY j.created_at DESC`,
    [categoryId]
  );
  return result.rows;
};

const createJob = async (payload, userId) => {
  const { title, description, requirements, salary_min, salary_max, location, job_type, status, company_id, category_id } = payload;

  const companyCheck = await pool.query(`SELECT owner_id FROM companies WHERE id = $1`, [company_id]);
  if (!companyCheck.rows.length) throw createError(404, 'Company not found');
  if (companyCheck.rows[0].owner_id !== userId) throw createError(403, 'Forbidden: not the company owner');

  const id = `job-${uuidv4()}`;
  const result = await pool.query(
    `INSERT INTO jobs (id, title, description, requirements, salary_min, salary_max, location, job_type, status, company_id, category_id)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING *`,
    [id, title, description, requirements, salary_min, salary_max, location, job_type, status || 'open', company_id, category_id]
  );
  return result.rows[0];
};

const updateJob = async (id, payload, userId) => {
  const job = await getJobById(id);
  const companyCheck = await pool.query(`SELECT owner_id FROM companies WHERE id = $1`, [job.company_id]);
  if (companyCheck.rows[0].owner_id !== userId) throw createError(403, 'Forbidden: not the company owner');

  const title = payload.title ?? job.title;
  const description = payload.description ?? job.description;
  const requirements = payload.requirements ?? job.requirements;
  const salary_min = payload.salary_min ?? job.salary_min;
  const salary_max = payload.salary_max ?? job.salary_max;
  const location = payload.location ?? job.location;
  const job_type = payload.job_type ?? job.job_type;
  const status = payload.status ?? job.status;
  const company_id = payload.company_id ?? job.company_id;
  const category_id = payload.category_id ?? job.category_id;

  const result = await pool.query(
    `UPDATE jobs SET title=$1, description=$2, requirements=$3, salary_min=$4, salary_max=$5,
     location=$6, job_type=$7, status=$8, company_id=$9, category_id=$10, updated_at=NOW()
     WHERE id=$11 RETURNING *`,
    [title, description, requirements, salary_min, salary_max, location, job_type, status, company_id, category_id, id]
  );
  return result.rows[0];
};

const deleteJob = async (id, userId) => {
  const job = await getJobById(id);
  const companyCheck = await pool.query(`SELECT owner_id FROM companies WHERE id = $1`, [job.company_id]);
  if (companyCheck.rows[0].owner_id !== userId) throw createError(403, 'Forbidden: not the company owner');

  await pool.query(`DELETE FROM jobs WHERE id = $1`, [id]);
};

module.exports = { getAllJobs, getJobById, getJobsByCompany, getJobsByCategory, createJob, updateJob, deleteJob };
