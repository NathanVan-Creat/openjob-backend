const pool = require('../utils/db');
const { v4: uuidv4 } = require('uuid');
const createError = require('../utils/createError');

const getAllCompanies = async () => {
  const result = await pool.query(
    `SELECT c.*, u.username AS owner_username, u.fullname AS owner_fullname
     FROM companies c
     LEFT JOIN users u ON c.owner_id = u.id
     ORDER BY c.created_at DESC`
  );
  return result.rows;
};

const getCompanyById = async (id) => {
  const result = await pool.query(
    `SELECT c.*, u.username AS owner_username, u.fullname AS owner_fullname
     FROM companies c
     LEFT JOIN users u ON c.owner_id = u.id
     WHERE c.id = $1`,
    [id]
  );
  if (!result.rows.length) throw createError(404, 'Company not found');
  return result.rows[0];
};

const createCompany = async ({ name, description, address, location, website, industry }, ownerId) => {
  const id = `company-${uuidv4()}`;
  const result = await pool.query(
    `INSERT INTO companies (id, name, description, address, location, website, industry, owner_id)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING *`,
    [id, name, description, address, location, website, industry, ownerId]
  );
  return result.rows[0];
};

const updateCompany = async (id, { name, description, address, location, website, industry }, userId) => {
  const company = await getCompanyById(id);
  if (company.owner_id !== userId) throw createError(403, 'Forbidden: not the company owner');

  const result = await pool.query(
    `UPDATE companies SET name=$1, description=$2, address=$3, location=$4, website=$5, industry=$6, updated_at=NOW()
     WHERE id=$7 RETURNING *`,
    [name, description, address, location, website, industry, id]
  );
  return result.rows[0];
};

const deleteCompany = async (id, userId) => {
  const company = await getCompanyById(id);
  if (company.owner_id !== userId) throw createError(403, 'Forbidden: not the company owner');

  await pool.query(`DELETE FROM companies WHERE id = $1`, [id]);
};

module.exports = { getAllCompanies, getCompanyById, createCompany, updateCompany, deleteCompany };
