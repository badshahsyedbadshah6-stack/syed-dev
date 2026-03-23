class CustomMCP {
  constructor(config = {}) {
    this.baseUrl = config.url || 'http://localhost:8003';
    this.apiKey = config.apiKey || '';
  }

  async processSpecializedTask(taskData, taskType) {
    try {
      const response = await fetch(`${this.baseUrl}/api/process/${taskType}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify(taskData)
      });

      if (!response.ok) {
        throw new Error(`Custom MCP processing error: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      throw new Error(`Custom MCP processing failed: ${error.message}`);
    }
  }

  async generateAnimations(animationSpec) {
    try {
      return await this.processSpecializedTask(animationSpec, 'animations');
    } catch (error) {
      throw new Error(`Animation generation failed: ${error.message}`);
    }
  }

  async optimizePerformance(performanceData) {
    try {
      return await this.processSpecializedTask(performanceData, 'performance');
    } catch (error) {
      throw new Error(`Performance optimization failed: ${error.message}`);
    }
  }

  async generateAccessibilityFeatures(accessibilitySpec) {
    try {
      return await this.processSpecializedTask(accessibilitySpec, 'accessibility');
    } catch (error) {
      throw new Error(`Accessibility feature generation failed: ${error.message}`);
    }
  }
}

module.exports = CustomMCP;
