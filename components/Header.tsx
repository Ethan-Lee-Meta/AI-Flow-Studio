
import React from 'react';
import { ViewState } from '../types';
import { Download, ChevronRight, Bell, Settings } from 'lucide-react';

interface HeaderProps {
  activeView: ViewState;
  onExport?: () => void;
  onSettings?: () => void;
}

const Header: React.FC<HeaderProps> = ({ activeView, onExport, onSettings }) => {
  const getBreadcrumb = () => {
    switch (activeView) {
      case ViewState.QUICK_LAB: return 'Quick Lab';
      case ViewState.PROJECTS: return 'Projects';
      case ViewState.LIBRARY: return 'Global Library';
      case ViewState.TRASH: return 'Trash';
      default: return 'Home';
    }
  };

  return (
    <header className="h-14 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between px-6 flex-shrink-0 z-10">
      {/* Breadcrumbs */}
      <div className="flex items-center text-sm">
        <span className="text-zinc-500 font-medium">Home</span>
        <ChevronRight className="w-4 h-4 text-zinc-700 mx-2" />
        <span className="text-zinc-200 font-medium">{getBreadcrumb()}</span>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        <div className="h-4 w-px bg-zinc-800 mx-1"></div>
        
        <button className="text-zinc-400 hover:text-zinc-100 transition-colors relative">
            <Bell className="w-4 h-4" />
            <span className="absolute -top-1 -right-0.5 w-2 h-2 bg-red-500 rounded-full border-2 border-zinc-900"></span>
        </button>
        
        <button 
           onClick={onSettings}
           className="text-zinc-400 hover:text-zinc-100 transition-colors"
        >
            <Settings className="w-4 h-4" />
        </button>

        <button 
           onClick={onExport}
           className="ml-2 flex items-center gap-2 bg-zinc-100 hover:bg-zinc-300 text-zinc-900 text-xs font-bold px-4 py-2 rounded-sm transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          Export Project
        </button>
      </div>
    </header>
  );
};

export default Header;
