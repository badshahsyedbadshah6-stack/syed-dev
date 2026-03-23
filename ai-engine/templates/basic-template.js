const basicTemplate = {
  name: 'Basic Template',
  description: 'A clean, minimal template perfect for portfolios and small business websites',
  category: 'business',
  structure: {
    pages: [
      {
        id: 'home',
        name: 'Home',
        sections: [
          {
            id: 'hero',
            type: 'hero',
            elements: [
              { type: 'TEXT', name: 'Welcome to Our Website', position: { x: 100, y: 100 } },
              { type: 'TEXT', name: 'Discover amazing things', position: { x: 100, y: 200 } }
            ]
          },
          {
            id: 'features',
            type: 'features',
            elements: [
              { type: 'TEXT', name: 'Our Features', position: { x: 100, y: 300 } }
            ]
          },
          {
            id: 'footer',
            type: 'footer',
            elements: [
              { type: 'TEXT', name: '© 2023 Your Company', position: { x: 100, y: 400 } }
            ]
          }
        ]
      }
    ]
  },
  styles: {
    colors: {
      primary: '#007bff',
      secondary: '#6c757d',
      accent: '#28a745',
      background: '#ffffff',
      text: '#333333'
    },
    typography: {
      headingFont: 'Arial, sans-serif',
      bodyFont: 'Georgia, serif',
      baseSize: '16px'
    },
    spacing: {
      sectionPadding: '2rem',
      elementMargin: '1rem'
    }
  },
  components: [
    {
      id: 'header',
      name: 'Main Header',
      type: 'header'
    },
    {
      id: 'navigation',
      name: 'Main Navigation',
      type: 'navigation'
    },
    {
      id: 'cta-button',
      name: 'Call to Action Button',
      type: 'button'
    }
  ],
  responsive: {
    breakpoints: {
      mobile: 768,
      tablet: 1024,
      desktop: 1200
    },
    mobileFirst: true
  },
  languages: ['en', 'es', 'fr', 'de']
};

module.exports = basicTemplate;
