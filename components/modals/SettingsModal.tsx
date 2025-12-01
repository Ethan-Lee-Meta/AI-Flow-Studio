
import React, { useState } from 'react';
import { X, Network, Cpu, ShieldCheck, Activity, AlertCircle, CheckCircle2 } from 'lucide-react';
import { SystemConfig } from '../../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: SystemConfig;
  onUpdateConfig: (newConfig: SystemConfig) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, config, onUpdateConfig }) => {
  const [activeTab, setActiveTab] = useState<'API' | 'ROUTER'>('API');
  const [localConfig, setLocalConfig] = useState<SystemConfig>(config);
  const [testingConnection, setTestingConnection] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSave = () => {
    onUpdateConfig(localConfig);
    onClose();
  };

  const handleTestConnection = (key: keyof SystemConfig['apiStatus']) => {
    setTestingConnection(key);
    // Simulate API Check
    setTimeout(() => {
      setLocalConfig(prev => ({
        ...prev,
        apiStatus: {
           ...prev.apiStatus,
           [key]: true // Simulate success
        }
      }));
      setTestingConnection(null);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      <div className="relative bg-zinc-900 border border-zinc-800 rounded-lg shadow-2xl w-full max-w-3xl flex h-[600px] overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Sidebar Tabs */}
        <div className="w-64 bg-zinc-950 border-r border-zinc-800 flex flex-col pt-6">
           <h2 className="px-6 text-sm font-bold text-zinc-500 uppercase tracking-wider mb-6">System Settings</h2>
           
           <button 
             onClick={() => setActiveTab('API')}
             className={`w-full flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === 'API' ? 'bg-zinc-900 text-blue-400 border-r-2 border-blue-500' : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50'
             }`}
           >
              <Network className="w-4 h-4" />
              API Connections
           </button>

           <button 
             onClick={() => setActiveTab('ROUTER')}
             className={`w-full flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === 'ROUTER' ? 'bg-zinc-900 text-purple-400 border-r-2 border-purple-500' : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50'
             }`}
           >
              <Cpu className="w-4 h-4" />
              Model Router
           </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex flex-col">
           {/* Header */}
           <div className="h-16 border-b border-zinc-800 flex items-center justify-between px-8">
              <h3 className="text-lg font-semibold text-zinc-100">
                 {activeTab === 'API' ? 'Manage API Integrations' : 'Configure Model Strategy'}
              </h3>
              <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded-sm text-zinc-500 hover:text-white">
                 <X className="w-5 h-5" />
              </button>
           </div>

           <div className="flex-1 overflow-y-auto p-8 space-y-6">
              
              {/* TAB A: API Connections */}
              {activeTab === 'API' && (
                 <div className="space-y-6">
                    <p className="text-sm text-zinc-500">Enter your API keys to enable generation features. Keys are stored locally.</p>
                    
                    {[
                      { id: 'openai', label: 'OpenAI (GPT-4o)', icon: ShieldCheck },
                      { id: 'anthropic', label: 'Anthropic (Claude 3.5)', icon: ShieldCheck },
                      { id: 'replicate', label: 'Replicate (Flux Pro)', icon: ShieldCheck },
                      { id: 'runway', label: 'RunwayML (Gen-3)', icon: ShieldCheck },
                      { id: 'elevenlabs', label: 'ElevenLabs (TTS)', icon: ShieldCheck },
                    ].map((provider) => (
                       <div key={provider.id} className="flex items-center gap-4 p-4 bg-zinc-950 border border-zinc-800 rounded-md">
                          <div className="w-10 h-10 rounded bg-zinc-900 flex items-center justify-center border border-zinc-800">
                             <provider.icon className="w-5 h-5 text-zinc-500" />
                          </div>
                          <div className="flex-1">
                             <h4 className="text-sm font-medium text-zinc-200">{provider.label}</h4>
                             <div className="flex items-center gap-2 mt-1">
                                <input 
                                  type="password" 
                                  placeholder="sk-........................" 
                                  className="bg-transparent text-xs text-zinc-500 placeholder-zinc-700 w-full outline-none"
                                />
                             </div>
                          </div>
                          <div className="flex items-center gap-3">
                             {/* Status Indicator */}
                             {localConfig.apiStatus[provider.id as keyof SystemConfig['apiStatus']] ? (
                                <span className="flex items-center gap-1 text-[10px] text-green-500 font-bold uppercase">
                                   <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                   Connected
                                </span>
                             ) : (
                                <span className="flex items-center gap-1 text-[10px] text-zinc-600 font-bold uppercase">
                                   <div className="w-2 h-2 bg-zinc-600 rounded-full"></div>
                                   Offline
                                </span>
                             )}

                             <button 
                               onClick={() => handleTestConnection(provider.id as any)}
                               disabled={testingConnection === provider.id}
                               className="px-3 py-1.5 bg-zinc-900 border border-zinc-700 hover:border-zinc-500 text-xs text-zinc-300 rounded-sm transition-colors"
                             >
                                {testingConnection === provider.id ? 'Testing...' : 'Test Connection'}
                             </button>
                          </div>
                       </div>
                    ))}
                 </div>
              )}

              {/* TAB B: Model Router */}
              {activeTab === 'ROUTER' && (
                 <div className="space-y-8">
                    <div className="bg-blue-900/10 border border-blue-900/30 p-4 rounded-md flex gap-3">
                       <Activity className="w-5 h-5 text-blue-400 flex-shrink-0" />
                       <div>
                          <h4 className="text-sm font-bold text-blue-400 mb-1">Smart Routing Active</h4>
                          <p className="text-xs text-blue-300/70 leading-relaxed">
                             The system automatically routes tasks to the optimal model based on complexity and cost. 
                             You can override default models below.
                          </p>
                       </div>
                    </div>

                    <div className="space-y-6">
                       <div className="grid grid-cols-3 gap-6">
                          
                          {/* Story Gen */}
                          <div className="space-y-2">
                             <label className="text-xs font-bold text-zinc-500 uppercase">Story Generation</label>
                             <select 
                                value={localConfig.models.story}
                                onChange={(e) => setLocalConfig({...localConfig, models: {...localConfig.models, story: e.target.value}})}
                                className="w-full bg-zinc-950 border border-zinc-700 rounded-sm p-2 text-sm text-zinc-200 outline-none focus:border-purple-500"
                             >
                                <option value="Claude 3.5 Sonnet">Claude 3.5 Sonnet</option>
                                <option value="GPT-4o">GPT-4o</option>
                                <option value="Gemini 1.5 Pro">Gemini 1.5 Pro</option>
                             </select>
                          </div>

                          {/* Image Gen */}
                          <div className="space-y-2">
                             <label className="text-xs font-bold text-zinc-500 uppercase">Image Generation</label>
                             <select 
                                value={localConfig.models.image}
                                onChange={(e) => setLocalConfig({...localConfig, models: {...localConfig.models, image: e.target.value}})}
                                className="w-full bg-zinc-950 border border-zinc-700 rounded-sm p-2 text-sm text-zinc-200 outline-none focus:border-purple-500"
                             >
                                <option value="Flux Pro">Flux Pro</option>
                                <option value="Midjourney v6">Midjourney v6</option>
                                <option value="DALL-E 3">DALL-E 3</option>
                             </select>
                          </div>

                          {/* Video Gen */}
                          <div className="space-y-2">
                             <label className="text-xs font-bold text-zinc-500 uppercase">Video Generation</label>
                             <select 
                                value={localConfig.models.video}
                                onChange={(e) => setLocalConfig({...localConfig, models: {...localConfig.models, video: e.target.value}})}
                                className="w-full bg-zinc-950 border border-zinc-700 rounded-sm p-2 text-sm text-zinc-200 outline-none focus:border-purple-500"
                             >
                                <option value="Runway Gen-3">Runway Gen-3</option>
                                <option value="Luma Dream Machine">Luma Dream Machine</option>
                                <option value="Kling AI">Kling AI</option>
                             </select>
                          </div>
                       </div>
                    </div>

                    <div className="border-t border-zinc-800 pt-6">
                       <div className="flex items-center justify-between">
                          <div>
                             <h4 className="text-sm font-medium text-zinc-200">Auto-Fallback</h4>
                             <p className="text-xs text-zinc-500 mt-1">Automatically switch to a backup model if the primary API fails.</p>
                          </div>
                          <div className="w-12 h-6 bg-blue-600 rounded-full relative cursor-pointer">
                             <div className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                          </div>
                       </div>
                    </div>
                 </div>
              )}

           </div>

           {/* Footer */}
           <div className="p-6 border-t border-zinc-800 flex justify-end gap-3 bg-zinc-950">
              <button 
                onClick={onClose}
                className="px-4 py-2 text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
              >
                 Cancel
              </button>
              <button 
                onClick={handleSave}
                className="px-6 py-2 bg-zinc-100 hover:bg-white text-zinc-900 rounded-sm font-bold text-sm shadow-lg transition-colors"
              >
                 Save Preferences
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
