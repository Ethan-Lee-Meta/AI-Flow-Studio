
import React, { useState } from 'react';
import { X, BookOpen, Clapperboard, ShoppingBag, Check } from 'lucide-react';
import { ProjectType } from '../../types';

interface CreateProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (name: string, type: ProjectType) => void;
}

const CreateProjectModal: React.FC<CreateProjectModalProps> = ({ isOpen, onClose, onCreate }) => {
  const [selectedType, setSelectedType] = useState<ProjectType | null>(null);
  const [projectName, setProjectName] = useState('');

  if (!isOpen) return null;

  const handleCreate = () => {
    if (selectedType && projectName.trim()) {
      onCreate(projectName, selectedType);
      // Reset state
      setProjectName('');
      setSelectedType(null);
    }
  };

  const projectTypes = [
    {
      id: ProjectType.NOVEL_TWEET,
      label: 'Novel / Tweet',
      icon: BookOpen,
      desc: 'Auto-split long text, consistent characters.',
      rec: 'Rec: Claude 3.5 + Flux',
      color: 'blue'
    },
    {
      id: ProjectType.MOVIE_SHORT,
      label: 'Movie Short',
      icon: Clapperboard,
      desc: 'Cinematic lighting, camera control.',
      rec: 'Rec: GPT-4o + Runway',
      color: 'purple'
    },
    {
      id: ProjectType.COMMERCIAL,
      label: 'Commercial',
      icon: ShoppingBag,
      desc: 'Product detail focus, high fidelity.',
      rec: 'Rec: Gemini + Luma',
      color: 'emerald'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-zinc-900 border border-zinc-800 rounded-lg shadow-2xl w-full max-w-4xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-zinc-800 bg-zinc-900">
          <div>
            <h2 className="text-xl font-semibold text-zinc-100">Create New Project</h2>
            <p className="text-sm text-zinc-400 mt-1">Choose a workflow optimized for your content.</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-zinc-800 rounded-sm text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-8 bg-zinc-950">
          
          {/* Step 1: Type Selection */}
          <div className="mb-8">
            <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-wider mb-4">1. Select Project Type</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {projectTypes.map((type) => {
                const Icon = type.icon;
                const isSelected = selectedType === type.id;
                
                return (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={`relative p-6 rounded-md border-2 text-left transition-all duration-200 group ${
                      isSelected 
                        ? 'bg-zinc-900 border-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.15)]' 
                        : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-3 right-3 w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                    
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-colors ${
                      isSelected ? 'bg-blue-600/20 text-blue-400' : 'bg-zinc-800 text-zinc-400 group-hover:text-zinc-300'
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    
                    <h4 className={`text-base font-semibold mb-2 ${isSelected ? 'text-white' : 'text-zinc-300'}`}>
                      {type.label}
                    </h4>
                    <p className="text-xs text-zinc-400 leading-relaxed mb-3">
                      {type.desc}
                    </p>
                    <div className="inline-block px-2 py-1 rounded bg-zinc-950 border border-zinc-800 text-[10px] text-zinc-500 font-mono">
                      {type.rec}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Naming */}
          <div>
            <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-wider mb-4">2. Project Details</h3>
            <div className="flex gap-4 items-end">
              <div className="flex-1">
                <label className="block text-xs text-zinc-400 mb-2">Project Name</label>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="e.g. Cyberpunk City Intro v1"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-sm px-4 py-3 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/20 transition-all"
                  autoFocus
                />
              </div>
              <button
                onClick={handleCreate}
                disabled={!selectedType || !projectName.trim()}
                className={`h-[46px] px-8 rounded-sm font-semibold text-sm transition-all ${
                  selectedType && projectName.trim()
                    ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/30'
                    : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                }`}
              >
                Create Project
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CreateProjectModal;
