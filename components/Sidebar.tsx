import React from 'react';
import { Icons } from './Icons';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Live Dashboard', icon: Icons.Activity },
    { id: 'alerts', label: 'Early Warnings', icon: Icons.ShieldAlert },
    { id: 'sos', label: 'SOS & Tracking', icon: Icons.Phone },
    { id: 'resources', label: 'Resources', icon: Icons.Users },
    { id: 'ai-assess', label: 'AI Damage Assess', icon: Icons.Camera },
    { id: 'guide', label: 'Safety Guide', icon: Icons.Rescue },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-30
        w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icons.Activity className="w-8 h-8 text-blue-400" />
            <h1 className="text-xl font-bold tracking-wider">RAKSHA AP</h1>
          </div>
          <button onClick={() => setIsOpen(false)} className="lg:hidden text-slate-400">
            <Icons.Close />
          </button>
        </div>

        <nav className="mt-4 px-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsOpen(false);
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                ${activeTab === item.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
              `}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 bg-slate-800">
          <div className="text-xs text-slate-400 text-center">
            Govt of Andhra Pradesh
            <br />
            Disaster Management Authority
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
