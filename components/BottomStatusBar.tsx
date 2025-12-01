
import React from 'react';
import { SystemConfig } from '../types';
import { Activity, Server, Zap, HardDrive } from 'lucide-react';

interface BottomStatusBarProps {
  config: SystemConfig;
}

const BottomStatusBar: React.FC<BottomStatusBarProps> = ({ config }) => {
  return (
    <div className="h-8 bg-zinc-950 border-t border-zinc-800 flex items-center justify-between px-4 text-[10px] text-zinc-500 font-mono select-none z-50">
      
      {/* Left: System Status */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 text-green-500">
           <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
           <span className="font-bold uppercase tracking-wider">System Online</span>
        </div>
        
        <div className="h-3 w-px bg-zinc-800"></div>
        
        <div className="flex items-center gap-1.5">
           <Server className="w-3 h-3" />
           <span>Latency: 45ms</span>
        </div>
      </div>

      {/* Center: Active Route */}
      <div className="flex items-center gap-2">
         <span className="text-zinc-600 uppercase font-bold">Active Route:</span>
         <span className="text-blue-400 bg-blue-900/10 px-1.5 rounded border border-blue-900/20">
            {config.models.story.split(' ')[0]}
         </span>
         <span className="text-zinc-700">+</span>
         <span className="text-purple-400 bg-purple-900/10 px-1.5 rounded border border-purple-900/20">
            {config.models.image.split(' ')[0]}
         </span>
         <span className="text-zinc-700">+</span>
         <span className="text-emerald-400 bg-emerald-900/10 px-1.5 rounded border border-emerald-900/20">
            {config.models.video.split(' ')[0]}
         </span>
      </div>

      {/* Right: Metrics */}
      <div className="flex items-center gap-4">
         <div className="flex items-center gap-1.5">
            <Activity className="w-3 h-3 text-zinc-600" />
            <span>Task Queue: Idle</span>
         </div>
         
         <div className="h-3 w-px bg-zinc-800"></div>

         <div className="flex items-center gap-1.5">
            <Zap className="w-3 h-3 text-yellow-600/50" />
            <span>VRAM: Cloud</span>
         </div>

         <div className="h-3 w-px bg-zinc-800"></div>

         <div className="flex items-center gap-1.5">
            <HardDrive className="w-3 h-3 text-zinc-600" />
            <span>v1.0.4</span>
         </div>
      </div>

    </div>
  );
};

export default BottomStatusBar;
