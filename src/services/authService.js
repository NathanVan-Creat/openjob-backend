const pool = require('../utils/db');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { getUserByEmail } = require('./usersService');
const createError = require('../utils/createError');
require('dotenv').config();

const generateAccessToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.ACCESS_TOKEN_KEY, { expiresIn: '3h' });
};

const generateRefreshToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.REFRESH_TOKEN_KEY);
};

const login = async ({ email, password }) => {
  const user = await getUserByEmail(email);
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw createError(401, 'Invalid email or password');

  const accessToken = generateAccessToken(user.id);
  const refreshToken = generateRefreshToken(user.id);
  await pool.query(`INSERT INTO authentications (token) VALUES ($1)`, [refreshToken]);
  return { accessToken, refreshToken };
};

const refreshAccessToken = async (refreshToken) => {
  let decoded;
  try {
    decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_KEY);
  } catch {
    throw createError(400, 'Invalid refresh token');
  }
  const result = await pool.query(`SELECT token FROM authentications WHERE token = $1`, [refreshToken]);
  if (!result.rows.length) throw createError(400, 'Refresh token not found');
  return { accessToken: generateAccessToken(decoded.id) };
};

const logout = async (refreshToken) => {
  const result = await pool.query(`DELETE FROM authentications WHERE token = $1 RETURNING token`, [refreshToken]);
  if (!result.rows.length) throw createError(400, 'Refresh token not found');
};

module.exports = { login, refreshAccessToken, logout };