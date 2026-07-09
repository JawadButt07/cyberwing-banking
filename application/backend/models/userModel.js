const { query } = require('../config/db');

// All functions use parameterized queries to prevent SQL injection

const createUser = async ({ name, email, hashedPassword }) => {
  const result = await query(
    `INSERT INTO users (name, email, password, balance, created_at)
     VALUES ($1, $2, $3, $4, NOW())
     RETURNING id, name, email, balance, created_at`,
    [name, email, hashedPassword, 1000.0] // new users start with a demo balance of 1000
  );
  return result.rows[0];
};

const findUserByEmail = async (email) => {
  const result = await query('SELECT * FROM users WHERE email = $1', [email]);
  return result.rows[0];
};

const findUserById = async (id) => {
  const result = await query(
    'SELECT id, name, email, balance, created_at FROM users WHERE id = $1',
    [id]
  );
  return result.rows[0];
};

const findUserBasicById = async (id) => {
  const result = await query('SELECT id, name, email FROM users WHERE id = $1', [id]);
  return result.rows[0];
};

const getBalance = async (id) => {
  const result = await query('SELECT balance FROM users WHERE id = $1', [id]);
  return result.rows[0];
};

const updateBalance = async (id, newBalance, client = null) => {
  const runner = client || { query };
  const result = await runner.query(
    'UPDATE users SET balance = $1 WHERE id = $2 RETURNING id, balance',
    [newBalance, id]
  );
  return result.rows[0];
};

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  findUserBasicById,
  getBalance,
  updateBalance,
};
