class HtmlGenerator {
  constructor() {
    this.doctype = '<!DOCTYPE html>';
    this.baseStructure = {
      html: {
        attributes: { lang: 'en' },
        head: {
          title: 'Generated Website',
          meta: [],
          links: [],
          styles: []
        },
        body: {
          classes: [],
          content: []
        }
      }
    };
  }

  generateHtml(designData, options = {}) {
    try {
      const htmlStructure = this.buildHtmlStructure(designData, options);
      const htmlString = this.renderHtml(htmlStructure);
      return htmlString;
    } catch (error) {
      throw new Error(`HTML generation failed: ${error.message}`);
    }
  }

  buildHtmlStructure(designData, options = {}) {
    const structure = { ...this.baseStructure };
    
    // Set language
    structure.html.attributes.lang = options.language || 'en';
    
    // Set title
    structure.html.head.title = designData.pages[0]?.name || 'Generated Website';
    
    // Add meta tags
    structure.html.head.meta = this.generateMetaTags(designData, options);
    
    // Add CSS links
    structure.html.head.links = this.generateCssLinks(options);
    
    // Generate body content
    structure.html.body.content = this.generateBodyContent(designData, options);
    
    // Add body classes
    structure.html.body.classes = this.generateBodyClasses(options);
    
    return structure;
  }

  generateMetaTags(designData, options) {
    const metaTags = [
      { charset: 'UTF-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
      { name: 'description', content: designData.pages[0]?.name || 'Generated website' },
      { 'http-equiv': 'X-UA-Compatible', content: 'IE=edge' }
    ];

    // Add language meta tag
    if (options.language) {
      metaTags.push({ property: 'og:locale', content: options.language });
    }

    return metaTags;
  }

  generateCssLinks(options) {
    const links = [
      { rel: 'stylesheet', href: 'styles/main.css' }
    ];

    // Add responsive CSS
    if (options.responsive !== false) {
      links.push({ rel: 'stylesheet', href: 'styles/responsive.css' });
    }

    return links;
  }

  generateBodyContent(designData, options) {
    const content = [];
    
    // Process each page
    designData.pages.forEach(page => {
      const pageContent = this.generatePageContent(page, options);
      content.push(...pageContent);
    });
    
    return content;
  }

  generatePageContent(page, options) {
    const content = [];
    
    // Generate sections
    if (page.sections) {
      page.sections.forEach(section => {
        const sectionHtml = this.generateSection(section, options);
        content.push(sectionHtml);
      });
    }
    
    return content;
  }

  generateSection(section, options) {
    const sectionClasses = [`section-${section.type}`, 'generated-section'];
    
    if (section.cssProperties) {
      sectionClasses.push('custom-styled');
    }
    
    const sectionAttributes = {
      class: sectionClasses.join(' '),
      id: `section-${section.id}`,
      'data-section-type': section.type
    };
    
    // Add responsive classes
    if (options.responsive !== false) {
      sectionAttributes.class += ' responsive-section';
    }
    
    const elementsHtml = this.generateSectionElements(section.elements, options);
    
    return `
    <section ${this.renderAttributes(sectionAttributes)}>
      ${elementsHtml.join('\n      ')}
    </section>`;
  }

  generateSectionElements(elements, options) {
    return elements.map(element => this.generateElement(element, options));
  }

  generateElement(element, options) {
    const elementTag = this.getElementTag(element.type);
    const elementAttributes = this.getElementAttributes(element, options);
    const elementContent = this.getElementContent(element, options);
    
    return `<${elementTag} ${this.renderAttributes(elementAttributes)}>${elementContent}</${elementTag}>`;
  }

  getElementTag(elementType) {
    const tagMap = {
      'TEXT': 'p',
      'RECTANGLE': 'div',
      'ELLIPSE': 'div',
      'COMPONENT': 'div',
      'INSTANCE': 'div',
      'FRAME': 'div',
      'GROUP': 'div'
    };
    
    return tagMap[elementType] || 'div';
  }

  getElementAttributes(element, options) {
    const attributes = {
      class: `element-${element.type.toLowerCase()}`,
      id: `element-${element.id}`
    };
    
    // Add responsive classes
    if (options.responsive !== false && element.responsiveClasses) {
      attributes.class += ' ' + element.responsiveClasses.join(' ');
    }
    
    // Add positioning styles
    if (element.position) {
      attributes.style = `position: absolute; left: ${element.position.x}px; top: ${element.position.y}px;`;
    }
    
    // Add size styles
    if (element.size) {
      attributes.style = (attributes.style || '') + ` width: ${element.size.width}px; height: ${element.size.height}px;`;
    }
    
    return attributes;
  }

  getElementContent(element, options) {
    if (element.type === 'TEXT') {
      return element.name || 'Sample Text';
    }
    
    if (element.componentRef && element.componentRef.name) {
      return element.componentRef.name;
    }
    
    return '';
  }

  renderAttributes(attributes) {
    return Object.entries(attributes)
      .map(([key, value]) => {
        if (typeof value === 'object' && value !== null) {
          if (Array.isArray(value)) {
            return `${key}="${value.join(' ')}"`;
          }
          return `${key}='${JSON.stringify(value)}'`;
        }
        return `${key}="${value}"`;
      })
      .join(' ');
  }

  renderHtml(structure) {
    const { html } = structure;
    
    const headContent = this.renderHead(html.head);
    const bodyContent = this.renderBody(html.body);
    
    return `${this.doctype}
<html ${this.renderAttributes(html.attributes)}>
  <head>
    ${headContent}
  </head>
  <body ${html.body.classes.length ? `class="${html.body.classes.join(' ')}"` : ''}>
    ${bodyContent}
  </body>
</html>`;
  }

  renderHead(head) {
    const metaTags = head.meta.map(meta => {
      const attrs = Object.entries(meta).map(([key, value]) => `${key}="${value}"`).join(' ');
      return `    <meta ${attrs}>`;
    }).join('\n');
    
    const linkTags = head.links.map(link => {
      const attrs = Object.entries(link).map(([key, value]) => `${key}="${value}"`).join(' ');
      return `    <link ${attrs}>`;
    }).join('\n');
    
    const styleTags = head.styles.map(style => `    <style>${style}</style>`).join('\n');
    
    return `${metaTags}
    <title>${head.title}</title>
${linkTags}${styleTags ? `\n${styleTags}` : ''}`;
  }

  renderBody(body) {
    return body.content.join('\n    ');
  }

  generateBodyClasses(options) {
    const classes = ['generated-body'];
    
    if (options.language) {
      classes.push(`lang-${options.language}`);
    }
    
    if (options.responsive !== false) {
      classes.push('responsive-enabled');
    }
    
    return classes;
  }

  // Utility methods for advanced features
  addAccessibilityFeatures(htmlContent) {
    // Add ARIA labels and roles
    return htmlContent.replace(/<(\w+)([^>]*>)/g, (match, tag, rest) => {
      if (['header', 'nav', 'main', 'article', 'section', 'aside', 'footer'].includes(tag)) {
        const role = tag;
        return `<${tag} role="${role}"${rest}`;
      }
      return match;
    });
  }

  optimizeForPerformance(htmlContent) {
    // Minify HTML (basic implementation)
    return htmlContent
      .replace(/\n\s*/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  addAnalyticsTracking(htmlContent, trackingId) {
    if (!trackingId) return htmlContent;
    
    const analyticsScript = `
    <!-- Global site tag (gtag.js) - Google Analytics -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=${trackingId}"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${trackingId}');
    </script>`;
    
    return htmlContent.replace('</head>', `${analyticsScript}\n  </head>`);
  }
}

module.exports = HtmlGenerator;
