import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add any request processing here
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      console.error('Unauthorized access');
    }
    return Promise.reject(error);
  }
);

// Project APIs
export const getProjects = () => api.get('/projects');
export const getProjectById = (id) => api.get(`/projects/${id}`);
export const createProject = (projectData) => api.post('/projects', projectData);
export const updateProject = (id, projectData) => api.put(`/projects/${id}`, projectData);
export const deleteProject = (id) => api.delete(`/projects/${id}`);

// Figma APIs
export const getFigmaFile = (fileUrl) => api.post('/figma/file', { fileUrl });
export const getFigmaComponents = (fileKey) => api.get(`/figma/components/${fileKey}`);
export const getFigmaStyles = (fileKey) => api.get(`/figma/styles/${fileKey}`);
export const parseFigmaDesign = (fileKey) => api.get(`/figma/parse/${fileKey}`);

// Generation APIs
export const startGeneration = (generationData) => api.post('/generation/start', generationData);
export const getGenerationStatus = (jobId) => api.get(`/generation/status/${jobId}`);
export const generateWebsite = (projectId, language) => api.post('/generation/generate', { projectId, language });
export const bulkGenerateWebsites = (projectId, languages) => api.post('/generation/bulk-generate', { projectId, languages });
export const downloadWebsite = (projectId, language) => api.get(`/generation/download/${projectId}/${language}`);

// Stats APIs
export const getProjectStats = () => api.get('/projects/stats');

export default api;
