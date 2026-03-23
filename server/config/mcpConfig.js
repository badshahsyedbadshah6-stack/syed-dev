const mcpConfig = {
  canvasMcp: {
    url: process.env.CANVAS_MCP_URL || 'http://localhost:8001',
    apiKey: process.env.CANVAS_MCP_API_KEY || ''
  },
  serverMcp: {
    url: process.env.SERVER_MCP_URL || 'http://localhost:8002',
    apiKey: process.env.SERVER_MCP_API_KEY || ''
  },
  customMcp: {
    url: process.env.CUSTOM_MCP_URL || 'http://localhost:8003',
    apiKey: process.env.CUSTOM_MCP_API_KEY || ''
  }
};

module.exports = mcpConfig;
