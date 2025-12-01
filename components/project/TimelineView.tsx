
import React, { useState } from 'react';
import { Shot, Character } from '../../types';
import { Plus, Layers, Image as ImageIcon, Loader2, Clock, User, ArrowLeft, ArrowRight, ZoomIn, ZoomOut, Mic, Volume2 } from 'lucide-react';

interface TimelineViewProps {
  shots: Shot[];
  characters: Character[];
  activeShotId: string | null;
  onSelectShot: (id: string) => void;
  onAddShot: () => void;
  onDropCharacter: (shotId: string, characterId: string) => void;
}

const TimelineView: React.FC<TimelineViewProps> = ({ shots, characters, activeShotId, onSelectShot, onAddShot, onDropCharacter }) => {
  const [dragOverShotId, setDragOverShotId] = useState<string | null>(null);
  
  // Helper to get selected asset url
  const getSelectedAssetUrl = (shot: Shot) => {
    const asset = shot.assets.find(a => a.id === shot.selectedAssetId);
    return asset ? asset.imageUrl : '';
  };

  const getAssignedCharacter = (shot: Shot) => {
    if (!shot.characterId) return null;
    return characters.find(c => c.id === shot.characterId);
  };

  const getMotionIcon = (type: string) => {
    switch (type) {
      case 'PAN_LEFT': return <ArrowLeft className="w-3 h-3" />;
      case 'PAN_RIGHT': return <ArrowRight className="w-3 h-3" />;
      case 'ZOOM_IN': return <ZoomIn className="w-3 h-3" />;
      case 'ZOOM_OUT': return <ZoomOut className="w-3 h-3" />;
      default: return null;
    }
  };

  const handleDragOver = (e: React.DragEvent, shotId: string) => {
    e.preventDefault();
    if (dragOverShotId !== shotId) setDragOverShotId(shotId);
  };

  const handleDragLeave = () => {
    setDragOverShotId(null);
  };

  const handleDrop = (e: React.DragEvent, shotId: string) => {
    e.preventDefault();
    setDragOverShotId(null);
    const characterId = e.dataTransfer.getData('characterId');
    if (characterId) {
      onDropCharacter(shotId, characterId);
    }
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950">
      
      {/* Timeline Scroll Area */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden">
        <div className="flex flex-row gap-0 px-6 py-6 min-w-max h-full">
          
          {shots.map((shot, index) => {
            const isActive = shot.id === activeShotId;
            const imageUrl = getSelectedAssetUrl(shot);
            const assignedChar = getAssignedCharacter(shot);
            const isDragTarget = dragOverShotId === shot.id;
            const hasMotion = shot.motion && shot.motion.type !== 'STATIC';
            
            return (
              <div 
                key={shot.id} 
                className="flex flex-col w-64 mr-4 group"
              >
                {/* --- Row 1: Video Track --- */}
                <div 
                  onClick={() => onSelectShot(shot.id)}
                  onDragOver={(e) => handleDragOver(e, shot.id)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, shot.id)}
                  className={`relative aspect-video rounded-sm overflow-hidden border-2 cursor-pointer transition-all duration-200 z-10 ${
                    isDragTarget ? 'border-purple-500 ring-2 ring-purple-500/50' : 
                    isActive ? 'border-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.3)] transform scale-[1.02]' : 'border-zinc-800 hover:border-zinc-600'
                  }`}
                >
                  {/* Sequence Badge */}
                  <div className="absolute top-2 left-2 z-20 bg-black/60 backdrop-blur-md text-zinc-300 text-[10px] font-bold px-2 py-0.5 rounded border border-white/10">
                    {index + 1}
                  </div>

                  {/* Motion Badge */}
                  {hasMotion && (
                    <div className="absolute top-2 left-10 z-20 bg-blue-600/90 text-white p-1 rounded-sm shadow-sm backdrop-blur-sm">
                       {getMotionIcon(shot.motion!.type)}
                    </div>
                  )}

                  {/* Content */}
                  {shot.status === 'DONE' && imageUrl ? (
                      <>
                        <img src={imageUrl} alt={`Shot ${shot.sequenceNumber}`} className="w-full h-full object-cover" />
                        
                        {/* Character Badge */}
                        {assignedChar && !isDragTarget && (
                          <div className="absolute bottom-2 left-2 z-20 tooltip-container">
                              <div className="w-8 h-8 rounded-full border-2 border-white/80 overflow-hidden shadow-lg bg-zinc-800">
                                <img src={assignedChar.avatarUrl} alt={assignedChar.name} className="w-full h-full object-cover" />
                              </div>
                          </div>
                        )}
                        
                        {/* Variant Count */}
                        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white text-[9px] px-1.5 py-0.5 rounded border border-white/10 flex items-center gap-1">
                            <Layers className="w-2.5 h-2.5" />
                            <span>1/4</span>
                        </div>
                      </>
                  ) : shot.status === 'GENERATING' ? (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-900 text-blue-500">
                        <Loader2 className="w-8 h-8 animate-spin mb-2" />
                        <span className="text-xs font-medium text-zinc-400 animate-pulse">Rendering...</span>
                      </div>
                  ) : shot.status === 'QUEUED' ? (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-900/50 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-zinc-800/20 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]"></div>
                        <Clock className="w-6 h-6 text-zinc-600 mb-2" />
                      </div>
                  ) : (
                      <div className="w-full h-full flex items-center justify-center text-zinc-700 bg-zinc-900">
                        <ImageIcon className="w-8 h-8" />
                      </div>
                  )}

                  {/* Drag Overlay Hint */}
                  {isDragTarget && (
                      <div className="absolute inset-0 bg-purple-900/60 backdrop-blur-sm flex items-center justify-center z-30">
                        <div className="bg-purple-600 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 shadow-xl animate-in zoom-in duration-200">
                            <User className="w-3.5 h-3.5" />
                            Apply Character
                        </div>
                      </div>
                  )}
                  
                  {!isActive && !isDragTarget && <div className="absolute inset-0 bg-black/10 hover:bg-transparent transition-colors"></div>}
                </div>

                {/* --- Row 2: Divider / Ruler --- */}
                <div className="h-6 w-full flex items-center justify-center relative my-1">
                   <div className="w-px h-full bg-zinc-800 absolute left-1/2 -translate-x-1/2"></div>
                   <div className="w-full h-px bg-zinc-800 absolute top-1/2 -translate-y-1/2"></div>
                   <span className="bg-zinc-950 px-1 text-[9px] text-zinc-600 font-mono z-10 relative">
                      {(index * 3).toFixed(1)}s
                   </span>
                </div>

                {/* --- Row 3: Audio Track --- */}
                <div className="h-16 w-full bg-zinc-900/50 border border-zinc-800/50 rounded-sm relative overflow-hidden flex items-center justify-center group-hover:bg-zinc-900 transition-colors">
                   {shot.audio ? (
                      shot.audio.status === 'GENERATING' ? (
                        <div className="flex items-center gap-2 text-emerald-500/50">
                           <Loader2 className="w-4 h-4 animate-spin" />
                        </div>
                      ) : (
                        <div className="absolute inset-1 bg-emerald-900/20 border border-emerald-500/30 rounded flex flex-col justify-center px-2 cursor-pointer hover:bg-emerald-900/30 transition-colors">
                           <div className="flex items-center gap-1.5 mb-1">
                              <div className="w-4 h-4 rounded-full bg-emerald-900 flex items-center justify-center border border-emerald-700">
                                 <Mic className="w-2.5 h-2.5 text-emerald-400" />
                              </div>
                              <span className="text-[9px] text-emerald-400 font-bold truncate tracking-wide">
                                 {shot.audio.voice}
                              </span>
                           </div>
                           {/* Fake Waveform */}
                           <div className="flex items-end gap-[2px] h-6 opacity-60">
                              {Array.from({ length: 24 }).map((_, i) => (
                                 <div 
                                    key={i} 
                                    className="w-1.5 bg-emerald-500 rounded-full"
                                    style={{ height: `${30 + Math.random() * 70}%` }}
                                 ></div>
                              ))}
                           </div>
                        </div>
                      )
                   ) : (
                      <div className="text-[10px] text-zinc-700 font-medium uppercase tracking-wider flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                         <Volume2 className="w-3 h-3" />
                         Empty Track
                      </div>
                   )}
                </div>

              </div>
            );
          })}

          {/* Add Shot Button */}
          <button 
            onClick={onAddShot}
            className="w-64 h-[calc(100%-2rem)] flex-shrink-0 border-2 border-dashed border-zinc-800 rounded-sm hover:border-zinc-600 hover:bg-zinc-900/30 transition-all flex flex-col items-center justify-center gap-3 group mt-0"
          >
            <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 group-hover:border-zinc-600 flex items-center justify-center transition-colors">
                <Plus className="w-5 h-5 text-zinc-500 group-hover:text-zinc-300" />
            </div>
            <span className="text-xs font-medium text-zinc-500 group-hover:text-zinc-300">Add Scene</span>
          </button>
          
          <div className="w-8"></div>
        </div>
      </div>
    </div>
  );
};

export default TimelineView;
