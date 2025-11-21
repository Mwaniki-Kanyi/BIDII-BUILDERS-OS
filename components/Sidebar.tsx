
import React from 'react';
import { NavItem } from '../types';
import { DashboardIcon, ProjectsIcon, CustomersIcon, InvoicesIcon, SettingsIcon } from '../constants';

interface SidebarProps {
  activeView: NavItem;
  setActiveView: (view: NavItem) => void;
}

// Fix: Replaced JSX.Element with React.ReactNode to resolve namespace error.
const navItems: { name: NavItem; icon: React.ReactNode }[] = [
  { name: 'Dashboard', icon: <DashboardIcon /> },
  { name: 'Projects', icon: <ProjectsIcon /> },
  { name: 'Customers', icon: <CustomersIcon /> },
  { name: 'Invoices', icon: <InvoicesIcon /> },
];

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  return (
    <aside className="fixed top-0 left-0 h-full w-16 sm:w-20 lg:w-64 bg-gray-900/50 backdrop-blur-lg border-r border-cyan-400/20 flex flex-col transition-all duration-300 ease-in-out z-10">
      <div className="flex items-center justify-center lg:justify-start lg:pl-6 h-20 border-b border-cyan-400/20">
        <div className="w-8 h-8 bg-cyan-400 rounded-sm transform rotate-45"></div>
        <h1 className="hidden lg:block ml-4 text-xl font-orbitron text-cyan-300 tracking-widest">BIDII OS</h1>
      </div>
      <nav className="flex-1 flex flex-col items-center lg:items-stretch py-6 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.name}
            onClick={() => setActiveView(item.name)}
            className={`flex items-center justify-center lg:justify-start w-12 lg:w-full h-12 lg:h-auto lg:py-3 lg:px-6 rounded-lg transition-all duration-200 ease-in-out relative
              ${activeView === item.name 
                ? 'text-cyan-300' 
                : 'text-gray-400 hover:bg-gray-700/50 hover:text-white'
              }`}
          >
            {activeView === item.name && (
              <span className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-cyan-400 rounded-r-full"></span>
            )}
            {item.icon}
            <span className="hidden lg:inline-block ml-4">{item.name}</span>
          </button>
        ))}
      </nav>
      <div className="mt-auto p-2">
        <button
            onClick={() => setActiveView('Settings')}
            className={`flex items-center justify-center lg:justify-start w-12 lg:w-full h-12 lg:h-auto lg:py-3 lg:px-6 rounded-lg transition-all duration-200 ease-in-out relative
              ${activeView === 'Settings' 
                ? 'text-cyan-300' 
                : 'text-gray-400 hover:bg-gray-700/50 hover:text-white'
              }`}
          >
            {activeView === 'Settings' && (
              <span className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-cyan-400 rounded-r-full"></span>
            )}
            <SettingsIcon />
            <span className="hidden lg:inline-block ml-4">Settings</span>
          </button>
      </div>
    </aside>
  );
};

export default Sidebar;