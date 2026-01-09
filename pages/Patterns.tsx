
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Cpu, Repeat, Clock, Binary, Microscope } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const timeData = [
  { time: '06:00', traffic: 20 },
  { time: '09:00', traffic: 45 },
  { time: '12:00', traffic: 80 },
  { time: '15:00', traffic: 65 },
  { time: '18:00', traffic: 95 },
  { time: '21:00', traffic: 70 },
];

const Patterns: React.FC = () => {
  return (
    <div className="p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-black">Analysis Lab</h1>
        <p className="text-gray-500">Pattern diagnostics and intra-platform benchmarking.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard variant="cyan" className="space-y-4">
          <div className="flex items-center gap-3">
            <Cpu className="w-8 h-8 text-cyan-400" />
            <h3 className="font-bold">Feature Extraction</h3>
          </div>
          <p className="text-sm text-gray-400">Deep-learning layer extracting metadata vectors from raw video/image feeds.</p>
          <div className="pt-4 border-t border-white/5 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Vector Dimension</span>
              <span className="text-cyan-400 font-mono">1,536</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Semantic Labels</span>
              <span className="text-cyan-400 font-mono">82 Active</span>
            </div>
          </div>
        </GlassCard>

        <GlassCard variant="purple" className="space-y-4">
          <div className="flex items-center gap-3">
            <Repeat className="w-8 h-8 text-purple-400" />
            <h3 className="font-bold">Intra-Platform Benchmarks</h3>
          </div>
          <p className="text-sm text-gray-400">Comparing your format performance against global category leaders.</p>
          <div className="pt-4 border-t border-white/5 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Niche Position</span>
              <span className="text-purple-400 font-mono">Top 12%</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Format Lead</span>
              <span className="text-purple-400 font-mono">Video (+14%)</span>
            </div>
          </div>
        </GlassCard>

        <GlassCard variant="magenta" className="space-y-4">
          <div className="flex items-center gap-3">
            <Microscope className="w-8 h-8 text-magenta-400" />
            <h3 className="font-bold">Anomaly Detection</h3>
          </div>
          <p className="text-sm text-gray-400">Real-time identification of viral outliers and performance spikes.</p>
          <div className="pt-4 border-t border-white/5 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Last Outlier</span>
              <span className="text-pink-400 font-mono">2h ago</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Confidence</span>
              <span className="text-pink-400 font-mono">92.4%</span>
            </div>
          </div>
        </GlassCard>
      </div>

      <GlassCard className="h-[400px]">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Clock className="w-5 h-5 text-cyan-400" />
              Temporal/Seasonal Analyzer
            </h3>
            <p className="text-sm text-gray-500">Peak traffic clusters across synchronized platforms.</p>
          </div>
          <div className="px-4 py-2 bg-cyan-500/10 rounded-xl text-cyan-400 text-xs font-bold">
            OPTIMAL WINDOW: 18:00 - 20:30
          </div>
        </div>
        <div className="w-full h-full pb-12">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={timeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#666'}} />
              <YAxis hide />
              <Tooltip 
                cursor={{fill: 'rgba(255,255,255,0.05)'}}
                contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '12px' }}
              />
              <Bar dataKey="traffic" radius={[8, 8, 0, 0]}>
                {timeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.traffic > 80 ? '#22d3ee' : '#333'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
    </div>
  );
};

export default Patterns;
