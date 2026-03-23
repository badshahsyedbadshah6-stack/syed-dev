const extractFigmaFileKey = (figmaUrl) => {
  const match = figmaUrl.match(/figma\.com\/file\/([^\/]+)/);
  return match ? match[1] : null;
};

const validateLanguages = (languages) => {
  const supportedLanguages = [
    'en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko',
    'ar', 'hi', 'bn', 'pa', 'jv', 'ms', 'tl', 'vi', 'th', 'id'
  ];
  
  return languages.every(lang => supportedLanguages.includes(lang));
};

const generateJobId = () => {
  return `job_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

module.exports = {
  extractFigmaFileKey,
  validateLanguages,
  generateJobId,
  formatFileSize
};
