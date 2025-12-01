
import React, { useState } from 'react';
import { Shot, MotionType } from '../../types';
import { RefreshCw, CheckCircle2, Film, Type, Mic, Play, ArrowLeft, ArrowRight, ZoomIn, ZoomOut, Move, Volume2 } from 'lucide-react';

interface InspectorPanelProps {
  activeShot: Shot | null;
  onUpdateDescription: (desc: string) => void;
  onSelectVariant: (assetId: string) => void;
  onUpdateDialogue: (text: string) => void;
  onGenerateAudio: (voice: string) => void;
  onUpdateMotion: (type: MotionType, intensity: number) => void;
}

type Tab = 'VISUAL' | 'AUDIO';

const InspectorPanel: React.FC<InspectorPanelProps> = ({ 
  activeShot, 
  onUpdateDescription, 
  onSelectVariant,
  onUpdateDialogue,
  onGenerateAudio,
  onUpdateMotion
}) => {
  const [activeTab, setActiveTab] = useState<Tab>('VISUAL');
  const [selectedVoice, setSelectedVoice] = useState('Alloy (Male)');

  if (!activeShot) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-zinc-500 p-8 text-center bg-zinc-900 border-l border-zinc-800">
        <div className="w-16 h-16 bg-zinc-800/50 rounded-full flex items-center justify-center mb-4">
           <Film className="w-8 h-8 opacity-40" />
        </div>
        <p className="text-sm font-medium text-zinc-400">No Shot Selected</p>
        <p className="text-xs text-zinc-600 mt-1 max-w-[200px]">Select a shot from the timeline to edit visual and audio properties.</p>
      </div>
    );
  }

  const VOICES = ['Alloy (Male)', 'Nova (Female)', 'Echo (Deep)', 'Fable (British)'];

  return (
    <div className="h-full bg-zinc-900 border-l border-zinc-800 flex flex-col overflow-hidden">
      
      {/* Tab Header */}
      <div className="flex border-b border-zinc-800">
         <button 
           onClick={() => setActiveTab('VISUAL')}
           className={`flex-1 py-3 text-xs font-bold uppercase tracking-wide flex items-center justify-center gap-2 transition-colors ${
             activeTab === 'VISUAL' 
               ? 'bg-zinc-800 text-white border-b-2 border-blue-500' 
               : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50'
           }`}
         >
           <Film className="w-3.5 h-3.5" />
           Visual & Motion
         </button>
         <button 
           onClick={() => setActiveTab('AUDIO')}
           className={`flex-1 py-3 text-xs font-bold uppercase tracking-wide flex items-center justify-center gap-2 transition-colors ${
             activeTab === 'AUDIO' 
               ? 'bg-zinc-800 text-white border-b-2 border-emerald-500' 
               : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50'
           }`}
         >
           <Volume2 className="w-3.5 h-3.5" />
           Audio & TTS
         </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        
        {/* ================= VISUAL TAB ================= */}
        {activeTab === 'VISUAL' && (
          <>
            {/* Section A: Motion Controller */}
            <div className="bg-zinc-950 border border-zinc-800 rounded-md p-4 space-y-4">
               <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-400 uppercase flex items-center gap-2">
                     <Move className="w-3.5 h-3.5" />
                     Camera Motion
                  </span>
                  <span className="text-[10px] text-zinc-600 font-mono">Runway Gen-3</span>
               </div>
               
               <div className="grid grid-cols-2 gap-2">
                  {[
                    { type: 'PAN_LEFT', label: 'Pan Left', icon: ArrowLeft },
                    { type: 'PAN_RIGHT', label: 'Pan Right', icon: ArrowRight },
                    { type: 'ZOOM_IN', label: 'Zoom In', icon: ZoomIn },
                    { type: 'ZOOM_OUT', label: 'Zoom Out', icon: ZoomOut }
                  ].map((btn) => {
                     const isSelected = activeShot.motion?.type === btn.type;
                     const Icon = btn.icon;
                     return (
                        <button
                           key={btn.type}
                           onClick={() => onUpdateMotion(btn.type as MotionType, 5)}
                           className={`p-2 rounded-sm border text-xs font-medium flex items-center justify-center gap-2 transition-all ${
                              isSelected 
                                ? 'bg-blue-600 border-blue-500 text-white shadow-md' 
                                : 'bg-zinc-900 border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200'
                           }`}
                        >
                           <Icon className="w-3.5 h-3.5" />
                           {btn.label}
                        </button>
                     );
                  })}
               </div>
               
               {activeShot.motion && activeShot.motion.type !== 'STATIC' && (
                  <div className="space-y-1 pt-2">
                     <div className="flex justify-between text-[10px] text-zinc-500 font-bold uppercase">
                        <span>Intensity</span>
                        <span>{activeShot.motion.intensity}</span>
                     </div>
                     <input 
                        type="range" 
                        min="1" 
                        max="10" 
                        value={activeShot.motion.intensity}
                        onChange={(e) => onUpdateMotion(activeShot.motion!.type, parseInt(e.target.value))}
                        className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
                     />
                  </div>
               )}
            </div>

            {/* Section B: Script */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-zinc-400 text-xs font-bold uppercase tracking-wider">
                 <Type className="w-3.5 h-3.5" />
                 Visual Prompt
              </div>
              <textarea 
                value={activeShot.description}
                onChange={(e) => onUpdateDescription(e.target.value)}
                className="w-full h-24 bg-zinc-950 border border-zinc-800 rounded-sm p-3 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-blue-600 resize-none leading-relaxed font-sans"
              />
            </div>

            {/* Section C: Variant Grid */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-zinc-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                  <Film className="w-3.5 h-3.5" />
                  Variants
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                 {activeShot.assets.map((asset) => {
                   const isSelected = activeShot.selectedAssetId === asset.id;
                   return (
                     <div 
                       key={asset.id}
                       onClick={() => onSelectVariant(asset.id)}
                       className={`relative aspect-video rounded-sm overflow-hidden cursor-pointer border-2 transition-all group ${
                         isSelected 
                           ? 'border-blue-500 ring-1 ring-blue-500/50' 
                           : 'border-zinc-800 hover:border-zinc-600'
                       }`}
                     >
                        <img src={asset.imageUrl} alt="Variant" className="w-full h-full object-cover" />
                        {isSelected && (
                          <div className="absolute inset-0 bg-blue-500/10 backdrop-blur-[1px] flex items-center justify-center">
                             <CheckCircle2 className="w-5 h-5 text-white drop-shadow-md" />
                          </div>
                        )}
                        {!isSelected && (
                           <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        )}
                     </div>
                   );
                 })}
              </div>
              
              <button className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-medium rounded-sm border border-zinc-700 flex items-center justify-center gap-2 transition-colors">
                  <RefreshCw className="w-3.5 h-3.5" />
                  Regenerate All Variants
              </button>
            </div>
          </>
        )}

        {/* ================= AUDIO TAB ================= */}
        {activeTab === 'AUDIO' && (
           <>
              <div className="p-4 bg-emerald-900/10 border border-emerald-900/30 rounded-md">
                 <h4 className="text-sm font-semibold text-emerald-400 mb-1 flex items-center gap-2">
                    <Mic className="w-4 h-4" />
                    AI Voice Generator
                 </h4>
                 <p className="text-xs text-emerald-600/70">
                    Generate realistic voiceovers synchronized to the shot duration.
                 </p>
              </div>

              <div className="space-y-4">
                 <div>
                    <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">Voice Model</label>
                    <div className="relative">
                       <select 
                          value={selectedVoice}
                          onChange={(e) => setSelectedVoice(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-700 rounded-sm px-3 py-2 text-sm text-zinc-200 outline-none focus:border-emerald-500 appearance-none"
                       >
                          {VOICES.map(v => <option key={v} value={v}>{v}</option>)}
                       </select>
                       <div className="absolute right-3 top-2.5 pointer-events-none text-zinc-500">
                          <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                       </div>
                    </div>
                 </div>

                 <div>
                    <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">Dialogue Script</label>
                    <textarea 
                       value={activeShot.dialogue || activeShot.description}
                       onChange={(e) => onUpdateDialogue(e.target.value)}
                       className="w-full h-32 bg-zinc-950 border border-zinc-700 rounded-sm p-3 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-emerald-500 resize-none leading-relaxed font-mono"
                       placeholder="Enter text to speak..."
                    />
                 </div>

                 <button 
                    onClick={() => onGenerateAudio(selectedVoice)}
                    disabled={activeShot.audio?.status === 'GENERATING'}
                    className={`w-full py-3 rounded-sm font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                       activeShot.audio?.status === 'GENERATING'
                       ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                       : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/20'
                    }`}
                 >
                    {activeShot.audio?.status === 'GENERATING' ? (
                       'Synthesizing Voice...'
                    ) : (
                       <>
                          <Play className="w-4 h-4 fill-current" />
                          Generate Voiceover
                       </>
                    )}
                 </button>

                 {activeShot.audio?.status === 'DONE' && (
                    <div className="flex items-center gap-3 p-3 bg-zinc-950 border border-zinc-800 rounded-sm">
                       <div className="w-8 h-8 rounded-full bg-emerald-900/30 flex items-center justify-center text-emerald-500">
                          <CheckCircle2 className="w-4 h-4" />
                       </div>
                       <div className="flex-1">
                          <p className="text-xs text-zinc-300 font-medium">Audio Generated</p>
                          <p className="text-[10px] text-zinc-500">Duration: 3.2s • {selectedVoice}</p>
                       </div>
                       <button className="text-xs text-zinc-400 hover:text-white underline">Preview</button>
                    </div>
                 )}
              </div>
           </>
        )}

      </div>
    </div>
  );
};

export default InspectorPanel;
