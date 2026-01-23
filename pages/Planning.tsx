
import React from 'react';
import { Target, TrendingUp, Zap, AlertCircle, Focus, PlusCircle, MinusCircle, Scale, Calendar, Info, Clock, Sparkles, CheckCircle2, Circle } from 'lucide-react';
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
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  
  const heatmapData = Array.from({ length: 14 }, (_, i) => {
    const day = i + 1;
    const isPeak = [2, 4, 7, 9, 11, 14].includes(day);
    const score = isPeak ? Math.floor(Math.random() * 20) + 80 : Math.floor(Math.random() * 30) + 40;
    const isComplete = day <= 4; // Mock completed streak
    return { day, isPeak, score, isComplete, dayOfWeek: days[i % 7] };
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
          <GlassCard className="lg:col-span-2 space-y-6 overflow-hidden">
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <div>
                <h3 className="text-xl font-black">Strategic Execution Matrix</h3>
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
                    { format: 'Reels / Shorts', suggested: 6, percent: 60, color: 'bg-cyan-500' },
                    { format: 'Carousels / Documents', suggested: 3, percent: 30, color: 'bg-purple-500' },
                    { format: 'Static / Updates', suggested: 1, percent: 10, color: 'bg-gray-700' },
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
                    Plan optimizes reach-per-node efficiency by leveraging peak historical engagement windows detected in Section C.
                  </p>
                </div>
              </div>
            </div>
          </GlassCard>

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
               <p className="text-xs text-gray-400 leading-relaxed italic">"Applying the suggested allocation strategy is projected to optimize reach performance based on format duel patterns."</p>
            </GlassCard>

            <GlassCard className="border-yellow-500/20 bg-yellow-500/5">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-500 shrink-0" />
                <div className="space-y-1">
                  <h4 className="text-xs font-black text-yellow-500 uppercase">Strategic Alert</h4>
                  <p className="text-[10px] text-yellow-500/70 leading-relaxed uppercase font-bold">
                    Detected saturation in 'Productivity' tags. Suggest pivoting to 'Workflow Engineering'.
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* SECTION C: 14-DAY TACTICAL CALENDAR (STREAK VIEW) */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-green-400" />
          <h2 className="text-xl font-bold uppercase tracking-widest text-gray-400">Section C: Daily Streak Tracker</h2>
        </div>

        <GlassCard className="p-0 overflow-hidden border-white/10">
          <div className="p-6 bg-white/[0.02] border-b border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h3 className="text-xl font-bold">Strategy Execution Streak</h3>
              <p className="text-xs text-gray-500 mt-1">Maintain your engagement velocity by syncing high-effort content with peak days.</p>
            </div>
            <div className="flex items-center gap-4">
               <div className="flex items-center gap-1.5 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
                  <span className="text-[10px] text-green-400 font-black">STREAK: 4 DAYS</span>
               </div>
               <div className="flex items-center gap-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                  <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm bg-cyan-500" /> Peak</span>
                  <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm bg-white/10" /> Base</span>
               </div>
            </div>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-7 gap-2">
              {days.map(d => (
                <div key={d} className="text-center text-[9px] font-black text-gray-600 tracking-widest mb-2 uppercase">
                  {d}
                </div>
              ))}
              
              {heatmapData.map((data) => (
                <div 
                  key={data.day}
                  className={`group relative aspect-square rounded-xl border flex flex-col items-center justify-center transition-all duration-300
                    ${data.isPeak 
                      ? 'bg-cyan-500/20 border-cyan-500/40 hover:border-cyan-300 cursor-help' 
                      : 'bg-white/[0.02] border-white/5 hover:border-white/20'
                    }
                    ${data.isComplete ? 'ring-1 ring-green-500/50' : ''}
                  `}
                >
                  <span className="absolute top-1.5 left-2 text-[8px] font-mono text-gray-600">D{data.day}</span>
                  
                  {data.isComplete ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500/80 mb-1" />
                  ) : data.isPeak ? (
                    <Sparkles className="w-5 h-5 text-cyan-400/80 mb-1 animate-pulse" />
                  ) : (
                    <Circle className="w-4 h-4 text-gray-800 mb-1" />
                  )}

                  <span className={`text-xs font-black ${data.isPeak ? 'text-cyan-400' : 'text-gray-700'}`}>
                    {data.score}%
                  </span>

                  {/* Enhanced Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-40 p-3 bg-black/95 backdrop-blur-md rounded-xl border border-white/10 opacity-0 group-hover:opacity-100 transition-all pointer-events-none z-50 shadow-2xl">
                    <div className="flex justify-between items-center mb-2 border-b border-white/10 pb-1">
                      <span className="text-[8px] font-black text-gray-500">DAY {data.day}</span>
                      <span className={`text-[8px] font-black ${data.isPeak ? 'text-cyan-400' : 'text-gray-500'}`}>{data.isPeak ? 'PEAK ENGAGEMENT' : 'BASELINE'}</span>
                    </div>
                    <p className="text-[10px] text-white font-bold">Prob. Yield: {data.score}%</p>
                    <p className="text-[9px] text-gray-500 mt-1 leading-tight">Recommendation: {data.isPeak ? 'Deploy high-velocity Short-form' : 'Static community update'}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-6 bg-cyan-500 rounded-full" />
                    <h4 className="text-xs font-bold uppercase tracking-widest">Temporal Focus</h4>
                  </div>
                  <p className="text-[11px] text-gray-500 leading-relaxed">
                    Allocating high-effort production to <span className="text-cyan-400 font-bold">Tuesday, Thursday, and Sunday</span> maximizes organic discovery by 14.2%.
                  </p>
               </div>
               <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-6 bg-purple-500 rounded-full" />
                    <h4 className="text-xs font-bold uppercase tracking-widest">Streak Bonus</h4>
                  </div>
                  <p className="text-[11px] text-gray-500 leading-relaxed">
                    Maintaining a 7-day consistency streak triggers algorithmic "Loyalty" nodes, increasing profile visit probability.
                  </p>
               </div>
               <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex flex-col items-center justify-center text-center">
                  <p className="text-[9px] text-gray-600 font-black uppercase tracking-widest mb-1">Total System Confidence</p>
                  <p className="text-3xl font-black text-cyan-400">92%</p>
                  <div className="flex gap-1 mt-2">
                    {[1,2,3,4,5].map(i => <div key={i} className="w-1 h-1 bg-cyan-500 rounded-full shadow-[0_0_5px_rgba(34,211,238,0.5)]" />)}
                  </div>
               </div>
            </div>
          </div>
        </GlassCard>
      </section>
    </div>
  );
};

export default Planning;
