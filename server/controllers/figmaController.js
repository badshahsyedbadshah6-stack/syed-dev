const axios = require('axios');
const figmaConfig = require('../config/figmaConfig');
const { extractFigmaFileKey } = require('../utils/helpers');

const getFigmaFile = async (req, res) => {
  try {
    const { fileUrl } = req.body;
    
    if (!fileUrl) {
      return res.status(400).json({ error: 'Figma file URL is required' });
    }

    const fileKey = extractFigmaFileKey(fileUrl);
    if (!fileKey) {
      return res.status(400).json({ error: 'Invalid Figma URL' });
    }

    const response = await axios.get(`${figmaConfig.apiUrl}/files/${fileKey}`, {
      headers: figmaConfig.headers,
      timeout: figmaConfig.timeout
    });

    res.json({
      success: true,
      file: response.data
    });
  } catch (error) {
    console.error('Figma API Error:', error.message);
    
    if (error.response) {
      res.status(error.response.status).json({ 
        error: 'Figma API error', 
        details: error.response.data 
      });
    } else {
      res.status(500).json({ error: 'Failed to fetch Figma file' });
    }
  }
};

const getFigmaComponents = async (req, res) => {
  try {
    const { fileKey } = req.params;
    
    if (!fileKey) {
      return res.status(400).json({ error: 'File key is required' });
    }

    const response = await axios.get(`${figmaConfig.apiUrl}/files/${fileKey}`, {
      headers: figmaConfig.headers,
      timeout: figmaConfig.timeout
    });

    // Extract components from Figma file
    const components = [];
    const document = response.data.document;
    
    function traverse(node) {
      if (node.type === 'COMPONENT' || node.type === 'COMPONENT_SET') {
        components.push({
          id: node.id,
          name: node.name,
          type: node.type
        });
      }
      
      if (node.children) {
        node.children.forEach(traverse);
      }
    }
    
    traverse(document);

    res.json({
      success: true,
      components
    });
  } catch (error) {
    console.error('Figma Components Error:', error.message);
    res.status(500).json({ error: 'Failed to fetch Figma components' });
  }
};

const getFigmaStyles = async (req, res) => {
  try {
    const { fileKey } = req.params;
    
    if (!fileKey) {
      return res.status(400).json({ error: 'File key is required' });
    }

    const response = await axios.get(`${figmaConfig.apiUrl}/files/${fileKey}/styles`, {
      headers: figmaConfig.headers,
      timeout: figmaConfig.timeout
    });

    res.json({
      success: true,
      styles: response.data.meta.styles
    });
  } catch (error) {
    console.error('Figma Styles Error:', error.message);
    res.status(500).json({ error: 'Failed to fetch Figma styles' });
  }
};

const parseFigmaDesign = async (req, res) => {
  try {
    const { fileKey } = req.params;
    
    if (!fileKey) {
      return res.status(400).json({ error: 'File key is required' });
    }

    // Get full file data
    const fileResponse = await axios.get(`${figmaConfig.apiUrl}/files/${fileKey}`, {
      headers: figmaConfig.headers,
      timeout: figmaConfig.timeout
    });

    // Get styles
    const stylesResponse = await axios.get(`${figmaConfig.apiUrl}/files/${fileKey}/styles`, {
      headers: figmaConfig.headers,
      timeout: figmaConfig.timeout
    });

    // Parse design elements
    const designData = {
      pages: [],
      components: [],
      styles: stylesResponse.data.meta.styles,
      document: fileResponse.data.document
    };

    // Extract pages and components
    const document = fileResponse.data.document;
    if (document.children) {
      document.children.forEach(page => {
        if (page.type === 'CANVAS') {
          designData.pages.push({
            id: page.id,
            name: page.name,
            childrenCount: page.children ? page.children.length : 0
          });
        }
      });
    }

    res.json({
      success: true,
      designData
    });
  } catch (error) {
    console.error('Parse Figma Design Error:', error.message);
    res.status(500).json({ error: 'Failed to parse Figma design' });
  }
};

module.exports = {
  getFigmaFile,
  getFigmaComponents,
  getFigmaStyles,
  parseFigmaDesign
};
