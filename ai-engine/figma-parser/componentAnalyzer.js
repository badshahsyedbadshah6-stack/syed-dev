class ComponentAnalyzer {
  constructor() {
    this.semanticTypes = [
      'header', 'navigation', 'hero', 'section', 'card', 
      'button', 'form', 'input', 'footer', 'sidebar'
    ];
  }

  analyzeComponents(components) {
    return components.map(component => ({
      ...component,
      semanticType: this.identifySemanticType(component),
      complexity: this.calculateComplexity(component),
      responsiveProperties: this.extractResponsiveProperties(component),
      accessibilityScore: this.calculateAccessibilityScore(component)
    }));
  }

  identifySemanticType(component) {
    const componentName = component.name.toLowerCase();
    
    // Check for exact matches
    for (const type of this.semanticTypes) {
      if (componentName.includes(type)) {
        return type;
      }
    }

    // Check for partial matches and patterns
    if (componentName.includes('btn') || componentName.includes('button')) {
      return 'button';
    }
    
    if (componentName.includes('nav') || componentName.includes('menu')) {
      return 'navigation';
    }
    
    if (componentName.includes('card') || componentName.includes('tile')) {
      return 'card';
    }
    
    if (componentName.includes('form') || componentName.includes('input')) {
      return 'form';
    }

    // Default fallback based on component properties
    return this.inferFromProperties(component);
  }

  inferFromProperties(component) {
    const { width, height, fills, children = [] } = component;
    
    // Simple heuristics based on dimensions and properties
    if (width > 800 && height < 200) {
      return 'header';
    }
    
    if (width > 800 && height > 400) {
      return 'section';
    }
    
    if (children.length > 3 && width < 300) {
      return 'card';
    }
    
    return 'generic';
  }

  calculateComplexity(component) {
    let complexity = 1;
    
    // Factor in number of children
    if (component.children && component.children.length > 0) {
      complexity += component.children.length * 0.5;
    }
    
    // Factor in number of fills/strokes
    if (component.fills && component.fills.length > 1) {
      complexity += component.fills.length * 0.3;
    }
    
    if (component.strokes && component.strokes.length > 0) {
      complexity += component.strokes.length * 0.2;
    }
    
    // Factor in effects
    if (component.effects && component.effects.length > 0) {
      complexity += component.effects.length * 0.4;
    }
    
    return Math.min(Math.round(complexity * 10) / 10, 10); // Cap at 10
  }

  extractResponsiveProperties(component) {
    const props = {};
    
    // Extract potential responsive breakpoints
    if (component.constraints) {
      props.constraints = component.constraints;
    }
    
    // Extract sizing information
    if (component.absoluteBoundingBox) {
      props.dimensions = {
        width: component.absoluteBoundingBox.width,
        height: component.absoluteBoundingBox.height
      };
    }
    
    // Extract layout properties
    if (component.layoutMode) {
      props.layoutMode = component.layoutMode;
    }
    
    if (component.itemSpacing) {
      props.itemSpacing = component.itemSpacing;
    }
    
    return props;
  }

  calculateAccessibilityScore(component) {
    let score = 5; // Base score
    
    // Check for contrast (simplified)
    if (component.fills && component.fills.length > 0) {
      const fill = component.fills[0];
      if (fill.color && fill.color.r && fill.color.g && fill.color.b) {
        const brightness = (fill.color.r * 299 + fill.color.g * 587 + fill.color.b * 114) / 1000;
        if (brightness > 0.7) {
          score += 1; // Light background, likely good contrast
        } else {
          score -= 1; // Dark background, check text color
        }
      }
    }
    
    // Check for text elements
    if (component.type === 'TEXT') {
      score += 2; // Text elements are important for accessibility
    }
    
    // Check for interactive elements
    if (component.type === 'COMPONENT' && component.name.toLowerCase().includes('button')) {
      score += 1; // Interactive elements
    }
    
    return Math.max(1, Math.min(score, 10)); // Clamp between 1-10
  }

  generateComponentMetadata(components) {
    const metadata = {
      totalComponents: components.length,
      componentTypes: {},
      complexityDistribution: {},
      accessibilitySummary: {
        high: 0,
        medium: 0,
        low: 0
      }
    };

    components.forEach(component => {
      // Count component types
      const type = component.semanticType;
      metadata.componentTypes[type] = (metadata.componentTypes[type] || 0) + 1;

      // Distribution by complexity
      const complexityTier = Math.ceil(component.complexity);
      metadata.complexityDistribution[complexityTier] = 
        (metadata.complexityDistribution[complexityTier] || 0) + 1;

      // Accessibility summary
      if (component.accessibilityScore >= 7) {
        metadata.accessibilitySummary.high++;
      } else if (component.accessibilityScore >= 4) {
        metadata.accessibilitySummary.medium++;
      } else {
        metadata.accessibilitySummary.low++;
      }
    });

    return metadata;
  }
}

module.exports = ComponentAnalyzer;
