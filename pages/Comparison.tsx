
import React, { useState, useEffect } from 'react';
// Import useNavigate hook to enable navigation
import { useNavigate } from 'react-router-dom';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, Legend, Radar as RadarComponent } from 'recharts';
import { Trophy, CheckCircle, Zap, ArrowRight, Youtube, Instagram, Linkedin, Users as RedditIcon, Twitter, Pin, MessageSquare, Send, HelpCircle, ShoppingCart, Activity } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { PLATFORMS_STORAGE_KEY, PLATFORMS } from '../constants';
import { Platform } from '../types';

const radarDataSets: Record<string, any[]> = {
  'youtube': [
    { subject: 'Virality', Shorts: 140, Videos: 90, Live: 60, fullMark: 150 },
    { subject: 'Retention', Shorts: 70, Videos: 140, Live: 120, fullMark: 150 },
    { subject: 'Search', Shorts: 110, Videos: 130, Live: 50, fullMark: 150 },
    { subject: 'Conversion', Shorts: 80, Videos: 110, Live: 130, fullMark: 150 },
    { subject: 'Loyalty', Shorts: 50, Videos: 120, Live: 140, fullMark: 150 },
  ],
  'instagram': [
    { subject: 'Virality', Reels: 120, Static: 70, Carousel: 100, fullMark: 150 },
    { subject: 'Retention', Reels: 80, Static: 110, Carousel: 130, fullMark: 150 },
    { subject: 'CTRs', Reels: 60, Static: 130, Carousel: 110, fullMark: 150 },
    { subject: 'Aesthetics', Reels: 100, Static: 140, Carousel: 120, fullMark: 150 },
    { subject: 'Sharing', Reels: 140, Static: 40, Carousel: 90, fullMark: 150 },
  ],
  'linkedin': [
    { subject: 'B2B Reach', Update: 110, Article: 130, Document: 140, fullMark: 150 },
    { subject: 'Auth. Index', Update: 80, Article: 140, Document: 110, fullMark: 150 },
    { subject: 'Conversation', Update: 130, Article: 90, Document: 120, fullMark: 150 },
    { subject: 'Lead Gen', Update: 70, Article: 110, Document: 135, fullMark: 150 },
    { subject: 'Retention', Update: 90, Article: 120, Document: 100, fullMark: 150 },
  ]
};

const Comparison: React.FC = () => {
  // Initialize navigate for routing
  const navigate = useNavigate();
  const [syncedPlatforms, setSyncedPlatforms] = useState<Platform[]>([]);
  const [selectedId, setSelectedId] = useState<string>('instagram');

  useEffect(() => {
    const saved = localStorage.getItem(PLATFORMS_STORAGE_KEY);
    if (saved) {
      const syncedIds = JSON.parse(saved) as {id: string, username: string}[];
      const active = PLATFORMS.filter(p => syncedIds.some(s => s.id === p.id)).map(p => ({ ...p, isSynced: true }));
      setSyncedPlatforms(active);
      if (active.length > 0 && !active.find(p => p.id === selectedId)) {
        setSelectedId(active[0].id);
      }
    }
  }, [selectedId]);

  const getPlatformIcon = (iconName: string, color: string, className = "w-6 h-6") => {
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

  const currentRadarData = radarDataSets[selectedId] || radarDataSets['instagram'];
  const keys = Object.keys(currentRadarData[0]).filter(k => k !== 'subject' && k !== 'fullMark');
  const colors = ['#22d3ee', '#a855f7', '#ec4899'];

  return (
    <div className="p-8 space-y-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Format Duel Comparison</h1>
          <p className="text-gray-500 font-medium">Cross-format intelligence mapping for synced integrations.</p>
        </div>
        
        {/* Sync Filter Switcher - Only shows synced platforms */}
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10 backdrop-blur-md">
          {syncedPlatforms.length > 0 ? syncedPlatforms.map(p => (
            <button
              key={p.id}
              onClick={() => setSelectedId(p.id)}
              className={`p-3 rounded-xl transition-all duration-300 ${selectedId === p.id ? 'bg-cyan-500 shadow-[0_0_15px_rgba(34,211,238,0.3)]' : 'hover:bg-white/5 opacity-50 hover:opacity-100'}`}
            >
              <div className={selectedId === p.id ? 'text-black' : ''}>
                {getPlatformIcon(p.icon, selectedId === p.id ? '#000' : p.color)}
              </div>
            </button>
          )) : (
            <p className="text-[10px] text-gray-600 font-black uppercase px-6 py-3 tracking-widest italic">No Channels Integrated</p>
          )}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <GlassCard className="h-[500px] flex flex-col border-white/5">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-xl font-bold flex items-center gap-2">
                 <Activity className="w-5 h-5 text-cyan-400" /> Format "DNA" Map
              </h3>
              <p className="text-xs text-gray-500 uppercase font-mono tracking-widest mt-1">Platform: {syncedPlatforms.find(p => p.id === selectedId)?.name || 'N/A'}</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-gray-600 font-black uppercase">Engine Status</span>
              <p className="text-xs text-green-400 font-bold">OPTIMIZED</p>
            </div>
          </div>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={currentRadarData}>
                <PolarGrid stroke="#222" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#444', fontSize: 10, fontWeight: 700 }} />
                {keys.map((key, idx) => (
                  <RadarComponent 
                    key={key}
                    name={key} 
                    dataKey={key} 
                    stroke={colors[idx % colors.length]} 
                    fill={colors[idx % colors.length]} 
                    fillOpacity={0.2} 
                    strokeWidth={3}
                  />
                ))}
                <Legend iconType="rect" wrapperStyle={{ paddingTop: '30px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col border-white/5">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-500" /> Normalization Benchmarks
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
                  <th className="py-4">Goal Hierarchy</th>
                  {keys.map(k => <th key={k} className="py-4">{k}</th>)}
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  { goal: 'Top of Funnel Reach', v: [9.8, 7.2, 5.1] },
                  { goal: 'Community Retention', v: [6.5, 9.4, 8.2] },
                  { goal: 'Conversion Intent', v: [4.2, 8.1, 7.5] },
                  { goal: 'Brand Recognition', v: [7.1, 8.5, 9.2] },
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-all group">
                    <td className="py-5 font-bold text-gray-400 group-hover:text-white">{row.goal}</td>
                    {keys.map((_, kIdx) => (
                      <td key={kIdx} className={`py-5 font-mono ${row.v[kIdx] > 8 ? 'text-cyan-400 font-black' : 'text-gray-500'}`}>
                        {row.v[kIdx]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 p-4 bg-cyan-500/5 rounded-2xl border border-cyan-500/20 flex items-start gap-4">
            <Zap className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-black text-cyan-400 uppercase tracking-widest mb-1">AI Recommendation</p>
              <p className="text-xs text-gray-500 leading-relaxed">
                Strategic focus on <span className="text-white font-bold">{keys[0]}</span> is currently yielding the highest reach-to-follower conversion for this integration cluster.
              </p>
            </div>
          </div>
        </GlassCard>
      </div>

      <GlassCard className="bg-gradient-to-r from-purple-900/10 via-transparent to-cyan-900/10 border-white/5">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
            <div className="space-y-2">
               <h3 className="text-xs font-black text-purple-400 uppercase tracking-widest">Efficiency Pivot</h3>
               <p className="text-3xl font-black">+24.2%</p>
               <p className="text-xs text-gray-600 leading-relaxed uppercase font-bold">Projected reach optimization</p>
            </div>
            <div className="space-y-2 border-x border-white/5 px-10">
               <h3 className="text-xs font-black text-cyan-400 uppercase tracking-widest">Winning Path</h3>
               <p className="text-3xl font-black uppercase truncate">{keys[0]}</p>
               <p className="text-xs text-gray-600 leading-relaxed uppercase font-bold">Based on 42K metadata signals</p>
            </div>
            <div className="space-y-4">
               <button 
                // Using navigate defined via hook
                onClick={() => navigate('/planning')}
                className="w-full flex items-center justify-center gap-2 bg-white/5 border border-white/10 py-3 rounded-xl text-xs font-black hover:bg-white hover:text-black transition-all group"
               >
                 IMPLEMENT IN PLAN <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
               </button>
            </div>
         </div>
      </GlassCard>
    </div>
  );
};

export default Comparison;
