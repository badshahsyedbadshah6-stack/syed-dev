const express = require('express');
const {
  createPaymentIntent,
  createSubscription,
  cancelSubscription,
  getSubscriptionStatus,
  purchaseCredits,
  handleWebhook
} = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Webhook endpoint (no auth required)
router.post('/webhook', express.raw({ type: 'application/json' }), handleWebhook);

// Protected routes
router.use(protect);

// Payment operations
router.post('/create-intent', createPaymentIntent);
router.post('/subscribe', createSubscription);
router.post('/cancel-subscription', cancelSubscription);
router.get('/subscription-status', getSubscriptionStatus);
router.post('/purchase-credits', purchaseCredits);

module.exports = router;
