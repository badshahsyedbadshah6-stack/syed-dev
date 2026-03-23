const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  subscription: {
    type: String,
    enum: ['free', 'pro', 'enterprise'],
    default: 'free'
  },
  subscriptionEnds: {
    type: Date,
    default: null
  },
  credits: {
    type: Number,
    default: 10
  },
  projects: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project'
  }],
  preferences: {
    quantumIntensity: {
      type: String,
      enum: ['subtle', 'medium', 'intense', 'transcendent'],
      default: 'medium'
    },
    preferredStyle: {
      type: String,
      enum: ['psychedelic', 'fractal', 'synesthetic', 'chaos'],
      default: 'psychedelic'
    },
    autoSave: {
      type: Boolean,
      default: true
    }
  },
  apiKeys: {
    figma: String,
    openai: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastLogin: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Get user stats
userSchema.methods.getStats = function() {
  return {
    totalProjects: this.projects.length,
    creditsRemaining: this.credits,
    subscriptionStatus: this.subscription,
    isSubscriptionActive: this.subscriptionEnds ? this.subscriptionEnds > Date.now() : false
  };
};

module.exports = mongoose.model('User', userSchema);
