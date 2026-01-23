
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Sources from './pages/Sources';
import Dashboard from './pages/Dashboard';
import Comparison from './pages/Comparison';
import Patterns from './pages/Patterns';
import Planning from './pages/Planning';
import Assistant from './pages/Assistant';
import Voice from './pages/Voice';
import Reports from './pages/Reports';
import PlatformDetail from './pages/PlatformDetail';

const AppContent: React.FC = () => {
  const location = useLocation();
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const showSidebar = !['/', '/auth'].includes(location.pathname);

  const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);

  return (
    <div className={`flex min-h-screen bg-[#0D0D0D] text-gray-200`}>
      {showSidebar && (
        <>
          {/* Mobile Header Toggle */}
          <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#0D0D0D]/80 backdrop-blur-md border-b border-white/10 z-[60] flex items-center px-6">
            <button 
              onClick={toggleSidebar}
              className="p-2 -ml-2 text-gray-400 hover:text-white transition-colors"
            >
              {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <span className="ml-4 font-bold tracking-tight">Omnisocial</span>
          </div>

          {/* Mobile Overlay */}
          {isSidebarOpen && (
            <div 
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[55] lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}

          <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />
        </>
      )}

      <main className={`flex-1 w-full transition-all duration-300 ${showSidebar ? 'lg:ml-64 pt-16 lg:pt-0' : ''}`}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/onboarding" element={<Sources />} />
          <Route path="/sources" element={<Sources />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/platform/:id" element={<PlatformDetail />} />
          <Route path="/comparison" element={<Comparison />} />
          <Route path="/patterns" element={<Patterns />} />
          <Route path="/planning" element={<Planning />} />
          <Route path="/assistant" element={<Assistant />} />
          <Route path="/voice" element={<Voice />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
