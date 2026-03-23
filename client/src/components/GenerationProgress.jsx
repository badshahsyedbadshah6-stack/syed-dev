import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ExternalLink, Cpu } from 'lucide-react';

const GenerationProgress = ({ progress = 0, message = 'Initializing...', previewUrl, onClose }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-2xl">
        {/* Glowing holographic backdrop */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-3xl blur-xl opacity-50 animate-pulse"></div>
        
        <div className="relative bg-black/50 border border-white/10 rounded-3xl p-8 backdrop-blur-xl overflow-hidden shadow-2xl">
          
          <div className="flex flex-col items-center justify-center space-y-8">
            {/* Pulsing Icon */}
            <motion.div
              animate={{ 
                rotate: progress === 100 ? [0, 360] : 0,
                scale: [1, 1.1, 1] 
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="p-6 rounded-full bg-gradient-to-tr from-purple-600/30 to-blue-600/30 border border-white/20"
            >
              {progress === 100 ? (
                <Sparkles className="w-12 h-12 text-pink-400" />
              ) : (
                <Cpu className="w-12 h-12 text-purple-400" />
              )}
            </motion.div>

            {/* Global Text */}
            <div className="text-center">
              <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-2">
                {progress === 100 ? 'Quantum Synthesis Complete!' : 'Altering Digital Reality...'}
              </h2>
              <p className="text-lg text-white/70 tracking-widest uppercase font-mono">
                {message}
              </p>
            </div>

            {/* Progress Bar Container */}
            <div className="w-full relative h-6 bg-white/5 rounded-full overflow-hidden border border-white/10">
              <motion.div
                className="absolute top-0 left-0 h-full rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ type: 'spring', bounce: 0, duration: 0.8 }}
              />
              {/* Scanline overlay */}
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjIiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvc3ZnPg==')] opacity-30"></div>
            </div>

            <div className="text-4xl font-black text-white/90 tabular-nums tracking-tighter">
              {progress}%
            </div>

            {/* Actions */}
            {progress === 100 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-4 mt-4 w-full"
              >
                <a 
                  href={previewUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-90 transition font-bold text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]"
                >
                  <ExternalLink className="w-5 h-5" />
                  View Live Preview
                </a>
                <button 
                  onClick={onClose}
                  className="px-6 py-4 rounded-xl border border-white/20 hover:bg-white/10 transition text-white font-medium"
                >
                  Dismiss
                </button>
              </motion.div>
            )}

          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default GenerationProgress;
