const express = require('express');
const router = express.Router();
const { getProfile, getBalance } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.get('/profile', protect, getProfile);
router.get('/balance', protect, getBalance);

module.exports = router;
