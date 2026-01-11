
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, Legend } from 'recharts';
import { Trophy, CheckCircle, Zap, ArrowRight } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const radarData = [
  { subject: 'Virality', Reels: 120, Static: 70, Carousel: 100, fullMark: 150 },
  { subject: 'Retention', Reels: 80, Static: 110, Carousel: 130, fullMark: 150 },
  { subject: 'CTRs', Reels: 60, Static: 130, Carousel: 110, fullMark: 150 },
  { subject: 'Aesthetics', Reels: 100, Static: 140, Carousel: 120, fullMark: 150 },
  { subject: 'Sharing', Reels: 140, Static: 40, Carousel: 90, fullMark: 150 },
];

const Comparison: React.FC = () => {
  return (
    <div className="p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-black tracking-tight">Cross-Format Comparison</h1>
        <p className="text-gray-500">Intra-platform format normalization & head-to-head benchmarking.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <GlassCard className="h-[500px] flex flex-col">
          <h3 className="text-xl font-bold mb-6">Format "Personality" Map</h3>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#333" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#666', fontSize: 12 }} />
                <Radar name="Short-form Video" dataKey="Reels" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.3} />
                <Radar name="Carousel" dataKey="Carousel" stroke="#a855f7" fill="#a855f7" fillOpacity={0.3} />
                <Radar name="Static" dataKey="Static" stroke="#ec4899" fill="#ec4899" fillOpacity={0.3} />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col">
          <h3 className="text-xl font-bold mb-6">Normalization Engine</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10 text-xs text-gray-500 uppercase tracking-widest">
                  <th className="py-4 font-medium">Goal Hierarchy</th>
                  <th className="py-4 font-medium">Reels</th>
                  <th className="py-4 font-medium">Carousel</th>
                  <th className="py-4 font-medium">Static</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  { goal: 'Top of Funnel Reach', reels: {v: 9.8, l: 'High'}, carousel: {v: 7.2, l: 'Med'}, static: {v: 5.1, l: 'Low'} },
                  { goal: 'Community Engagement', reels: {v: 6.5, l: 'Med'}, carousel: {v: 9.4, l: 'High'}, static: {v: 8.2, l: 'High'} },
                  { goal: 'Conversion Intent', reels: {v: 4.2, l: 'Low'}, carousel: {v: 8.1, l: 'High'}, static: {v: 7.5, l: 'Med'} },
                  { goal: 'Brand Equity', reels: {v: 7.1, l: 'Med'}, carousel: {v: 8.5, l: 'High'}, static: {v: 9.2, l: 'High'} },
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-4 font-bold text-gray-400">{row.goal}</td>
                    <td className={`py-4 font-mono ${row.reels.v > 8 ? 'text-cyan-400' : ''}`}>
                      {row.reels.v} <span className="text-[10px] text-gray-600">({row.reels.l})</span>
                    </td>
                    <td className={`py-4 font-mono ${row.carousel.v > 8 ? 'text-purple-400' : ''}`}>
                      {row.carousel.v} <span className="text-[10px] text-gray-600">({row.carousel.l})</span>
                    </td>
                    <td className={`py-4 font-mono ${row.static.v > 8 ? 'text-pink-400' : ''}`}>
                      {row.static.v} <span className="text-[10px] text-gray-600">({row.static.l})</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex items-center gap-2 p-3 bg-cyan-500/10 rounded-xl border border-cyan-500/20 text-xs text-cyan-400">
            <Zap className="w-4 h-4" />
            <span>AI RECOMMENDS: Increase Carousel frequency for Engagement retention.</span>
          </div>
        </GlassCard>
      </div>

      {/* NEW: Final Result and Recommendation Card */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black flex items-center gap-2">
          3. Final Result and Recommendation
        </h2>
        <GlassCard className="bg-gradient-to-br from-indigo-900/40 to-transparent border-indigo-500/20 p-8">
          <div className="space-y-8">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-purple-300">
                1. The "Winning" Format:
              </h3>
              <p className="text-gray-300 text-lg">
                Reels performed best according to our weighted formula (Virality + Retention index).
              </p>
            </div>

            <div className="flex gap-4 items-start">
              <div className="mt-1">
                <ArrowRight className="text-indigo-400 w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-purple-300">
                  2. Strategic Insights:
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  "Carousels are driving <span className="text-white font-bold underline decoration-indigo-500 underline-offset-4">3x more link clicks</span> for Meesho sales despite lower reach than Reels"
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-purple-300">
                3. Targeted Recommendations:
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                "Shift <span className="text-indigo-400 font-bold">20% of production time</span> from Static Posts to Reels to maximize discovery."
              </p>
            </div>
          </div>
        </GlassCard>
      </section>

      <GlassCard>
        <h3 className="text-xl font-bold mb-6">91mobiles Style Matrix: Format Showdown</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-white/5">
                <th className="p-4 text-left rounded-tl-xl">Feature</th>
                <th className="p-4 text-center">Reels (Video)</th>
                <th className="p-4 text-center">Carousels (Mixed)</th>
                <th className="p-4 text-center rounded-tr-xl">Static (Image)</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                { feat: 'Avg. Retention Time', reels: '28.4s', carousel: '42.1s', static: '8.2s', winner: 'carousel' },
                { feat: 'Shareability Rate', reels: '12.4%', carousel: '5.1%', static: '3.2%', winner: 'reels' },
                { feat: 'Production Complexity', reels: 'High', carousel: 'Medium', static: 'Low', winner: 'static' },
                { feat: 'Algorithm Priority', reels: 'Max', carousel: 'High', static: 'Low', winner: 'reels' },
                { feat: 'Information Density', reels: 'Medium', carousel: 'High', static: 'Low', winner: 'carousel' },
              ].map((row, idx) => (
                <tr key={idx} className="border-b border-white/5">
                  <td className="p-4 font-bold text-gray-400">{row.feat}</td>
                  <td className="p-4 text-center relative">
                    {row.reels}
                    {row.winner === 'reels' && <div className="absolute top-1 right-1"><Trophy className="w-4 h-4 text-yellow-500" /></div>}
                  </td>
                  <td className="p-4 text-center relative">
                    {row.carousel}
                    {row.winner === 'carousel' && <div className="absolute top-1 right-1"><Trophy className="w-4 h-4 text-yellow-500" /></div>}
                  </td>
                  <td className="p-4 text-center relative">
                    {row.static}
                    {row.winner === 'static' && <div className="absolute top-1 right-1"><Trophy className="w-4 h-4 text-yellow-500" /></div>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
};

export default Comparison;
