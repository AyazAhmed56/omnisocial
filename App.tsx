
import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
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

const AppContent: React.FC = () => {
  const location = useLocation();
  const showSidebar = !['/', '/auth'].includes(location.pathname);

  return (
    <div className={`flex min-h-screen bg-[#0D0D0D] text-gray-200`}>
      {showSidebar && <Sidebar />}
      <main className={`flex-1 ${showSidebar ? 'ml-64' : ''}`}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/onboarding" element={<Sources />} /> {/* Keep for initial flow */}
          <Route path="/sources" element={<Sources />} />
          <Route path="/dashboard" element={<Dashboard />} />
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
