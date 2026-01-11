
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Youtube, Instagram, Users, Twitter, Pin, Linkedin, MessageSquare, Send, HelpCircle, ShoppingCart, CheckCircle, RefreshCw } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { PLATFORMS } from '../constants';

const Onboarding: React.FC = () => {
  const navigate = useNavigate();
  const [platforms, setPlatforms] = useState(PLATFORMS);
  const [activePlatform, setActivePlatform] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState('');

  const getIcon = (iconName: string, color: string) => {
    const props = { className: `w-8 h-8`, style: { color } };
    switch(iconName) {
      case 'Youtube': return <Youtube {...props} />;
      case 'Instagram': return <Instagram {...props} />;
      // Changed from Reddit to Users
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
    setPlatforms(prev => prev.map(p => 
      p.id === id ? { ...p, scanning: true } : p
    ));

    setTimeout(() => {
      setPlatforms(prev => prev.map(p => 
        p.id === id ? { ...p, scanning: false, isSynced: true, username: inputValue } : p
      ));
      setActivePlatform(null);
      setInputValue('');
    }, 2000);
  };

  const syncedCount = platforms.filter(p => p.isSynced).length;

  return (
    <div className="min-h-screen bg-[#0D0D0D] p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-4xl font-black mb-2 tracking-tight">Social Media Integration</h1>
            <p className="text-gray-500">Link your cross-platform handlers to begin metadata extraction.</p>
          </div>
          <button 
            disabled={syncedCount === 0}
            onClick={() => navigate('/dashboard')}
            className={`px-8 py-3 rounded-xl font-bold transition-all ${syncedCount > 0 ? 'bg-cyan-500 text-black hover:bg-cyan-400' : 'bg-white/5 text-gray-600 cursor-not-allowed'}`}
          >
            Launch Dashboard {syncedCount > 0 && `(${syncedCount})`}
          </button>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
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
                  <div className="flex flex-col items-center py-4">
                    <CheckCircle className="w-12 h-12 text-green-400 mb-2" />
                    <span className="font-bold">{platform.name}</span>
                    <span className="text-xs text-gray-500">@{platform.username}</span>
                  </div>
                ) : (
                  <>
                    <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-white/10 transition-colors">
                      {getIcon(platform.icon, platform.color)}
                    </div>
                    <span className="font-bold text-gray-300">{platform.name}</span>
                    <button className="text-xs text-gray-500 border border-white/10 px-3 py-1 rounded-full group-hover:border-white/30">Connect</button>
                  </>
                )}
              </GlassCard>

              {/* Dropdown Form */}
              {activePlatform === platform.id && (
                <div className="absolute top-full left-0 w-full mt-2 z-20 glass-card p-4 rounded-2xl shadow-2xl border border-cyan-500/50">
                  <p className="text-xs text-gray-400 mb-3 uppercase tracking-widest font-bold">Identity Sync</p>
                  <input 
                    autoFocus
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={`Enter ${platform.name} ID`}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-cyan-400 mb-3"
                  />
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleSync(platform.id)}
                      className="flex-1 bg-cyan-500 text-black text-xs font-bold py-2 rounded-lg"
                    >
                      Verify & Link
                    </button>
                    <button 
                      onClick={() => setActivePlatform(null)}
                      className="px-3 py-2 border border-white/10 text-xs rounded-lg"
                    >
                      X
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
