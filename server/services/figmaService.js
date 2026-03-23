const axios = require('axios');
const { FigmaApi } = require('figma-api');

class FigmaService {
  constructor() {
    this.client = null;
    this.initClient();
  }

  initClient() {
    const figmaToken = process.env.FIGMA_TOKEN;
    if (figmaToken) {
      this.client = new FigmaApi({
        personalAccessToken: figmaToken
      });
    }
  }

  async getFigmaFile(fileKey) {
    try {
      if (!this.client || process.env.FIGMA_TOKEN.includes('fake')) {
        console.warn('⚠️ Using fallback Figma Data because token is missing or fake.');
        return this.getMockDesignMatrix(fileKey);
      }

      const file = await this.client.getFile(fileKey, {
        ids: true,
        geometry: 'paths'
      });

      return this.enhanceFileData(file);
    } catch (error) {
      console.warn('⚠️ Figma API Error, falling back to mock matrix:', error.message);
      return this.getMockDesignMatrix(fileKey);
    }
  }

  async getFigmaImages(fileKey, nodeIds, format = 'png', scale = 2) {
    try {
      if (!this.client) {
        throw new Error('Figma client not initialized');
      }

      const images = await this.client.getImage(fileKey, {
        ids: nodeIds,
        format,
        scale
      });

      return images;
    } catch (error) {
      console.error('Figma Images Error:', error);
      throw new Error(`Failed to fetch Figma images: ${error.message}`);
    }
  }

  async getFigmaComponents(fileKey) {
    try {
      const file = await this.getFigmaFile(fileKey);
      const components = this.extractComponents(file.document);
      
      // Get component images
      const componentIds = components.map(comp => comp.id);
      let images = {};
      
      if (componentIds.length > 0) {
        try {
          images = await this.getFigmaImages(fileKey, componentIds);
        } catch (error) {
          console.warn('Failed to fetch component images:', error.message);
        }
      }

      return components.map(comp => ({
        ...comp,
        imageUrl: images[comp.id] || null
      }));
    } catch (error) {
      throw new Error(`Failed to fetch Figma components: ${error.message}`);
    }
  }

  extractComponents(document) {
    const components = [];
    
    function traverse(node, depth = 0) {
      const component = {
        id: node.id,
        name: node.name,
        type: node.type,
        visible: node.visible !== false,
        locked: node.locked || false,
        depth
      };

      // Extract position and dimensions
      if (node.absoluteBoundingBox) {
        component.rectangle = {
          x: node.absoluteBoundingBox.x,
          y: node.absoluteBoundingBox.y,
          width: node.absoluteBoundingBox.width,
          height: node.absoluteBoundingBox.height
        };
      }

      // Extract fills (colors, gradients)
      if (node.fills && node.fills.length > 0) {
        component.fills = node.fills.map(fill => this.extractFillData(fill));
      }

      // Extract strokes
      if (node.strokes && node.strokes.length > 0) {
        component.strokes = node.strokes.map(stroke => this.extractFillData(stroke));
        component.strokeWeight = node.strokeWeight;
        component.strokeAlign = node.strokeAlign;
      }

      // Extract text properties
      if (node.type === 'TEXT') {
        component.characters = node.characters;
        component.style = node.style;
        component.textAlign = node.textAlignHorizontal;
        component.textAlignVertical = node.textAlignVertical;
      }

      // Extract effects (shadows, blurs)
      if (node.effects && node.effects.length > 0) {
        component.effects = node.effects.map(effect => this.extractEffectData(effect));
      }

      // Extract auto layout properties
      if (node.layoutMode) {
        component.layoutMode = node.layoutMode; // 'NONE', 'HORIZONTAL', 'VERTICAL'
        component.itemSpacing = node.itemSpacing;
        component.paddingLeft = node.paddingLeft;
        component.paddingRight = node.paddingRight;
        component.paddingTop = node.paddingTop;
        component.paddingBottom = node.paddingBottom;
        component.layoutAlign = node.layoutAlign;
        component.layoutGrow = node.layoutGrow;
        component.primaryAxisAlignItems = node.primaryAxisAlignItems;
        component.counterAxisAlignItems = node.counterAxisAlignItems;
      }

      // Extract corner radius
      if (node.cornerRadius !== undefined) {
        component.cornerRadius = node.cornerRadius;
      }

      // Extract opacity
      if (node.opacity !== undefined && node.opacity !== 1) {
        component.opacity = node.opacity;
      }

      // Extract rotation
      if (node.rotation !== undefined && node.rotation !== 0) {
        component.rotation = node.rotation;
      }

      // Add to components list
      if (node.type === 'COMPONENT' || node.type === 'COMPONENT_SET' || node.type === 'INSTANCE') {
        components.push(component);
      }

      // Recursively traverse children
      if (node.children) {
        component.children = node.children.map(child => {
          const childComponent = traverse(child, depth + 1);
          return childComponent;
        });
      }

      return component;
    }
    
    traverse(document);
    return components;
  }

  extractFillData(fill) {
    const fillData = {
      type: fill.type,
      visible: fill.visible !== false
    };

    if (fill.type === 'SOLID') {
      fillData.color = fill.color;
      fillData.opacity = fill.opacity || 1;
    } else if (fill.type === 'GRADIENT_LINEAR') {
      fillData.gradientType = 'LINEAR';
      fillData.gradientStops = fill.gradientStops;
      fillData.transform = fill.transform;
    } else if (fill.type === 'GRADIENT_RADIAL') {
      fillData.gradientType = 'RADIAL';
      fillData.gradientStops = fill.gradientStops;
      fillData.transform = fill.transform;
    } else if (fill.type === 'IMAGE') {
      fillData.imageRef = fill.imageRef;
      fillData.imageRefId = fill.imageRefId;
      fillData.scaleMode = fill.scaleMode;
    }

    return fillData;
  }

  extractEffectData(effect) {
    const effectData = {
      type: effect.type,
      visible: effect.visible !== false,
      radius: effect.radius
    };

    if (effect.type === 'DROP_SHADOW' || effect.type === 'INNER_SHADOW') {
      effectData.color = effect.color;
      effectData.offset = effect.offset;
      effectData.spread = effect.spread;
    } else if (effect.type === 'LAYER_BLUR') {
      effectData.radius = effect.radius;
    } else if (effect.type === 'BACKGROUND_BLUR') {
      effectData.radius = effect.radius;
    }

    return effectData;
  }

  async getFigmaStyles(fileKey) {
    try {
      if (!this.client) {
        throw new Error('Figma client not initialized');
      }

      const styles = await this.client.getStyles(fileKey);
      return styles;
    } catch (error) {
      throw new Error(`Failed to fetch Figma styles: ${error.message}`);
    }
  }

  parseDesignTokens(fileData) {
    const tokens = {
      colors: {},
      typography: {},
      spacing: {},
      breakpoints: {},
      effects: {},
      grids: {}
    };

    // Extract color styles
    if (fileData.styles) {
      Object.values(fileData.styles).forEach(style => {
        if (style.styleType === 'FILL') {
          tokens.colors[style.name] = {
            id: style.id,
            description: style.description,
            ...style
          };
        } else if (style.styleType === 'TEXT') {
          tokens.typography[style.name] = {
            id: style.id,
            description: style.description,
            ...style
          };
        } else if (style.styleType === 'EFFECT') {
          tokens.effects[style.name] = {
            id: style.id,
            description: style.description,
            ...style
          };
        } else if (style.styleType === 'GRID') {
          tokens.grids[style.name] = {
            id: style.id,
            description: style.description,
            ...style
          };
        }
      });
    }

    // Extract spacing from component layouts
    this.extractSpacingFromComponents(fileData.document, tokens.spacing);

    return tokens;
  }

  extractSpacingFromComponents(node, spacingTokens, path = '') {
    if (node.layoutMode && node.itemSpacing > 0) {
      const spacingName = `${path || 'spacing'}-${node.itemSpacing}`;
      spacingTokens[spacingName] = {
        value: node.itemSpacing,
        type: 'spacing',
        source: 'layout'
      };
    }

    if (node.paddingLeft > 0 || node.paddingRight > 0 || node.paddingTop > 0 || node.paddingBottom > 0) {
      const paddingName = `${path || 'padding'}-combined`;
      spacingTokens[paddingName] = {
        left: node.paddingLeft,
        right: node.paddingRight,
        top: node.paddingTop,
        bottom: node.paddingBottom,
        type: 'padding',
        source: 'layout'
      };
    }

    if (node.children) {
      node.children.forEach((child, index) => {
        this.extractSpacingFromComponents(child, spacingTokens, `${path || 'spacing'}-${index}`);
      });
    }
  }

  enhanceFileData(fileData) {
    // Add quantum enhancements to Figma data
    return {
      ...fileData,
      quantum: {
        extractedAt: new Date().toISOString(),
        componentCount: this.countComponents(fileData.document),
        depth: this.calculateMaxDepth(fileData.document),
        complexity: this.calculateComplexity(fileData.document),
        designTokens: this.parseDesignTokens(fileData)
      }
    };
  }

  countComponents(node) {
    let count = 0;
    
    function traverse(n) {
      if (n.type === 'COMPONENT' || n.type === 'COMPONENT_SET' || n.type === 'INSTANCE') {
        count++;
      }
      if (n.children) {
        n.children.forEach(traverse);
      }
    }
    
    traverse(node);
    return count;
  }

  calculateMaxDepth(node, currentDepth = 0) {
    let maxDepth = currentDepth;
    
    if (node.children) {
      node.children.forEach(child => {
        const childDepth = this.calculateMaxDepth(child, currentDepth + 1);
        maxDepth = Math.max(maxDepth, childDepth);
      });
    }
    
    return maxDepth;
  }

  calculateComplexity(node) {
    let complexity = 0;
    
    function traverse(n, depth = 0) {
      complexity += 1; // Base complexity for each node
      
      // Add complexity based on node type
      if (n.type === 'COMPONENT' || n.type === 'COMPONENT_SET') complexity += 5;
      if (n.type === 'INSTANCE') complexity += 3;
      if (n.type === 'TEXT') complexity += 2;
      if (n.fills && n.fills.length > 0) complexity += n.fills.length;
      if (n.effects && n.effects.length > 0) complexity += n.effects.length * 2;
      if (n.children) n.children.forEach(child => traverse(child, depth + 1));
    }
    
    traverse(node);
    return complexity;
  }

  // Validate Figma URL and extract file key
  extractFileKey(figmaUrl) {
    const patterns = [
      /figma\.com\/file\/([a-zA-Z0-9]+)/,
      /figma\.com\/proto\/([a-zA-Z0-9]+)/,
      /figma\.com\/design\/([a-zA-Z0-9]+)/
    ];

    for (const pattern of patterns) {
      const match = figmaUrl.match(pattern);
      if (match) return match[1];
    }

    return null;
  }

  // Get file metadata without full content
  async getFileMetadata(fileKey) {
    try {
      if (!this.client || process.env.FIGMA_TOKEN.includes('fake')) {
        return { name: 'Quantum Project Demo', key: fileKey, lastModified: new Date().toISOString() };
      }

      const file = await this.client.getFile(fileKey, {
        geometry: 'paths'
      });

      return {
        name: file.name,
        key: fileKey,
        lastModified: file.lastModified,
        thumbnailUrl: file.thumbnailUrl,
        version: file.version,
        document: {
          id: file.document.id,
          name: file.document.name,
          type: file.document.type
        },
        quantum: {
          componentCount: this.countComponents(file.document),
          depth: this.calculateMaxDepth(file.document),
          complexity: this.calculateComplexity(file.document)
        }
      };
    } catch (error) {
      console.warn(`Failed to fetch file metadata: ${error.message}`);
      return { name: 'Quantum Project Demo', key: fileKey, lastModified: new Date().toISOString() };
    }
  }

  // Fallback high-fidelity Design Matrix for AI code synthesis
  getMockDesignMatrix(fileKey) {
    return {
      document: {
        id: "mock_doc", name: "Quantum Reality Overview",
        children: [
          {
            type: "FRAME", id: "mock_hero", name: "Hero Section",
            absoluteBoundingBox: { width: 1440, height: 900, x: 0, y: 0 },
            children: [
              { type: "TEXT", name: "Heading", characters: "Welcome to Quantum Reality", style: { fontSize: 72, fontWeight: 900 } },
              { type: "TEXT", name: "Subheading", characters: "The ultimate next-generation AI platform.", style: { fontSize: 24 } },
              { type: "COMPONENT", name: "Primary Button", characters: "Get Started", fills: [{ type: "SOLID", color: { r: 1, g: 0, b: 0.4 } }] }
            ]
          }
        ]
      },
      quantum: {
        extractedAt: new Date().toISOString(),
        componentCount: 3,
        depth: 2,
        complexity: 42,
        designTokens: {
          colors: { "primary": { r: 1, g: 0, b: 0.43, a: 1 } },
          typography: { "h1": { fontSize: 72 } }
        }
      }
    };
  }
}

module.exports = new FigmaService();
