const Project = require('../models/Project');
const User = require('../models/User');

// Track analytics event
const trackEvent = async (req, res) => {
  try {
    const { projectId, eventType, data, sessionId, userAgent, ip } = req.body;
    
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    // Create analytics event
    const event = {
      eventType,
      data,
      sessionId,
      userAgent,
      ip,
      timestamp: new Date(),
      projectId
    };

    // Update project analytics based on event type
    switch (eventType) {
      case 'pageview':
        project.analytics.views += 1;
        break;
      case 'session_start':
        project.analytics.uniqueVisitors += 1;
        break;
      case 'engagement':
        project.analytics.avgSessionDuration = data.duration || project.analytics.avgSessionDuration;
        break;
      case 'bounce':
        project.analytics.bounceRate = data.rate || project.analytics.bounceRate;
        break;
    }

    project.analytics.lastUpdated = new Date();
    await project.save();

    // Store detailed event (in production, would use a separate analytics collection)
    console.log('Analytics event tracked:', event);

    res.json({
      success: true,
      message: 'Event tracked successfully'
    });

  } catch (error) {
    console.error('Analytics tracking error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to track event'
    });
  }
};

// Get project analytics
const getProjectAnalytics = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { startDate, endDate, granularity = 'daily' } = req.query;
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

    // Generate analytics data
    const analytics = {
      overview: {
        totalViews: project.analytics.views,
        uniqueVisitors: project.analytics.uniqueVisitors,
        bounceRate: project.analytics.bounceRate,
        avgSessionDuration: project.analytics.avgSessionDuration,
        lastUpdated: project.analytics.lastUpdated
      },
      timeSeries: generateTimeSeriesData(project, startDate, endDate, granularity),
      topPages: generateTopPagesData(project),
      devices: generateDeviceData(project),
      locations: generateLocationData(project),
      performance: generatePerformanceData(project),
      conversions: generateConversionData(project)
    };

    res.json({
      success: true,
      analytics
    });

  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch analytics'
    });
  }
};

// Get user analytics overview
const getUserAnalytics = async (req, res) => {
  try {
    const userId = req.user.id;
    
    const projects = await Project.find({ owner: userId });
    
    const totalViews = projects.reduce((sum, project) => sum + project.analytics.views, 0);
    const totalVisitors = projects.reduce((sum, project) => sum + project.analytics.uniqueVisitors, 0);
    const totalProjects = projects.length;
    const completedProjects = projects.filter(p => p.status === 'completed').length;
    
    const analytics = {
      overview: {
        totalProjects,
        completedProjects,
        totalViews,
        totalVisitors,
        avgViewsPerProject: totalProjects > 0 ? Math.round(totalViews / totalProjects) : 0,
        avgVisitorsPerProject: totalProjects > 0 ? Math.round(totalVisitors / totalProjects) : 0
      },
      projectPerformance: projects.map(project => ({
        id: project._id,
        name: project.name,
        status: project.status,
        views: project.analytics.views,
        uniqueVisitors: project.analytics.uniqueVisitors,
        bounceRate: project.analytics.bounceRate,
        avgSessionDuration: project.analytics.avgSessionDuration,
        generatedWebsites: project.generatedWebsites.length,
        createdAt: project.createdAt
      })),
      trends: generateUserTrends(projects)
    };

    res.json({
      success: true,
      analytics
    });

  } catch (error) {
    console.error('Get user analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user analytics'
    });
  }
};

// Generate real-time analytics
const getRealTimeAnalytics = async (req, res) => {
  try {
    const { projectId } = req.params;
    const userId = req.user.id;

    const project = await Project.findById(projectId);
    
    if (!project || project.owner.toString() !== userId) {
      return res.status(404).json({
        success: false,
        message: 'Project not found or access denied'
      });
    }

    // Simulate real-time data (in production, would use Redis or similar)
    const realTime = {
      currentVisitors: Math.floor(Math.random() * 50) + 10,
      activeSessions: Math.floor(Math.random() * 30) + 5,
      recentEvents: generateRecentEvents(),
      performance: {
        avgLoadTime: Math.random() * 2 + 0.5,
        errorRate: Math.random() * 0.05,
        uptime: 99.9
      },
      liveMap: generateLiveMapData()
    };

    res.json({
      success: true,
      realTime
    });

  } catch (error) {
    console.error('Get real-time analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch real-time analytics'
    });
  }
};

// Helper functions for generating analytics data
function generateTimeSeriesData(project, startDate, endDate, granularity) {
  const data = [];
  const now = new Date();
  const days = granularity === 'hourly' ? 24 : 30;
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    if (granularity === 'hourly') {
      date.setHours(date.getHours() - i);
    } else {
      date.setDate(date.getDate() - i);
    }
    
    data.push({
      date: date.toISOString(),
      views: Math.floor(Math.random() * 100) + 20,
      uniqueVisitors: Math.floor(Math.random() * 50) + 10,
      bounceRate: Math.random() * 0.5 + 0.2,
      avgSessionDuration: Math.random() * 300 + 60
    });
  }
  
  return data;
}

function generateTopPagesData(project) {
  return [
    { path: '/', views: Math.floor(Math.random() * 1000) + 500, avgTime: Math.random() * 180 + 30 },
    { path: '/about', views: Math.floor(Math.random() * 500) + 200, avgTime: Math.random() * 120 + 20 },
    { path: '/contact', views: Math.floor(Math.random() * 300) + 100, avgTime: Math.random() * 90 + 15 },
    { path: '/products', views: Math.floor(Math.random() * 400) + 150, avgTime: Math.random() * 240 + 45 }
  ];
}

function generateDeviceData(project) {
  return {
    desktop: Math.floor(Math.random() * 60) + 30,
    mobile: Math.floor(Math.random() * 40) + 20,
    tablet: Math.floor(Math.random() * 20) + 5
  };
}

function generateLocationData(project) {
  return [
    { country: 'United States', visitors: Math.floor(Math.random() * 1000) + 500, percentage: 45 },
    { country: 'United Kingdom', visitors: Math.floor(Math.random() * 500) + 200, percentage: 20 },
    { country: 'Canada', visitors: Math.floor(Math.random() * 300) + 100, percentage: 15 },
    { country: 'Germany', visitors: Math.floor(Math.random() * 200) + 80, percentage: 10 },
    { country: 'France', visitors: Math.floor(Math.random() * 150) + 60, percentage: 10 }
  ];
}

function generatePerformanceData(project) {
  return {
    avgLoadTime: Math.random() * 2 + 0.5,
    firstContentfulPaint: Math.random() * 1.5 + 0.3,
    largestContentfulPaint: Math.random() * 2.5 + 0.8,
    cumulativeLayoutShift: Math.random() * 0.1 + 0.05,
    firstInputDelay: Math.random() * 100 + 20
  };
}

function generateConversionData(project) {
  return {
    totalConversions: Math.floor(Math.random() * 100) + 20,
    conversionRate: Math.random() * 0.1 + 0.02,
    goalCompletions: [
      { goal: 'Sign Up', completions: Math.floor(Math.random() * 50) + 10, rate: 0.05 },
      { goal: 'Purchase', completions: Math.floor(Math.random() * 30) + 5, rate: 0.03 },
      { goal: 'Contact', completions: Math.floor(Math.random() * 40) + 8, rate: 0.04 }
    ]
  };
}

function generateUserTrends(projects) {
  return {
    projectGrowth: Math.random() * 0.3 + 0.1,
    viewGrowth: Math.random() * 0.5 + 0.2,
    engagementGrowth: Math.random() * 0.2 + 0.05,
    topPerformingProject: projects.length > 0 ? projects[0].name : 'N/A'
  };
}

function generateRecentEvents() {
  const events = [];
  const eventTypes = ['pageview', 'click', 'form_submit', 'download', 'video_play'];
  
  for (let i = 0; i < 10; i++) {
    events.push({
      type: eventTypes[Math.floor(Math.random() * eventTypes.length)],
      timestamp: new Date(Date.now() - Math.random() * 3600000).toISOString(),
      page: ['/', '/about', '/contact', '/products'][Math.floor(Math.random() * 4)],
      sessionId: `session_${Math.random().toString(36).substr(2, 9)}`
    });
  }
  
  return events;
}

function generateLiveMapData() {
  const locations = [
    { city: 'New York', country: 'United States', visitors: Math.floor(Math.random() * 50) + 10, lat: 40.7128, lng: -74.0060 },
    { city: 'London', country: 'United Kingdom', visitors: Math.floor(Math.random() * 30) + 5, lat: 51.5074, lng: -0.1278 },
    { city: 'Tokyo', country: 'Japan', visitors: Math.floor(Math.random() * 40) + 8, lat: 35.6762, lng: 139.6503 },
    { city: 'Paris', country: 'France', visitors: Math.floor(Math.random() * 25) + 5, lat: 48.8566, lng: 2.3522 },
    { city: 'Sydney', country: 'Australia', visitors: Math.floor(Math.random() * 20) + 3, lat: -33.8688, lng: 151.2093 }
  ];
  
  return locations;
}

module.exports = {
  trackEvent,
  getProjectAnalytics,
  getUserAnalytics,
  getRealTimeAnalytics
};
