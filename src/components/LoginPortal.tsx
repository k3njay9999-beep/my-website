import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Lock, Terminal, AlertCircle } from 'lucide-react';

interface LoginPortalProps {
  onLogin: (password: string) => void;
  error?: string;
}

export const LoginPortal: React.FC<LoginPortalProps> = ({ onLogin, error }) => {
  const [password, setPassword] = useState('');
  const [terminalText, setTerminalText] = useState('');
  const [isBooted, setIsBooted] = useState(false);

  const fullTerminalText = "> INITIALIZING SYSTEM ACCESS...\n> LOADING SECURITY MODULES...\n> STANDBY FOR AUTHENTICATION STATUS: [PENDING]\n> PROVIDE ACCESS KEY:";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTerminalText(fullTerminalText.slice(0, index));
      index++;
      if (index > fullTerminalText.length) {
        clearInterval(interval);
        setIsBooted(true);
      }
    }, 20);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(password);
  };

  return (
    <div className="w-full h-full grid grid-cols-1 md:grid-cols-12 gap-0">
      {/* Sidebar Logs */}
      <aside className="hidden md:flex col-span-3 border-r border-[#003B00] p-6 flex-col space-y-8 bg-black/40">
        <div>
          <h3 className="text-[10px] text-[#008F11] uppercase tracking-tighter mb-4">System Logs</h3>
          <div className="space-y-2 text-[11px] leading-tight font-mono text-[#008F11]/60">
            <p>&gt; Initializing boot sequence...</p>
            <p>&gt; Kernel loaded successfully.</p>
            <p>&gt; Checking PUK status...</p>
            <p className="text-red-500 font-bold opacity-80">! ERROR: PUK LOCKED</p>
            <p>&gt; Requesting master bypass...</p>
            <p className="text-white opacity-70">&gt; Waiting for credentials...</p>
            {terminalText && <p className="text-[#00ff41] mt-4">{terminalText}</p>}
          </div>
        </div>
        <div className="border border-[#003B00] p-3 mt-auto">
          <h3 className="text-[10px] text-[#008F11] uppercase mb-2">Terminal Node</h3>
          <p className="text-xs text-[#00ff41]">KJ_SYSTEM_A12</p>
          <p className="text-[10px] text-[#008F11]/50 tracking-widest">IP: 192.15.20.01</p>
        </div>
      </aside>

      {/* Main Portal Area */}
      <section className="col-span-1 md:col-span-9 p-4 md:p-12 flex flex-col items-center justify-center relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-xl w-full space-y-10"
        >
          <div className="space-y-2 text-center">
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter crt-glow mb-2 text-[#00FF41]">ACCESS PORTAL</h1>
            <p className="text-[#008F11] text-[10px] md:text-sm tracking-[0.3em] uppercase">AUTHENTICATION REQUIRED TO VIEW DIRECTORY</p>
          </div>

          <div className="input-box p-6 md:p-10 space-y-8 backdrop-blur-md">
            <div className="space-y-3">
              <label className="text-[10px] text-[#008F11] uppercase tracking-[0.2em] block">Input Access Key</label>
              <div className="relative flex items-center">
                <span className="absolute left-4 opacity-30 text-[#00FF41] text-xl">[</span>
                <input
                  id="access-key"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="********"
                  className="w-full bg-transparent border-none outline-none text-2xl md:text-3xl px-12 text-white tracking-[0.5em] font-mono text-center placeholder:text-[#003B00]"
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && onLogin(password)}
                />
                <span className="absolute right-4 opacity-30 text-[#00FF41] text-xl">]</span>
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-500 text-[10px] font-mono text-center uppercase tracking-widest border border-red-500/30 bg-red-500/5 py-1"
              >
                ACCESS_DENIED // INVALID_CREDENTIALS
              </motion.div>
            )}

            <button
              id="login-button"
              onClick={() => onLogin(password)}
              className="w-full py-4 bg-[#00FF41] text-black font-black text-lg hover:bg-white hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all active:scale-[0.98] uppercase tracking-widest"
            >
              EXECUTE_LOGIN.EXE
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 opacity-40">
            <div className="border border-[#003B00] p-4 text-[10px]">
              <p className="text-[#008F11] mb-1 uppercase tracking-tighter">REDIRECT_TARGET:</p>
              <p className="text-white italic break-all">sites.google.com/view/kennethjay/home</p>
            </div>
            <div className="border border-[#003B00] p-4 text-[10px]">
              <p className="text-[#008F11] mb-1 uppercase tracking-tighter">SECURITY_TYPE:</p>
              <p className="text-white uppercase">NON-PUK_ENFORCED</p>
            </div>
          </div>
        </motion.div>

        {/* Decorative corner element */}
        <div className="absolute bottom-8 right-8 text-right pointer-events-none select-none">
          <div className="text-7xl md:text-9xl font-black text-[#003B00]/50 leading-none outline-text">01</div>
          <div className="text-[10px] tracking-[1em] text-[#008F11] uppercase mr-2 mt-[-10px]">K.JAY</div>
        </div>
      </section>
    </div>
  );
};
