
import React from 'react';
import { Target, TrendingUp, Calendar, Zap, AlertCircle } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const Planning: React.FC = () => {
  return (
    <div className="p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-black">Future Blueprint</h1>
        <p className="text-gray-500">Predictive modeling and strategic deployment orchestration.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Strategy Cards */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-400" />
            Decision Engine: AI Recommendations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { 
                title: 'High-Velocity Pivot', 
                desc: 'Shift 20% of static budget to short-form video. Expected +40% reach expansion in 14 days.',
                priority: 'CRITICAL',
                color: 'cyan'
              },
              { 
                title: 'Audience Reclamation', 
                desc: 'Deploy 3x carousels focused on education to combat the current engagement churn (-4%).',
                priority: 'HIGH',
                color: 'purple'
              },
              { 
                title: 'Niche Saturation', 
                desc: 'Your "Productivity" tags are oversaturated. Pivot to "Workflow Engineering" for 2x visibility.',
                priority: 'MEDIUM',
                color: 'magenta'
              },
              { 
                title: 'Temporal Adjustment', 
                desc: 'Delay X posts by 2 hours to align with the detected UTC+5 peak cluster.',
                priority: 'LOW',
                color: 'none'
              }
            ].map((strat, idx) => (
              <GlassCard key={idx} variant={strat.color as any} className="flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">{strat.priority}</span>
                  <div className={`w-2 h-2 rounded-full ${strat.color === 'cyan' ? 'bg-cyan-400' : 'bg-gray-700'}`} />
                </div>
                <h4 className="font-bold text-lg">{strat.title}</h4>
                <p className="text-sm text-gray-400 flex-1">{strat.desc}</p>
                <button className="text-xs font-bold text-cyan-400 border border-cyan-400/20 py-2 rounded-lg hover:bg-cyan-400/10 transition-colors">
                  Apply Strategy
                </button>
              </GlassCard>
            ))}
          </div>

          <GlassCard className="mt-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Calendar className="w-5 h-5 text-purple-400" />
                Strategic Calendar
              </h3>
              <div className="flex gap-2">
                 <div className="flex items-center gap-1 text-[10px] text-gray-500"><div className="w-2 h-2 bg-cyan-400 rounded-full"/> Peak Slot</div>
                 <div className="flex items-center gap-1 text-[10px] text-gray-500"><div className="w-2 h-2 bg-purple-400 rounded-full"/> Standard</div>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-2">
              {Array.from({length: 14}).map((_, i) => (
                <div key={i} className="aspect-square glass-card rounded-lg flex flex-col p-2 group hover:neon-border-cyan transition-all cursor-pointer">
                  <span className="text-[10px] text-gray-500">{i + 1} Oct</span>
                  <div className="flex-1 flex items-center justify-center">
                    {i % 3 === 0 ? <Zap className="w-4 h-4 text-cyan-400 animate-pulse" /> : <div className="w-1 h-1 bg-gray-700 rounded-full" />}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* ROI Forecaster */}
        <div className="space-y-6">
           <h3 className="text-xl font-bold flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            ROI Forecaster (30d)
          </h3>
          <GlassCard variant="cyan" className="space-y-6">
            <div className="space-y-2">
              <p className="text-sm text-gray-400">Predicted Reach Expansion</p>
              <div className="flex items-end gap-2">
                <p className="text-4xl font-black">+420K</p>
                <p className="text-green-400 text-xs mb-1 mb-2 font-bold">+12% vs Prev</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">Confidence Interval</span>
                <span className="font-mono text-cyan-400">89%</span>
              </div>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="w-[89%] h-full bg-cyan-400" />
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-2xl space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span>Revenue Projection</span>
                <span className="font-bold">$12,450</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span>Eng. Value (Social)</span>
                <span className="font-bold">$4,200</span>
              </div>
              <div className="pt-2 border-t border-white/10 flex justify-between items-center text-sm font-bold">
                <span>Total Expected Value</span>
                <span className="text-cyan-400">$16,650</span>
              </div>
            </div>

            <div className="p-4 border border-yellow-500/20 bg-yellow-500/5 rounded-2xl flex gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-500 shrink-0" />
              <p className="text-[10px] text-yellow-500/80 leading-relaxed uppercase font-bold">
                Warning: Predicted saturation in Niche 'Tech' starting Oct 22. Adjust diversification index.
              </p>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default Planning;
