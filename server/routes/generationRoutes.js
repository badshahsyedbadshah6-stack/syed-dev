const express = require('express');
const router = express.Router();
const generationController = require('../controllers/generationController');

// POST routes
router.post('/start', generationController.startGeneration);
router.post('/generate', generationController.generateWebsite);
router.post('/bulk-generate', generationController.bulkGenerateWebsites);

// GET routes
router.get('/status/:jobId', generationController.getGenerationStatus);
router.get('/download/:projectId/:language', generationController.downloadWebsite);

module.exports = router;
