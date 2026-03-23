const HtmlGenerator = require('./htmlGenerator');
const CssGenerator = require('./cssGenerator');
const JsGenerator = require('./jsGenerator');

class MultiLanguageGenerator {
  constructor = () => {
    this.htmlGenerator = new HtmlGenerator();
    this.cssGenerator = new CssGenerator();
    this.jsGenerator = new JsGenerator();
    this.supportedLanguages = [
      'en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko',
      'ar', 'hi', 'bn', 'pa', 'jv', 'ms', 'tl', 'vi', 'th', 'id'
    ];
  }

  generateMultiLanguageWebsites = async (designData, languages, options = {}) => {
    try {
      const results = {};
      for (const language of languages) {
        if (this.isValidLanguage(language)) {
          results[language] = await this.generateWebsiteForLanguage(designData, language, options);
        } else {
          console.warn(`Skipping unsupported language: ${language}`);
        }
      }
      return results;
    } catch (error) {
      throw new Error(`Multi-language generation failed: ${error.message}`);
    }
  }

  generateWebsiteForLanguage = async (designData, language, options = {}) => {
    try {
      const langOptions = { ...options, language: language, direction: this.getTextDirection(language) };
      const htmlContent = await this.generateLocalizedHtml(designData, language, langOptions);
      const cssContent = await this.generateLocalizedCss(designData, language, langOptions);
      const jsContent = await this.generateLocalizedJs(designData, language, langOptions);
      const website = {
        language: language,
        html: htmlContent,
        css: cssContent,
        js: jsContent,
        assets: await this.generateLanguageAssets(designData, language),
        metadata: this.generateLanguageMetadata(designData, language)
      };
      return website;
    } catch (error) {
      throw new Error(`Website generation for ${language} failed: ${error.message}`);
    }
  }

  generateLocalizedHtml = async (designData, language, options) => {
    try {
      const localizedDesignData = await this.localizeDesignData(designData, language);
      const htmlContent = this.htmlGenerator.generateHtml(localizedDesignData, options);
      const enhancedHtml = this.enhanceHtmlForLanguage(htmlContent, language);
      return enhancedHtml;
    } catch (error) {
      throw new Error(`HTML localization for ${language} failed: ${error.message}`);
    }
  }

  generateLocalizedCss = async (designData, language, options) => {
    try {
      const localizedDesignData = await this.localizeDesignData(designData, language);
      const cssContent = this.cssGenerator.generateCss(localizedDesignData, options);
      const enhancedCss = this.enhanceCssForLanguage(cssContent, language);
      return enhancedCss;
    } catch (error) {
      throw new Error(`CSS localization for ${language} failed: ${error.message}`);
    }
  }

  generateLocalizedJs = async (designData, language, options) => {
    try {
      const localizedDesignData = await this.localizeDesignData(designData, language);
      const jsContent = this.jsGenerator.generateJs(localizedDesignData, options);
      const enhancedJs = this.enhanceJsForLanguage(jsContent, language);
      return enhancedJs;
    } catch (error) {
      throw new Error(`JavaScript localization for ${language} failed: ${error.message}`);
    }
  }

  localizeDesignData = async (designData, language) => {
    const localizedData = JSON.parse(JSON.stringify(designData));
    
    if (localizedData.pages) {
      for (const page of localizedData.pages) {
        if (page.name) {
          page.name = await this.translateText(page.name, language);
        }
        
        if (page.sections) {
          for (const section of page.sections) {
            if (section.type) {
              section.type = await this.translateText(section.type, language);
            }
            
            if (section.elements) {
              for (const element of section.elements) {
                if (element.name) {
                  element.name = await this.translateText(element.name, language);
                }
              }
            }
          }
        }
      }
    }
    
    if (localizedData.components) {
      for (const component of localizedData.components) {
        if (component.name) {
          component.name = await this.translateText(component.name, language);
        }
      }
    }
    
    return localizedData;
  }

  translateText = async (text, targetLanguage, sourceLanguage = 'en') => {
    const translationMap = {
      'en': { 'Welcome': 'Welcome', 'Home': 'Home', 'About': 'About', 'Contact': 'Contact' },
      'es': { 'Welcome': 'Bienvenido', 'Home': 'Inicio', 'About': 'Acerca de', 'Contact': 'Contacto' },
      'fr': { 'Welcome': 'Bienvenue', 'Home': 'Accueil', 'About': 'À propos', 'Contact': 'Contact' },
      'de': { 'Welcome': 'Willkommen', 'Home': 'Startseite', 'About': 'Über uns', 'Contact': 'Kontakt' }
    };
    
    if (translationMap[targetLanguage] && translationMap[targetLanguage][text]) {
      return translationMap[targetLanguage][text];
    }
    
    return `${text} (${targetLanguage})`;
  }

  enhanceHtmlForLanguage = (htmlContent, language) => {
    let enhancedHtml = htmlContent.replace(/<html([^>]*)>/, `<html$1 lang="${language}">`);
    
    if (this.isRtlLanguage(language)) {
      enhancedHtml = enhancedHtml.replace(/<html([^>]*)>/, `<html$1 dir="rtl">`);
    }
    
    const metaTags = `
    <meta property="og:locale" content="${language}">
    <link rel="alternate" hreflang="${language}" href="/${language}/">`;
    
    enhancedHtml = enhancedHtml.replace('</head>', `${metaTags}\n  </head>`);
    return enhancedHtml;
  }

  enhanceCssForLanguage = (cssContent, language) => {
    const languageSpecificCss = [];
    
    if (this.isRtlLanguage(language)) {
      languageSpecificCss.push(`
/* RTL Language Support */
body[dir="rtl"] {
  direction: rtl;
  text-align: right;
}

body[dir="rtl"] .container {
  margin-left: auto;
  margin-right: auto;
}

body[dir="rtl"] .row {
  flex-direction: row-reverse;
}`);
    }
    
    const fontDeclarations = this.getFontDeclarationsForLanguage(language);
    if (fontDeclarations) {
      languageSpecificCss.push(fontDeclarations);
    }
    
    return cssContent + (languageSpecificCss.length > 0 ? '\n\n' + languageSpecificCss.join('\n') : '');
  }

  enhanceJsForLanguage = (jsContent, language) => {
    const languageSpecificJs = [];
    
    languageSpecificJs.push(`
// Language-specific functionality
(function() {
  const currentLanguage = '${language}';
  document.body.classList.add('lang-' + currentLanguage);
  if (typeof initializeLanguageSpecific === 'function') {
    initializeLanguageSpecific(currentLanguage);
  }
})();`);
    
    if (this.isRtlLanguage(language)) {
      languageSpecificJs.push(`
// RTL language support functions
function isRtlLanguage() {
  return true;
}

function applyRtlStyles() {
  document.documentElement.setAttribute('dir', 'rtl');
}`);
    }
    
    return jsContent + (languageSpecificJs.length > 0 ? '\n\n' + languageSpecificJs.join('\n') : '');
  }

  generateLanguageAssets = async (designData, language) => {
    return {
      fonts: this.getFontAssetsForLanguage(language),
      images: await this.getLocalizeImages(designData, language),
      icons: this.getIconAssetsForLanguage(language)
    };
  }

  getFontAssetsForLanguage = (language) => {
    const fontRequirements = {
      'ar': ['Arial', 'Tahoma', 'Times New Roman'],
      'zh': ['SimHei', 'Microsoft YaHei', 'STHeiti'],
      'ja': ['Meiryo', 'Hiragino Kaku Gothic Pro', 'MS PGothic'],
      'ko': ['Malgun Gothic', 'Dotum', 'AppleGothic'],
      'ru': ['Arial', 'Tahoma', 'Times New Roman'],
      'hi': ['Noto Sans Devanagari', 'Arial', 'Verdana']
    };
    
    return fontRequirements[language] || ['Arial', 'Helvetica', 'sans-serif'];
  }

  getLocalizeImages = async (designData, language) => {
    // In production, you'd actually localize images
    return []; // Placeholder
  }

  getIconAssetsForLanguage = (language) => {
    // Return language-specific icons
    return []; // Placeholder
  }

  getFontDeclarationsForLanguage = (language) => {
    const fontDeclarations = {
      'ar': `@font-face {
  font-family: 'ArabicFont';
  src: url('../fonts/arabic.woff2') format('woff2');
  font-display: swap;
}

.arabic-text {
  font-family: 'ArabicFont', Arial, sans-serif;
}`,
      'zh': `@font-face {
  font-family: 'ChineseFont';
  src: url('../fonts/chinese.woff2') format('woff2');
  font-display: swap;
}

.chinese-text {
  font-family: 'ChineseFont', SimHei, sans-serif;
}`
    };
    
    return fontDeclarations[language] || null;
  }

  getTextDirection = (language) => {
    const rtlLanguages = ['ar', 'he', 'fa', 'ur'];
    return rtlLanguages.includes(language) ? 'rtl' : 'ltr';
  }

  isRtlLanguage = (language) => {
    const rtlLanguages = ['ar', 'he', 'fa', 'ur'];
    return rtlLanguages.includes(language);
  }

  isValidLanguage = (language) => {
    return this.supportedLanguages.includes(language);
  }

  generateLanguageMetadata = (designData, language) => {
    return {
      language: language,
      direction: this.getTextDirection(language),
      encoding: 'UTF-8',
      locale: this.getLocaleForLanguage(language),
      generatedAt: new Date().toISOString()
    };
  }

  getLocaleForLanguage = (language) => {
    const locales = {
      'en': 'en-US',
      'es': 'es-ES',
      'fr': 'fr-FR',
      'de': 'de-DE',
      'ar': 'ar-SA',
      'zh': 'zh-CN',
      'ja': 'ja-JP',
      'ko': 'ko-KR'
    };
    
    return locales[language] || `${language}-${language.toUpperCase()}`;
  }

  getLanguageName = (languageCode) => {
    const languageNames = {
      'en': 'English',
      'es': 'Spanish',
      'fr': 'French',
      'de': 'German',
      'it': 'Italian',
      'pt': 'Portuguese',
      'ru': 'Russian',
      'zh': 'Chinese',
      'ja': 'Japanese',
      'ko': 'Korean',
      'ar': 'Arabic',
      'hi': 'Hindi'
    };
    
    return languageNames[languageCode] || languageCode;
  }

  // Bulk generation methods
  generateBulkWebsites = async (projects, languages) => {
    const results = {};
    
    for (const project of projects) {
      results[project.id] = await this.generateMultiLanguageWebsites(
        project.designData,
        languages,
        { projectId: project.id }
      );
    }
    
    return results;
  }

  // Optimization methods
  optimizeForLanguage = (websiteContent, language) => {
    // Optimize website content for specific language
    return {
      ...websiteContent,
      html: this.optimizeHtmlForLanguage(websiteContent.html, language),
      css: this.optimizeCssForLanguage(websiteContent.css, language),
      js: this.optimizeJsForLanguage(websiteContent.js, language)
    };
  }

  optimizeHtmlForLanguage = (htmlContent, language) => {
    // Language-specific HTML optimizations
    return htmlContent;
  }

  optimizeCssForLanguage = (cssContent, language) => {
    // Language-specific CSS optimizations
    return cssContent;
  }

  optimizeJsForLanguage = (jsContent, language) => {
    // Language-specific JavaScript optimizations
    return jsContent;
  }
}

module.exports = MultiLanguageGenerator;
