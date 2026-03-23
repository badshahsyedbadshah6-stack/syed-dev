class DesignExtractor {
  constructor() {
    this.supportedTypes = [
      'FRAME', 'GROUP', 'COMPONENT', 'INSTANCE', 
      'TEXT', 'RECTANGLE', 'ELLIPSE', 'LINE',
      'POLYGON', 'STAR', 'VECTOR', 'BOOLEAN_OPERATION'
    ];
  }

  extractDesignData(figmaFile) {
    const designData = {
      pages: [],
      components: [],
      styles: {},
      assets: []
    };

    // Extract pages
    if (figmaFile.document && figmaFile.document.children) {
      figmaFile.document.children.forEach(page => {
        if (page.type === 'CANVAS') {
          designData.pages.push(this.extractPageData(page));
        }
      });
    }

    // Extract styles
    if (figmaFile.styles) {
      designData.styles = this.extractStyles(figmaFile.styles);
    }

    // Extract components
    designData.components = this.extractAllComponents(figmaFile.document);

    return designData;
  }

  extractPageData(page) {
    return {
      id: page.id,
      name: page.name,
      backgroundColor: page.backgroundColor,
      prototypeStartNodeID: page.prototypeStartNodeID,
      elements: this.extractElements(page.children || [])
    };
  }

  extractElements(elements) {
    const extracted = [];
    
    elements.forEach(element => {
      if (this.supportedTypes.includes(element.type)) {
        const extractedElement = this.extractElement(element);
        if (extractedElement) {
          extracted.push(extractedElement);
        }
        
        // Recursively extract children
        if (element.children && element.children.length > 0) {
          extractedElement.children = this.extractElements(element.children);
        }
      }
    });
    
    return extracted;
  }

  extractElement(element) {
    const baseElement = {
      id: element.id,
      type: element.type,
      name: element.name,
      x: element.absoluteBoundingBox?.x || 0,
      y: element.absoluteBoundingBox?.y || 0,
      width: element.absoluteBoundingBox?.width || 0,
      height: element.absoluteBoundingBox?.height || 0,
      rotation: element.rotation || 0,
      fills: element.fills || [],
      strokes: element.strokes || [],
      effects: element.effects || []
    };

    // Add type-specific properties
    switch (element.type) {
      case 'TEXT':
        return {
          ...baseElement,
          characters: element.characters || '',
          style: element.style || {},
          fontSize: element.fontSize || 16,
          fontFamily: element.fontFamily || 'Arial'
        };
      
      case 'RECTANGLE':
      case 'ELLIPSE':
      case 'POLYGON':
        return {
          ...baseElement,
          cornerRadius: element.cornerRadius || 0,
          constraints: element.constraints || {}
        };
      
      case 'COMPONENT':
      case 'INSTANCE':
        return {
          ...baseElement,
          componentId: element.componentId,
          overrides: element.overrides || {}
        };
      
      default:
        return baseElement;
    }
  }

  extractStyles(styles) {
    const extractedStyles = {
      fills: {},
      texts: {},
      effects: {},
      grids: {}
    };

    Object.entries(styles).forEach(([id, style]) => {
      switch (style.styleType) {
        case 'FILL':
          extractedStyles.fills[id] = style;
          break;
        case 'TEXT':
          extractedStyles.texts[id] = style;
          break;
        case 'EFFECT':
          extractedStyles.effects[id] = style;
          break;
        case 'GRID':
          extractedStyles.grids[id] = style;
          break;
      }
    });

    return extractedStyles;
  }

  extractAllComponents(document) {
    const components = [];

    function traverse(node) {
      if (node.type === 'COMPONENT' || node.type === 'COMPONENT_SET') {
        components.push({
          id: node.id,
          name: node.name,
          type: node.type,
          description: node.description || '',
          remote: node.remote || false,
          key: node.key || ''
        });
      }

      if (node.children) {
        node.children.forEach(traverse);
      }
    }

    traverse(document);
    return components;
  }

  extractDesignTokens(designData) {
    const tokens = {
      colors: this.extractColorTokens(designData),
      typography: this.extractTypographyTokens(designData),
      spacing: this.extractSpacingTokens(designData),
      breakpoints: this.extractBreakpointTokens()
    };

    return tokens;
  }

  extractColorTokens(designData) {
    const colors = {};
    
    // Extract from fills
    if (designData.styles.fills) {
      Object.entries(designData.styles.fills).forEach(([id, style]) => {
        if (style.name) {
          colors[style.name.replace(/\s+/g, '-').toLowerCase()] = style;
        }
      });
    }

    return colors;
  }

  extractTypographyTokens(designData) {
    const typography = {};
    
    // Extract from text styles
    if (designData.styles.texts) {
      Object.entries(designData.styles.texts).forEach(([id, style]) => {
        if (style.name) {
          typography[style.name.replace(/\s+/g, '-').toLowerCase()] = style;
        }
      });
    }

    return typography;
  }

  extractSpacingTokens(designData) {
    // This would typically come from a design system or be calculated
    return {
      xs: 4,
      sm: 8,
      md: 16,
      lg: 24,
      xl: 32,
      xxl: 48
    };
  }

  extractBreakpointTokens() {
    return {
      mobile: 768,
      tablet: 1024,
      desktop: 1200,
      large: 1440
    };
  }
}

module.exports = DesignExtractor;
