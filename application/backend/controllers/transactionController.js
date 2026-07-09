const { validationResult } = require('express-validator');
const userModel = require('../models/userModel');
const transactionModel = require('../models/transactionModel');

// @route   POST /api/transactions/transfer
// @access  Private
const transfer = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const senderId = req.user.id;
    const { receiverEmail, amount } = req.body;
    const numericAmount = parseFloat(amount);

    if (numericAmount <= 0) {
      return res.status(400).json({ success: false, message: 'Amount must be greater than zero' });
    }

    const receiver = await userModel.findUserByEmail(receiverEmail);
    if (!receiver) {
      return res.status(404).json({ success: false, message: 'Receiver not found' });
    }

    if (receiver.id === senderId) {
      return res.status(400).json({ success: false, message: 'Cannot transfer money to yourself' });
    }

    const { transaction, newSenderBalance } = await transactionModel.transferMoney({
      senderId,
      receiverId: receiver.id,
      amount: numericAmount,
    });

    return res.status(201).json({
      success: true,
      message: 'Transfer successful',
      transaction,
      balance: newSenderBalance,
    });
  } catch (err) {
    if (err.message === 'INSUFFICIENT_FUNDS') {
      return res.status(400).json({ success: false, message: 'Insufficient balance' });
    }
    if (err.message === 'SENDER_NOT_FOUND' || err.message === 'RECEIVER_NOT_FOUND') {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    next(err);
  }
};

// @route   GET /api/transactions
// @access  Private
const getTransactions = async (req, res, next) => {
  try {
    const transactions = await transactionModel.getTransactionsForUser(req.user.id);
    return res.status(200).json({ success: true, transactions });
  } catch (err) {
    next(err);
  }
};

module.exports = { transfer, getTransactions };
