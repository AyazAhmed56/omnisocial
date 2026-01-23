
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Youtube, Instagram, Linkedin, Users as RedditIcon, Twitter, Pin, 
  MessageSquare, Send, HelpCircle, ShoppingCart, Trophy, Zap, Activity, BarChart as BarChartIcon,
  Play, TrendingUp, Info
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import GlassCard from '../components/GlassCard';
import { PLATFORMS_STORAGE_KEY, PLATFORMS, DUMMY_CHART_DATA } from '../constants';
import { Platform } from '../types';

const PlatformDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [platform, setPlatform] = useState<Platform | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(PLATFORMS_STORAGE_KEY);
    if (saved) {
      const syncedIds = JSON.parse(saved) as {id: string, username: string}[];
      const syncInfo = syncedIds.find(s => s.id === id);
      const basePlatform = PLATFORMS.find(p => p.id === id);
      if (basePlatform && syncInfo) {
        setPlatform({ ...basePlatform, isSynced: true, username: syncInfo.username });
      } else {
        navigate('/dashboard');
      }
    }
  }, [id, navigate]);

  const getPlatformIcon = (iconName: string, color: string, className = "w-8 h-8") => {
    const props = { className, style: { color } };
    switch(iconName) {
      case 'Youtube': return <Youtube {...props} />;
      case 'Instagram': return <Instagram {...props} />;
      case 'Linkedin': return <Linkedin {...props} />;
      case 'Users': return <RedditIcon {...props} />;
      case 'Twitter': return <Twitter {...props} />;
      case 'Pin': return <Pin {...props} />;
      case 'MessageSquare': return <MessageSquare {...props} />;
      case 'Send': return <Send {...props} />;
      case 'HelpCircle': return <HelpCircle {...props} />;
      case 'ShoppingCart': return <ShoppingCart {...props} />;
      default: return null;
    }
  };

  if (!platform) return null;

  const formats = platform.id === 'youtube' 
    ? { f1: 'Shorts', f2: 'Videos' } 
    : platform.id === 'instagram' 
    ? { f1: 'Reels', f2: 'Static' }
    : { f1: 'Updates', f2: 'Documents' };

  // Mock data for the specific platform bars
  const barData = [
    { name: 'Item 1', value: 8 },
    { name: 'Item 2', value: 12 },
    { name: 'Item 3', value: 16 },
    { name: 'Item 4', value: 24 },
  ];

  return (
    <div className="p-8 space-y-10">
      <button 
        onClick={() => navigate('/dashboard')}
        className="flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Global Dashboard
      </button>

      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="flex items-center gap-6">
          <div className="p-4 rounded-3xl bg-white/5 border border-white/10 shadow-2xl">
            {getPlatformIcon(platform.icon, platform.color, "w-10 h-10")}
          </div>
          <div>
            <h1 className="text-4xl font-black">{platform.name} Analytical Dashboard</h1>
            <p className="text-lg text-gray-500 font-mono tracking-tight uppercase">social_handle: @{platform.username}</p>
          </div>
        </div>
      </header>

      {/* TOP SECTION: CHART + STATS PANEL (Inspired by Sketch) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Metric Graph */}
        <GlassCard className="h-[400px] flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold leading-tight max-w-xs">
              Platform specific growth metrics distribution
            </h3>
            <div className="flex gap-2">
               {[1,2,3,4].map(i => <div key={i} className="flex items-center gap-1 text-[8px] text-gray-500 font-bold uppercase"><div className={`w-1.5 h-1.5 rounded-full ${i===4?'bg-cyan-500':'bg-purple-500'}`} /> Item {i}</div>)}
            </div>
          </div>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <XAxis dataKey="name" hide />
                <YAxis hide />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 3 ? '#22d3ee' : index === 2 ? '#a855f7' : '#4f46e5'} fillOpacity={0.8} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-4 text-[10px] text-gray-600 font-mono uppercase tracking-widest text-center">
            Bar distribution normalization active
          </p>
        </GlassCard>

        {/* Right: Key Stats Info (Inspired by Sketch) */}
        <GlassCard className="flex flex-col justify-center gap-8 bg-purple-900/10 border-purple-500/20">
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-1">
              <p className="text-xs text-purple-400 font-black uppercase tracking-widest">Views</p>
              <p className="text-4xl font-black">1,10,000</p>
            </div>
            <div className="space-y-1 text-right">
              <p className="text-xs text-purple-400 font-black uppercase tracking-widest">Avg WatchTime</p>
              <p className="text-4xl font-black">30 mins</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-purple-400 font-black uppercase tracking-widest">Subscribers</p>
              <p className="text-4xl font-black text-green-400">+300</p>
            </div>
            <div className="space-y-1 text-right">
              <p className="text-xs text-purple-400 font-black uppercase tracking-widest">Likes</p>
              <p className="text-4xl font-black">500</p>
            </div>
          </div>

          <div className="p-4 bg-black/40 rounded-2xl border border-white/5 space-y-4">
             <div className="flex justify-between items-center text-[10px] uppercase font-bold text-gray-400">
               <span>Performance Efficiency</span>
               <span className="text-cyan-400">OPTIMIZED</span>
             </div>
             <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="w-[85%] h-full bg-gradient-to-r from-purple-500 to-cyan-500" />
             </div>
          </div>
        </GlassCard>
      </div>

      {/* DISCOVERY SECTION: LISTS + THUMBNAILS (Inspired by Sketch) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <GlassCard className="bg-white/[0.02]">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-cyan-400" /> Channels your audience watch:
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
             {['Channel 1', 'Channel 2', 'Channel 3', 'Channel 4', 'Channel 5', 'Channel 6'].map((ch, i) => (
               <li key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5 hover:border-cyan-500/30 transition-all cursor-pointer">
                 <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-[10px] font-bold">C{i+1}</div>
                 <span className="text-sm font-medium">{ch}</span>
               </li>
             ))}
          </ul>
        </GlassCard>

        <GlassCard className="bg-white/[0.02]">
          <h3 className="text-lg font-bold mb-6">People also find these videos interesting:</h3>
          <div className="grid grid-cols-3 gap-4">
             {[1,2,3].map(i => (
               <div key={i} className="aspect-video rounded-xl overflow-hidden relative group cursor-pointer border border-white/10">
                 <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black group-hover:scale-110 transition-transform duration-500" />
                 <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-8 h-8 text-white fill-current" />
                 </div>
                 <div className="absolute bottom-2 right-2 bg-black/80 px-1.5 py-0.5 rounded text-[8px] font-mono">12:04</div>
               </div>
             ))}
          </div>
          <p className="mt-6 text-xs text-gray-500 leading-relaxed italic">
            "Semantic analysis shows high overlap in viewer segments between these creative nodes and your channel."
          </p>
        </GlassCard>
      </div>

      {/* ANALYSIS SECTION (Moved to Bottom as Requested) */}
      <section className="space-y-6 pt-10 border-t border-white/10">
        <h2 className="text-2xl font-black">Deep Performance Engineering</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <GlassCard className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center">
               <h3 className="text-xl font-bold">Historical Velocity Analysis</h3>
               <div className="text-[10px] font-black uppercase text-gray-500 flex gap-4">
                  <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full" style={{backgroundColor: platform.color}} /> Retention</span>
                  <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-cyan-400" /> Engagement</span>
               </div>
            </div>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={DUMMY_CHART_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#444', fontSize: 10}} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0D0D0D', border: '1px solid #333', borderRadius: '8px' }}
                  />
                  <Area type="monotone" dataKey="reach" stroke={platform.color} fill={platform.color} fillOpacity={0.1} strokeWidth={3} />
                  <Area type="monotone" dataKey="engagement" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.05} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          <GlassCard variant="cyan" className="flex flex-col justify-center items-center text-center gap-6">
             <Trophy className="w-16 h-16 text-yellow-500" />
             <div>
               <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Top Performing Format</h4>
               <p className="text-3xl font-black text-white">{formats.f1}</p>
             </div>
             <p className="text-xs text-gray-500 max-w-[150px]">Currently generating 2.4x more conversions than {formats.f2}.</p>
          </GlassCard>
        </div>

        <GlassCard>
          <div className="flex items-center gap-2 mb-6 text-xl font-bold">
            <Activity className="w-5 h-5 text-purple-400" /> Format Duel Benchmarking
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 text-[10px] font-black uppercase tracking-widest text-gray-500">
                  <th className="py-4">Metric Cluster</th>
                  <th className="py-4">{formats.f1}</th>
                  <th className="py-4">{formats.f2}</th>
                  <th className="py-4 text-right">Net Difference</th>
                </tr>
              </thead>
              <tbody className="text-sm font-medium">
                {[
                  { goal: 'Average View Duration', v1: '42.1s', v2: '18.4s', gap: '+128%' },
                  { goal: 'Save-to-View Ratio', v1: '12.4%', v2: '4.2%', gap: '+195%' },
                  { goal: 'Algorithmic Priority', v1: 'High', v2: 'Low', gap: '--' },
                  { goal: 'Comment Density', v1: '8.4', v2: '12.1', gap: '-30.5%', winner: 2 },
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-5 text-gray-400">{row.goal}</td>
                    <td className={`py-5 ${row.winner !== 2 ? 'text-white' : 'text-gray-600'}`}>{row.v1}</td>
                    <td className={`py-5 ${row.winner === 2 ? 'text-white' : 'text-gray-600'}`}>{row.v2}</td>
                    <td className="py-5 text-right font-mono text-cyan-400">{row.gap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </section>

      {/* RECOMMENDATIONS (Moved to Bottom as Requested) */}
      <section className="space-y-6 pt-10 border-t border-white/10">
        <h2 className="text-2xl font-black flex items-center gap-2">
          <Zap className="w-6 h-6 text-cyan-400" /> Strategic Recommendations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           <GlassCard className="border-cyan-500/20 bg-cyan-500/5">
             <span className="px-2 py-0.5 bg-cyan-500 text-black text-[8px] font-black uppercase rounded mb-2 inline-block">PERFORMANCE GAP</span>
             <h4 className="font-bold mb-2">Shift Production to {formats.f1}</h4>
             <p className="text-xs text-gray-500 leading-relaxed">System has detected a 128% higher retention probability for this format cluster.</p>
           </GlassCard>
           <GlassCard className="border-purple-500/20 bg-purple-500/5">
             <span className="px-2 py-0.5 bg-purple-500 text-white text-[8px] font-black uppercase rounded mb-2 inline-block">RISING TREND</span>
             <h4 className="font-bold mb-2">Optimize Engagement Hooks</h4>
             <p className="text-xs text-gray-500 leading-relaxed">Drop-off detected at 0:08s. Suggest more aggressive visual contrast at this timestamp.</p>
           </GlassCard>
           <GlassCard className="border-yellow-500/20 bg-yellow-500/5">
             <span className="px-2 py-0.5 bg-yellow-500 text-black text-[8px] font-black uppercase rounded mb-2 inline-block">ALERT</span>
             <h4 className="font-bold mb-2">Topic Fatigue Detected</h4>
             <p className="text-xs text-gray-500 leading-relaxed">Reach velocity for "Productivity" tags has decayed by 15%. Pivot to "Workflow Ops".</p>
           </GlassCard>
        </div>
      </section>
    </div>
  );
};

export default PlatformDetail;
