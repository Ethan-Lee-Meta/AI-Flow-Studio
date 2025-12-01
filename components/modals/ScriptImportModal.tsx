
import React, { useState } from 'react';
import { X, BrainCircuit, ArrowRight, Wand2, FileText, Image as ImageIcon, Loader2 } from 'lucide-react';
import { ScriptSegment } from '../../types';

interface ScriptImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (segments: ScriptSegment[]) => void;
}

const ScriptImportModal: React.FC<ScriptImportModalProps> = ({ isOpen, onClose, onImport }) => {
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [segments, setSegments] = useState<ScriptSegment[]>([]);

  if (!isOpen) return null;

  const handleAnalyze = () => {
    if (!inputText.trim()) return;

    setIsAnalyzing(true);

    // Simulate LLM Analysis Latency
    setTimeout(() => {
      // Mock Cyberpunk breakdown based on prompt requirements
      const mockSegments: ScriptSegment[] = [
        {
          id: 'seg-1',
          originalText: "The sky above the port was the color of television, tuned to a dead channel.",
          visualPrompt: "Extreme wide shot, dystopian city skyline, gray static sky, gloomy atmosphere, neon flicker, 8k, cinematic lighting.",
          duration: 4,
          status: 'PENDING_IMPORT'
        },
        {
          id: 'seg-2',
          originalText: "Case sat at the bar, nursing a beer.",
          visualPrompt: "Medium shot, cyberpunk hacker sitting at a neon-lit bar, holding a bottle, moody lighting, shallow depth of field, rain on window.",
          duration: 3,
          status: 'PENDING_IMPORT'
        },
        {
          id: 'seg-3',
          originalText: "He watched the crowd move like a tide of oil.",
          visualPrompt: "High angle shot, crowded futuristic street market, people moving in dark masses, wet pavement, reflections of holograms.",
          duration: 3,
          status: 'PENDING_IMPORT'
        },
        {
          id: 'seg-4',
          originalText: "A data-term glowed green in the corner.",
          visualPrompt: "Close up, retro-futuristic computer terminal, green phosphor screen text, dark rusty metal, cables hanging.",
          duration: 2,
          status: 'PENDING_IMPORT'
        }
      ];

      setSegments(mockSegments);
      setIsAnalyzing(false);
    }, 1500);
  };

  const handleUpdateSegment = (id: string, newVisual: string) => {
    setSegments(prev => prev.map(s => s.id === id ? { ...s, visualPrompt: newVisual } : s));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/95 backdrop-blur-sm animate-in fade-in duration-200">
      
      {/* Main Container */}
      <div className="w-full h-full max-w-[95vw] max-h-[90vh] bg-zinc-900 border border-zinc-800 rounded-lg shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="h-16 border-b border-zinc-800 flex items-center justify-between px-6 bg-zinc-900">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-purple-600/20 rounded-md border border-purple-500/30">
                <Wand2 className="w-5 h-5 text-purple-400" />
             </div>
             <div>
                <h2 className="text-lg font-semibold text-zinc-100">Script to Storyboard Engine</h2>
                <p className="text-xs text-zinc-500">Novel Mode • AI Analysis</p>
             </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded-full transition-colors">
            <X className="w-5 h-5 text-zinc-400" />
          </button>
        </div>

        {/* Content Body - Split View */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* Left Column: Input */}
          <div className="w-1/2 flex flex-col p-6 border-r border-zinc-800 bg-zinc-950/50">
            <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Original Script / Novel Text
            </h3>
            
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste your chapter or scene text here..."
              className="flex-1 w-full bg-zinc-900 border border-zinc-800 rounded-md p-4 text-sm font-mono text-zinc-300 placeholder-zinc-600 focus:outline-none focus:border-purple-600 resize-none leading-relaxed"
            />
            
            <div className="mt-4 flex justify-end">
              <button 
                onClick={handleAnalyze}
                disabled={isAnalyzing || !inputText.trim()}
                className={`px-6 py-3 rounded-sm font-semibold text-sm flex items-center gap-2 transition-all ${
                  isAnalyzing || !inputText.trim()
                    ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                    : 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-900/20'
                }`}
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Analyzing Narrative...
                  </>
                ) : (
                  <>
                    <BrainCircuit className="w-4 h-4" />
                    Analyze & Break Down
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Preview */}
          <div className="w-1/2 flex flex-col p-6 bg-zinc-900 relative">
            <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <ImageIcon className="w-4 h-4" />
              AI Storyboard Preview
            </h3>

            <div className="flex-1 overflow-y-auto pr-2 space-y-4">
              {segments.length === 0 ? (
                // Empty State
                <div className="h-full flex flex-col items-center justify-center text-zinc-600 border-2 border-dashed border-zinc-800 rounded-md">
                   <BrainCircuit className="w-12 h-12 mb-4 opacity-20" />
                   <p className="text-sm text-center max-w-xs">
                     Paste your text on the left and click analyze to generate a shot list breakdown.
                   </p>
                </div>
              ) : (
                // Segment List
                segments.map((segment, index) => (
                  <div key={segment.id} className="bg-zinc-950 border border-zinc-800 rounded-md p-4 hover:border-zinc-700 transition-colors group">
                    <div className="flex justify-between items-start mb-3">
                       <span className="text-[10px] font-bold text-zinc-500 uppercase bg-zinc-900 px-2 py-1 rounded">
                         Shot #{index + 1}
                       </span>
                       <span className="text-[10px] text-zinc-600 font-mono">
                         ~{segment.duration}s
                       </span>
                    </div>
                    
                    {/* Visual Prompt Editor */}
                    <div className="mb-3">
                       <label className="text-[10px] text-purple-400 font-bold uppercase mb-1 block">Visual Prompt</label>
                       <textarea 
                          value={segment.visualPrompt}
                          onChange={(e) => handleUpdateSegment(segment.id, e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded text-xs text-zinc-200 p-2 focus:border-purple-500/50 outline-none resize-none h-16"
                       />
                    </div>

                    {/* Original Source */}
                    <div className="pl-3 border-l-2 border-zinc-800">
                       <p className="text-xs text-zinc-500 italic line-clamp-2">"{segment.originalText}"</p>
                    </div>
                  </div>
                ))
              )}
            </div>
            
            {/* Footer Action */}
            {segments.length > 0 && (
              <div className="mt-4 pt-4 border-t border-zinc-800 flex justify-end">
                 <button 
                    onClick={() => onImport(segments)}
                    className="px-6 py-3 bg-zinc-100 hover:bg-white text-zinc-950 font-bold rounded-sm text-sm flex items-center gap-2 shadow-xl"
                 >
                    Confirm & Import to Timeline
                    <ArrowRight className="w-4 h-4" />
                 </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ScriptImportModal;
