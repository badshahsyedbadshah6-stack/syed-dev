class ServerMCP {
  constructor(config = {}) {
    this.baseUrl = config.url || 'http://localhost:8002';
    this.apiKey = config.apiKey || '';
  }

  async deployWebsite(websiteData, deploymentOptions = {}) {
    try {
      const response = await fetch(`${this.baseUrl}/api/deploy`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          website: websiteData,
          options: {
            domain: deploymentOptions.domain || 'auto-generated',
            ssl: deploymentOptions.ssl !== false,
            optimization: deploymentOptions.optimization || 'performance',
            cache: deploymentOptions.cache !== false
          }
        })
      });

      if (!response.ok) {
        throw new Error(`Server MCP deployment error: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      throw new Error(`Server MCP deployment failed: ${error.message}`);
    }
  }

  async getDeploymentStatus(deploymentId) {
    try {
      const response = await fetch(`${this.baseUrl}/api/deploy/${deploymentId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`
        }
      });

      if (!response.ok) {
        throw new Error(`Server MCP status check error: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      throw new Error(`Server MCP status check failed: ${error.message}`);
    }
  }

  async configureHosting(hostingConfig) {
    try {
      const response = await fetch(`${this.baseUrl}/api/hosting/configure`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify(hostingConfig)
      });

      if (!response.ok) {
        throw new Error(`Server MCP hosting configuration error: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      throw new Error(`Server MCP hosting configuration failed: ${error.message}`);
    }
  }
}

module.exports = ServerMCP;
