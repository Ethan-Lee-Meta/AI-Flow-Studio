
import React, { useState, useEffect } from 'react';
import { Project, Shot, StoryboardAsset, ScriptSegment, Character, MotionType } from '../../types';
import { ArrowLeft, Play, Settings, Wand2, CheckCircle } from 'lucide-react';
import TimelineView from '../project/TimelineView';
import InspectorPanel from '../project/InspectorPanel';
import ScriptImportModal from '../modals/ScriptImportModal';
import CharacterSidebar from '../project/CharacterSidebar';
import CharacterCreationModal from '../modals/CharacterCreationModal';

interface ProjectWorkspaceViewProps {
  project: Project;
  onBack: () => void;
}

const ProjectWorkspaceView: React.FC<ProjectWorkspaceViewProps> = ({ project, onBack }) => {
  // Local state to manage shots & characters for the prototype interaction
  const [shots, setShots] = useState<Shot[]>(project.shots || []);
  const [characters, setCharacters] = useState<Character[]>(project.characters || []);
  const [activeShotId, setActiveShotId] = useState<string | null>(null);
  
  // Modal States
  const [isScriptModalOpen, setIsScriptModalOpen] = useState(false);
  const [isCharacterModalOpen, setIsCharacterModalOpen] = useState(false);
  
  // Notification State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const activeShot = shots.find(s => s.id === activeShotId) || null;

  // --- Queue Processing Logic (The "Engine") ---
  useEffect(() => {
    // Check if any shot is currently generating
    const isGenerating = shots.some(s => s.status === 'GENERATING');
    if (isGenerating) return; // Wait for current generation to finish

    // Find the next queued shot
    const nextQueuedIndex = shots.findIndex(s => s.status === 'QUEUED');
    
    if (nextQueuedIndex !== -1) {
      // 1. Flip to GENERATING
      const shotId = shots[nextQueuedIndex].id;
      setShots(prev => prev.map(s => s.id === shotId ? { ...s, status: 'GENERATING' } : s));

      // 2. Simulate Latency then Finish
      setTimeout(() => {
        completeGeneration(shotId, shots[nextQueuedIndex].description);
      }, 2000); // 2 seconds per shot
    }
  }, [shots]);

  // Clear toast after 3 seconds
  useEffect(() => {
    if (toastMessage) {
       const timer = setTimeout(() => setToastMessage(null), 3000);
       return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const completeGeneration = (shotId: string, prompt: string) => {
    const baseSeed = Math.floor(Math.random() * 10000);
    // Generate 4 mock assets
    const newAssets: StoryboardAsset[] = Array.from({ length: 4 }).map((_, i) => ({
      id: `asset-${Date.now()}-${i}`,
      imageUrl: `https://picsum.photos/seed/${baseSeed + i}/800/450`,
      prompt: prompt,
      seed: baseSeed + i,
      status: i === 0 ? 'SELECTED' : 'CANDIDATE'
    }));

    setShots(prev => prev.map(s => s.id === shotId ? {
      ...s,
      status: 'DONE',
      assets: newAssets,
      selectedAssetId: newAssets[0].id
    } : s));
  };

  // --- Handlers ---

  const handleAddShot = () => {
    const newSequence = shots.length + 1;
    const shotId = `shot-${Date.now()}`;
    const baseSeed = Math.floor(Math.random() * 10000);
    
    const newAssets: StoryboardAsset[] = Array.from({ length: 4 }).map((_, i) => ({
      id: `asset-${Date.now()}-${i}`,
      imageUrl: `https://picsum.photos/seed/${baseSeed + i}/800/450`,
      prompt: `Cinematic shot for sequence ${newSequence}`,
      seed: baseSeed + i,
      status: i === 0 ? 'SELECTED' : 'CANDIDATE'
    }));

    const newShot: Shot = {
      id: shotId,
      sequenceNumber: newSequence,
      description: `Scene ${newSequence}: New shot added to the timeline. Describe the action here.`,
      status: 'DONE',
      assets: newAssets,
      selectedAssetId: newAssets[0].id,
      characterId: null,
      motion: { type: 'STATIC', intensity: 0 }
    };

    setShots(prev => [...prev, newShot]);
    setActiveShotId(shotId); 
  };

  const handleImportScript = (segments: ScriptSegment[]) => {
    setIsScriptModalOpen(false);
    const startSequence = shots.length + 1;

    const newShots: Shot[] = segments.map((seg, index) => ({
      id: `shot-${Date.now()}-${index}`,
      sequenceNumber: startSequence + index,
      description: seg.visualPrompt,
      sourceText: seg.originalText,
      status: 'QUEUED', // This triggers the useEffect loop
      assets: [], // Empty initially
      selectedAssetId: '',
      characterId: null,
      motion: { type: 'STATIC', intensity: 0 }
    }));

    setShots(prev => [...prev, ...newShots]);
    // Optionally select the first new shot
    if (newShots.length > 0) {
       setActiveShotId(newShots[0].id);
    }
  };

  const handleUpdateDescription = (desc: string) => {
    if (!activeShotId) return;
    setShots(prev => prev.map(shot => 
      shot.id === activeShotId ? { ...shot, description: desc } : shot
    ));
  };

  const handleSelectVariant = (assetId: string) => {
    if (!activeShotId) return;
    setShots(prev => prev.map(shot => 
      shot.id === activeShotId ? { ...shot, selectedAssetId: assetId } : shot
    ));
  };

  const handleCreateCharacter = (character: Character) => {
     setCharacters(prev => [...prev, character]);
     setIsCharacterModalOpen(false);
  };

  const handleDropCharacter = (shotId: string, characterId: string) => {
     const char = characters.find(c => c.id === characterId);
     const shot = shots.find(s => s.id === shotId);
     
     if (char && shot) {
        // Update shot with character ID
        setShots(prev => prev.map(s => 
           s.id === shotId ? { ...s, characterId: characterId } : s
        ));

        // Feedback
        setToastMessage(`IP-Adapter Enabled: ${char.name} injected into Shot #${shot.sequenceNumber}.`);

        // Simulate Regeneration if shot already exists
        if (shot.status === 'DONE') {
           setShots(prev => prev.map(s => s.id === shotId ? { ...s, status: 'GENERATING' } : s));
           setTimeout(() => {
              completeGeneration(shotId, shot.description + ` (featuring ${char.name})`);
           }, 1500);
        }
     }
  };

  // --- Phase 8 Handlers ---

  const handleUpdateMotion = (type: MotionType, intensity: number) => {
    if (!activeShotId) return;
    setShots(prev => prev.map(s => 
       s.id === activeShotId ? { ...s, motion: { type, intensity } } : s
    ));
  };

  const handleUpdateDialogue = (text: string) => {
     if (!activeShotId) return;
     setShots(prev => prev.map(s =>
        s.id === activeShotId ? { ...s, dialogue: text } : s
     ));
  };

  const handleGenerateAudio = (voice: string) => {
     if (!activeShotId) return;

     // 1. Set Generating Status
     setShots(prev => prev.map(s => 
        s.id === activeShotId 
        ? { ...s, audio: { id: `aud-${Date.now()}`, url: '', status: 'GENERATING', voice, duration: 0 } }
        : s
     ));

     // 2. Simulate Latency
     setTimeout(() => {
        setShots(prev => prev.map(s => 
           s.id === activeShotId && s.audio
           ? { ...s, audio: { ...s.audio, status: 'DONE', duration: 3.2 } }
           : s
        ));
        setToastMessage("Audio Generated Successfully");
     }, 2000);
  };

  return (
    <div className="h-full flex flex-col bg-zinc-950 relative">
      
      {/* Toast Notification */}
      {toastMessage && (
         <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-50 animate-in slide-in-from-top-4 fade-in duration-300 pointer-events-none">
            <div className="bg-zinc-900 border border-zinc-700 text-white px-4 py-2 rounded-md shadow-2xl flex items-center gap-2">
               <CheckCircle className="w-4 h-4 text-green-500" />
               <span className="text-sm font-medium">{toastMessage}</span>
            </div>
         </div>
      )}

      {/* Modals */}
      <ScriptImportModal 
        isOpen={isScriptModalOpen} 
        onClose={() => setIsScriptModalOpen(false)} 
        onImport={handleImportScript} 
      />
      
      <CharacterCreationModal 
         isOpen={isCharacterModalOpen}
         onClose={() => setIsCharacterModalOpen(false)}
         onCreate={handleCreateCharacter}
      />

      {/* Workspace Header */}
      <div className="h-14 border-b border-zinc-800 bg-zinc-900 flex items-center justify-between px-4 flex-shrink-0">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-zinc-800 rounded-sm text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="h-6 w-px bg-zinc-800"></div>
          <div>
            <h2 className="text-sm font-semibold text-zinc-100">{project.name}</h2>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono">v1.0 • {project.type}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
           <button 
             onClick={() => setIsScriptModalOpen(true)}
             className="px-3 py-1.5 bg-purple-600/10 hover:bg-purple-600/20 text-purple-400 hover:text-purple-300 text-xs font-bold rounded-sm border border-purple-600/20 flex items-center gap-2 transition-colors mr-2"
           >
             <Wand2 className="w-3 h-3" />
             Script Wizard
           </button>

          <button className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs rounded-sm border border-zinc-700 flex items-center gap-2">
            <Settings className="w-3 h-3" />
            Settings
          </button>
          <button className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-sm flex items-center gap-2 shadow-lg shadow-blue-900/20">
            <Play className="w-3 h-3 fill-current" />
            Render
          </button>
        </div>
      </div>

      {/* Main Layout Area */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Sidebar: Character Forge */}
        <CharacterSidebar 
           characters={characters}
           onAddCharacter={() => setIsCharacterModalOpen(true)}
        />

        {/* Right Area: Timeline & Inspector */}
        <div className="flex-1 flex flex-col overflow-hidden relative">
           
           {/* Top: Timeline View (60%) */}
           <div className="h-[60%] border-b border-zinc-800 relative z-0">
              <TimelineView 
                 shots={shots}
                 characters={characters}
                 activeShotId={activeShotId}
                 onSelectShot={setActiveShotId}
                 onAddShot={handleAddShot}
                 onDropCharacter={handleDropCharacter}
              />
           </div>

           {/* Bottom: Inspector Panel (40%) */}
           <div className="h-[40%] bg-zinc-900 relative z-10">
              <InspectorPanel 
                 activeShot={activeShot}
                 onUpdateDescription={handleUpdateDescription}
                 onSelectVariant={handleSelectVariant}
                 onUpdateDialogue={handleUpdateDialogue}
                 onGenerateAudio={handleGenerateAudio}
                 onUpdateMotion={handleUpdateMotion}
              />
           </div>
           
        </div>
      </div>
    </div>
  );
};

export default ProjectWorkspaceView;
