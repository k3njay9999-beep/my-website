import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, ShieldCheck, Cpu, Database, EyeOff } from 'lucide-react';

export const SecureContent: React.FC = () => {
  const [showIframe, setShowIframe] = useState(true);
  const targetUrl = "https://sites.google.com/view/kennethjay/home";

  return (
    <div className="h-full px-4 md:px-8 py-8 relative z-10 flex flex-col">
      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col space-y-6">
        {/* Header Bar */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-black/80 border border-[#003B00] p-4 rounded backdrop-blur-md"
        >
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-[#00ff41] crt-glow" />
            <div>
              <h1 className="text-[#00ff41] font-bold tracking-wider crt-glow">SECURE_LINK::ESTABLISHED</h1>
              <p className="text-[10px] text-[#008F11] uppercase tracking-widest">Origin: Sites.Google.Com // Handshake: Complete</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="px-3 py-1 border border-[#003B00] bg-[#003B00]/10 flex items-center gap-2">
              <Cpu className="w-3 h-3 text-[#008F11]" />
              <span className="text-[10px] text-[#008F11]">UPTIME: 152001ms</span>
            </div>
            <div className="px-3 py-1 border border-[#003B00] bg-[#003B00]/10 flex items-center gap-2">
              <Database className="w-3 h-3 text-[#008F11]" />
              <span className="text-[10px] text-[#008F11]">MEMORY: STABLE</span>
            </div>
          </div>
        </motion.div>

        {/* Content Area */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="relative flex-1 w-full bg-black border border-[#003B00] rounded overflow-hidden flex flex-col shadow-[0_0_50px_rgba(0,255,65,0.05)]"
        >
          {showIframe ? (
            <div className="flex-1 flex flex-col">
              <div className="bg-[#003B00]/20 px-4 py-1.5 flex justify-between items-center text-[10px] uppercase font-mono tracking-widest border-b border-[#003B00]">
                <span className="text-[#00ff41]">VIRTUAL_OS_UPLINK::KJ_DATA_NODE</span>
                <button
                  id="disable-uplink"
                  onClick={() => setShowIframe(false)}
                  className="text-[#008F11] hover:text-[#00ff41] flex items-center gap-1 transition-colors"
                >
                  <EyeOff className="w-3 h-3" /> DISABLE
                </button>
              </div>
              <iframe
                id="content-iframe"
                src={targetUrl}
                className="w-full h-full border-none bg-white opacity-95 grayscale-[0.2]"
                title="Secure Archive"
                onError={() => setShowIframe(false)}
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black to-transparent pointer-events-none">
                <p className="text-[9px] text-[#008F11] bg-black/80 inline-block px-3 py-1 border border-[#003B00]/50 uppercase tracking-tighter">
                  Caution: Some elements might require direct handshake due to environmental constraints.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center bg-[#000F00]/30">
              <div className="w-20 h-20 border-2 border-dashed border-[#00ff41]/20 rounded-full flex items-center justify-center mb-6 animate-pulse">
                <ExternalLink className="w-8 h-8 text-[#00ff41]" />
              </div>
              <h2 className="text-3xl font-black mb-4 tracking-tighter crt-glow">EXTERNAL_HANDSHAKE_REQUIRED</h2>
              <p className="max-w-md text-[#008F11] text-sm mb-8 leading-relaxed tracking-tight">
                THE TARGET ARCHIVE REQUIRES A DIRECT NEURAL HANDSHAKE. THE BROWSER SECURITY PROTOCOLS ARE PREVENTING EMBEDDED PERSISTENCE.
              </p>
              <button
                id="secure-handshake"
                onClick={() => window.open(targetUrl, '_blank')}
                className="bg-[#00FF41] text-black px-10 py-5 font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(0,255,65,0.2)] flex items-center gap-4 group uppercase tracking-widest text-lg"
              >
                INITIATE DIRECT_ACCESS
                <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
              <button
                id="enable-uplink-retry"
                onClick={() => setShowIframe(true)}
                className="mt-8 text-[10px] text-[#008F11] underline underline-offset-4 hover:text-[#00ff41] transition-colors uppercase tracking-widest"
              >
                RE-ATTEMPT_ENHANCED_PERSISTENCE
              </button>
            </div>
          )}
        </motion.div>

        {/* Footer Meta */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-4">
          {[
             { label: "IP_ADDR", value: "192.168.1.152" },
             { label: "LATENCY", value: "0.2ms" },
             { label: "ENCRYPTION", value: "AES-256-XTS" },
             { label: "NODE_STATUS", value: "SYNCHRONIZED" }
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + (i * 0.1) }}
              className="bg-black/50 border border-[#003B00] p-3 backdrop-blur-sm"
            >
              <p className="text-[8px] text-[#008F11] uppercase mb-1 tracking-widest">{item.label}</p>
              <p className="text-[10px] font-mono text-[#00ff41]">{item.value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
