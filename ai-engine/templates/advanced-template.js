const advancedTemplate = {
  name: 'Advanced Template',
  description: 'A feature-rich template with modern design elements and advanced functionality',
  category: 'ecommerce',
  structure: {
    pages: [
      {
        id: 'home',
        name: 'Home Page',
        sections: [
          {
            id: 'mega-hero',
            type: 'hero',
            elements: [
              { type: 'TEXT', name: 'Welcome to Our Advanced Platform', position: { x: 50, y: 50 } },
              { type: 'TEXT', name: 'Experience the future of web design', position: { x: 50, y: 150 } },
              { type: 'COMPONENT', name: 'Primary CTA Button', position: { x: 50, y: 250 } }
            ]
          },
          {
            id: 'services-showcase',
            type: 'services',
            elements: [
              { type: 'TEXT', name: 'Our Premium Services', position: { x: 50, y: 350 } },
              { type: 'COMPONENT', name: 'Service Card 1', position: { x: 50, y: 450 } },
              { type: 'COMPONENT', name: 'Service Card 2', position: { x: 300, y: 450 } },
              { type: 'COMPONENT', name: 'Service Card 3', position: { x: 550, y: 450 } }
            ]
          },
          {
            id: 'testimonials',
            type: 'testimonials',
            elements: [
              { type: 'TEXT', name: 'What Our Clients Say', position: { x: 50, y: 600 } }
            ]
          },
          {
            id: 'cta-section',
            type: 'call-to-action',
            elements: [
              { type: 'TEXT', name: 'Ready to Get Started?', position: { x: 50, y: 700 } }
            ]
          },
          {
            id: 'comprehensive-footer',
            type: 'footer',
            elements: [
              { type: 'TEXT', name: '© 2023 Advanced Solutions Inc.', position: { x: 50, y: 800 } }
            ]
          }
        ]
      },
      {
        id: 'about',
        name: 'About Us',
        sections: [
          {
            id: 'company-story',
            type: 'story',
            elements: [
              { type: 'TEXT', name: 'Our Story', position: { x: 50, y: 50 } }
            ]
          },
          {
            id: 'team-introduction',
            type: 'team',
            elements: [
              { type: 'TEXT', name: 'Meet Our Team', position: { x: 50, y: 200 } }
            ]
          }
        ]
      },
      {
        id: 'contact',
        name: 'Contact Us',
        sections: [
          {
            id: 'contact-form-section',
            type: 'form',
            elements: [
              { type: 'TEXT', name: 'Get In Touch', position: { x: 50, y: 50 } },
              { type: 'COMPONENT', name: 'Contact Form', position: { x: 50, y: 150 } }
            ]
          },
          {
            id: 'location-map',
            type: 'map',
            elements: [
              { type: 'TEXT', name: 'Find Us Here', position: { x: 50, y: 400 } }
            ]
          }
        ]
      }
    ]
  },
  styles: {
    colors: {
      primary: '#667eea',
      secondary: '#764ba2',
      accent: '#f093fb',
      background: '#ffffff',
      text: '#333333',
      lightText: '#666666',
      border: '#e1e8ed'
    },
    gradients: {
      hero: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      card: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    typography: {
      headingFont: "'Helvetica Neue', Arial, sans-serif",
      bodyFont: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      baseSize: '18px',
      headingScale: {
        h1: '3rem',
        h2: '2.5rem',
        h3: '2rem',
        h4: '1.5rem'
      }
    },
    shadows: {
      card: '0 4px 6px rgba(0, 0, 0, 0.1)',
      hover: '0 8px 25px rgba(0, 0, 0, 0.15)',
      focus: '0 0 0 3px rgba(102, 126, 234, 0.3)'
    },
    spacing: {
      section: '4rem',
      container: '2rem',
      element: '1.5rem',
      grid: '2rem'
    },
    borderRadius: {
      small: '4px',
      medium: '8px',
      large: '12px',
      circle: '50%'
    }
  },
  components: [
    {
      id: 'animated-header',
      name: 'Animated Header',
      type: 'header',
      animations: ['fadeIn', 'slideDown']
    },
    {
      id: 'mega-navigation',
      name: 'Mega Menu Navigation',
      type: 'navigation',
      features: ['dropdown', 'search', 'mobile-responsive']
    },
    {
      id: 'interactive-cards',
      name: 'Interactive Feature Cards',
      type: 'card',
      interactions: ['hover', 'click', 'focus']
    },
    {
      id: 'testimonial-slider',
      name: 'Testimonial Carousel',
      type: 'carousel',
      autoplay: true,
      indicators: true
    },
    {
      id: 'smart-form',
      name: 'Smart Contact Form',
      type: 'form',
      validation: true,
      ajax: true
    },
    {
      id: 'social-footer',
      name: 'Social Media Footer',
      type: 'footer',
      socialLinks: true,
      newsletter: true
    }
  ],
  animations: {
    entrance: ['fadeIn', 'slideInUp', 'zoomIn'],
    hover: ['pulse', 'bounce', 'wobble'],
    exit: ['fadeOut', 'slideOutDown', 'zoomOut']
  },
  responsive: {
    breakpoints: {
      xs: 480,
      sm: 768,
      md: 1024,
      lg: 1200,
      xl: 1440
    },
    gridSystem: {
      columns: 12,
      gutter: '30px',
      maxWidth: '1200px'
    },
    mobileFirst: true,
    touchOptimized: true
  },
  seo: {
    metaTags: {
      generator: 'SaaS Website Builder',
      viewport: 'width=device-width, initial-scale=1.0',
      robots: 'index, follow'
    },
    openGraph: {
      type: 'website',
      image: '/images/og-image.jpg',
      site_name: 'Advanced Template'
    },
    twitter: {
      card: 'summary_large_image',
      site: '@advancedtemplate'
    }
  },
  performance: {
    lazyLoading: true,
    imageOptimization: true,
    codeSplitting: true,
    caching: true
  },
  accessibility: {
    ariaLabels: true,
    keyboardNavigation: true,
    screenReaderSupport: true,
    contrastRatios: 'WCAG AA'
  },
  languages: [
    'en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko',
    'ar', 'hi', 'bn', 'pa', 'jv', 'ms', 'tl', 'vi', 'th', 'id'
  ],
  integrations: {
    analytics: ['google-analytics', 'facebook-pixel'],
    social: ['facebook', 'twitter', 'instagram', 'linkedin'],
    payment: ['stripe', 'paypal'],
    email: ['mailchimp', 'sendgrid']
  }
};

module.exports = advancedTemplate;
