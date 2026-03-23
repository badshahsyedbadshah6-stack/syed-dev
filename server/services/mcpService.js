const axios = require('axios');
const mcpConfig = require('../config/mcpConfig');

class MCPService {
  constructor() {
    this.canvasMcp = mcpConfig.canvasMcp;
    this.serverMcp = mcpConfig.serverMcp;
    this.customMcp = mcpConfig.customMcp;
  }

  async callCanvasMCP(data) {
    try {
      const response = await axios.post(
        `${this.canvasMcp.url}/generate-layout`,
        data,
        {
          headers: {
            'Authorization': `Bearer ${this.canvasMcp.apiKey}`,
            'Content-Type': 'application/json'
          },
          timeout: 30000
        }
      );
      return response.data;
    } catch (error) {
      throw new Error(`Canvas MCP call failed: ${error.message}`);
    }
  }

  async callServerMCP(data) {
    try {
      const response = await axios.post(
        `${this.serverMcp.url}/deploy`,
        data,
        {
          headers: {
            'Authorization': `Bearer ${this.serverMcp.apiKey}`,
            'Content-Type': 'application/json'
          },
          timeout: 30000
        }
      );
      return response.data;
    } catch (error) {
      throw new Error(`Server MCP call failed: ${error.message}`);
    }
  }

  async callCustomMCP(data) {
    try {
      const response = await axios.post(
        `${this.customMcp.url}/process`,
        data,
        {
          headers: {
            'Authorization': `Bearer ${this.customMcp.apiKey}`,
            'Content-Type': 'application/json'
          },
          timeout: 30000
        }
      );
      return response.data;
    } catch (error) {
      throw new Error(`Custom MCP call failed: ${error.message}`);
    }
  }

  async generateLayoutWithMCP(designData) {
    try {
      // Call Canvas MCP for layout generation
      const layoutResult = await this.callCanvasMCP({
        design: designData,
        requirements: {
          responsive: true,
          multiLanguage: true
        }
      });

      return layoutResult;
    } catch (error) {
      throw new Error(`Layout generation failed: ${error.message}`);
    }
  }

  async deployWithMCP(websiteData) {
    try {
      // Call Server MCP for deployment
      const deployResult = await this.callServerMCP({
        website: websiteData,
        hostingOptions: {
          domain: websiteData.domain || 'auto',
          ssl: true
        }
      });

      return deployResult;
    } catch (error) {
      throw new Error(`Deployment failed: ${error.message}`);
    }
  }

  async processWithCustomMCP(data) {
    try {
      // Call Custom MCP for specialized processing
      const customResult = await this.callCustomMCP(data);
      return customResult;
    } catch (error) {
      throw new Error(`Custom processing failed: ${error.message}`);
    }
  }
}

module.exports = new MCPService();
