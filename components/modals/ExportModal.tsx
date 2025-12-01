
import React, { useState, useEffect } from 'react';
import { Project } from '../../types';
import { X, Download, Film, Layers, DollarSign, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
}

const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose, project }) => {
  const [resolution, setResolution] = useState('1080p');
  const [frameRate, setFrameRate] = useState('24fps');
  const [codec, setCodec] = useState('h264');
  const [exportScope, setExportScope] = useState<'MASTER' | 'SOURCE'>('MASTER');
  
  const [renderStatus, setRenderStatus] = useState<'IDLE' | 'RENDERING' | 'SUCCESS'>('IDLE');
  const [progress, setProgress] = useState(0);
  const [progressStep, setProgressStep] = useState('');

  // Cost Calculation Mock
  const calculateCost = () => {
    if (!project) return 0;
    
    // Logic: (Image_Count * $0.04) + (Video_Seconds * $0.12) + (Audio_Seconds * $0.01)
    // Assume each shot is 3 seconds for video calculation if duration not set
    const shotCount = project.shots.length;
    const estimatedVideoSeconds = shotCount * 3;
    const audioSeconds = project.shots.reduce((acc, shot) => acc + (shot.audio?.duration || 0), 0);
    
    // For Source Pack, we export ALL assets (4 per shot)
    const imageCount = exportScope === 'MASTER' ? shotCount : shotCount * 4;

    const cost = (imageCount * 0.04) + (estimatedVideoSeconds * 0.12) + (audioSeconds * 0.01);
    return cost.toFixed(2);
  };

  const handleRender = () => {
    setRenderStatus('RENDERING');
    setProgress(0);
    
    // Simulation Sequence
    const steps = [
      { p: 10, msg: 'Initializing Render Engine...' },
      { p: 30, msg: 'Downloading High-Res Assets...' },
      { p: 50, msg: 'Normalizing Audio (FFmpeg)...' },
      { p: 70, msg: 'Color Grading & Compositing...' },
      { p: 90, msg: 'Encoding H.264 Stream...' },
      { p: 100, msg: 'Finalizing Container...' }
    ];

    let currentStep = 0;
    
    const interval = setInterval(() => {
      if (currentStep >= steps.length) {
        clearInterval(interval);
        setRenderStatus('SUCCESS');
        return;
      }
      
      const step = steps[currentStep];
      setProgress(step.p);
      setProgressStep(step.msg);
      currentStep++;
    }, 800); // 4.8 seconds total roughly
  };

  if (!isOpen || !project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
        onClick={renderStatus !== 'RENDERING' ? onClose : undefined}
      />
      
      <div className="relative bg-zinc-900 border border-zinc-800 rounded-lg shadow-2xl w-full max-w-4xl flex overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        {renderStatus !== 'RENDERING' && (
           <button onClick={onClose} className="absolute top-4 right-4 text-zinc-500 hover:text-white z-10">
             <X className="w-5 h-5" />
           </button>
        )}

        {/* Content Container */}
        <div className="flex w-full min-h-[500px]">
           
           {/* LEFT COLUMN: Settings */}
           <div className="w-1/2 p-8 border-r border-zinc-800 bg-zinc-950/50 flex flex-col">
              <h2 className="text-xl font-semibold text-zinc-100 mb-1 flex items-center gap-2">
                 <Film className="w-5 h-5 text-blue-500" />
                 Export Settings
              </h2>
              <p className="text-sm text-zinc-500 mb-8">Configure your output format and delivery scope.</p>
              
              <div className="space-y-6 flex-1">
                 
                 {/* Format Grid */}
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">Resolution</label>
                       <select 
                          value={resolution}
                          onChange={(e) => setResolution(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-700 rounded-sm px-3 py-2 text-sm text-zinc-200 outline-none focus:border-blue-600"
                       >
                          <option value="1080p">1080p HD</option>
                          <option value="4k">4K UHD</option>
                          <option value="9:16">9:16 Vertical</option>
                       </select>
                    </div>
                    <div>
                       <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">Frame Rate</label>
                       <select 
                          value={frameRate}
                          onChange={(e) => setFrameRate(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-700 rounded-sm px-3 py-2 text-sm text-zinc-200 outline-none focus:border-blue-600"
                       >
                          <option value="24fps">24fps (Film)</option>
                          <option value="30fps">30fps</option>
                          <option value="60fps">60fps</option>
                       </select>
                    </div>
                    <div>
                       <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">Codec</label>
                       <select 
                          value={codec}
                          onChange={(e) => setCodec(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-700 rounded-sm px-3 py-2 text-sm text-zinc-200 outline-none focus:border-blue-600"
                       >
                          <option value="h264">H.264 (MP4)</option>
                          <option value="prores">ProRes 422</option>
                       </select>
                    </div>
                 </div>

                 {/* Scope Selection */}
                 <div>
                    <label className="block text-xs font-bold text-zinc-500 uppercase mb-3">Export Scope</label>
                    <div className="space-y-3">
                       <label className={`flex items-start gap-3 p-3 rounded-md border cursor-pointer transition-all ${
                          exportScope === 'MASTER' ? 'bg-blue-600/10 border-blue-600/50' : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700'
                       }`}>
                          <input 
                             type="radio" 
                             name="scope" 
                             checked={exportScope === 'MASTER'}
                             onChange={() => setExportScope('MASTER')}
                             className="mt-1"
                          />
                          <div>
                             <span className={`block text-sm font-semibold ${exportScope === 'MASTER' ? 'text-blue-400' : 'text-zinc-300'}`}>Master Cut (Selected)</span>
                             <span className="text-xs text-zinc-500 leading-relaxed">Concatenates only the selected assets into a single final video file. Best for delivery.</span>
                          </div>
                       </label>

                       <label className={`flex items-start gap-3 p-3 rounded-md border cursor-pointer transition-all ${
                          exportScope === 'SOURCE' ? 'bg-blue-600/10 border-blue-600/50' : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700'
                       }`}>
                          <input 
                             type="radio" 
                             name="scope" 
                             checked={exportScope === 'SOURCE'}
                             onChange={() => setExportScope('SOURCE')}
                             className="mt-1"
                          />
                          <div>
                             <span className={`block text-sm font-semibold ${exportScope === 'SOURCE' ? 'text-blue-400' : 'text-zinc-300'}`}>Source Pack</span>
                             <span className="text-xs text-zinc-500 leading-relaxed">Exports all generated assets (including unused candidates) as organized folders. Best for archive.</span>
                          </div>
                       </label>
                    </div>
                 </div>

              </div>
           </div>

           {/* RIGHT COLUMN: Stats & Action */}
           <div className="w-1/2 p-8 bg-zinc-900 flex flex-col relative">
              
              {renderStatus === 'IDLE' && (
                <>
                  <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-6">Project Summary</h3>
                  
                  <div className="space-y-4 mb-8">
                     <div className="flex justify-between items-center py-2 border-b border-zinc-800">
                        <span className="text-sm text-zinc-400">Total Shots</span>
                        <span className="text-sm font-mono text-zinc-200">{project.shots.length}</span>
                     </div>
                     <div className="flex justify-between items-center py-2 border-b border-zinc-800">
                        <span className="text-sm text-zinc-400">Est. Duration</span>
                        <span className="text-sm font-mono text-zinc-200">{(project.shots.length * 3).toFixed(0)}s</span>
                     </div>
                     <div className="flex justify-between items-center py-2 border-b border-zinc-800">
                        <span className="text-sm text-zinc-400">Audio Tracks</span>
                        <span className="text-sm font-mono text-zinc-200">{project.shots.filter(s => s.audio?.status === 'DONE').length}</span>
                     </div>
                  </div>

                  <div className="mt-auto bg-zinc-950 p-6 rounded-lg border border-zinc-800 mb-6">
                     <div className="flex items-center gap-2 mb-2 text-emerald-500">
                        <DollarSign className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wider">Estimated Cost</span>
                     </div>
                     <div className="text-3xl font-bold text-zinc-100 mb-1">
                        ${calculateCost()}
                     </div>
                     <p className="text-xs text-zinc-500">Includes cloud rendering and bandwidth fees.</p>
                  </div>

                  <button 
                     onClick={handleRender}
                     className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-sm font-bold text-lg shadow-xl shadow-blue-900/20 flex items-center justify-center gap-2 transition-all"
                  >
                     <Download className="w-5 h-5" />
                     Render Video
                  </button>
                </>
              )}

              {/* RENDER PROGRESS STATE */}
              {renderStatus === 'RENDERING' && (
                 <div className="flex-1 flex flex-col items-center justify-center text-center">
                    <div className="relative w-24 h-24 mb-6">
                       <svg className="w-full h-full transform -rotate-90">
                          <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-zinc-800" />
                          <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-blue-500 transition-all duration-300 ease-linear" strokeDasharray="251.2" strokeDashoffset={251.2 - (251.2 * progress) / 100} />
                       </svg>
                       <div className="absolute inset-0 flex items-center justify-center text-xl font-bold font-mono text-zinc-200">
                          {progress}%
                       </div>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-zinc-200 mb-2">Rendering Project...</h3>
                    <p className="text-sm text-zinc-500 font-mono animate-pulse">{progressStep}</p>
                 </div>
              )}

              {/* SUCCESS STATE */}
              {renderStatus === 'SUCCESS' && (
                 <div className="flex-1 flex flex-col items-center justify-center text-center animate-in zoom-in-95 duration-300">
                    <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6 text-green-500 border border-green-500/20">
                       <CheckCircle2 className="w-10 h-10" />
                    </div>
                    
                    <h3 className="text-2xl font-semibold text-zinc-100 mb-2">Render Complete!</h3>
                    <p className="text-sm text-zinc-500 max-w-xs mx-auto mb-8">
                       Your video has been successfully exported to <span className="text-zinc-300 font-mono bg-zinc-800 px-1 rounded">/Exports/{project.name}.mp4</span>
                    </p>

                    <div className="flex gap-4 w-full">
                       <button className="flex-1 py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-sm font-medium transition-colors">
                          Show in Folder
                       </button>
                       <button onClick={onClose} className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-sm font-medium shadow-lg transition-colors">
                          Close
                       </button>
                    </div>
                 </div>
              )}

           </div>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;
