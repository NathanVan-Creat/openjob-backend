const pool = require('../utils/db');
const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');
const createError = require('../utils/createError');

const registerUser = async ({ name, email, password, role }) => {
  const id = `user-${uuidv4()}`;
  const hashedPassword = await bcrypt.hash(password, 10);
  const result = await pool.query(
    `INSERT INTO users (id, username, password, fullname, email, role)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id, fullname, email, role`,
    [id, name, hashedPassword, name, email, role || 'user']
  );
  return result.rows[0];
};

const getUserById = async (id) => {
  const result = await pool.query(
    `SELECT id, fullname, email, role, created_at FROM users WHERE id = $1`,
    [id]
  );
  if (!result.rows.length) throw createError(404, 'User not found');
  return result.rows[0];
};

const getUserByEmail = async (email) => {
  const result = await pool.query(`SELECT * FROM users WHERE email = $1`, [email]);
  if (!result.rows.length) throw createError(401, 'Invalid email or password');
  return result.rows[0];
};

const getUserByUsername = async (username) => {
  const result = await pool.query(`SELECT * FROM users WHERE username = $1`, [username]);
  if (!result.rows.length) throw createError(401, 'Invalid username or password');
  return result.rows[0];
};

module.exports = { registerUser, getUserById, getUserByEmail, getUserByUsername };