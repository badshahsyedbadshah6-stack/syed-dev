const Project = require('../models/Project');
const { generateJobId } = require('../utils/helpers');
const generationService = require('../services/generationService');

const startGeneration = async (req, res) => {
  try {
    const { figmaUrl, languages } = req.body;

    if (!figmaUrl || !languages || !Array.isArray(languages)) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Generate job ID
    const jobId = generateJobId();

    // Update project status to processing
    // In a real implementation, you'd find the project by ID
    // For now, we'll simulate this

    // Start generation process (this would be async/background)
    setTimeout(async () => {
      try {
        // This is where the actual generation would happen
        // For demo purposes, we'll just simulate completion
        console.log(`Generation job ${jobId} completed`);
      } catch (error) {
        console.error(`Generation job ${jobId} failed:`, error);
      }
    }, 5000); // Simulate 5 second processing time

    res.json({
      success: true,
      jobId,
      message: 'Website generation started',
      estimatedTime: '30 seconds'
    });
  } catch (error) {
    console.error('Generation start error:', error);
    res.status(500).json({ error: 'Failed to start generation' });
  }
};

const getGenerationStatus = async (req, res) => {
  try {
    const { jobId } = req.params;

    if (!jobId) {
      return res.status(400).json({ error: 'Job ID is required' });
    }

    // In a real implementation, you'd check the job status from a queue or database
    // For now, we'll simulate different statuses

    const mockStatuses = [
      { status: 'processing', progress: 25, message: 'Downloading Figma design...' },
      { status: 'processing', progress: 50, message: 'Analyzing components...' },
      { status: 'processing', progress: 75, message: 'Generating HTML/CSS...' },
      { status: 'completed', progress: 100, message: 'Generation complete!' }
    ];

    // Randomly pick a status for demo
    const randomStatus = mockStatuses[Math.floor(Math.random() * mockStatuses.length)];

    res.json({
      jobId,
      ...randomStatus
    });
  } catch (error) {
    console.error('Get generation status error:', error);
    res.status(500).json({ error: 'Failed to get generation status' });
  }
};

const generateWebsite = async (req, res) => {
  try {
    const { projectId, language } = req.body;

    if (!projectId || !language) {
      return res.status(400).json({ error: 'Project ID and language are required' });
    }

    // Find project
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Generate website for specific language
    const result = await generationService.generateWebsiteForLanguage(project, language);

    res.json({
      success: true,
      website: result
    });
  } catch (error) {
    console.error('Generate website error:', error);
    res.status(500).json({ error: 'Failed to generate website' });
  }
};

const bulkGenerateWebsites = async (req, res) => {
  try {
    const { projectId, languages } = req.body;

    if (!projectId || !languages || !Array.isArray(languages)) {
      return res.status(400).json({ error: 'Project ID and languages array are required' });
    }

    // Find project
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Generate websites for all languages
    const results = [];
    const errors = [];

    for (const language of languages) {
      try {
        const result = await generationService.generateWebsiteForLanguage(project, language);
        results.push({ language, result });
      } catch (error) {
        errors.push({ language, error: error.message });
      }
    }

    res.json({
      success: true,
      results,
      errors
    });
  } catch (error) {
    console.error('Bulk generate websites error:', error);
    res.status(500).json({ error: 'Failed to bulk generate websites' });
  }
};

const downloadWebsite = async (req, res) => {
  try {
    const { projectId, language } = req.params;

    if (!projectId || !language) {
      return res.status(400).json({ error: 'Project ID and language are required' });
    }

    // Find project
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Get website data
    const websiteData = project.generatedWebsites.find(w => w.language === language);
    if (!websiteData) {
      return res.status(404).json({ error: 'Website not found for this language' });
    }

    // In a real implementation, you'd serve the actual files
    // For now, we'll return metadata
    res.json({
      success: true,
      website: websiteData
    });
  } catch (error) {
    console.error('Download website error:', error);
    res.status(500).json({ error: 'Failed to download website' });
  }
};

module.exports = {
  startGeneration,
  getGenerationStatus,
  generateWebsite,
  bulkGenerateWebsites,
  downloadWebsite
};
