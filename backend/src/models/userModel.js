const db = require('../utils/db');

const findUserByEmail = async (email) => {
  const result = await db.query('SELECT id, name, email, password_hash, role FROM users WHERE email = $1', [email]);
  return result.rows[0];
};

module.exports = { findUserByEmail };