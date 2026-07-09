const { query, pool } = require('../config/db');

// Executes the money transfer as a single DB transaction (BEGIN/COMMIT/ROLLBACK)
// so balance updates and the transaction record are always consistent.
const transferMoney = async ({ senderId, receiverId, amount }) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Lock sender row to prevent race conditions on concurrent transfers
    const senderResult = await client.query(
      'SELECT balance FROM users WHERE id = $1 FOR UPDATE',
      [senderId]
    );

    if (senderResult.rows.length === 0) {
      throw new Error('SENDER_NOT_FOUND');
    }

    const senderBalance = parseFloat(senderResult.rows[0].balance);

    if (senderBalance < amount) {
      throw new Error('INSUFFICIENT_FUNDS');
    }

    const receiverResult = await client.query(
      'SELECT balance FROM users WHERE id = $1 FOR UPDATE',
      [receiverId]
    );

    if (receiverResult.rows.length === 0) {
      throw new Error('RECEIVER_NOT_FOUND');
    }

    const receiverBalance = parseFloat(receiverResult.rows[0].balance);

    const newSenderBalance = senderBalance - amount;
    const newReceiverBalance = receiverBalance + amount;

    await client.query('UPDATE users SET balance = $1 WHERE id = $2', [
      newSenderBalance,
      senderId,
    ]);

    await client.query('UPDATE users SET balance = $1 WHERE id = $2', [
      newReceiverBalance,
      receiverId,
    ]);

    const txResult = await client.query(
      `INSERT INTO transactions (sender_id, receiver_id, amount, transaction_date)
       VALUES ($1, $2, $3, NOW())
       RETURNING id, sender_id, receiver_id, amount, transaction_date`,
      [senderId, receiverId, amount]
    );

    await client.query('COMMIT');

    return { transaction: txResult.rows[0], newSenderBalance };
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
};

const getTransactionsForUser = async (userId) => {
  const result = await query(
    `SELECT t.id, t.sender_id, t.receiver_id, t.amount, t.transaction_date,
            su.name AS sender_name, su.email AS sender_email,
            ru.name AS receiver_name, ru.email AS receiver_email
     FROM transactions t
     JOIN users su ON su.id = t.sender_id
     JOIN users ru ON ru.id = t.receiver_id
     WHERE t.sender_id = $1 OR t.receiver_id = $1
     ORDER BY t.transaction_date DESC`,
    [userId]
  );
  return result.rows;
};

const countTransactionsForUser = async (userId) => {
  const result = await query(
    `SELECT COUNT(*) AS total FROM transactions
     WHERE sender_id = $1 OR receiver_id = $1`,
    [userId]
  );
  return parseInt(result.rows[0].total, 10);
};

module.exports = {
  transferMoney,
  getTransactionsForUser,
  countTransactionsForUser,
};
