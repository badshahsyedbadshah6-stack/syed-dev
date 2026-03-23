import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import PsychedelicBackground from './components/PsychedelicBackground';
import Header from './components/Header';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Editor from './pages/Editor';
import Settings from './pages/Settings';
import './index.css';

function App() {
  return (
    <Router>
      <PsychedelicBackground intensity="medium">
        <motion.div 
          className="app min-h-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/editor" element={<Editor />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </motion.div>
      </PsychedelicBackground>
    </Router>
  );
}

export default App;
