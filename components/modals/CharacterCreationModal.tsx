
import React, { useState } from 'react';
import { X, UserPlus, Sparkles, Loader2 } from 'lucide-react';
import { Character } from '../../types';

interface CharacterCreationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (character: Character) => void;
}

const CharacterCreationModal: React.FC<CharacterCreationModalProps> = ({ isOpen, onClose, onCreate }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const handleCreate = () => {
    if (!name.trim() || !description.trim()) return;
    
    setIsGenerating(true);

    // Simulate IP-Adapter Generation Latency
    setTimeout(() => {
      const seed = Math.floor(Math.random() * 10000);
      const newCharacter: Character = {
        id: `char-${Date.now()}`,
        name: name,
        description: description,
        // Using Robohash set4 (cats/kittens) as a placeholder for consistent avatars or just set4 for specific style
        // Using set5 (human) for more realistic vibe
        avatarUrl: `https://robohash.org/${encodeURIComponent(name)}?set=set5&bgset=bg2&size=200x200`,
        seed: seed
      };
      
      onCreate(newCharacter);
      setIsGenerating(false);
      setName('');
      setDescription('');
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
        onClick={!isGenerating ? onClose : undefined}
      />
      
      <div className="relative bg-zinc-900 border border-zinc-800 rounded-lg shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-zinc-800 bg-zinc-900">
          <div className="flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-purple-400" />
            <h2 className="text-lg font-semibold text-zinc-100">Character Forge</h2>
          </div>
          <button 
            onClick={onClose}
            disabled={isGenerating}
            className="p-1.5 hover:bg-zinc-800 rounded-sm text-zinc-500 hover:text-zinc-300 transition-colors disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
           <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">Character Name</label>
              <input 
                 type="text" 
                 value={name}
                 onChange={(e) => setName(e.target.value)}
                 className="w-full bg-zinc-950 border border-zinc-700 rounded-sm px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600/20"
                 placeholder="e.g. Molly Millions"
                 disabled={isGenerating}
              />
           </div>

           <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">Appearance Prompt</label>
              <textarea 
                 value={description}
                 onChange={(e) => setDescription(e.target.value)}
                 className="w-full h-32 bg-zinc-950 border border-zinc-700 rounded-sm px-3 py-2 text-sm text-zinc-100 resize-none focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600/20"
                 placeholder="Describe hair color, outfit, age, and style..."
                 disabled={isGenerating}
              />
           </div>

           <div className="pt-2">
              <button 
                 onClick={handleCreate}
                 disabled={isGenerating || !name || !description}
                 className={`w-full py-2.5 rounded-sm font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
                    isGenerating || !name || !description
                    ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                    : 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-900/20'
                 }`}
              >
                 {isGenerating ? (
                    <>
                       <Loader2 className="w-4 h-4 animate-spin" />
                       Forging Identity...
                    </>
                 ) : (
                    <>
                       <Sparkles className="w-4 h-4" />
                       Generate Reference Sheet
                    </>
                 )}
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterCreationModal;
