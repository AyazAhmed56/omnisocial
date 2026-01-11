
import React, { useState } from 'react';
import { Send, Bot, User, BarChart, Sparkles } from 'lucide-react';
import { BarChart as MiniBarChart, Bar, ResponsiveContainer, Cell } from 'recharts';
import GlassCard from '../components/GlassCard';

const Assistant: React.FC = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hello, I am your Omni-AI Concierge. Ask me anything about your content engineering performance.', chart: null }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: 'user', text: input, chart: null };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulate AI response
    setTimeout(() => {
      let aiText = "Analyzing your metadata layers... based on current trends, your YouTube Shorts are outperforming Instagram Reels by 14% in retention.";
      let aiChart = null;

      if (input.toLowerCase().includes('chart') || input.toLowerCase().includes('stats')) {
        aiChart = [
          { name: 'YT', val: 85 },
          { name: 'IG', val: 71 },
          { name: 'TK', val: 65 },
          { name: 'RE', val: 40 },
        ];
      }

      setMessages(prev => [...prev, { role: 'assistant', text: aiText, chart: aiChart }]);
    }, 1000);
  };

  return (
    <div className="h-full max-h-[calc(100vh-40px)] flex flex-col p-6 gap-4">
      <header className="flex justify-between items-center shrink-0">
        <div>
          <h1 className="text-3xl font-black">AI Assistant</h1>
          <p className="text-gray-500 text-sm">Neural Language Query (NLQ) interface.</p>
        </div>
        <div className="flex gap-2">
          <div className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-xl text-cyan-400 text-xs font-bold flex items-center gap-2">
            <Sparkles className="w-3 h-3" /> MODEL: OMNI-REASONER-V2
          </div>
        </div>
      </header>

      <GlassCard className="flex-1 flex flex-col p-0 overflow-hidden relative border-white/10 shadow-2xl">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${m.role === 'assistant' ? 'bg-cyan-500 text-black' : 'bg-white/10'}`}>
                {m.role === 'assistant' ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
              </div>
              <div className={`max-w-[85%] space-y-3`}>
                <div className={`p-3 rounded-xl text-sm ${m.role === 'assistant' ? 'bg-white/5 border border-white/10' : 'bg-cyan-500 text-black font-medium'}`}>
                  {m.text}
                </div>
                {m.chart && (
                  <GlassCard variant="cyan" className="h-32 p-3">
                    <p className="text-[9px] font-bold text-gray-500 mb-1 uppercase">Extraction Result</p>
                    <ResponsiveContainer width="100%" height="100%">
                      <MiniBarChart data={m.chart}>
                        <Bar dataKey="val" radius={[4, 4, 0, 0]}>
                           {m.chart.map((_, index) => (
                             <Cell key={index} fill={index === 0 ? '#22d3ee' : '#333'} />
                           ))}
                        </Bar>
                      </MiniBarChart>
                    </ResponsiveContainer>
                  </GlassCard>
                )}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="p-4 border-t border-white/10 bg-black/40 backdrop-blur-xl">
          <div className="relative">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about retention, viral patterns, or forecast ROI..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-cyan-500 pr-12 text-sm"
            />
            <button 
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2 bg-cyan-500 text-black rounded-lg hover:bg-cyan-400 transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </GlassCard>
    </div>
  );
};

export default Assistant;
