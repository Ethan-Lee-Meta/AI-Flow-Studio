
import React from 'react';
import { Rocket, FolderOpen, Package, Trash2, Settings, ChevronRight } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  activeView: ViewState;
  setActiveView: (view: ViewState) => void;
  onOpenSettings: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, onOpenSettings }) => {
  
  const navItems = [
    { id: ViewState.QUICK_LAB, label: 'Quick Lab', icon: Rocket },
    { id: ViewState.PROJECTS, label: 'Projects', icon: FolderOpen },
    { id: ViewState.LIBRARY, label: 'Global Library', icon: Package },
    { id: ViewState.TRASH, label: 'Trash', icon: Trash2 },
  ];

  return (
    <aside className="w-64 bg-zinc-900 border-r border-zinc-800 flex flex-col flex-shrink-0 z-20">
      {/* Brand Area */}
      <div className="h-14 flex items-center px-4 border-b border-zinc-800">
        <div className="w-6 h-6 bg-blue-600 rounded-sm mr-3 flex items-center justify-center shadow-lg shadow-blue-900/50">
           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
           </svg>
        </div>
        <span className="font-bold text-zinc-100 tracking-tight">AI-Flow Studio</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-3 space-y-1">
        <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest text-zinc-600">Workspace</div>
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-sm transition-all duration-200 group relative ${
                isActive
                  ? 'bg-zinc-800 text-white shadow-sm'
                  : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
              }`}
            >
              <Icon className={`w-4 h-4 mr-3 ${isActive ? 'text-blue-500' : 'text-zinc-500 group-hover:text-zinc-400'}`} />
              {item.label}
              {isActive && (
                <div className="absolute right-2 w-1.5 h-1.5 rounded-full bg-blue-500"></div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-3 border-t border-zinc-800">
         <button 
           onClick={onOpenSettings}
           className="w-full flex items-center px-3 py-2 text-sm font-medium text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 rounded-sm transition-colors"
         >
            <Settings className="w-4 h-4 mr-3" />
            Preferences
         </button>
          <div className="mt-4 px-3 flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-blue-600 border border-zinc-700"></div>
             <div className="flex flex-col">
                <span className="text-xs font-medium text-zinc-200">John Doe</span>
                <span className="text-[10px] text-zinc-500">Pro Plan</span>
             </div>
          </div>
      </div>
    </aside>
  );
};

export default Sidebar;
