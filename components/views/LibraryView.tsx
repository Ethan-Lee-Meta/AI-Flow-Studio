
import React, { useMemo, useState } from 'react';
import { Project, EnrichedAsset, AssetStatus } from '../../types';
import { Image, Video, Music, Search, Filter, Trash2, CheckCircle2, AlertTriangle, Layers, Calendar, HardDrive } from 'lucide-react';
import TraceabilityInspector from '../library/TraceabilityInspector';

interface LibraryViewProps {
  projects: Project[];
  onNavigateToProject: (projectId: string) => void;
  onDeleteAssets: (assetIds: string[]) => void;
}

const LibraryView: React.FC<LibraryViewProps> = ({ projects, onNavigateToProject, onDeleteAssets }) => {
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'SELECTED' | 'CANDIDATE' | 'TRASH'>('ALL');
  const [isCleaning, setIsCleaning] = useState(false);

  // --- 1. Aggregation Engine ---
  const allAssets: EnrichedAsset[] = useMemo(() => {
    const assets: EnrichedAsset[] = [];
    
    projects.forEach(project => {
      project.shots.forEach(shot => {
         shot.assets.forEach(asset => {
           assets.push({
             id: asset.id,
             originalAsset: asset,
             type: 'image', // In this prototype, mostly images. Could infer from URL.
             project: {
               id: project.id,
               name: project.name,
               type: project.type
             },
             shot: {
               id: shot.id,
               sequenceNumber: shot.sequenceNumber
             },
             context: {
               sourceText: shot.sourceText,
               character: project.characters.find(c => c.id === shot.characterId)?.name
             },
             fileSize: (Math.random() * 3 + 1).toFixed(1) + ' MB', // Mock size
             createdAt: new Date(project.lastModified.getTime() - Math.random() * 100000000)
           });
         });
      });
    });

    return assets.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }, [projects]);

  // --- 2. Filtering Logic ---
  const filteredAssets = useMemo(() => {
    return allAssets.filter(asset => {
      const matchesSearch = asset.originalAsset.prompt.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            asset.project.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = activeFilter === 'ALL' 
        ? asset.originalAsset.status !== 'TRASH' 
        : activeFilter === 'TRASH' 
          ? asset.originalAsset.status === 'TRASH' 
          : asset.originalAsset.status === activeFilter;

      return matchesSearch && matchesStatus;
    });
  }, [allAssets, searchQuery, activeFilter]);

  const selectedAsset = useMemo(() => 
    allAssets.find(a => a.id === selectedAssetId) || null
  , [allAssets, selectedAssetId]);

  // --- 3. Hygiene Logic ---
  const trashableCandidates = useMemo(() => {
     return allAssets.filter(a => a.originalAsset.status === 'CANDIDATE');
  }, [allAssets]);

  const totalWastedSpace = (trashableCandidates.length * 2.5).toFixed(1); // Avg 2.5MB per file

  const handleCleanCandidates = () => {
     if (confirm(`Found ${trashableCandidates.length} unused candidate files taking up ${totalWastedSpace} MB. Move them to Trash?`)) {
        setIsCleaning(true);
        // Simulate operation
        setTimeout(() => {
           const ids = trashableCandidates.map(a => a.id);
           onDeleteAssets(ids);
           setIsCleaning(false);
        }, 1000);
     }
  };

  // --- Handlers ---
  const handleDragStart = (e: React.DragEvent, asset: EnrichedAsset) => {
    e.dataTransfer.setData('assetId', asset.id);
    e.dataTransfer.setData('assetUrl', asset.originalAsset.imageUrl);
    e.dataTransfer.setData('prompt', asset.originalAsset.prompt);
    // Add visual drag ghost if desired
  };

  return (
    <div className="h-full flex bg-zinc-950 overflow-hidden relative">
      
      {/* Left Sidebar: Filters */}
      <div className="w-64 bg-zinc-900 border-r border-zinc-800 flex flex-col flex-shrink-0 z-10">
        <div className="p-4 border-b border-zinc-800">
           <h2 className="text-sm font-semibold text-zinc-100 flex items-center gap-2">
              <Filter className="w-4 h-4 text-blue-500" />
              Library Filters
           </h2>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
           {/* Search */}
           <div className="relative">
              <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-zinc-500" />
              <input 
                 type="text" 
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 placeholder="Search assets..." 
                 className="w-full bg-zinc-950 border border-zinc-800 rounded-sm py-2 pl-8 pr-3 text-xs text-zinc-200 focus:border-blue-600 outline-none"
              />
           </div>

           {/* Status Filter */}
           <div>
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-2">Asset Status</p>
              <div className="space-y-1">
                 {[
                   { id: 'ALL', label: 'All Assets', icon: Layers },
                   { id: 'SELECTED', label: 'Selected Finals', icon: CheckCircle2 },
                   { id: 'CANDIDATE', label: 'Candidates', icon: AlertTriangle },
                   { id: 'TRASH', label: 'Trash', icon: Trash2 },
                 ].map((filter) => {
                    const Icon = filter.icon;
                    const isActive = activeFilter === filter.id;
                    return (
                       <button 
                          key={filter.id}
                          onClick={() => setActiveFilter(filter.id as any)}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-sm text-xs font-medium transition-colors ${
                             isActive ? 'bg-blue-600/10 text-blue-400 border border-blue-600/20' : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
                          }`}
                       >
                          <div className="flex items-center gap-2">
                             <Icon className="w-3.5 h-3.5" />
                             {filter.label}
                          </div>
                          {isActive && <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>}
                       </button>
                    );
                 })}
              </div>
           </div>

           {/* Type Filter (Mock) */}
           <div>
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-2">File Type</p>
              <div className="space-y-1">
                 <div className="flex items-center gap-2 px-3 py-2 text-xs text-zinc-300 bg-zinc-800/50 rounded-sm">
                    <Image className="w-3.5 h-3.5" /> Images <span className="ml-auto text-zinc-600">{allAssets.length}</span>
                 </div>
                 <div className="flex items-center gap-2 px-3 py-2 text-xs text-zinc-500 hover:bg-zinc-800 rounded-sm cursor-pointer transition-colors">
                    <Video className="w-3.5 h-3.5" /> Videos <span className="ml-auto text-zinc-700">0</span>
                 </div>
                 <div className="flex items-center gap-2 px-3 py-2 text-xs text-zinc-500 hover:bg-zinc-800 rounded-sm cursor-pointer transition-colors">
                    <Music className="w-3.5 h-3.5" /> Audio <span className="ml-auto text-zinc-700">0</span>
                 </div>
              </div>
           </div>
        </div>

        {/* Hygiene Widget */}
        <div className="p-4 bg-zinc-950 border-t border-zinc-800">
           <div className="flex items-center gap-2 mb-2">
              <HardDrive className="w-4 h-4 text-zinc-400" />
              <span className="text-xs font-bold text-zinc-400">Storage Health</span>
           </div>
           <div className="mb-3">
              <div className="flex justify-between text-[10px] text-zinc-500 mb-1">
                 <span>Usage</span>
                 <span>45%</span>
              </div>
              <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                 <div className="h-full bg-blue-600 w-[45%]"></div>
              </div>
           </div>
           
           {trashableCandidates.length > 0 && (
             <div className="bg-orange-900/10 border border-orange-900/30 rounded p-2 animate-in slide-in-from-bottom-2">
                <p className="text-[10px] text-orange-400 mb-2">
                   {trashableCandidates.length} unused files ({totalWastedSpace} MB) found.
                </p>
                <button 
                  onClick={handleCleanCandidates}
                  disabled={isCleaning}
                  className="w-full py-1.5 bg-orange-900/20 hover:bg-orange-900/30 border border-orange-900/40 text-orange-400 text-[10px] font-bold uppercase rounded flex items-center justify-center gap-1 transition-colors"
                >
                   {isCleaning ? 'Cleaning...' : 'Clean Unused Candidates'}
                </button>
             </div>
           )}
        </div>
      </div>

      {/* Main Content: Masonry Grid */}
      <div className="flex-1 flex flex-col min-w-0">
         <div className="flex-1 overflow-y-auto p-6">
            <h1 className="text-xl font-semibold text-zinc-100 mb-6 flex items-center gap-3">
               Global Library
               <span className="text-sm font-normal text-zinc-500 bg-zinc-900 px-2 py-0.5 rounded-full border border-zinc-800">
                  {filteredAssets.length} Items
               </span>
            </h1>

            <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
               {filteredAssets.map((asset) => (
                  <div 
                     key={asset.id}
                     onClick={() => setSelectedAssetId(asset.id)}
                     draggable
                     onDragStart={(e) => handleDragStart(e, asset)}
                     className={`break-inside-avoid bg-zinc-900 border rounded-sm overflow-hidden cursor-pointer group transition-all duration-200 relative ${
                        selectedAssetId === asset.id 
                           ? 'border-blue-500 shadow-[0_0_0_2px_rgba(59,130,246,0.3)]' 
                           : 'border-zinc-800 hover:border-zinc-600'
                     }`}
                  >
                     {/* Image */}
                     <div className="relative">
                        <img 
                           src={asset.originalAsset.imageUrl} 
                           alt={asset.originalAsset.prompt} 
                           className="w-full h-auto object-cover"
                           loading="lazy"
                        />
                        <div className={`absolute inset-0 bg-black/20 transition-opacity ${selectedAssetId === asset.id ? 'opacity-0' : 'opacity-0 group-hover:opacity-100'}`}></div>
                        
                        {/* Status Badge */}
                        <div className="absolute top-2 right-2">
                           {asset.originalAsset.status === 'SELECTED' && (
                              <div className="bg-blue-600 text-white p-1 rounded-full shadow-md">
                                 <CheckCircle2 className="w-3 h-3" />
                              </div>
                           )}
                        </div>
                     </div>

                     {/* Metadata Footer (visible on hover or selected) */}
                     <div className={`p-3 ${selectedAssetId === asset.id ? 'block' : 'hidden group-hover:block'}`}>
                        <p className="text-[10px] text-zinc-400 font-bold uppercase truncate mb-1">
                           {asset.project.name}
                        </p>
                        <p className="text-[10px] text-zinc-500 truncate">
                           Shot #{asset.shot.sequenceNumber}
                        </p>
                     </div>
                  </div>
               ))}
            </div>
            
            {filteredAssets.length === 0 && (
               <div className="h-64 flex flex-col items-center justify-center text-zinc-500">
                  <Search className="w-8 h-8 mb-2 opacity-50" />
                  <p className="text-sm">No assets found matching your criteria.</p>
               </div>
            )}
         </div>
      </div>

      {/* Right Sidebar: Traceability Inspector (Conditional) */}
      {selectedAssetId && (
         <TraceabilityInspector 
            asset={selectedAsset}
            onClose={() => setSelectedAssetId(null)}
            onNavigateToProject={onNavigateToProject}
            onFindSimilar={(prompt) => {
               setSearchQuery(prompt.split(' ').slice(0, 3).join(' ')); // Simple similarity search sim
            }}
         />
      )}

    </div>
  );
};

export default LibraryView;
