const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  figmaUrl: {
    type: String,
    required: true
  },
  figmaFileKey: {
    type: String,
    required: true
  },
  languages: [{
    type: String,
    required: true
  }],
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed'],
    default: 'pending'
  },
  quantumSettings: {
    intensity: {
      type: String,
      enum: ['subtle', 'medium', 'intense', 'transcendent'],
      default: 'medium'
    },
    style: {
      type: String,
      enum: ['psychedelic', 'fractal', 'synesthetic', 'chaos'],
      default: 'psychedelic'
    },
    quantumLevel: {
      type: Number,
      min: 1,
      max: 10,
      default: 3
    }
  },
  aiGeneration: {
    quantumState: String,
    neuralActivations: Number,
    fractalDimension: Number,
    processingTime: Number,
    quantumCoherence: Number
  },
  generatedWebsites: [{
    language: String,
    url: String,
    filePath: String,
    assets: [{
      type: String,
      url: String,
      size: Number
    }],
    metadata: {
      htmlSize: Number,
      cssSize: Number,
      jsSize: Number,
      totalSize: Number
    }
  }],
  backendGenerated: {
    enabled: { type: Boolean, default: false },
    apiEndpoints: [{ type: String }],
    databaseSchema: mongoose.Schema.Types.Mixed,
    authentication: { type: Boolean, default: false },
    paymentIntegration: { type: Boolean, default: false }
  },
  deployment: {
    status: {
      type: String,
      enum: ['not_deployed', 'deploying', 'deployed', 'failed'],
      default: 'not_deployed'
    },
    url: String,
    cdnEnabled: { type: Boolean, default: false },
    sslEnabled: { type: Boolean, default: false },
    customDomain: String
  },
  analytics: {
    views: { type: Number, default: 0 },
    uniqueVisitors: { type: Number, default: 0 },
    bounceRate: { type: Number, default: 0 },
    avgSessionDuration: { type: Number, default: 0 },
    lastUpdated: { type: Date, default: Date.now }
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

projectSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Virtual for project statistics
projectSchema.virtual('stats').get(function() {
  return {
    totalLanguages: this.languages.length,
    totalWebsites: this.generatedWebsites.length,
    isDeployed: this.deployment.status === 'deployed',
    hasBackend: this.backendGenerated.enabled,
    totalViews: this.analytics.views,
    completionPercentage: this.calculateCompletion()
  };
});

// Method to calculate completion percentage
projectSchema.methods.calculateCompletion = function() {
  let completion = 0;
  
  if (this.status === 'completed') completion += 40;
  if (this.generatedWebsites.length > 0) completion += 30;
  if (this.backendGenerated.enabled) completion += 20;
  if (this.deployment.status === 'deployed') completion += 10;
  
  return completion;
};

// Method to update analytics
projectSchema.methods.updateAnalytics = function(newData) {
  this.analytics.views += newData.views || 0;
  this.analytics.uniqueVisitors += newData.uniqueVisitors || 0;
  this.analytics.bounceRate = newData.bounceRate || this.analytics.bounceRate;
  this.analytics.avgSessionDuration = newData.avgSessionDuration || this.analytics.avgSessionDuration;
  this.analytics.lastUpdated = Date.now();
  
  return this.save();
};

module.exports = mongoose.model('Project', projectSchema);
