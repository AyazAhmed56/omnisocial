import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell 
} from 'recharts';
import { 
  TrendingUp, TrendingDown, Layers, Activity, ChevronDown, Microscope, Info 
} from 'lucide-react';
import GlassCard from '../components/GlassCard';

// Added 'Sustained Decline' to PatternType to resolve assignment error
type PatternType = 'Rising Trend' | 'Declining' | 'Performance Gap' | 'Consistent' | 'Complementary' | 'Sustained Decline';

interface PatternCardProps {
  type: PatternType;
  title: string;
  description: string;
  avgScore: string;
  sampleSize: string;
  window: string;
  confidence: number;
  why: string;
}

const PatternCard: React.FC<PatternCardProps> = ({ type, title, description, avgScore, sampleSize, window, confidence, why }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Updated getBadgeColor to handle the new 'Sustained Decline' pattern type
  const getBadgeColor = (t: PatternType) => {
    switch (t) {
      case 'Rising Trend': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Declining':
      case 'Sustained Decline': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'Performance Gap': return 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30';
      case 'Complementary': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      default: return 'bg-white/10 text-gray-400 border-white/10';
    }
  };

  return (
    <GlassCard className="flex flex-col h-full hover:neon-border-cyan transition-all duration-500">
      <div className="flex justify-between items-start mb-4">
        <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-tighter border ${getBadgeColor(type)}`}>
          {type}
        </span>
        <div className="flex items-center gap-1 text-[10px] font-mono text-gray-500">
          CONFIDENCE: <span className={confidence > 85 ? 'text-cyan-400' : 'text-gray-400'}>{confidence}%</span>
        </div>
      </div>
      
      <h3 className="text-lg font-bold mb-2 leading-tight">{title}</h3>
      <p className="text-sm text-gray-500 mb-6 flex-1">{description}</p>
      
      <div className="grid grid-cols-3 gap-2 py-4 border-y border-white/5 mb-4">
        <div className="text-center">
          <p className="text-[10px] text-gray-600 uppercase font-bold">Avg Score</p>
          <p className="text-sm font-mono text-gray-300">{avgScore}</p>
        </div>
        <div className="text-center border-x border-white/5">
          <p className="text-[10px] text-gray-600 uppercase font-bold">Samples</p>
          <p className="text-sm font-mono text-gray-300">{sampleSize}</p>
        </div>
        <div className="text-center">
          <p className="text-[10px] text-gray-600 uppercase font-bold">Window</p>
          <p className="text-sm font-mono text-gray-300">{window}</p>
        </div>
      </div>

      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full text-[10px] font-black uppercase text-gray-500 hover:text-cyan-400 transition-colors"
      >
        <span>Why this pattern?</span>
        <ChevronDown className={`w-3 h-3 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
      </button>

      {isExpanded && (
        <div className="mt-4 p-3 bg-white/5 rounded-lg border border-white/5 animate-fade-in">
          <p className="text-[11px] leading-relaxed text-gray-400 italic">
            <Info className="w-3 h-3 inline mr-1 mb-0.5 text-cyan-500" />
            {why}
          </p>
        </div>
      )}
    </GlassCard>
  );
};

const Patterns: React.FC = () => {
  const [activePlatform, setActivePlatform] = useState('Instagram');

  const platforms = ['Instagram', 'YouTube', 'LinkedIn'];

  const data: Record<string, PatternCardProps[]> = {
    'Instagram': [
      {
        type: 'Performance Gap',
        title: 'Reels outperform Carousels on Instagram',
        description: 'Over the last 30 days, Reels consistently showed higher engagement rates across all segments.',
        avgScore: '8.4/10',
        sampleSize: '42 Posts',
        window: '30 Days',
        confidence: 91,
        why: 'Data volume shows high stability in Reels performance regardless of posting time, whereas Carousels show high variance.'
      },
      {
        type: 'Rising Trend',
        title: 'Mid-day Engagement Spike',
        description: 'Consistent rise in interaction between 12:00 and 14:00 UTC observed over the last two weeks.',
        avgScore: '+24%',
        sampleSize: '14 Days',
        window: '14 Days',
        confidence: 88,
        why: 'Pattern identified across 85% of content nodes within this specific time cluster.'
      },
      {
        type: 'Sustained Decline',
        title: 'Static Post Reach Decay',
        description: 'Reach metrics for static single-image posts have dropped by 18% compared to the previous quarter.',
        avgScore: '-18%',
        sampleSize: '12 Posts',
        window: '90 Days',
        confidence: 94,
        why: 'System detected a downward slope starting 45 days ago, consistent with algorithm distribution changes.'
      }
    ],
    'YouTube': [
      {
        type: 'Consistent',
        title: 'Long-form Retention Stability',
        description: '10+ minute videos maintaining a 45% average view duration (AVD) over the last 6 months.',
        avgScore: '45% AVD',
        sampleSize: '8 Videos',
        window: '180 Days',
        confidence: 97,
        why: 'Retention curves show identical drop-off points at the 2-minute mark, suggesting a strong content hook pattern.'
      },
      {
        type: 'Performance Gap',
        title: 'Shorts vs Long-form Reach',
        description: 'Shorts are acquiring 4x more non-subscriber views than standard long-form uploads.',
        avgScore: '4.1x',
        sampleSize: '20 Shorts',
        window: '30 Days',
        confidence: 89,
        why: 'The discovery engine is favoring Shorts for top-of-funnel reach based on detected view-to-swipe ratios.'
      }
    ],
    'LinkedIn': [
      {
        type: 'Complementary',
        title: 'Text + PDF Carousel Synergy',
        description: 'Text-heavy updates accompanied by document carousels generate 2x more comments than text alone.',
        avgScore: '2.2x',
        sampleSize: '15 Posts',
        window: '60 Days',
        confidence: 86,
        why: 'User engagement path analysis shows high dwell time on documents leads directly to comment section interaction.'
      }
    ]
  };

  return (
    <div className="p-8 space-y-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Content Performance Patterns</h1>
          <p className="text-gray-500">Patterns detected from your historical content performance data.</p>
        </div>
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
          {platforms.map(p => (
            <button
              key={p}
              onClick={() => setActivePlatform(p)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activePlatform === p ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20' : 'text-gray-500 hover:text-white'}`}
            >
              {p}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data[activePlatform]?.map((pattern, idx) => (
          <PatternCard key={idx} {...pattern} />
        ))}
      </div>

      <GlassCard className="mt-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Microscope className="w-24 h-24" />
        </div>
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Activity className="w-5 h-5 text-cyan-400" /> Statistical Stability Analysis
        </h3>
        <p className="text-sm text-gray-500 mb-8 max-w-2xl">
          Based on past data across linked platforms, the system monitors pattern stability to prevent reacting to noise. 
          Current aggregate data confidence stands at <span className="text-cyan-400 font-mono">92.1%</span>.
        </p>
        
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[
              { name: 'Mon', stability: 85 },
              { name: 'Tue', stability: 92 },
              { name: 'Wed', stability: 78 },
              { name: 'Thu', stability: 95 },
              { name: 'Fri', stability: 88 },
              { name: 'Sat', stability: 60 },
              { name: 'Sun', stability: 65 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#444', fontSize: 10}} />
              <YAxis hide />
              <Tooltip 
                cursor={{fill: 'rgba(255,255,255,0.02)'}}
                contentStyle={{ backgroundColor: '#0D0D0D', border: '1px solid #333', borderRadius: '8px' }}
              />
              <Bar dataKey="stability" radius={[4, 4, 0, 0]}>
                {Array.from({length: 7}).map((_, i) => (
                  <Cell key={i} fill={i === 3 ? '#22d3ee' : '#222'} />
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