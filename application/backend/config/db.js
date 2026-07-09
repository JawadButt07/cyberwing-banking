const { Pool } = require('pg');
require('dotenv').config();

// Single shared connection pool for the whole app (no ORM, raw SQL via pg)
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'cyberwing_banking',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  max: 10,
  idleTimeoutMillis: 30000,
});

pool.on('connect', () => {
  console.log('PostgreSQL pool: new client connected');
});

pool.on('error', (err) => {
  console.error('Unexpected PostgreSQL pool error:', err);
  process.exit(-1);
});

// Simple helper so controllers/models don't need to import pool directly
const query = (text, params) => pool.query(text, params);

module.exports = { pool, query };
