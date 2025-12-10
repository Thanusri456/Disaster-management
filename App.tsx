import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import SOSFeature from './components/SOSFeature';
import ResourceManagement from './components/ResourceManagement';
import AIDamageAssess from './components/AIDamageAssess';
import SafetyGuide from './components/SafetyGuide';
import { Icons } from './components/Icons';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'alerts':
        // Reuse Dashboard but maybe filter or just show alerts component
        return <Dashboard />; 
      case 'sos':
        return <SOSFeature />;
      case 'resources':
        return <ResourceManagement />;
      case 'ai-assess':
        return <AIDamageAssess />;
      case 'guide':
        return <SafetyGuide />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen w-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />

      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Mobile Header */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center px-4 justify-between lg:hidden shrink-0 z-10">
          <div className="flex items-center gap-3">
             <button onClick={() => setSidebarOpen(true)} className="p-2 -ml-2 text-slate-600">
               <Icons.Menu />
             </button>
             <span className="font-bold text-lg text-slate-800">Raksha AP</span>
          </div>
          {activeTab !== 'sos' && (
            <button 
              onClick={() => setActiveTab('sos')}
              className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse"
            >
              SOS
            </button>
          )}
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-4 lg:p-6">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
