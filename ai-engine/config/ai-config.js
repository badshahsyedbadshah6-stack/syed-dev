-const aiConfig = {
  // AI Model Configuration
  models: {
    layout: {
      provider: 'openai',
      model: 'gpt-4',
      temperature: 0.7,
      maxTokens: 2000
    },
    design: {
      provider: 'openai',
      model: 'gpt-4-vision',
      temperature: 0.5,
      maxTokens: 1500
    },
    translation: {
      provider: 'openai',
      model: 'gpt-4',
      temperature: 0.3,
      maxTokens: 1000
    },
    optimization: {
      provider: 'openai',
      model: 'gpt-4',
      temperature: 0.6,
      maxTokens: 1800
    }
  },

  // Prompt Engineering
  prompts: {
    layoutGeneration: `You are an expert web designer and developer. Analyze the following Figma design and generate optimal HTML/CSS layout structure.
    
    Requirements:
    1. Create semantic HTML5 structure
    2. Implement responsive design principles
    3. Use modern CSS techniques (Flexbox/Grid)
    4. Ensure accessibility compliance
    5. Optimize for performance
    
    Figma Design Data:
    {{designData}}
    
    Generate the layout structure with proper sectioning, component placement, and responsive behavior.`,

    codeGeneration: `Generate clean, modern, and efficient {{language}} code based on the following requirements:
    
    Target Language: {{targetLanguage}}
    Design Requirements: {{requirements}}
    Style Guide: {{styleGuide}}
    
    Code Standards:
    1. Follow modern {{language}} best practices
    2. Include proper error handling
    3. Ensure cross-browser compatibility
    4. Optimize for performance
    5. Include necessary comments for complex logic
    
    Generated Code:`,

    translation: `Translate the following text from {{sourceLanguage}} to {{targetLanguage}}:
    
    Original Text: {{text}}
    
    Translation Guidelines:
    1. Maintain original meaning and tone
    2. Adapt for cultural context when appropriate
    3. Preserve technical terms when applicable
    4. Keep formatting consistent
    
    Translated Text:`,

    optimization: `Optimize the following {{type}} for better performance and user experience:
    
    Current {{type}}:
    {{content}}
    
    Optimization Goals:
    1. Improve loading speed
    2. Enhance user experience
    3. Reduce resource consumption
    4. Ensure compatibility
    5. Maintain functionality
    
    Optimized {{type}}:`
  },

  // Rate Limiting
  rateLimits: {
    requestsPerMinute: 60,
    requestsPerHour: 1000,
    burstLimit: 10
  },

  // Caching Configuration
  cache: {
    enabled: true,
    ttl: 3600, // 1 hour
    maxSize: 1000,
    strategy: 'LRU'
  },

  // Retry Configuration
  retry: {
    maxAttempts: 3,
    delay: 1000,
    exponentialBackoff: true
  },

  // Timeout Configuration
  timeouts: {
    api: 30000,
    generation: 60000,
    translation: 45000
  },

  // Logging Configuration
  logging: {
    level: 'info',
    format: 'json',
    destinations: ['console', 'file']
  },

  // Security Configuration
  security: {
    apiKeyEncryption: true,
    requestValidation: true,
    rateLimiting: true,
    inputSanitization: true
  },

  // Performance Monitoring
  monitoring: {
    metricsCollection: true,
    performanceTracing: true,
    errorTracking: true,
    usageAnalytics: true
  },

  // Language Support
  languages: {
    supported: [
      'en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko',
      'ar', 'hi', 'bn', 'pa', 'jv', 'ms', 'tl', 'vi', 'th', 'id'
    ],
    default: 'en',
    rtl: ['ar', 'he', 'fa', 'ur']
  },

  // Template Configuration
  templates: {
    default: 'basic',
    categories: ['business', 'portfolio', 'blog', 'ecommerce', 'landing'],
    customization: {
      colors: true,
      typography: true,
      layout: true,
      components: true
    }
  },

  // Export Configuration
  export: {
    formats: ['html', 'zip', 'github'],
    optimization: {
      minify: true,
      compress: true,
      bundle: true
    },
    hosting: {
      githubPages: true,
      netlify: true,
      vercel: true,
      custom: true
    }
  },

  // Integration Configuration
  integrations: {
    figma: {
      apiVersion: 'v1',
      pollingInterval: 5000,
      maxRetries: 3
    },
    mcp: {
      canvas: {
        enabled: true,
        timeout: 30000
      },
      server: {
        enabled: true,
        timeout: 30000
      },
      custom: {
        enabled: true,
        timeout: 30000
      }
    },
    analytics: {
      googleAnalytics: false,
      customTracking: true
    }
  },

  // Feature Flags
  features: {
    aiAssistedDesign: true,
    multiLanguage: true,
    responsiveDesign: true,
    accessibility: true,
    performanceOptimization: true,
    seoOptimization: true,
    customDomains: false,
    sslCertificates: false
  }
};

module.exports = aiConfig;
