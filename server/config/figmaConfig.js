const figmaConfig = {
  apiUrl: 'https://api.figma.com/v1',
  headers: {
    'X-Figma-Token': process.env.FIGMA_TOKEN || ''
  },
  timeout: 30000
};

module.exports = figmaConfig;
