
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, ArrowRight, Layers, BarChart, Rocket } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, Legend } from 'recharts';
import GlassCard from '../components/GlassCard';

const radarData = [
  { subject: 'Virality', Reels: 120, Static: 70, Carousel: 100, fullMark: 150 },
  { subject: 'Retention', Reels: 80, Static: 110, Carousel: 130, fullMark: 150 },
  { subject: 'CTRs', Reels: 60, Static: 130, Carousel: 110, fullMark: 150 },
  { subject: 'Aesthetics', Reels: 100, Static: 140, Carousel: 120, fullMark: 150 },
  { subject: 'Sharing', Reels: 140, Static: 40, Carousel: 90, fullMark: 150 },
];

const Landing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0D0D0D] overflow-hidden">
      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-500 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-600 rounded-full blur-[120px]" />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <Zap className="text-cyan-400 w-8 h-8 fill-current" />
          <span className="text-2xl font-bold">Omnisocial</span>
        </div>
        <button 
          onClick={() => navigate('/auth')}
          className="bg-white text-black px-6 py-2 rounded-full font-bold hover:bg-cyan-400 transition-all"
        >
          Login to Console
        </button>
      </nav>

      {/* Hero */}
      <main className="relative z-10 max-w-7xl mx-auto px-8 py-20 text-center">
        <div className="inline-block mb-6 px-4 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm font-semibold tracking-wider">
          PLATFORM-AGNOSTIC DATA ARCHITECTURE
        </div>
        <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
          Content Engineering, <br />
          <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Not Just Analytics.
          </span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
          Harness multi-platform intelligence to reverse-engineer viral content. 
          The command center for creators who build with data, not luck.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-24">
          <button 
            onClick={() => navigate('/auth')}
            className="group flex items-center justify-center gap-3 bg-cyan-500 text-black px-10 py-4 rounded-xl font-bold text-lg hover:bg-cyan-400 transition-all hover:scale-105"
          >
            Start Engineering <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-10 py-4 border border-white/10 rounded-xl font-bold text-lg hover:bg-white/5 transition-all">
            Watch Demo
          </button>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[650px]">
          <GlassCard variant="cyan" className="md:col-span-2 row-span-2 flex flex-col justify-center items-center relative overflow-hidden group">
            <h3 className="text-2xl font-bold mb-4">Format "Personality" Map</h3>
            <div className="w-full h-full max-h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#333" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#666', fontSize: 12 }} />
                  <Radar name="Video" dataKey="Reels" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.3} />
                  <Radar name="Carousel" dataKey="Carousel" stroke="#a855f7" fill="#a855f7" fillOpacity={0.3} />
                  <Radar name="Static" dataKey="Static" stroke="#ec4899" fill="#ec4899" fillOpacity={0.3} />
                  <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="absolute bottom-4 text-gray-500 text-sm">Aggregated Format Intelligence v4.0</div>
          </GlassCard>

          <GlassCard className="md:col-span-1 flex flex-col items-center justify-center gap-4">
            <Layers className="w-12 h-12 text-purple-400" />
            <div className="text-center">
              <div className="text-3xl font-black">10+</div>
              <div className="text-gray-500 text-sm">Native APIs</div>
            </div>
          </GlassCard>

          <GlassCard className="md:col-span-1 flex flex-col items-center justify-center gap-4">
            <BarChart className="w-12 h-12 text-pink-400" />
            <div className="text-center">
              <div className="text-3xl font-black">98.4%</div>
              <div className="text-gray-500 text-sm">Prediction Sync</div>
            </div>
          </GlassCard>

          <GlassCard className="md:col-span-2 flex items-center justify-between p-8">
            <div className="text-left">
              <h3 className="text-xl font-bold mb-2">Omni-Pulse Engine</h3>
              <p className="text-gray-500 text-sm">Real-time trending pattern recognition across 10 platforms.</p>
            </div>
            <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center relative">
              <div className="absolute inset-0 bg-cyan-500/30 rounded-full animate-ping" />
              <Rocket className="w-8 h-8 text-cyan-400" />
            </div>
          </GlassCard>
        </div>
      </main>
    </div>
  );
};

export default Landing;
