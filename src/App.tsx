import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useAppStore } from '@store/appStore';
import Layout from '@components/Layout';
import Dashboard from '@pages/Dashboard';
import Agents from '@pages/Agents';
import Campaigns from '@pages/Campaigns';
import PhoneNumbers from '@pages/PhoneNumbers';
import CallLogs from '@pages/CallLogs';
import KnowledgeBase from '@pages/KnowledgeBase';
import Analytics from '@pages/Analytics';
import Integrations from '@pages/Integrations';
import Settings from '@pages/Settings';
import NotFound from '@pages/NotFound';
import '@/index.css';

function App() {
  const { themeMode } = useAppStore();

  useEffect(() => {
    // Apply theme to document root
    if (themeMode === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
    }
  }, [themeMode]);

  return (
    <div className={`min-h-screen ${themeMode === 'dark' ? 'dark bg-gray-900 text-white' : 'bg-gray-50'}`}>
      <Router>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/agents" element={<Agents />} />
            <Route path="/campaigns" element={<Campaigns />} />
            <Route path="/phone-numbers" element={<PhoneNumbers />} />
            <Route path="/call-logs" element={<CallLogs />} />
            <Route path="/knowledge-base" element={<KnowledgeBase />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/integrations" element={<Integrations />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
