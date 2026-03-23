const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');

// GET routes
router.get('/', projectController.getAllProjects);
router.get('/:id', projectController.getProjectById);
router.get('/stats', projectController.getProjectStats);

// POST routes
router.post('/', projectController.createProject);

// PUT routes
router.put('/:id', projectController.updateProject);

// DELETE routes
router.delete('/:id', projectController.deleteProject);

module.exports = router;
