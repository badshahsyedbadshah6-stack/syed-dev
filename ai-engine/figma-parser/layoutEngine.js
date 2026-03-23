class LayoutEngine {
  constructor() {
    this.breakpoints = {
      mobile: 768,
      tablet: 1024,
      desktop: 1200,
      large: 1440
    };
    
    this.gridSystems = {
      bootstrap: { columns: 12, gutter: 30 },
      custom: { columns: 8, gutter: 20 }
    };
  }

  generateResponsiveLayout(pages, components) {
    const layout = {
      breakpoints: this.breakpoints,
      pages: pages.map(page => this.processPage(page, components)),
      gridSystem: this.gridSystems.bootstrap
    };

    return layout;
  }

  processPage(page, components) {
    return {
      id: page.id,
      name: page.name,
      sections: this.extractSections(page.elements, components),
      layoutStructure: this.analyzeLayoutStructure(page.elements)
    };
  }

  extractSections(elements, components) {
    const sections = [];
    const processedElements = new Set();

    elements.forEach(element => {
      if (processedElements.has(element.id)) return;

      const section = this.createSectionFromElement(element, components, processedElements);
      if (section) {
        sections.push(section);
      }
    });

    return sections;
  }

  createSectionFromElement(element, components, processedElements) {
    processedElements.add(element.id);

    // Determine section type based on element properties
    const sectionType = this.determineSectionType(element);
    
    return {
      id: element.id,
      type: sectionType,
      position: { x: element.x, y: element.y },
      size: { width: element.width, height: element.height },
      elements: this.extractSectionElements(element, components),
      responsiveBehavior: this.generateResponsiveBehavior(element),
      cssProperties: this.extractCSSProperties(element)
    };
  }

  determineSectionType(element) {
    // Logic to determine section type based on element properties
    if (element.height > 400) return 'hero';
    if (element.name && element.name.toLowerCase().includes('header')) return 'header';
    if (element.name && element.name.toLowerCase().includes('footer')) return 'footer';
    if (element.children && element.children.length > 5) return 'content';
    return 'generic';
  }

  extractSectionElements(element, components) {
    const elements = [];
    
    if (element.children) {
      element.children.forEach(child => {
        elements.push({
          id: child.id,
          type: child.type,
          name: child.name,
          position: { x: child.x, y: child.y },
          size: { width: child.width, height: child.height },
          componentRef: this.findMatchingComponent(child, components)
        });
      });
    }

    return elements;
  }

  findMatchingComponent(element, components) {
    // Try to find a matching component for this element
    return components.find(comp => 
      comp.name.toLowerCase() === element.name.toLowerCase() ||
      comp.id === element.componentId
    ) || null;
  }

  generateResponsiveBehavior(element) {
    return {
      mobile: {
        width: '100%',
        flexDirection: 'column'
      },
      tablet: {
        width: element.width > 768 ? '100%' : `${element.width}px`,
        flexDirection: 'row'
      },
      desktop: {
        width: `${element.width}px`,
        flexDirection: 'row'
      }
    };
  }

  extractCSSProperties(element) {
    const css = {};
    
    // Background color
    if (element.fills && element.fills.length > 0) {
      const fill = element.fills[0];
      if (fill.color) {
        css.backgroundColor = `rgba(${fill.color.r * 255}, ${fill.color.g * 255}, ${fill.color.b * 255}, ${fill.color.a || 1})`;
      }
    }
    
    // Border
    if (element.strokes && element.strokes.length > 0) {
      const stroke = element.strokes[0];
      if (stroke.color) {
        css.borderColor = `rgba(${stroke.color.r * 255}, ${stroke.color.g * 255}, ${stroke.color.b * 255}, ${stroke.color.a || 1})`;
        css.borderWidth = '1px';
        css.borderStyle = 'solid';
      }
    }
    
    // Padding/Margin from constraints
    if (element.constraints) {
      css.position = element.constraints.vertical || element.constraints.horizontal ? 'absolute' : 'relative';
    }
    
    return css;
  }

  analyzeLayoutStructure(elements) {
    const structure = {
      totalElements: elements.length,
      elementTypes: {},
      layoutPattern: 'unknown',
      complexity: 0
    };

    // Count element types
    elements.forEach(element => {
      const type = element.type;
      structure.elementTypes[type] = (structure.elementTypes[type] || 0) + 1;
    });

    // Determine layout pattern
    const hasHeader = elements.some(el => el.name && el.name.toLowerCase().includes('header'));
    const hasFooter = elements.some(el => el.name && el.name.toLowerCase().includes('footer'));
    const hasNavigation = elements.some(el => el.name && (el.name.toLowerCase().includes('nav') || el.name.toLowerCase().includes('menu')));

    if (hasHeader && hasFooter && hasNavigation) {
      structure.layoutPattern = 'standard';
    } else if (hasHeader && hasFooter) {
      structure.layoutPattern = 'simple';
    } else {
      structure.layoutPattern = 'minimal';
    }

    // Calculate complexity
    structure.complexity = Object.keys(structure.elementTypes).length;

    return structure;
  }

  optimizeLayoutForResponsive(layout) {
    // Optimize layout for better responsive behavior
    layout.pages.forEach(page => {
      page.sections.forEach(section => {
        // Adjust widths for different breakpoints
        Object.keys(section.responsiveBehavior).forEach(breakpoint => {
          const behavior = section.responsiveBehavior[breakpoint];
          if (behavior.width === '100%') {
            // Ensure proper flex behavior
            behavior.display = 'flex';
            behavior.flexWrap = 'wrap';
          }
        });

        // Optimize section elements
        section.elements.forEach(element => {
          // Add responsive classes or properties
          element.responsiveClasses = this.generateResponsiveClasses(element);
        });
      });
    });

    return layout;
  }

  generateResponsiveClasses(element) {
    const classes = [];
    
    if (element.size.width > 300) {
      classes.push('col-lg-6', 'col-md-12');
    } else if (element.size.width > 150) {
      classes.push('col-lg-4', 'col-md-6', 'col-sm-12');
    } else {
      classes.push('col-lg-2', 'col-md-4', 'col-sm-6', 'col-xs-12');
    }
    
    return classes;
  }
}

module.exports = LayoutEngine;
