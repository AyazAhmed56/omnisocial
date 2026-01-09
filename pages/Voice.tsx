
import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Volume2, Sparkles, Activity } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const Voice: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [transcripts, setTranscripts] = useState<{left: string[], right: string[]}>({
    left: [],
    right: []
  });

  const startSession = () => {
    setIsActive(true);
    setTranscripts({ 
      left: ["Establishing secure voice link...", "USER: What is my no. of likes today?"], 
      right: ["Engineering insight: Querying performance nodes..."] 
    });
  };

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      const leftSamples = ["Detecting intent: Reach Analysis...", "Scanning Instagram Reels clusters...", "Querying Vector Database...", "Synthesizing strategic response..."];
      const rightSamples = ["Engineering insight: Reels are up +12%", "Optimal post time detected: 18:00 UTC", "Recommendation: Diversify format mix", "Sync complete. Awaiting further commands."];
      
      setTranscripts(prev => ({
        left: [...prev.left, leftSamples[Math.floor(Math.random() * leftSamples.length)]].slice(-6),
        right: [...prev.right, rightSamples[Math.floor(Math.random() * rightSamples.length)]].slice(-6)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className="min-h-screen p-8 flex flex-col">
      <header className="mb-12">
        <h1 className="text-3xl font-black">Voice Agent</h1>
        <p className="text-gray-500">Real-time conversational engineering interface.</p>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        {/* Left Transcript */}
        <div className="h-[400px] flex flex-col">
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
            <Mic className="w-3 h-3 text-cyan-400" /> Speech-to-Text
          </p>
          <div className="flex-1 glass-card rounded-2xl p-6 overflow-y-auto space-y-4 border-l-2 border-cyan-500/50">
            {transcripts.left.map((t, i) => (
              <p key={i} className={`text-sm font-mono animate-fade-in ${t.startsWith('USER:') ? 'text-white font-bold' : 'text-gray-400'}`}>{t}</p>
            ))}
            {!isActive && <p className="text-xs text-gray-600 italic">Waiting for connection...</p>}
          </div>
        </div>

        {/* Central Orb */}
        <div className="flex flex-col items-center justify-center gap-12">
          <div className="relative">
            {isActive && (
              <>
                <div className="absolute -inset-20 bg-cyan-500/10 rounded-full blur-[80px] animate-pulse" />
                <div className="absolute -inset-10 bg-purple-500/10 rounded-full blur-[40px] animate-pulse delay-700" />
              </>
            )}
            <button 
              onClick={() => isActive ? setIsActive(false) : startSession()}
              className={`w-48 h-48 rounded-full flex flex-col items-center justify-center transition-all duration-700 relative z-10 ${
                isActive 
                ? 'bg-black neon-border-cyan shadow-[0_0_50px_rgba(34,211,238,0.3)]' 
                : 'bg-white/5 border border-white/10 grayscale hover:grayscale-0'
              }`}
            >
              {isActive ? (
                <div className="flex flex-col items-center gap-2">
                   <Activity className="w-12 h-12 text-cyan-400 animate-bounce" />
                   <span className="text-xs font-black text-cyan-400 tracking-[0.2em]">LISTENING</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <MicOff className="w-12 h-12 text-gray-500" />
                  <span className="text-xs font-black text-gray-600 tracking-[0.2em]">OFFLINE</span>
                </div>
              )}
            </button>
          </div>

          <div className="text-center">
            <p className="text-xl font-bold mb-2">{isActive ? 'Session in Progress' : 'Initialize Voice Link'}</p>
            <p className="text-sm text-gray-500 max-w-[250px]">Speak naturally to query the decentralized database nodes.</p>
          </div>
        </div>

        {/* Right Transcript */}
        <div className="h-[400px] flex flex-col">
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4 flex items-center justify-end gap-2">
            Response in Voice <Volume2 className="w-3 h-3 text-purple-400" />
          </p>
          <div className="flex-1 glass-card rounded-2xl p-6 overflow-y-auto space-y-4 border-r-2 border-purple-500/50 text-right">
            {transcripts.right.map((t, i) => (
              <p key={i} className="text-sm text-purple-300 font-mono animate-fade-in">{t}</p>
            ))}
            {!isActive && <p className="text-xs text-gray-600 italic">Audio output channel idle.</p>}
          </div>
        </div>
      </div>
      
      <div className="mt-8 flex justify-center">
         <div className="px-6 py-3 glass-card rounded-full flex items-center gap-4 border border-white/10">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-xs text-gray-400">Latent response time: <span className="text-cyan-400">124ms</span></span>
            <div className="w-px h-4 bg-white/10" />
            <span className="text-xs text-gray-400">Nodes: <span className="text-cyan-400">AWS-Global-Edge</span></span>
         </div>
      </div>
    </div>
  );
};

export default Voice;
