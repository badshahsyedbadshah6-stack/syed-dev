const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes
const protect = async (req, res, next) => {
  let token;

  // Get token from header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  // Check if token exists
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. No token provided.'
    });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
    
    // Get user from token
    const user = await User.findById(decoded.id);
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Token is valid but user not found.'
      });
    }

    // Add user to request object
    req.user = user;
    next();

  } catch (error) {
    console.error('Auth middleware error:', error);
    return res.status(401).json({
      success: false,
      message: 'Token is not valid.'
    });
  }
};

// Optional auth - doesn't fail if no token
const optionalAuth = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
      const user = await User.findById(decoded.id);
      
      if (user) {
        req.user = user;
      }
    } catch (error) {
      // Token invalid but we continue without user
      console.log('Invalid token in optional auth:', error.message);
    }
  }

  next();
};

// Check subscription level
const checkSubscription = (requiredLevel) => {
  return (req, res, next) => {
    const subscriptionLevels = {
      free: 0,
      pro: 1,
      enterprise: 2
    };

    const userLevel = subscriptionLevels[req.user.subscription] || 0;
    const requiredLevelNum = subscriptionLevels[requiredLevel] || 0;

    if (userLevel < requiredLevelNum) {
      return res.status(403).json({
        success: false,
        message: `This feature requires ${requiredLevel} subscription or higher.`
      });
    }

    next();
  };
};

// Check credits
const checkCredits = (requiredCredits = 1) => {
  return (req, res, next) => {
    if (req.user.credits < requiredCredits) {
      return res.status(403).json({
        success: false,
        message: 'Insufficient credits. Please upgrade your plan or purchase more credits.'
      });
    }

    next();
  };
};

module.exports = {
  protect,
  optionalAuth,
  checkSubscription,
  checkCredits
};
