const express = require('express');
const { 
  generateWebsite, 
  getProjectStatus, 
  getUserProjects, 
  deleteProject,
  validateFigmaUrl
} = require('../controllers/quantumGeneratorController');
const { protect, checkCredits } = require('../middleware/auth');

const router = express.Router();

// All routes are protected
router.use(protect);

// Validate Figma URL
router.post('/validate-figma', validateFigmaUrl);

// Generate website from Figma
router.post('/generate', checkCredits(1), generateWebsite);

// Get project status
router.get('/project/:projectId', getProjectStatus);

// Get user projects
router.get('/projects', getUserProjects);

// Delete project
router.delete('/project/:projectId', deleteProject);

module.exports = router;
