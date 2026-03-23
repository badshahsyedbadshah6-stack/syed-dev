import api from './api';

class FigmaService {
  async getFigmaFile(fileUrl) {
    try {
      const response = await api.getFigmaFile(fileUrl);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch Figma file: ${error.message}`);
    }
  }

  async getComponents(fileKey) {
    try {
      const response = await api.getFigmaComponents(fileKey);
      return response.data.components;
    } catch (error) {
      throw new Error(`Failed to fetch Figma components: ${error.message}`);
    }
  }

  async getStyles(fileKey) {
    try {
      const response = await api.getFigmaStyles(fileKey);
      return response.data.styles;
    } catch (error) {
      throw new Error(`Failed to fetch Figma styles: ${error.message}`);
    }
  }

  async parseDesign(fileKey) {
    try {
      const response = await api.parseFigmaDesign(fileKey);
      return response.data.designData;
    } catch (error) {
      throw new Error(`Failed to parse Figma design: ${error.message}`);
    }
  }

  extractDesignTokens(designData) {
    const tokens = {
      colors: {},
      typography: {},
      spacing: {},
      breakpoints: {}
    };

    // Extract color styles
    if (designData.styles) {
      Object.entries(designData.styles).forEach(([id, style]) => {
        if (style.styleType === 'FILL') {
          tokens.colors[style.name] = this.convertFigmaColorToFigmaStyle(style);
        }
      });
    }

    // Extract text styles
    if (designData.styles) {
      Object.entries(designData.styles).forEach(([id, style]) => {
        if (style.styleType === 'TEXT') {
          tokens.typography[style.name] = this.convertFigmaTextStyle(style);
        }
      });
    }

    // Standard spacing tokens
    tokens.spacing = {
      xs: 4,
      sm: 8,
      md: 16,
      lg: 24,
      xl: 32,
      xxl: 48
    };

    // Standard breakpoints
    tokens.breakpoints = {
      mobile: 768,
      tablet: 1024,
      desktop: 1200,
      large: 1440
    };

    return tokens;
  }

  convertFigmaColorToFigmaStyle(colorStyle) {
    // Convert Figma color style to standardized format
    return {
      id: colorStyle.key,
      name: colorStyle.name,
      value: colorStyle.description || '#000000',
      type: 'color'
    };
  }

  convertFigmaTextStyle(textStyle) {
    // Convert Figma text style to standardized format
    return {
      id: textStyle.key,
      name: textStyle.name,
      value: textStyle.description || 'font-style',
      type: 'typography'
    };
  }

  validateFigmaUrl(url) {
    const figmaRegex = /^https:\/\/(www\.)?figma\.com\/file\/[a-zA-Z0-9]+/;
    return figmaRegex.test(url);
  }
}

export default new FigmaService();
