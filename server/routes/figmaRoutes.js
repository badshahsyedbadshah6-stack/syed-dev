const express = require('express');
const router = express.Router();
const figmaController = require('../controllers/figmaController');

// POST routes
router.post('/file', figmaController.getFigmaFile);

// GET routes
router.get('/components/:fileKey', figmaController.getFigmaComponents);
router.get('/styles/:fileKey', figmaController.getFigmaStyles);
router.get('/parse/:fileKey', figmaController.parseFigmaDesign);

module.exports = router;
