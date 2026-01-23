
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { 
  ArrowUpRight, ArrowDownRight, ArrowRight, Users, Zap, Target, Database, Server, Box, 
  Youtube, Instagram, Linkedin, Users as RedditIcon, Twitter, Pin, MessageSquare, Send, HelpCircle, ShoppingCart 
} from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { DUMMY_CHART_DATA, STORAGE_BUCKETS, PLATFORMS_STORAGE_KEY, PLATFORMS } from '../constants';
import { Platform } from '../types';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [syncedPlatforms, setSyncedPlatforms] = useState<Platform[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(PLATFORMS_STORAGE_KEY);
    if (saved) {
      const syncedIds = JSON.parse(saved) as {id: string, username: string}[];
      const active = PLATFORMS.filter(p => syncedIds.some(s => s.id === p.id)).map(p => {
        const syncInfo = syncedIds.find(s => s.id === p.id);
        return { ...p, isSynced: true, username: syncInfo?.username };
      });
      setSyncedPlatforms(active);
    }
  }, []);

  const getPlatformIcon = (iconName: string, color: string, className = "w-5 h-5") => {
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

  // Mock metric generator for active platforms
  const getMockMetrics = (id: string) => {
    const seed = id.length;
    return {
      likes: `${(seed * 12).toFixed(0)}K`,
      viewers: `${(seed * 0.4).toFixed(1)}M`,
      engagement: `${(seed * 1.5 + 2).toFixed(1)}%`,
      trend: seed % 2 === 0 ? 'up' : 'down'
    };
  };

  return (
    <div className="p-8 space-y-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black">Unified Dashboard</h1>
          <p className="text-gray-500">Global engineering metrics across linked nodes.</p>
        </div>
        <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-xl border border-white/10">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-mono">REAL-TIME SYNC ACTIVE</span>
        </div>
      </header>

      {/* Synced Platforms Strip */}
      <GlassCard className="py-4">
        <div className="flex items-center gap-6 overflow-x-auto pb-2 scrollbar-hide">
          <div className="flex flex-col shrink-0">
            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Active Integrations</span>
            <span className="text-xs text-cyan-400 font-mono">{syncedPlatforms.length} NODES ONLINE</span>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="flex gap-4">
            {syncedPlatforms.length > 0 ? syncedPlatforms.map(platform => (
              <div key={platform.id} className="flex items-center gap-3 bg-white/5 px-3 py-2 rounded-xl border border-white/5 hover:border-cyan-500/30 transition-all">
                {getPlatformIcon(platform.icon, platform.color)}
                <div className="flex flex-col">
                  <span className="text-xs font-bold leading-none">{platform.name}</span>
                  <span className="text-[10px] text-gray-500">@{platform.username}</span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 ml-1 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
              </div>
            )) : (
              <p className="text-xs text-gray-600 italic">No active nodes. Visit Sources to integrate platforms.</p>
            )}
          </div>
        </div>
      </GlassCard>

      {/* Dynamic: Platform Performance Matrix Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Target className="w-5 h-5 text-cyan-400" /> Platform Engineering Matrix
        </h2>
        {syncedPlatforms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {syncedPlatforms.map((platform) => {
              const metrics = getMockMetrics(platform.id);
              return (
                <GlassCard key={platform.id} className="relative group hover:neon-border-cyan transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      {getPlatformIcon(platform.icon, platform.color, "w-6 h-6")}
                      <span className="font-bold text-lg">{platform.name}</span>
                    </div>
                    <div className={`p-1 rounded bg-white/5 ${metrics.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                      {metrics.trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-2 mb-6">
                    <div className="text-center">
                      <p className="text-[10px] text-gray-500 uppercase">Likes</p>
                      <p className="text-sm font-bold">{metrics.likes}</p>
                    </div>
                    <div className="text-center border-x border-white/10 px-2">
                      <p className="text-[10px] text-gray-500 uppercase">Viewers</p>
                      <p className="text-sm font-bold">{metrics.viewers}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] text-gray-500 uppercase">Eng. Rate</p>
                      <p className="text-sm font-bold text-cyan-400">{metrics.engagement}</p>
                    </div>
                  </div>

                  <div className="flex justify-end pt-2 border-t border-white/5">
                    <button 
                      onClick={() => navigate(`/platform/${platform.id}`)}
                      className="flex items-center gap-1 text-[10px] font-bold text-gray-400 hover:text-cyan-400 transition-colors"
                    >
                      VIEW DETAILS <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        ) : (
          <GlassCard className="py-12 flex flex-col items-center justify-center text-center">
            <Database className="w-12 h-12 text-gray-700 mb-4" />
            <h3 className="text-gray-400 font-bold">No Engineering Nodes Linked</h3>
            <p className="text-sm text-gray-600 mb-6">Sync your social accounts in the Sources tab to see real-time performance matrix.</p>
            <button 
              onClick={() => navigate('/sources')}
              className="bg-white/5 border border-white/10 px-6 py-2 rounded-xl text-xs font-bold hover:bg-white/10"
            >
              Go to Sources
            </button>
          </GlassCard>
        )}
      </section>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Reach', value: '2.4M', change: '+12.4%', icon: Users, variant: 'cyan' },
          { label: 'Conversion Rate', value: '8.2%', change: '+2.1%', icon: Target, variant: 'purple' },
          { label: 'Engagement Index', value: '74.8', change: '-4.2%', icon: Zap, variant: 'magenta' },
        ].map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <GlassCard key={idx} variant={kpi.variant as any} className="flex flex-col gap-4">
              <div className="flex justify-between items-start">
                <div className="p-3 rounded-xl bg-white/5">
                  <Icon className={`w-6 h-6 text-${kpi.variant}-400`} />
                </div>
                <div className={`flex items-center gap-1 text-sm ${kpi.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                  {kpi.change} {kpi.change.startsWith('+') ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                </div>
              </div>
              <div>
                <p className="text-gray-500 text-sm font-medium">{kpi.label}</p>
                <p className="text-4xl font-black">{kpi.value}</p>
              </div>
            </GlassCard>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2 h-[450px]">
          <h3 className="text-xl font-bold mb-6">Aggregate Velocity Analysis</h3>
          <div className="w-full h-full pb-8">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DUMMY_CHART_DATA}>
                <defs>
                  <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorEng" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#666'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#666'}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="reach" stroke="#22d3ee" fillOpacity={1} fill="url(#colorReach)" />
                <Area type="monotone" dataKey="engagement" stroke="#a855f7" fillOpacity={1} fill="url(#colorEng)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-1">
          <h3 className="text-xl font-bold mb-6">Storage Infrastructure</h3>
          <p className="text-xs text-gray-500 mb-6 uppercase tracking-widest">Supabase Architecture Cluster</p>
          <div className="space-y-6">
            {STORAGE_BUCKETS.map((bucket, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <bucket.icon className={`w-5 h-5 ${bucket.color}`} />
                    <span className="font-bold text-sm">{bucket.name}</span>
                  </div>
                  <span className="text-xs text-gray-500">{bucket.usage}% Full</span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full bg-gradient-to-r ${bucket.color.replace('text', 'from')} transition-all duration-1000`} 
                    style={{ width: `${bucket.usage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default Dashboard;
