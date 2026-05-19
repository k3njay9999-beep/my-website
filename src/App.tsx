import React, { useState, useEffect } from 'react';
import { MatrixRain } from './components/MatrixRain';
import { LoginPortal } from './components/LoginPortal';
import { SecureContent } from './components/SecureContent';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState<string | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);

  const SECRET_PASSWORD = "kenjay152001";

  useEffect(() => {
    // Initial loading simulation for dramatic effect
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (password: string) => {
    if (password === SECRET_PASSWORD) {
      setError(undefined);
      setIsAuthenticated(true);
    } else {
      setError("ACCESS_DENIED");
      // Vibration or simple feedback could go here
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center font-mono">
        <motion.div
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="text-[#00ff41] text-xl tracking-[0.5em]"
        >
          CONNECTING_TO_SYSTEM...
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden selection:bg-[#00ff41] selection:text-black flex flex-col">
      <MatrixRain />
      <div className="matrix-grid absolute inset-0 opacity-20 pointer-events-none" />
      <div className="scanline" />
      
      {/* Theme Header */}
      <header className="h-16 border-b border-[#003B00] flex items-center justify-between px-8 bg-black/80 backdrop-blur-sm z-50">
        <div className="flex items-center space-x-4">
          <div className="w-3 h-3 bg-[#00FF41] rounded-full shadow-[0_0_8px_#00FF41]" />
          <span className="text-sm md:text-lg tracking-widest crt-glow font-bold italic text-[#00FF41]">NEURAL.LINK [v15.2001]</span>
        </div>
        <div className="hidden md:flex text-[10px] text-[#008F11] space-x-6">
          <span>ENCRYPTION: AES-256</span>
          <span className="text-white">STATUS: {isAuthenticated ? 'LINKED' : 'SECURE'}</span>
        </div>
      </header>

      <main className="flex-1 relative z-10 overflow-auto">
        <AnimatePresence mode="wait">
          {!isAuthenticated ? (
            <motion.div
              key="login"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className="h-full flex items-center justify-center p-4"
            >
              <LoginPortal onLogin={handleLogin} error={error} />
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0, filter: "blur(10px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.8 }}
              className="h-full"
            >
              <SecureContent />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Theme Footer */}
      <footer className="h-10 border-t border-[#003B00] flex items-center px-8 bg-[#000F00] text-[10px] text-[#008F11] space-x-12 z-50">
        <div className="hidden sm:flex space-x-2">
          <span className="opacity-40 uppercase">Location:</span>
          <span>KEN_JAY_SECURE_HUB</span>
        </div>
        <div className="flex space-x-2">
          <span className="opacity-40 uppercase">Network:</span>
          <span>SITES_VIEW_PORT</span>
        </div>
        <div className="flex-1 text-right">
          <span className="animate-pulse">_</span> SYSTEM STABLE
        </div>
      </footer>
    </div>
  );
}

