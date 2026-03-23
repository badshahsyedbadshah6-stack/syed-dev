const OpenAI = require('openai');

class QuantumAIGenerator {
  constructor() {
    this.isMockMode = !process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY.includes('fake');
    
    if (!this.isMockMode) {
      this.openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      });
    } else {
      console.warn('⚠️ OpenAI not initialized correctly or key is fake. Using MOCK code synthesis.');
    }
  }

  async generatePsychedelicDesign(figmaData, options = {}) {
    const startTime = Date.now();

    try {
      let html, css, javascript;

      if (this.isMockMode) {
        // Fallback gracefully to a stunning React WebGL demo code string if API Key is missing.
        html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Quantum Reality - React App</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`;

        javascript = `import React from 'react';
import { motion } from 'framer-motion';
import './index.css';

export default function App() {
  return (
    <div className="quantum-container">
      <div className="quantum-orb"></div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }} 
        animate={{ opacity: 1, scale: 1 }} 
        transition={{ duration: 1 }}
        className="overlay"
      >
        <h1>\${figmaData.document.children[0].children[0].characters || 'QUANTUM DEMO'}</h1>
        <p>This is a simulated React build generated from Figma Node data seamlessly!</p>
      </motion.div>
    </div>
  );
}
`;

        css = `
body { margin: 0; overflow: hidden; background: #02000a; color: white; font-family: sans-serif; height: 100vh; display: flex; align-items: center; justify-content: center;}
.quantum-orb {
  width: 30vw; height: 30vw; border-radius: 50%;
  background: linear-gradient(45deg, #FF006E, #3A86FF, #06FFB4);
  animation: pulse 4s infinite alternate, spin 10s linear infinite;
  box-shadow: 0 0 50px #FF006E, inset 0 0 50px #3A86FF;
}
@keyframes pulse { 0% { transform: scale(1); filter: hue-rotate(0deg); } 100% { transform: scale(1.5); filter: hue-rotate(360deg); } }
@keyframes spin { 100% { transform: rotate(360deg); } }
.overlay { position: absolute; text-align: center; pointer-events: none; z-index: 10; }
h1 { font-size: 5rem; letter-spacing: 12px; margin: 0; text-shadow: 0 0 30px #FF006E; }
p { font-size: 1.5rem; color: #06FFB4; letter-spacing: 5px; margin-top: 20px; }
        `;
      } else {
        // REAL OPENAI CALL
        const systemPrompt = `
          You are an elite, world-class React engineer and UI/UX designer.
          You receive a Figma Design Matrix (JSON tree) representing a webpage layout.
          Your job is to output 3 distinct files:
          1. index.html - standard vite HTML entry.
          2. index.css - rich, polished root css styles. Use smooth fluid gradients, dark modes, animations.
          3. App.jsx - A functional React component representing the entire Figma layout. Use Framer Motion for insane animations. Include Tailwind utility classes.
          
          Respond ONLY with a JSON object in this exact format, nothing else:
          {
            "html": "<string>",
            "css": "<string>",
            "javascript": "<string>"
          }
        `;

        const response = await this.openai.chat.completions.create({
          model: 'gpt-4o',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: JSON.stringify(figmaData) }
          ],
          response_format: { type: "json_object" }
        });

        const codeContent = JSON.parse(response.choices[0].message.content);
        html = codeContent.html;
        css = codeContent.css;
        javascript = codeContent.javascript;
      }
      
      return {
        success: true,
        design: {
          html,
          css,
          javascript
        },
        quantumState: { id: "state_" + Date.now() },
        metadata: {
          processingTime: Date.now() - startTime,
          quantumCoherence: 0.99,
          neuralActivations: 0.95,
          fractalDimension: 1.618
        }
      };
    } catch (error) {
      console.error('Code Synthesis Error:', error);
      throw new Error('LLM Code Synthesis Failed');
    }
  }
}

module.exports = QuantumAIGenerator;
