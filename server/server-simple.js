const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Quantum Reality Weaver Server is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Mock projects endpoint
app.get('/api/projects', (req, res) => {
  res.json({
    projects: [
      { 
        id: 1, 
        name: 'Quantum Project Alpha', 
        createdAt: new Date(), 
        status: 'completed',
        figmaUrl: 'https://www.figma.com/file/example1'
      },
      { 
        id: 2, 
        name: 'Fractal Reality Beta', 
        createdAt: new Date(), 
        status: 'processing',
        figmaUrl: 'https://www.figma.com/file/example2'
      }
    ]
  });
});

// Mock generation endpoint
app.post('/api/generate', (req, res) => {
  const { figmaUrl, languages } = req.body;
  
  // Simulate processing
  setTimeout(() => {
    console.log('Generation completed for:', figmaUrl);
  }, 2000);
  
  res.json({
    success: true,
    jobId: `quantum_${Date.now()}`,
    message: 'Quantum reality generation started',
    estimatedTime: '30-60 seconds',
    quantumState: 'superposition'
  });
});

// Mock auth endpoints
app.post('/api/auth/register', (req, res) => {
  const { email, password, name } = req.body;
  res.json({
    success: true,
    token: 'mock_jwt_token_' + Date.now(),
    user: {
      id: 'user_' + Date.now(),
      email,
      name,
      subscription: 'free',
      credits: 10
    }
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  res.json({
    success: true,
    token: 'mock_jwt_token_' + Date.now(),
    user: {
      id: 'user_' + Date.now(),
      email,
      name: 'Demo User',
      subscription: 'free',
      credits: 10
    }
  });
});

app.get('/api/auth/me', (req, res) => {
  res.json({
    success: true,
    user: {
      id: 'user_demo',
      email: 'demo@quantumweaver.app',
      name: 'Demo User',
      subscription: 'free',
      credits: 10,
      preferences: {
        quantumIntensity: 'medium',
        preferredStyle: 'psychedelic'
      }
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Quantum Reality Weaver Server running on port ${PORT}`);
  console.log(`🧠 Neural networks initialized`);
  console.log(`🎨 Psychedelic design engine ready`);
  console.log(`⚛️ Quantum processing online`);
  console.log(`📱 Open: http://localhost:${PORT}`);
});
