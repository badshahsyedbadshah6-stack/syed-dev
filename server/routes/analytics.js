const express = require('express');
const {
  trackEvent,
  getProjectAnalytics,
  getUserAnalytics,
  getRealTimeAnalytics
} = require('../controllers/analyticsController');
const { protect, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// Public tracking endpoint (no auth required for tracking)
router.post('/track', optionalAuth, trackEvent);

// Protected analytics endpoints
router.use(protect);

// Get project analytics
router.get('/project/:projectId', getProjectAnalytics);

// Get real-time project analytics
router.get('/project/:projectId/realtime', getRealTimeAnalytics);

// Get user analytics overview
router.get('/user', getUserAnalytics);

module.exports = router;
