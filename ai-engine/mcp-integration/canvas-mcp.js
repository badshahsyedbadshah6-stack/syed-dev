class CanvasMCP {
  constructor(config = {}) {
    this.baseUrl = config.url || 'http://localhost:8001';
    this.apiKey = config.apiKey || '';
  }

  async generateLayout(designData, options = {}) {
    try {
      const response = await fetch(`${this.baseUrl}/api/layout/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          design: designData,
          options: {
            responsive: options.responsive !== false,
            breakpoints: options.breakpoints || ['mobile', 'tablet', 'desktop'],
            optimization: options.optimization || 'balanced'
          }
        })
      });

      if (!response.ok) {
        throw new Error(`Canvas MCP error: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      throw new Error(`Canvas MCP layout generation failed: ${error.message}`);
    }
  }

  async optimizeLayout(layoutData, constraints = {}) {
    try {
      const response = await fetch(`${this.baseUrl}/api/layout/optimize`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          layout: layoutData,
          constraints: constraints
        })
      });

      if (!response.ok) {
        throw new Error(`Canvas MCP optimization error: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      throw new Error(`Canvas MCP layout optimization failed: ${error.message}`);
    }
  }

  async analyzeDesign(designData) {
    try {
      const response = await fetch(`${this.baseUrl}/api/design/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          design: designData
        })
      });

      if (!response.ok) {
        throw new Error(`Canvas MCP analysis error: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      throw new Error(`Canvas MCP design analysis failed: ${error.message}`);
    }
  }
}

module.exports = CanvasMCP;
