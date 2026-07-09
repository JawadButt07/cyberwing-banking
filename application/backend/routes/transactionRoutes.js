const express = require('express');
const router = express.Router();
const { transfer, getTransactions } = require('../controllers/transactionController');
const { protect } = require('../middleware/authMiddleware');
const { transferRules } = require('../middleware/validateMiddleware');

router.post('/transfer', protect, transferRules, transfer);
router.get('/', protect, getTransactions);

module.exports = router;
