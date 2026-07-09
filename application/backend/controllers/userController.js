const userModel = require('../models/userModel');
const transactionModel = require('../models/transactionModel');

// @route   GET /api/users/profile
// @access  Private
const getProfile = async (req, res, next) => {
  try {
    const user = await userModel.findUserById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const totalTransactions = await transactionModel.countTransactionsForUser(req.user.id);

    return res.status(200).json({
      success: true,
      user: {
        ...user,
        totalTransactions,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @route   GET /api/users/balance
// @access  Private
const getBalance = async (req, res, next) => {
  try {
    const result = await userModel.getBalance(req.user.id);
    if (!result) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    return res.status(200).json({ success: true, balance: result.balance });
  } catch (err) {
    next(err);
  }
};

module.exports = { getProfile, getBalance };
