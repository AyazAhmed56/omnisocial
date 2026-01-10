
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Zap, LogOut, X } from 'lucide-react';
import { NAV_ITEMS, PLATFORMS_STORAGE_KEY } from '../constants';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem(PLATFORMS_STORAGE_KEY);
    navigate('/');
    if (onClose) onClose();
  };

  const handleNav = (path: string) => {
    navigate(path);
    if (onClose) onClose();
  };

  return (
    <aside className={`
      w-64 fixed left-0 top-0 h-screen glass-card border-r border-white/10 flex flex-col z-[70]
      transition-transform duration-300 ease-in-out
      ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
    `}>
      <div className="p-6 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-cyan-500 flex items-center justify-center pulse-neon">
            <Zap className="text-black w-6 h-6 fill-current" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
            Omnisocial
          </span>
        </div>
        <button 
          onClick={onClose}
          className="lg:hidden p-2 text-gray-500 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 p-4 space-y-2 mt-4 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => handleNav(item.path)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive 
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30' 
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10 bg-[#0D0D0D]/50 backdrop-blur-md">
        <div className="p-4 glass-card rounded-xl mb-4 text-xs">
          <p className="text-gray-500 mb-2 font-bold tracking-widest uppercase">Engineering Status</p>
          <div className="flex justify-between mb-1">
            <span>Uptime</span>
            <span className="text-green-400 font-mono">99.9%</span>
          </div>
          <div className="flex justify-between">
            <span>Nodes</span>
            <span className="text-cyan-400 font-mono">12 Active</span>
          </div>
        </div>
        
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-gray-400 hover:bg-red-500/10 hover:text-red-400 transition-all duration-300 group"
        >
          <LogOut className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          <span className="font-bold text-sm">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
