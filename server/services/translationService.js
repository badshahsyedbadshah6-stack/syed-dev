const axios = require('axios');

class TranslationService {
  constructor() {
    this.supportedLanguages = [
      'en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko',
      'ar', 'hi', 'bn', 'pa', 'jv', 'ms', 'tl', 'vi', 'th', 'id'
    ];
    this.translationCache = new Map();
  }

  async translateText(text, targetLanguage, sourceLanguage = 'en') {
    // Check cache first
    const cacheKey = `${text}_${sourceLanguage}_${targetLanguage}`;
    if (this.translationCache.has(cacheKey)) {
      return this.translationCache.get(cacheKey);
    }

    try {
      // For demo purposes, we'll simulate translation
      // In production, you'd integrate with Google Translate API, DeepL, etc.
      
      let translatedText = text;
      
      // Simple character-based translation simulation
      if (targetLanguage !== sourceLanguage) {
        translatedText = this.simulateTranslation(text, targetLanguage);
      }

      // Cache the result
      this.translationCache.set(cacheKey, translatedText);
      
      // Clean up cache periodically
      if (this.translationCache.size > 1000) {
        const firstKey = this.translationCache.keys().next().value;
        this.translationCache.delete(firstKey);
      }

      return translatedText;
    } catch (error) {
      console.error(`Translation failed: ${error.message}`);
      throw new Error(`Failed to translate text to ${targetLanguage}`);
    }
  }

  simulateTranslation(text, targetLanguage) {
    // Simple simulation - in reality, you'd use real translation APIs
    const translations = {
      'Hello World': {
        es: 'Hola Mundo',
        fr: 'Bonjour le Monde',
        de: 'Hallo Welt',
        it: 'Ciao Mondo',
        pt: 'Olá Mundo'
      },
      'Welcome': {
        es: 'Bienvenido',
        fr: 'Bienvenue',
        de: 'Willkommen',
        it: 'Benvenuto',
        pt: 'Bem-vindo'
      }
    };

    if (translations[text] && translations[text][targetLanguage]) {
      return translations[text][targetLanguage];
    }

    // Fallback: append language code for demo
    return `${text} (${targetLanguage})`;
  }

  async translateHtmlContent(htmlContent, targetLanguage) {
    try {
      // Extract translatable text from HTML
      const textNodes = this.extractTextFromHtml(htmlContent);
      
      // Translate each text node
      const translations = {};
      for (const text of textNodes) {
        if (text.trim()) {
          translations[text] = await this.translateText(text, targetLanguage);
        }
      }

      // Replace text in HTML
      let translatedHtml = htmlContent;
      for (const [original, translated] of Object.entries(translations)) {
        translatedHtml = translatedHtml.replace(
          new RegExp(this.escapeRegExp(original), 'g'), 
          translated
        );
      }

      return translatedHtml;
    } catch (error) {
      throw new Error(`HTML translation failed: ${error.message}`);
    }
  }

  extractTextFromHtml(html) {
    // Simple regex-based extraction
    const textMatches = html.match(/>([^<]+)</g);
    if (!textMatches) return [];
    
    return textMatches
      .map(match => match.substring(1, match.length - 1))
      .filter(text => text.trim() !== '');
  }

  escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  async bulkTranslate(texts, targetLanguage, sourceLanguage = 'en') {
    try {
      const results = {};
      
      for (const text of texts) {
        results[text] = await this.translateText(text, targetLanguage, sourceLanguage);
      }
      
      return results;
    } catch (error) {
      throw new Error(`Bulk translation failed: ${error.message}`);
    }
  }

  isValidLanguage(languageCode) {
    return this.supportedLanguages.includes(languageCode);
  }

  getSupportedLanguages() {
    return [...this.supportedLanguages];
  }

  detectLanguage(text) {
    // Simple language detection (in production, use proper detection libraries)
    const languagePatterns = {
      es: /[áéíóúñ]/i,
      fr: /[àâäéèêëïîôöùûüÿ]/i,
      de: /[äöüß]/i,
      it: /[àèéìòù]/i
    };

    for (const [lang, pattern] of Object.entries(languagePatterns)) {
      if (pattern.test(text)) {
        return lang;
      }
    }

    return 'en'; // Default to English
  }

  clearCache() {
    this.translationCache.clear();
  }

  getCacheSize() {
    return this.translationCache.size;
  }
}

module.exports = new TranslationService();
