
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Youtube, Instagram, Users, Twitter, Pin, Linkedin, MessageSquare, Send, HelpCircle, ShoppingCart, CheckCircle, RefreshCw, Trash2 } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { PLATFORMS, PLATFORMS_STORAGE_KEY } from '../constants';
import { Platform } from '../types';

const Sources: React.FC = () => {
  const navigate = useNavigate();
  const [platforms, setPlatforms] = useState<Platform[]>(PLATFORMS);
  const [activePlatform, setActivePlatform] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState('');

  // Load persisted state
  useEffect(() => {
    const saved = localStorage.getItem(PLATFORMS_STORAGE_KEY);
    if (saved) {
      const syncedIds = JSON.parse(saved) as {id: string, username: string}[];
      setPlatforms(prev => prev.map(p => {
        const syncData = syncedIds.find(s => s.id === p.id);
        return syncData ? { ...p, isSynced: true, username: syncData.username } : p;
      }));
    }
  }, []);

  const saveToStorage = (updatedPlatforms: Platform[]) => {
    const syncedData = updatedPlatforms
      .filter(p => p.isSynced)
      .map(p => ({ id: p.id, username: p.username }));
    localStorage.setItem(PLATFORMS_STORAGE_KEY, JSON.stringify(syncedData));
  };

  const getPlatformLabel = (id: string) => {
    switch(id) {
      case 'youtube': return 'Youtube Handle (eg. @ayazsidiqui)';
      case 'instagram': return 'Instagram Handle (eg. @ayazsidiqui)';
      case 'linkedin': return 'LinkedIn Profile (eg. ayaz-sidiqui)';
      default: return 'Social Handle (eg. @ayazsidiqui)';
    }
  };

  const getIcon = (iconName: string, color: string) => {
    const props = { className: `w-8 h-8`, style: { color } };
    switch(iconName) {
      case 'Youtube': return <Youtube {...props} />;
      case 'Instagram': return <Instagram {...props} />;
      case 'Users': return <Users {...props} />;
      case 'Twitter': return <Twitter {...props} />;
      case 'Pin': return <Pin {...props} />;
      case 'Linkedin': return <Linkedin {...props} />;
      case 'MessageSquare': return <MessageSquare {...props} />;
      case 'Send': return <Send {...props} />;
      case 'HelpCircle': return <HelpCircle {...props} />;
      case 'ShoppingCart': return <ShoppingCart {...props} />;
      default: return null;
    }
  };

  const handleSync = (id: string) => {
    if (!inputValue.trim()) return;
    
    setPlatforms(prev => prev.map(p => 
      p.id === id ? { ...p, scanning: true } : p
    ));

    setTimeout(() => {
      setPlatforms(prev => {
        const next = prev.map(p => 
          p.id === id ? { ...p, scanning: false, isSynced: true, username: inputValue } : p
        );
        saveToStorage(next);
        return next;
      });
      setActivePlatform(null);
      setInputValue('');
    }, 1500);
  };

  const handleDisconnect = (id: string) => {
    setPlatforms(prev => {
      const next = prev.map(p => 
        p.id === id ? { ...p, isSynced: false, username: undefined } : p
      );
      saveToStorage(next);
      return next;
    });
  };

  return (
    <div className="p-8 space-y-8">
      <header>
        <h1 className="text-4xl font-black mb-2 tracking-tight">Social Media Integration</h1>
        <p className="text-gray-500">Link your cross-platform handlers to begin metadata extraction clusters.</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {platforms.map((platform) => (
          <div key={platform.id} className="relative group">
            <GlassCard 
              className={`flex flex-col items-center gap-4 text-center h-full relative z-10 cursor-pointer overflow-hidden ${platform.isSynced ? 'neon-border-cyan' : ''}`}
              onClick={() => !platform.scanning && !platform.isSynced && setActivePlatform(platform.id)}
            >
              {platform.scanning ? (
                <div className="flex flex-col items-center justify-center h-full py-8">
                  <RefreshCw className="w-10 h-10 text-cyan-400 animate-spin mb-4" />
                  <p className="text-xs text-cyan-400 font-mono">SCANNING METADATA...</p>
                </div>
              ) : platform.isSynced ? (
                <div className="flex flex-col items-center py-4 w-full">
                  <CheckCircle className="w-12 h-12 text-green-400 mb-2" />
                  <span className="font-bold">{platform.name}</span>
                  <span className="text-xs text-gray-500 mb-4">@{platform.username}</span>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleDisconnect(platform.id); }}
                    className="flex items-center gap-2 text-[10px] text-red-500/50 hover:text-red-500 transition-colors uppercase font-bold"
                  >
                    <Trash2 className="w-3 h-3" /> Disconnect Channel
                  </button>
                </div>
              ) : (
                <>
                  <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-white/10 transition-colors">
                    {getIcon(platform.icon, platform.color)}
                  </div>
                  <span className="font-bold text-gray-300">{platform.name}</span>
                  <button className="text-xs text-gray-500 border border-white/10 px-3 py-1 rounded-full group-hover:border-white/30">Connect Social Media</button>
                </>
              )}
            </GlassCard>

            {/* Dropdown Form */}
            {activePlatform === platform.id && (
              <div className="absolute top-full left-0 w-full mt-2 z-20 glass-card p-4 rounded-2xl shadow-2xl border border-cyan-500/50 animate-fade-in">
                <p className="text-xs text-gray-400 mb-3 uppercase tracking-widest font-bold">Identity Handshake</p>
                <input 
                  autoFocus
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={getPlatformLabel(platform.id)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-cyan-400 mb-3"
                  onKeyDown={(e) => e.key === 'Enter' && handleSync(platform.id)}
                />
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleSync(platform.id)}
                    className="flex-1 bg-cyan-500 text-black text-xs font-bold py-2 rounded-lg hover:bg-cyan-400 transition-all"
                  >
                    Connect
                  </button>
                  <button 
                    onClick={() => setActivePlatform(null)}
                    className="px-3 py-2 border border-white/10 text-xs rounded-lg text-gray-400 hover:text-white transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sources;
