
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Database, Server, Cpu, CheckCircle } from 'lucide-react';

const Auth: React.FC = () => {
  const navigate = useNavigate();
  const [isStoring, setIsStoring] = useState(false);
  const [step, setStep] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsStoring(true);
  };

  useEffect(() => {
    if (isStoring && step < 4) {
      const timer = setTimeout(() => setStep(step + 1), 800);
      return () => clearTimeout(timer);
    } else if (isStoring && step === 4) {
      const timer = setTimeout(() => navigate('/onboarding'), 1500);
      return () => clearTimeout(timer);
    }
  }, [isStoring, step, navigate]);

  if (isStoring) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex flex-col items-center justify-center p-8">
        <div className="max-w-md w-full text-center space-y-8">
          <div className="relative inline-block">
             <div className="absolute -inset-4 bg-cyan-500/20 blur-xl animate-pulse rounded-full" />
             <Database className="w-20 h-20 text-cyan-400 mx-auto relative z-10" />
          </div>
          
          <h2 className="text-3xl font-bold">Centralizing Architecture</h2>
          
          <div className="space-y-4">
            <div className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-500 ${step >= 1 ? 'border-cyan-500/50 bg-cyan-500/5' : 'border-white/5 opacity-40'}`}>
              <Server className={`w-6 h-6 ${step >= 1 ? 'text-cyan-400' : 'text-gray-600'}`} />
              <div className="flex-1 text-left">
                <p className="text-sm font-bold">Postgres Core</p>
                <p className="text-xs text-gray-500">Initializing primary clusters...</p>
              </div>
              {step >= 1 && <CheckCircle className="text-cyan-400 w-5 h-5" />}
            </div>

            <div className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-500 ${step >= 2 ? 'border-purple-500/50 bg-purple-500/5' : 'border-white/5 opacity-40'}`}>
              <Cpu className={`w-6 h-6 ${step >= 2 ? 'text-purple-400' : 'text-gray-600'}`} />
              <div className="flex-1 text-left">
                <p className="text-sm font-bold">Vector Engine</p>
                <p className="text-xs text-gray-500">Embedding semantic patterns...</p>
              </div>
              {step >= 2 && <CheckCircle className="text-purple-400 w-5 h-5" />}
            </div>

            <div className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-500 ${step >= 3 ? 'border-pink-500/50 bg-pink-500/5' : 'border-white/5 opacity-40'}`}>
              <Zap className={`w-6 h-6 ${step >= 3 ? 'text-pink-400' : 'text-gray-600'}`} />
              <div className="flex-1 text-left">
                <p className="text-sm font-bold">Secure Gateway</p>
                <p className="text-xs text-gray-500">Establishing AES-256 handshake...</p>
              </div>
              {step >= 3 && <CheckCircle className="text-pink-400 w-5 h-5" />}
            </div>
          </div>
          
          <p className="text-gray-500 animate-pulse">Syncing with Decentralized Nodes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center p-8">
      <div className="glass-card max-w-md w-full rounded-3xl p-10 neon-border-cyan">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Zap className="text-cyan-400 w-12 h-12 fill-current" />
          </div>
          <h2 className="text-3xl font-black">Welcome Back</h2>
          <p className="text-gray-500">Access the Content Engineering Suite</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm text-gray-400 mb-2 font-medium">Engineer Identifier (Email)</label>
            <input 
              type="email" 
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-cyan-500 transition-all text-white" 
              placeholder="name@company.com"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2 font-medium">Access Code</label>
            <input 
              type="password" 
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-cyan-500 transition-all text-white" 
              placeholder="••••••••"
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-cyan-500 text-black py-4 rounded-xl font-bold hover:bg-cyan-400 transition-all"
          >
            Authenticate Session
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-500">
          New Engineer? <button className="text-cyan-400 font-bold">Request Provisioning</button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
