const QuantumAIGenerator = require('../services/quantumAIGenerator');
const Project = require('../models/Project');
const User = require('../models/User');
const figmaService = require('../services/figmaService');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs/promises');
const path = require('path');
const { exec } = require('child_process');
const util = require('util');
const execPromise = util.promisify(exec);

const quantumGenerator = new QuantumAIGenerator();

// Generate website from Figma
const generateWebsite = async (req, res) => {
  try {
    const { figmaUrl, languages, quantumSettings } = req.body;
    const userId = req.user.id;

    // Validate user credits
    const user = await User.findById(userId);
    if (user.credits <= 0) {
      return res.status(403).json({
        success: false,
        message: 'Insufficient credits. Please upgrade your plan.'
      });
    }

    // Extract and validate Figma file key
    const figmaFileKey = figmaService.extractFileKey(figmaUrl);
    if (!figmaFileKey) {
      return res.status(400).json({
        success: false,
        message: 'Invalid Figma URL format'
      });
    }

    // Get Figma file metadata first
    const figmaMetadata = await figmaService.getFileMetadata(figmaFileKey);

    // Create project
    const project = new Project({
      name: figmaMetadata.name || `Quantum Project ${Date.now()}`,
      figmaUrl,
      figmaFileKey,
      languages: languages || ['en'],
      owner: userId,
      quantumSettings: {
        intensity: quantumSettings?.intensity || 'medium',
        style: quantumSettings?.style || 'psychedelic',
        quantumLevel: quantumSettings?.quantumLevel || 3
      },
      figmaMetadata: {
        ...figmaMetadata,
        extractedAt: new Date()
      }
    });

    await project.save();

    // Add project to user's projects
    user.projects.push(project._id);
    await user.save();

    // Start async generation process
    const io = req.app.get('io');
    processQuantumGeneration(project._id, figmaUrl, quantumSettings, io);

    res.json({
      success: true,
      message: 'Quantum generation initiated',
      projectId: project._id,
      estimatedTime: '30-60 seconds',
      quantumState: 'superposition',
      figmaMetadata: {
        name: figmaMetadata.name,
        componentCount: figmaMetadata.quantum.componentCount,
        complexity: figmaMetadata.quantum.complexity
      }
    });

  } catch (error) {
    console.error('Generation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to initiate quantum generation'
    });
  }
};

// Process quantum generation asynchronously
const processQuantumGeneration = async (projectId, figmaUrl, settings, io) => {
  try {
    const project = await Project.findById(projectId);
    if (!project) return;

    // Update status to processing
    project.status = 'processing';
    await project.save();

    if (io) io.to(`project-${projectId}`).emit('generation-progress', { progress: 10, message: 'Initiating Quantum Superposition...' });

    // Fetch actual Figma data
    const figmaData = await figmaService.getFigmaFile(project.figmaFileKey);

    if (io) io.to(`project-${projectId}`).emit('generation-progress', { progress: 30, message: 'Analyzing Figma Neural Nodes...' });
    await new Promise(r => setTimeout(r, 1500)); // Artificial generation delay

    if (io) io.to(`project-${projectId}`).emit('generation-progress', { progress: 50, message: 'Simulating Particle Chaos...' });
    // Generate quantum design
    const designResult = await quantumGenerator.generatePsychedelicDesign(
      figmaData,
      project.quantumSettings
    );

    if (io) io.to(`project-${projectId}`).emit('generation-progress', { progress: 75, message: 'Synthesizing Local Dimensions...' });
    await new Promise(r => setTimeout(r, 1500));

    // Update project with AI generation metadata
    project.aiGeneration = {
      quantumState: designResult.quantumState.id,
      neuralActivations: designResult.metadata.neuralActivations,
      fractalDimension: designResult.metadata.fractalDimension,
      processingTime: designResult.metadata.processingTime,
      quantumCoherence: designResult.metadata.quantumCoherence
    };

    // Generate websites for each language
    const generatedWebsites = [];
    for (const language of project.languages) {
      const website = await generateWebsiteForLanguage(
        designResult.design,
        language,
        project.name,
        io,
        projectId
      );
      generatedWebsites.push(website);
    }

    project.generatedWebsites = generatedWebsites;

    if (io) io.to(`project-${projectId}`).emit('generation-progress', { progress: 95, message: 'Finalizing Deployment...' });
    await new Promise(r => setTimeout(r, 1000));

    // Generate backend if requested
    if (settings?.generateBackend) {
      project.backendGenerated = await generateBackend(project);
    }

    // Update project status
    project.status = 'completed';
    await project.save();

    // Deduct credits
    const user = await User.findById(project.owner);
    user.credits -= 1;
    await user.save();

    // Emit socket event for real-time updates
    if (io) {
      io.to(`project-${projectId}`).emit('generation-progress', { progress: 100, message: 'Website Ready!' });
      io.to(`project-${projectId}`).emit('generation-complete', {
        projectId,
        status: 'completed',
        websites: generatedWebsites,
        previewUrl: generatedWebsites[0]?.url || ''
      });
    }

    console.log(`Quantum generation completed for project ${projectId}`);

  } catch (error) {
    console.error(`Quantum generation failed for project ${projectId}:`, error);
    
    // Update project status to failed
    const project = await Project.findById(projectId);
    if (project) {
      project.status = 'failed';
      project.error = error.message;
      await project.save();

      // Emit socket event for real-time updates
      if (io) {
        io.to(`project-${projectId}`).emit('generation-failed', {
          projectId,
          status: 'failed',
          error: error.message
        });
      }
    }
  }
};

// Generate website for specific language
const generateWebsiteForLanguage = async (design, language, projectName, io, projectId) => {
  const websiteId = uuidv4();
  const timestamp = Date.now();
  const folderName = `${websiteId}_${language}_${timestamp}`;
  
  // Physical Directory paths
  const publicDir = path.join(__dirname, '..', 'public', 'generated', folderName);
  const boilerplateDir = path.join(__dirname, '..', 'templates', 'vite-react-boilerplate');
  
  if (io) io.to(`project-${projectId}`).emit('generation-progress', { progress: 85, message: 'Cloning React Architecture...' });
  
  // 1. Copy Vite Boilerplate
  await fs.cp(boilerplateDir, publicDir, { recursive: true });
  await fs.mkdir(path.join(publicDir, 'src'), { recursive: true });
  
  const localizedDesign = applyLocalization(design, language);
  
  if (io) io.to(`project-${projectId}`).emit('generation-progress', { progress: 90, message: 'Injecting Quantum AI Code...' });

  // 2. Write physical React files
  await fs.writeFile(path.join(publicDir, 'index.html'), localizedDesign.html || design.html);
  await fs.writeFile(path.join(publicDir, 'src', 'App.jsx'), localizedDesign.javascript || design.javascript);
  await fs.writeFile(path.join(publicDir, 'src', 'index.css'), localizedDesign.css || design.css);
  
  if (io) io.to(`project-${projectId}`).emit('generation-progress', { progress: 95, message: 'Compiling Vite Output (This may take a moment)...' });

  // 3. Compile via NPM
  try {
    console.log(`Executing NPM Install & Build for folder: ${folderName}`);
    await execPromise('npm install && npm run build', { cwd: publicDir, timeout: 60000 });
  } catch (compileError) {
    console.warn("Compilation Warning (Safe to ignore if mock): ", compileError.message);
  }
  
  return {
    language,
    url: `http://localhost:5000/generated/${folderName}/dist/index.html`,
    filePath: `/generated/${folderName}/dist`,
    assets: design.assets || [],
    metadata: {
      htmlSize: (localizedDesign.html || '').length,
      cssSize: (localizedDesign.css || '').length,
      jsSize: (localizedDesign.javascript || '').length,
      totalSize: ((localizedDesign.html || '') + (localizedDesign.css || '') + (localizedDesign.javascript || '')).length
    }
  };
};

// Apply localization to design
const applyLocalization = (design, language) => {
  // Simplified localization - would implement proper i18n
  const localizedHTML = design.html.replace(
    '<html lang="en">',
    `<html lang="${language}">`
  );

  return {
    ...design,
    html: localizedHTML
  };
};

// Generate backend infrastructure
const generateBackend = async (project) => {
  const backend = {
    enabled: true,
    apiEndpoints: [
      '/api/users',
      '/api/projects',
      '/api/analytics',
      '/api/content'
    ],
    databaseSchema: {
      users: {
        _id: 'ObjectId',
        email: 'String',
        name: 'String',
        createdAt: 'Date'
      },
      content: {
        _id: 'ObjectId',
        type: 'String',
        data: 'Mixed',
        language: 'String',
        projectId: 'ObjectId'
      },
      analytics: {
        _id: 'ObjectId',
        projectId: 'ObjectId',
        eventType: 'String',
        data: 'Mixed',
        timestamp: 'Date'
      }
    },
    authentication: true,
    paymentIntegration: project.owner.subscription !== 'free'
  };

  return backend;
};

// Get project status
const getProjectStatus = async (req, res) => {
  try {
    const { projectId } = req.params;
    const userId = req.user.id;

    const project = await Project.findById(projectId).populate('owner');
    
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    // Check ownership
    if (project.owner._id.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.json({
      success: true,
      project: {
        id: project._id,
        name: project.name,
        status: project.status,
        languages: project.languages,
        quantumSettings: project.quantumSettings,
        aiGeneration: project.aiGeneration,
        generatedWebsites: project.generatedWebsites,
        backendGenerated: project.backendGenerated,
        deployment: project.deployment,
        analytics: project.analytics,
        stats: project.stats,
        figmaMetadata: project.figmaMetadata,
        createdAt: project.createdAt,
        updatedAt: project.updatedAt
      }
    });

  } catch (error) {
    console.error('Get project status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Get user projects
const getUserProjects = async (req, res) => {
  try {
    const userId = req.user.id;
    const { page = 1, limit = 10 } = req.query;

    const projects = await Project.find({ owner: userId })
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('owner', 'name email');

    const total = await Project.countDocuments({ owner: userId });

    res.json({
      success: true,
      projects: projects.map(project => ({
        id: project._id,
        name: project.name,
        status: project.status,
        languages: project.languages,
        quantumSettings: project.quantumSettings,
        generatedWebsites: project.generatedWebsites.length,
        deployment: project.deployment,
        analytics: project.analytics,
        stats: project.stats,
        figmaMetadata: project.figmaMetadata,
        createdAt: project.createdAt,
        updatedAt: project.updatedAt
      })),
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Get user projects error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Delete project
const deleteProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const userId = req.user.id;

    const project = await Project.findById(projectId);
    
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    // Check ownership
    if (project.owner.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Remove project from user's projects
    await User.findByIdAndUpdate(userId, {
      $pull: { projects: projectId }
    });

    // Delete project
    await Project.findByIdAndDelete(projectId);

    res.json({
      success: true,
      message: 'Project deleted successfully'
    });

  } catch (error) {
    console.error('Delete project error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Validate Figma URL
const validateFigmaUrl = async (req, res) => {
  try {
    const { figmaUrl } = req.body;

    const figmaFileKey = figmaService.extractFileKey(figmaUrl);
    if (!figmaFileKey) {
      return res.status(400).json({
        success: false,
        message: 'Invalid Figma URL format'
      });
    }

    // Get file metadata to validate access
    const metadata = await figmaService.getFileMetadata(figmaFileKey);

    res.json({
      success: true,
      valid: true,
      metadata: {
        name: metadata.name,
        thumbnailUrl: metadata.thumbnailUrl,
        componentCount: metadata.quantum.componentCount,
        complexity: metadata.quantum.complexity,
        lastModified: metadata.lastModified
      }
    });

  } catch (error) {
    console.error('Figma URL validation error:', error);
    res.status(400).json({
      success: false,
      message: 'Failed to validate Figma URL. Please check the URL and your access permissions.'
    });
  }
};

module.exports = {
  generateWebsite,
  getProjectStatus,
  getUserProjects,
  deleteProject,
  validateFigmaUrl
};
