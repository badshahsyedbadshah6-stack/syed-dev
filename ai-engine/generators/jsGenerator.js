class JsGenerator {
  constructor() {
    this.baseFeatures = {
      responsive: this.generateResponsiveJs(),
      interactions: this.generateInteractionJs(),
      animations: this.generateAnimationJs(),
      utilities: this.generateUtilityJs()
    };
  }

  generateJs(designData, options = {}) {
    try {
      const jsSections = [];
      
      // Add module wrapper
      jsSections.push('(function() {');
      jsSections.push('  \'use strict\';');
      jsSections.push('');
      
      // Add utility functions
      jsSections.push('  // Utility Functions');
      jsSections.push(this.baseFeatures.utilities);
      
      // Add responsive functionality
      if (options.responsive !== false) {
        jsSections.push('  // Responsive Functionality');
        jsSections.push(this.baseFeatures.responsive);
      }
      
      // Add interaction handlers
      jsSections.push('  // Interaction Handlers');
      jsSections.push(this.baseFeatures.interactions);
      
      // Add animations
      jsSections.push('  // Animation Controllers');
      jsSections.push(this.baseFeatures.animations);
      
      // Add initialization
      jsSections.push('  // Initialize');
      jsSections.push('  document.addEventListener(\'DOMContentLoaded\', function() {');
      jsSections.push('    initializeComponents();');
      jsSections.push('    setupEventListeners();');
      jsSections.push('    handleResponsive();');
      jsSections.push('  });');
      
      // Close module wrapper
      jsSections.push('})();');
      
      return jsSections.join('\n');
    } catch (error) {
      throw new Error(`JavaScript generation failed: ${error.message}`);
    }
  }

  generateUtilityJs() {
    return `  function $(selector) {
    return document.querySelector(selector);
  }

  function $$(selector) {
    return document.querySelectorAll(selector);
  }

  function createElement(tag, attributes = {}, content = '') {
    const element = document.createElement(tag);
    Object.entries(attributes).forEach(([key, value]) => {
      element.setAttribute(key, value);
    });
    if (content) {
      element.textContent = content;
    }
    return element;
  }

  function addClass(element, className) {
    if (element && className) {
      element.classList.add(className);
    }
  }

  function removeClass(element, className) {
    if (element && className) {
      element.classList.remove(className);
    }
  }

  function toggleClass(element, className) {
    if (element && className) {
      element.classList.toggle(className);
    }
  }

  function hasClass(element, className) {
    return element && className && element.classList.contains(className);
  }

  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  function throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }`;
  }

  generateResponsiveJs() {
    return `  let currentBreakpoint = 'mobile';
  const breakpoints = {
    mobile: 768,
    tablet: 1024,
    desktop: 1200,
    large: 1440
  };

  function getBreakpoint() {
    const width = window.innerWidth;
    if (width <= breakpoints.mobile) return 'mobile';
    if (width <= breakpoints.tablet) return 'tablet';
    if (width <= breakpoints.desktop) return 'desktop';
    return 'large';
  }

  function handleResponsive() {
    const newBreakpoint = getBreakpoint();
    if (newBreakpoint !== currentBreakpoint) {
      currentBreakpoint = newBreakpoint;
      document.body.className = document.body.className.replace(/bp-\\w+/g, '') + ' bp-' + currentBreakpoint;
      dispatchEvent(new CustomEvent('breakpointChange', { detail: currentBreakpoint }));
    }
  }

  function isMobile() {
    return window.innerWidth <= breakpoints.mobile;
  }

  function isTablet() {
    return window.innerWidth > breakpoints.mobile && window.innerWidth <= breakpoints.tablet;
  }

  function isDesktop() {
    return window.innerWidth > breakpoints.tablet;
  }

  // Responsive event listeners
  window.addEventListener('resize', debounce(handleResponsive, 250));
  window.addEventListener('orientationchange', debounce(handleResponsive, 250));`;
  }

  generateInteractionJs() {
    return `  function initializeComponents() {
    // Initialize buttons
    const buttons = $$('button, [role="button"]');
    buttons.forEach(button => {
      button.addEventListener('click', handleButtonClick);
    });

    // Initialize forms
    const forms = $$('form');
    forms.forEach(form => {
      form.addEventListener('submit', handleFormSubmit);
    });

    // Initialize navigation
    const navLinks = $$('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', handleNavClick);
    });
  }

  function setupEventListeners() {
    // Global click handler
    document.addEventListener('click', function(e) {
      // Handle modal close
      if (e.target.classList.contains('modal-close') || e.target.classList.contains('modal-overlay')) {
        closeModal();
      }
      
      // Handle dropdown toggles
      if (e.target.hasAttribute('data-dropdown-toggle')) {
        toggleDropdown(e.target.getAttribute('data-dropdown-toggle'));
      }
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        closeModal();
      }
    });
  }

  function handleButtonClick(e) {
    const button = e.target.closest('button, [role="button"]');
    if (!button) return;

    // Handle specific button actions
    const action = button.getAttribute('data-action');
    if (action) {
      switch(action) {
        case 'toggle-menu':
          toggleMenu();
          break;
        case 'open-modal':
          const modalId = button.getAttribute('data-modal');
          openModal(modalId);
          break;
        case 'scroll-to':
          const target = button.getAttribute('data-target');
          scrollToElement(target);
          break;
      }
    }

    // Add visual feedback
    addClass(button, 'clicked');
    setTimeout(() => removeClass(button, 'clicked'), 200);
  }

  function handleFormSubmit(e) {
    const form = e.target;
    const formData = new FormData(form);
    
    // Basic validation
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
      if (!field.value.trim()) {
        addClass(field, 'error');
        isValid = false;
      } else {
        removeClass(field, 'error');
      }
    });
    
    if (!isValid) {
      e.preventDefault();
      return false;
    }
    
    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'Submitting...';
    }
  }

  function handleNavClick(e) {
    e.preventDefault();
    const link = e.target;
    const href = link.getAttribute('href');
    
    if (href.startsWith('#')) {
      scrollToElement(href);
    } else {
      window.location.href = href;
    }
    
    // Close mobile menu if open
    if (isMobile()) {
      closeMenu();
    }
  }

  function toggleMenu() {
    const menu = $('.mobile-menu');
    const overlay = $('.menu-overlay');
    if (menu) {
      toggleClass(menu, 'active');
      toggleClass(document.body, 'menu-open');
    }
    if (overlay) {
      toggleClass(overlay, 'active');
    }
  }

  function closeMenu() {
    const menu = $('.mobile-menu');
    const overlay = $('.menu-overlay');
    if (menu) {
      removeClass(menu, 'active');
      removeClass(document.body, 'menu-open');
    }
    if (overlay) {
      removeClass(overlay, 'active');
    }
  }

  function openModal(modalId) {
    const modal = $('#' + modalId);
    if (modal) {
      addClass(modal, 'active');
      addClass(document.body, 'modal-open');
    }
  }

  function closeModal() {
    const modals = $$('.modal.active');
    modals.forEach(modal => {
      removeClass(modal, 'active');
    });
    removeClass(document.body, 'modal-open');
  }

  function toggleDropdown(dropdownId) {
    const dropdown = $('#' + dropdownId);
    if (dropdown) {
      toggleClass(dropdown, 'active');
    }
  }

  function scrollToElement(selector) {
    const element = $(selector);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }`;
  }

  generateAnimationJs() {
    return `  function animateElement(element, animationClass, duration = 600) {
    return new Promise((resolve) => {
      if (!element) {
        resolve();
        return;
      }

      addClass(element, animationClass);
      addClass(element, 'animating');

      setTimeout(() => {
        removeClass(element, animationClass);
        removeClass(element, 'animating');
        resolve();
      }, duration);
    });
  }

  function fadeIn(element, duration = 600) {
    return animateElement(element, 'fade-in', duration);
  }

  function slideInLeft(element, duration = 500) {
    return animateElement(element, 'slide-in-left', duration);
  }

  function slideInRight(element, duration = 500) {
    return animateElement(element, 'slide-in-right', duration);
  }

  function slideInUp(element, duration = 500) {
    return animateElement(element, 'slide-in-up', duration);
  }

  function animateOnScroll() {
    const elements = $$('.animate-on-scroll');
    const windowHeight = window.innerHeight;

    elements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      if (elementTop < windowHeight * 0.8) {
        const animation = element.getAttribute('data-animation') || 'fade-in';
        if (!hasClass(element, 'animated')) {
          addClass(element, 'animated');
          animateElement(element, animation);
        }
      }
    });
  }

  // Scroll animation listener
  window.addEventListener('scroll', throttle(animateOnScroll, 100));

  // Initial check for visible elements
  window.addEventListener('load', animateOnScroll);`;
  }

  // Additional utility methods
  addFormValidation() {
    return `  function validateEmail(email) {
    const re = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    return re.test(email);
  }

  function validatePhone(phone) {
    const re = /^\\+?[1-9]\\d{1,14}$/;
    return re.test(phone);
  }

  function validateRequired(value) {
    return value && value.toString().trim().length > 0;
  }`;
  }

  addLocalStorageHelpers() {
    return `  function saveToStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Failed to save to storage:', error);
      return false;
    }
  }

  function loadFromStorage(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Failed to load from storage:', error);
      return defaultValue;
    }
  }

  function removeFromStorage(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Failed to remove from storage:', error);
      return false;
    }
  }`;
  }

  addAccessibilityHelpers() {
    return `  function setFocusTrap(element) {
    const focusableElements = element.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    if (focusableElements.length === 0) return;
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    element.addEventListener('keydown', function(e) {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    });
  }

  function announceToScreenReader(message, type = 'polite') {
    const announcement = createElement('div', {
      'aria-live': type,
      'aria-atomic': 'true',
      style: 'position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden;'
    }, message);
    
    document.body.appendChild(announcement);
    
    setTimeout(() => {
      document.body.removeChild(announcement);
    }, 1000);
  }`;
  }

  optimizeForPerformance(jsContent) {
    // Remove extra whitespace and comments for production
    return jsContent
      .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
      .replace(/\n\s*\n/g, '\n') // Remove extra newlines
      .trim();
  }
}

module.exports = JsGenerator;
