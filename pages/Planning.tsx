
import React from 'react';
import { Target, TrendingUp, Zap, AlertCircle, Focus, PlusCircle, MinusCircle, Scale, Calendar, Info, Clock, Sparkles } from 'lucide-react';
import GlassCard from '../components/GlassCard';

interface RecommendationCardProps {
  icon: 'focus' | 'increase' | 'reduce' | 'balance';
  text: string;
  reason: string;
  confidence: number;
  validity: string;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({ icon, text, reason, confidence, validity }) => {
  const getIcon = () => {
    switch (icon) {
      case 'focus': return <Focus className="w-6 h-6 text-cyan-400" />;
      case 'increase': return <PlusCircle className="w-6 h-6 text-green-400" />;
      case 'reduce': return <MinusCircle className="w-6 h-6 text-red-400" />;
      case 'balance': return <Scale className="w-6 h-6 text-purple-400" />;
    }
  };

  return (
    <GlassCard className="flex flex-col gap-3 h-full border-white/5 hover:border-cyan-500/30 transition-all">
      <div className="flex justify-between items-start">
        <div className="p-2 rounded-lg bg-white/5 border border-white/10">
          {getIcon()}
        </div>
        <div className="text-[10px] font-mono text-gray-500">
          CONFIDENCE: <span className="text-cyan-400">{confidence}%</span>
        </div>
      </div>
      <h4 className="font-bold text-lg leading-tight">{text}</h4>
      <p className="text-sm text-gray-500 flex-1 leading-relaxed">
        <span className="text-gray-300 font-medium italic">Reason:</span> {reason}
      </p>
      <div className="pt-3 border-t border-white/5 flex items-center justify-between">
        <span className="text-[10px] text-gray-600 font-black uppercase tracking-widest">Suggested Window</span>
        <span className="text-[10px] text-cyan-400 font-bold uppercase">{validity}</span>
      </div>
    </GlassCard>
  );
};

const Planning: React.FC = () => {
  // Mock data for the 14-day heatmap
  const heatmapData = Array.from({ length: 14 }, (_, i) => {
    const day = i + 1;
    // Patterns suggest Tuesdays/Thursdays/Sundays are high engagement
    const isPeak = [2, 4, 7, 9, 11, 14].includes(day);
    const score = isPeak ? Math.floor(Math.random() * 20) + 80 : Math.floor(Math.random() * 30) + 40;
    return { day, isPeak, score };
  });

  return (
    <div className="p-8 space-y-12">
      <header>
        <h1 className="text-3xl font-black tracking-tight">Recommendation & Future Planning</h1>
        <p className="text-gray-500 italic">Convert detected performance patterns into actionable strategic orchestration.</p>
      </header>

      {/* SECTION A: KEY RECOMMENDATIONS */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-cyan-400" />
          <h2 className="text-xl font-bold uppercase tracking-widest text-gray-400">Section A: Key Recommendations</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <RecommendationCard 
            icon="focus"
            text="Focus more on Instagram Reels"
            reason="Based on higher engagement and an upward trend detected over the last 30 days."
            confidence={91}
            validity="Next 14 Days"
          />
          <RecommendationCard 
            icon="balance"
            text="Balance YT Shorts with Long-form"
            reason="Pattern shows Shorts drive discovery while long-form maintains community retention."
            confidence={87}
            validity="Next 14 Days"
          />
          <RecommendationCard 
            icon="reduce"
            text="Reduce Static Instagram Posts"
            reason="Detected sustained decline in reach and ROI metrics compared to previous quarters."
            confidence={94}
            validity="Immediate"
          />
          <RecommendationCard 
            icon="increase"
            text="Increase LinkedIn Document Shares"
            reason="Strong complementary pattern between text updates and PDF document carousels."
            confidence={82}
            validity="Next 7 Days"
          />
        </div>
      </section>

      {/* SECTION B: SHORT-TERM PLANNING */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-purple-400" />
          <h2 className="text-xl font-bold uppercase tracking-widest text-gray-400">Section B: Short-Term Planning</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Planning Table */}
          <GlassCard className="lg:col-span-2 space-y-6 overflow-hidden">
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <div>
                <h3 className="text-xl font-black">Instagram Strategic Plan</h3>
                <p className="text-xs text-gray-500 uppercase font-mono tracking-widest">Cycle: 14-Day Allocation</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-gray-600 font-black uppercase">Plan Confidence</p>
                <p className="text-lg font-mono text-cyan-400 font-bold">88%</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] font-black uppercase tracking-widest text-gray-600 border-b border-white/5">
                    <th className="py-4">Content Format</th>
                    <th className="py-4">Suggested Posts</th>
                    <th className="py-4 text-right">Target Allocation</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {[
                    { format: 'Reels', suggested: 6, percent: 60, color: 'bg-cyan-500' },
                    { format: 'Carousels', suggested: 3, percent: 30, color: 'bg-purple-500' },
                    { format: 'Static', suggested: 1, percent: 10, color: 'bg-gray-700' },
                  ].map((row, idx) => (
                    <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-5 font-bold">{row.format}</td>
                      <td className="py-5 font-mono text-lg">{row.suggested}</td>
                      <td className="py-5">
                        <div className="flex items-center justify-end gap-3">
                          <span className="text-xs font-mono text-gray-400">{row.percent}%</span>
                          <div className="w-24 h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <div className={`h-full ${row.color}`} style={{ width: `${row.percent}%` }} />
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
              <div className="flex gap-3">
                <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-gray-300 uppercase mb-1">Plan Explanation</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    This plan balances high-reach (Reels) and high-engagement (Carousels) formats based on recent performance patterns. 
                    Allocation favors Reels to capitalize on the rising trend detected in top-of-funnel reach.
                  </p>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* ROI & Trends Sidebar */}
          <div className="space-y-6">
            <GlassCard variant="cyan" className="space-y-6">
               <div className="flex items-center gap-2 mb-2">
                 <TrendingUp className="w-5 h-5 text-cyan-400" />
                 <h3 className="font-bold uppercase text-xs tracking-widest">ROI Forecaster</h3>
               </div>
               
               <div className="space-y-1">
                 <p className="text-[10px] text-gray-500 uppercase font-black">Projected Delta</p>
                 <div className="flex items-end gap-2">
                   <p className="text-4xl font-black">+14.2%</p>
                   <p className="text-[10px] text-green-400 font-bold uppercase mb-2">Efficiency</p>
                 </div>
               </div>

               <p className="text-xs text-gray-400 leading-relaxed italic">
                 "Applying the suggested allocation strategy is projected to optimize reach-per-post efficiency by 14% based on past format performance."
               </p>

               <div className="p-4 bg-black/20 rounded-xl border border-white/5 space-y-4">
                  <div className="flex justify-between items-center text-[10px] uppercase font-bold text-gray-500">
                    <span>Reach Prediction</span>
                    <span className="text-cyan-400">Moderate Confidence</span>
                  </div>
                  <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="w-[65%] h-full bg-cyan-500 shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
                  </div>
               </div>
            </GlassCard>

            <GlassCard className="border-yellow-500/20 bg-yellow-500/5">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-500 shrink-0" />
                <div className="space-y-1">
                  <h4 className="text-xs font-black text-yellow-500 uppercase">Strategic Alert</h4>
                  <p className="text-[10px] text-yellow-500/70 leading-relaxed uppercase font-bold">
                    Detected saturation in 'Productivity' tags. Suggest pivoting to 'Workflow Engineering' for the upcoming 7-day cycle.
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* SECTION C: 14-DAY DISTRIBUTION HEATMAP */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-green-400" />
          <h2 className="text-xl font-bold uppercase tracking-widest text-gray-400">Section C: Temporal Distribution Forecast</h2>
        </div>

        <GlassCard className="space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h3 className="text-xl font-bold">14-Day Velocity Map</h3>
              <p className="text-sm text-gray-500">Predictive distribution of posting density based on historical peak engagement patterns.</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cyan-500" />
                <span className="text-[10px] text-gray-400 uppercase font-bold">Peak Cluster</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-white/10" />
                <span className="text-[10px] text-gray-400 uppercase font-bold">Baseline Cluster</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
            {heatmapData.map((data) => (
              <div 
                key={data.day}
                className={`relative group p-4 rounded-xl border transition-all duration-500 flex flex-col items-center justify-center gap-2
                  ${data.isPeak 
                    ? 'bg-cyan-500/10 border-cyan-500/40' 
                    : 'bg-white/2 border-white/5 hover:border-white/20'
                  }`}
              >
                <span className="text-[10px] font-mono text-gray-500">DAY {data.day.toString().padStart(2, '0')}</span>
                <div className="relative">
                  {data.isPeak && <Sparkles className="absolute -top-4 -right-4 w-3 h-3 text-cyan-400 animate-pulse" />}
                  <span className={`text-xl font-black ${data.isPeak ? 'text-white' : 'text-gray-600'}`}>{data.score}%</span>
                </div>
                <p className={`text-[8px] font-bold uppercase tracking-tighter ${data.isPeak ? 'text-cyan-400' : 'text-gray-700'}`}>
                  {data.isPeak ? 'Optimum Sync' : 'Low Velocity'}
                </p>

                {/* Hover Tooltip - Detail */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-32 p-2 bg-black border border-white/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 shadow-2xl">
                  <p className="text-[8px] text-gray-400 uppercase mb-1">Historical Peak</p>
                  <p className="text-[10px] font-bold">Engagement Score: {data.score}</p>
                  <p className="text-[10px] font-bold">Sample Confidence: 89%</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-6 border-t border-white/5">
            <div className="space-y-2">
              <h4 className="text-sm font-bold flex items-center gap-2">
                <Target className="w-4 h-4 text-cyan-400" /> Distribution Logic
              </h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                The heatmap identifies temporal clusters where your specific audience segment exhibits maximum retention. 
                Allocating <span className="text-white font-bold underline decoration-cyan-500">High-Density formats (Reels)</span> to 
                <span className="text-cyan-400"> Peak Clusters</span> is recommended to maximize algorithmic discovery.
              </p>
            </div>
            <div className="flex flex-col items-center justify-center p-4 bg-white/5 rounded-2xl border border-white/10">
              <span className="text-[10px] text-gray-500 uppercase font-black tracking-[0.2em] mb-2">Total System Confidence</span>
              <div className="flex items-center gap-4">
                <span className="text-4xl font-black text-cyan-400">92%</span>
                <div className="w-px h-8 bg-white/10" />
                <div className="text-[10px] text-gray-500">
                  <p>Based on 42,000</p>
                  <p>Analyzed Signals</p>
                </div>
              </div>
            </div>
          </div>

          <p className="text-[9px] text-gray-700 font-bold uppercase tracking-widest text-center pt-4">
            This plan is based on historical data and may change as platform trends evolve. No virality is guaranteed.
          </p>
        </GlassCard>
      </section>
    </div>
  );
};

export default Planning;
