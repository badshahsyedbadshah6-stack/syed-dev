const express = require('express');
const { register, login, getCurrentUser, updatePreferences, updateApiKeys } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes
router.get('/me', protect, getCurrentUser);
router.put('/preferences', protect, updatePreferences);
router.put('/api-keys', protect, updateApiKeys);

module.exports = router;
