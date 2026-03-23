const Project = require('../models/Project');
const { extractFigmaFileKey, validateLanguages, generateJobId } = require('../utils/helpers');

const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json({ projects });
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
};

const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json({ project });
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({ error: 'Failed to fetch project' });
  }
};

const createProject = async (req, res) => {
  try {
    const { name, figmaUrl, languages } = req.body;

    // Validate input
    if (!name || !figmaUrl || !languages || !Array.isArray(languages)) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Validate languages
    if (!validateLanguages(languages)) {
      return res.status(400).json({ error: 'Invalid languages selected' });
    }

    // Extract Figma file key
    const figmaFileKey = extractFigmaFileKey(figmaUrl);
    if (!figmaFileKey) {
      return res.status(400).json({ error: 'Invalid Figma URL' });
    }

    // Create project
    const project = new Project({
      name,
      figmaUrl,
      figmaFileKey,
      languages
    });

    await project.save();
    res.status(201).json({ project });
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(500).json({ error: 'Failed to create project' });
  }
};

const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const project = await Project.findByIdAndUpdate(id, updates, { new: true });
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    res.json({ project });
  } catch (error) {
    console.error('Error updating project:', error);
    res.status(500).json({ error: 'Failed to update project' });
  }
};

const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    
    const project = await Project.findByIdAndDelete(id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    console.error('Error deleting project:', error);
    res.status(500).json({ error: 'Failed to delete project' });
  }
};

const getProjectStats = async (req, res) => {
  try {
    const totalProjects = await Project.countDocuments();
    const completedProjects = await Project.countDocuments({ status: 'completed' });
    const pendingProjects = await Project.countDocuments({ status: 'pending' });
    
    res.json({
      total: totalProjects,
      completed: completedProjects,
      pending: pendingProjects
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
};

module.exports = {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  getProjectStats
};
