
import React from 'react';
import { EnrichedAsset, ProjectType } from '../../types';
import { X, Search, Database, Fingerprint, Calendar, Film, ArrowUpRight, Copy, BookOpen, Clapperboard, ShoppingBag } from 'lucide-react';

interface TraceabilityInspectorProps {
  asset: EnrichedAsset | null;
  onClose: () => void;
  onNavigateToProject: (projectId: string) => void;
  onFindSimilar: (prompt: string) => void;
}

const TraceabilityInspector: React.FC<TraceabilityInspectorProps> = ({ 
  asset, 
  onClose, 
  onNavigateToProject,
  onFindSimilar
}) => {
  if (!asset) return null;

  const getProjectIcon = (type: ProjectType) => {
    switch(type) {
      case ProjectType.NOVEL_TWEET: return <BookOpen className="w-3 h-3" />;
      case ProjectType.MOVIE_SHORT: return <Clapperboard className="w-3 h-3" />;
      case ProjectType.COMMERCIAL: return <ShoppingBag className="w-3 h-3" />;
    }
  };

  return (
    <div className="w-80 bg-zinc-900 border-l border-zinc-800 flex flex-col h-full animate-in slide-in-from-right duration-300 shadow-2xl z-20">
      
      {/* Header */}
      <div className="h-14 flex items-center justify-between px-4 border-b border-zinc-800 bg-zinc-900 flex-shrink-0">
        <div className="flex items-center gap-2 text-zinc-100 font-semibold text-sm">
           <Fingerprint className="w-4 h-4 text-blue-500" />
           Asset Intelligence
        </div>
        <button onClick={onClose} className="p-1.5 hover:bg-zinc-800 rounded text-zinc-400 hover:text-white">
           <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        
        {/* Preview */}
        <div className="space-y-2">
           <div className="aspect-video bg-zinc-950 rounded border border-zinc-800 overflow-hidden relative group">
              <img src={asset.originalAsset.imageUrl} alt="Asset" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <button className="px-3 py-1 bg-black/50 backdrop-blur border border-white/20 rounded text-xs text-white">Preview</button>
              </div>
           </div>
           <div className="flex justify-between text-[10px] text-zinc-500 font-mono uppercase">
              <span>{asset.fileSize}</span>
              <span>{asset.createdAt.toLocaleDateString()}</span>
           </div>
        </div>

        {/* Section A: Genealogy */}
        <div className="space-y-3">
           <div className="text-xs font-bold text-zinc-500 uppercase flex items-center gap-2">
              <Database className="w-3.5 h-3.5" />
              Genealogy
           </div>
           
           <div className="bg-zinc-950 border border-zinc-800 rounded p-3 space-y-3">
              {/* Project Link */}
              <div 
                onClick={() => onNavigateToProject(asset.project.id)}
                className="flex items-start gap-3 cursor-pointer group hover:bg-zinc-900 rounded p-1 -ml-1 transition-colors"
              >
                 <div className="w-8 h-8 rounded bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-blue-500/50 transition-colors">
                    {getProjectIcon(asset.project.type)}
                 </div>
                 <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-zinc-500 uppercase font-bold">Source Project</p>
                    <div className="flex items-center gap-1 text-xs text-blue-400 group-hover:underline truncate">
                       {asset.project.name}
                       <ArrowUpRight className="w-3 h-3" />
                    </div>
                 </div>
              </div>

              {/* Shot Link */}
              <div className="flex items-start gap-3">
                 <div className="w-8 h-8 rounded bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                    <Film className="w-3.5 h-3.5 text-zinc-500" />
                 </div>
                 <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-zinc-500 uppercase font-bold">Timeline</p>
                    <p className="text-xs text-zinc-300">Shot Sequence #{asset.shot.sequenceNumber}</p>
                 </div>
              </div>

              {/* Origin Script */}
              {asset.context.sourceText && (
                 <div className="pt-2 border-t border-zinc-800/50">
                    <p className="text-[10px] text-zinc-500 uppercase font-bold mb-1">Origin Script Segment</p>
                    <p className="text-xs text-zinc-400 italic leading-relaxed line-clamp-3">
                       "{asset.context.sourceText}"
                    </p>
                 </div>
              )}
           </div>
        </div>

        {/* Section B: DNA */}
        <div className="space-y-3">
           <div className="text-xs font-bold text-zinc-500 uppercase flex items-center gap-2">
              <Fingerprint className="w-3.5 h-3.5" />
              Asset DNA
           </div>
           
           <div className="bg-zinc-950 border border-zinc-800 rounded p-3 space-y-3">
              <div>
                 <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] text-zinc-500 uppercase font-bold">Prompt</span>
                    <button className="text-zinc-600 hover:text-zinc-300">
                       <Copy className="w-3 h-3" />
                    </button>
                 </div>
                 <div className="bg-zinc-900/50 p-2 rounded border border-zinc-800/50 text-xs text-zinc-300 font-mono leading-relaxed max-h-32 overflow-y-auto">
                    {asset.originalAsset.prompt}
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                 <div>
                    <span className="text-[10px] text-zinc-500 uppercase font-bold block mb-1">Seed</span>
                    <code className="text-xs text-emerald-500 font-mono bg-emerald-900/10 px-1.5 py-0.5 rounded border border-emerald-900/30">
                       {asset.originalAsset.seed}
                    </code>
                 </div>
                 <div>
                    <span className="text-[10px] text-zinc-500 uppercase font-bold block mb-1">Status</span>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${
                       asset.originalAsset.status === 'SELECTED' ? 'bg-blue-900/20 text-blue-400 border-blue-900/30' : 
                       asset.originalAsset.status === 'TRASH' ? 'bg-red-900/20 text-red-400 border-red-900/30' :
                       'bg-zinc-800 text-zinc-400 border-zinc-700'
                    }`}>
                       {asset.originalAsset.status}
                    </span>
                 </div>
              </div>
           </div>
        </div>

        {/* Section C: Search Similar */}
        <div className="pt-2">
           <button 
             onClick={() => onFindSimilar(asset.originalAsset.prompt)}
             className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold rounded-sm border border-zinc-700 flex items-center justify-center gap-2 transition-colors"
           >
              <Search className="w-3.5 h-3.5" />
              Find Similar Assets
           </button>
        </div>

      </div>
    </div>
  );
};

export default TraceabilityInspector;
