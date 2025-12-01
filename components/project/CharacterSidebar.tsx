
import React, { useState } from 'react';
import { Character } from '../../types';
import { Plus, Users, GripVertical, ChevronLeft, ChevronRight } from 'lucide-react';

interface CharacterSidebarProps {
  characters: Character[];
  onAddCharacter: () => void;
}

const CharacterSidebar: React.FC<CharacterSidebarProps> = ({ characters, onAddCharacter }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div 
      className={`border-r border-zinc-800 bg-zinc-900 flex flex-col transition-all duration-300 relative ${
        isCollapsed ? 'w-12' : 'w-60'
      }`}
    >
      {/* Toggle Button */}
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-4 w-6 h-6 bg-zinc-800 border border-zinc-700 rounded-full flex items-center justify-center text-zinc-400 hover:text-white z-20"
      >
         {isCollapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>

      {/* Header */}
      <div className="h-14 border-b border-zinc-800 flex items-center justify-between px-3 flex-shrink-0">
         {!isCollapsed ? (
             <>
               <span className="text-sm font-semibold text-zinc-100 flex items-center gap-2">
                  <Users className="w-4 h-4 text-zinc-500" />
                  Cast List
               </span>
               <button 
                  onClick={onAddCharacter}
                  className="p-1.5 hover:bg-zinc-800 rounded text-zinc-400 hover:text-white transition-colors"
               >
                  <Plus className="w-4 h-4" />
               </button>
             </>
         ) : (
            <div className="w-full flex justify-center">
               <Users className="w-4 h-4 text-zinc-500" />
            </div>
         )}
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
         {characters.length === 0 && !isCollapsed && (
            <div className="text-center py-8">
               <div className="w-10 h-10 rounded-full bg-zinc-800 mx-auto flex items-center justify-center mb-2">
                  <Users className="w-5 h-5 text-zinc-600" />
               </div>
               <p className="text-xs text-zinc-500">No characters yet.</p>
               <button 
                  onClick={onAddCharacter}
                  className="mt-2 text-xs text-blue-500 hover:text-blue-400 font-medium"
               >
                  Create One
               </button>
            </div>
         )}

         {characters.map((char) => (
            <div 
              key={char.id}
              draggable
              onDragStart={(e) => {
                 e.dataTransfer.setData('characterId', char.id);
                 e.dataTransfer.effectAllowed = 'copy';
              }}
              className={`group flex items-center gap-3 p-2 rounded-sm border border-transparent hover:bg-zinc-800 hover:border-zinc-700 cursor-grab active:cursor-grabbing transition-colors ${
                isCollapsed ? 'justify-center' : ''
              }`}
              title={!isCollapsed ? undefined : char.name}
            >
               {/* Avatar */}
               <div className="relative flex-shrink-0">
                  <img 
                    src={char.avatarUrl} 
                    alt={char.name} 
                    className="w-8 h-8 rounded-full bg-zinc-950 object-cover border border-zinc-800"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-zinc-900 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                     <GripVertical className="w-2.5 h-2.5 text-zinc-500" />
                  </div>
               </div>

               {/* Info */}
               {!isCollapsed && (
                  <div className="min-w-0">
                     <p className="text-sm font-medium text-zinc-200 truncate">{char.name}</p>
                     <p className="text-[10px] text-zinc-500 truncate">Seed: {char.seed}</p>
                  </div>
               )}
            </div>
         ))}
      </div>
      
      {/* Footer / Add Button when collapsed */}
      {isCollapsed && (
         <div className="p-2 border-t border-zinc-800 flex justify-center">
            <button 
               onClick={onAddCharacter}
               className="w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-zinc-400 transition-colors"
            >
               <Plus className="w-4 h-4" />
            </button>
         </div>
      )}
    </div>
  );
};

export default CharacterSidebar;
