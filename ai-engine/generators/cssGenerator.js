class CssGenerator {
  constructor() {
    this.breakpoints = {
      mobile: 768,
      tablet: 1024,
      desktop: 1200,
      large: 1440
    };
    
    this.baseStyles = {
      reset: this.generateResetStyles(),
      typography: this.generateTypographyStyles(),
      layout: this.generateLayoutStyles(),
      components: this.generateComponentStyles()
    };
  }

  generateCss(designData, options = {}) {
    try {
      const cssSections = [];
      
      // Add reset styles
      cssSections.push('/* Reset Styles */');
      cssSections.push(this.baseStyles.reset);
      
      // Add design system styles
      if (designData.designTokens) {
        cssSections.push('/* Design Tokens */');
        cssSections.push(this.generateDesignTokenStyles(designData.designTokens));
      }
      
      // Add typography styles
      cssSections.push('/* Typography */');
      cssSections.push(this.baseStyles.typography);
      
      // Add layout styles
      cssSections.push('/* Layout */');
      cssSections.push(this.baseStyles.layout);
      
      // Add component styles
      cssSections.push('/* Components */');
      cssSections.push(this.baseStyles.components);
      
      // Add responsive styles
      if (options.responsive !== false) {
        cssSections.push('/* Responsive Styles */');
        cssSections.push(this.generateResponsiveStyles(designData, options));
      }
      
      // Add custom styles from design
      cssSections.push('/* Custom Styles */');
      cssSections.push(this.generateCustomStyles(designData, options));
      
      return cssSections.join('\n\n');
    } catch (error) {
      throw new Error(`CSS generation failed: ${error.message}`);
    }
  }

  generateResetStyles() {
    return `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.6;
  color: #333;
}

img {
  max-width: 100%;
  height: auto;
}

a {
  text-decoration: none;
  color: inherit;
}`;
  }

  generateTypographyStyles() {
    return `.heading-1 {
  font-size: 2.5rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 1rem;
}

.heading-2 {
  font-size: 2rem;
  font-weight: 600;
  line-height: 1.3;
  margin-bottom: 0.8rem;
}

.heading-3 {
  font-size: 1.5rem;
  font-weight: 600;
  line-height: 1.4;
  margin-bottom: 0.6rem;
}

.paragraph {
  font-size: 1rem;
  margin-bottom: 1rem;
}

.small-text {
  font-size: 0.875rem;
  color: #666;
}`;
  }

  generateLayoutStyles() {
    return `.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.row {
  display: flex;
  flex-wrap: wrap;
  margin: 0 -0.5rem;
}

.col {
  padding: 0 0.5rem;
}

.section {
  padding: 2rem 0;
}

.section-header {
  text-align: center;
  margin-bottom: 2rem;
}

.btn {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  text-align: center;
  text-decoration: none;
  transition: all 0.3s ease;
}`;
  }

  generateComponentStyles() {
    return `.card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  padding: 1.5rem;
  margin-bottom: 1rem;
}

.card-header {
  margin-bottom: 1rem;
}

.card-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0 0 0.5rem 0;
}

.card-content {
  color: #666;
}

.hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-align: center;
  padding: 4rem 1rem;
}

.hero h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.hero p {
  font-size: 1.25rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}`;
  }

  generateDesignTokenStyles(designTokens) {
    const styles = [];
    
    // Color variables
    if (designTokens.colors) {
      styles.push('/* Color Tokens */');
      Object.entries(designTokens.colors).forEach(([name, color]) => {
        styles.push(`--color-${name}: ${color.value || '#000000'};`);
      });
    }
    
    // Typography variables
    if (designTokens.typography) {
      styles.push('/* Typography Tokens */');
      Object.entries(designTokens.typography).forEach(([name, typo]) => {
        styles.push(`--font-${name}: ${typo.value || 'Arial'};`);
      });
    }
    
    // Spacing variables
    if (designTokens.spacing) {
      styles.push('/* Spacing Tokens */');
      Object.entries(designTokens.spacing).forEach(([name, spacing]) => {
        styles.push(`--spacing-${name}: ${spacing}px;`);
      });
    }
    
    return `:root {
  ${styles.join('\n  ')}
}`;
  }

  generateResponsiveStyles(designData, options) {
    const responsiveStyles = [];
    
    // Mobile first styles
    responsiveStyles.push('/* Mobile Styles (Default) */');
    responsiveStyles.push(this.generateMobileStyles());
    
    // Tablet styles
    responsiveStyles.push(`/* Tablet Styles (${this.breakpoints.mobile + 1}px - ${this.breakpoints.tablet}px) */`);
    responsiveStyles.push(`@media (min-width: ${this.breakpoints.mobile + 1}px) {`);
    responsiveStyles.push(this.generateTabletStyles());
    responsiveStyles.push('}');
    
    // Desktop styles
    responsiveStyles.push(`/* Desktop Styles (${this.breakpoints.tablet + 1}px - ${this.breakpoints.desktop}px) */`);
    responsiveStyles.push(`@media (min-width: ${this.breakpoints.tablet + 1}px) {`);
    responsiveStyles.push(this.generateDesktopStyles());
    responsiveStyles.push('}');
    
    // Large screen styles
    responsiveStyles.push(`/* Large Screen Styles (${this.breakpoints.desktop + 1}px+) */`);
    responsiveStyles.push(`@media (min-width: ${this.breakpoints.desktop + 1}px) {`);
    responsiveStyles.push(this.generateLargeScreenStyles());
    responsiveStyles.push('}');
    
    return responsiveStyles.join('\n');
  }

  generateMobileStyles() {
    return `.container {
  padding: 0 1rem;
}

.hero h1 {
  font-size: 2rem;
}

.hero p {
  font-size: 1rem;
}

.section {
  padding: 1.5rem 0;
}`;
  }

  generateTabletStyles() {
    return `.container {
  padding: 0 1.5rem;
}

.hero {
  padding: 3rem 1.5rem;
}

.hero h1 {
  font-size: 2.5rem;
}

.row {
  margin: 0 -0.75rem;
}

.col {
  padding: 0 0.75rem;
}`;
  }

  generateDesktopStyles() {
    return `.container {
  max-width: 1200px;
  padding: 0 2rem;
}

.hero {
  padding: 5rem 2rem;
}

.hero h1 {
  font-size: 3rem;
}

.section {
  padding: 3rem 0;
}

.row {
  margin: 0 -1rem;
}

.col {
  padding: 0 1rem;
}`;
  }

  generateLargeScreenStyles() {
    return `.container {
  max-width: 1400px;
}

.hero {
  padding: 6rem 2rem;
}

.hero h1 {
  font-size: 3.5rem;
}`;
  }

  generateCustomStyles(designData, options) {
    const customStyles = [];
    
    // Generate styles for pages
    if (designData.pages) {
      designData.pages.forEach(page => {
        if (page.cssProperties) {
          customStyles.push(`/* Page: ${page.name} */`);
          customStyles.push(this.generatePageStyles(page));
        }
      });
    }
    
    // Generate styles for components
    if (designData.components) {
      customStyles.push('/* Component Styles */');
      designData.components.forEach(component => {
        if (component.cssProperties) {
          customStyles.push(this.generateComponentSpecificStyles(component));
        }
      });
    }
    
    return customStyles.join('\n\n');
  }

  generatePageStyles(page) {
    const styles = [];
    
    if (page.cssProperties) {
      styles.push(`.page-${page.id} {`);
      Object.entries(page.cssProperties).forEach(([property, value]) => {
        styles.push(`  ${property}: ${value};`);
      });
      styles.push('}');
    }
    
    return styles.join('\n');
  }

  generateComponentSpecificStyles(component) {
    const styles = [];
    
    if (component.cssProperties) {
      styles.push(`.component-${component.id} {`);
      Object.entries(component.cssProperties).forEach(([property, value]) => {
        styles.push(`  ${property}: ${value};`);
      });
      styles.push('}');
    }
    
    return styles.join('\n');
  }

  // Utility methods
  addAnimationStyles(cssContent) {
    const animations = `
/* Animations */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.fade-in {
  animation: fadeIn 0.6s ease-out;
}

@keyframes slideInLeft {
  from { transform: translateX(-100%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

.slide-in-left {
  animation: slideInLeft 0.5s ease-out;
}`;
    
    return cssContent + '\n' + animations;
  }

  optimizeForPerformance(cssContent) {
    // Remove extra whitespace and comments for production
    return cssContent
      .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
      .replace(/\n\s*\n/g, '\n') // Remove extra newlines
      .replace(/\s+/g, ' ') // Collapse whitespace
      .trim();
  }

  generatePrintStyles() {
    return `@media print {
  .no-print { display: none !important; }
  body { font-size: 12pt; }
  a[href]:after { content: " (" attr(href) ")"; }
}`;
  }
}

module.exports = CssGenerator;
