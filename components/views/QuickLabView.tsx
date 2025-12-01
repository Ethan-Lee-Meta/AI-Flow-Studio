
import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  Bot, 
  User, 
  MoreHorizontal, 
  Download, 
  Copy, 
  Clock, 
  Hash,
  Wand2
} from 'lucide-react';
import { Message } from '../../types';

// --- Constants & Helper Logic ---

const MODELS = ['Flux Pro', 'Midjourney v6', 'Runway Gen-3'];
const TASKS = ['Universal Enhance', 'Character Sheet', 'Video Motion', 'Raw Input'];

const applyPromptTemplate = (input: string, model: string, task: string): string => {
  switch (task) {
    case 'Universal Enhance':
      return `8k, masterpiece, cinematic lighting, highly detailed, photorealistic, ${input}`;
    case 'Character Sheet':
      return `Concept art, character sheet, three views (front, side, back), flat background, neutral lighting, ${input}`;
    case 'Video Motion':
      return `Cinematic camera movement, Pan Right, Zoom In, fluid motion, high fidelity, ${input}`;
    case 'Raw Input':
    default:
      return input;
  }
};

const generateMockResponse = (input: string, model: string, task: string): Message => {
  const optimized = applyPromptTemplate(input, model, task);
  // Random seed for mock
  const seed = Math.floor(Math.random() * 999999);
  
  return {
    id: Date.now().toString(),
    role: 'assistant',
    content: 'Generation complete.',
    optimizedPrompt: optimized,
    imageResult: `https://picsum.photos/seed/${seed}/800/450`,
    metadata: {
      model: model,
      seed: seed,
      duration: (Math.random() * 2 + 1.5).toFixed(1) + 's', // Random duration between 1.5s and 3.5s
      dimensions: '1920x1080'
    },
    timestamp: new Date(),
  };
};

// --- Components ---

const QuickLabView: React.FC = () => {
  // State
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [selectedModel, setSelectedModel] = useState(MODELS[0]);
  const [selectedTask, setSelectedTask] = useState(TASKS[0]);
  const [isGenerating, setIsGenerating] = useState(false);

  // Refs
  const scrollRef = useRef<HTMLDivElement>(null);

  // Effects
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isGenerating]);

  // Handlers
  const handleSendMessage = () => {
    if (!inputText.trim() || isGenerating) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsGenerating(true);
    setInputText('');

    // Simulate API Latency
    setTimeout(() => {
      const aiMsg = generateMockResponse(userMsg.content, selectedModel, selectedTask);
      setMessages((prev) => [...prev, aiMsg]);
      setIsGenerating(false);
    }, 2000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="h-full flex flex-col bg-zinc-950 relative">
      
      {/* 1. Chat History Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center opacity-30 pointer-events-none select-none">
                <Sparkles className="w-16 h-16 mb-4 text-zinc-500" />
                <h3 className="text-xl font-medium text-zinc-400">Start Designing</h3>
                <p className="text-zinc-600 mt-2">Select a task and enter a prompt to begin</p>
            </div>
        )}

        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {/* Avatar for AI */}
            {msg.role === 'assistant' && (
               <div className="w-8 h-8 rounded-sm bg-zinc-800 border border-zinc-700 flex items-center justify-center mr-3 flex-shrink-0 mt-1">
                 <Bot className="w-4 h-4 text-blue-400" />
               </div>
            )}

            <div className={`flex flex-col max-w-[80%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                
                {/* Message Bubble */}
                <div 
                  className={`relative p-4 rounded-sm text-sm border ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-900/20' 
                      : 'bg-zinc-900 border-zinc-800 text-zinc-200'
                  }`}
                >
                  <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                </div>

                {/* AI Specific Content (Image & Metadata) */}
                {msg.role === 'assistant' && (
                  <div className="mt-3 w-full bg-zinc-900 border border-zinc-800 rounded-sm overflow-hidden animate-in fade-in duration-500">
                     {/* Image Result */}
                     {msg.imageResult && (
                       <div className="relative group aspect-video bg-zinc-950">
                          <img 
                            src={msg.imageResult} 
                            alt="Generated content" 
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-sm">
                             <button className="p-2 bg-zinc-900 rounded-sm hover:bg-zinc-800 text-zinc-200 border border-zinc-700">
                                <Download className="w-4 h-4" />
                             </button>
                             <button className="p-2 bg-zinc-900 rounded-sm hover:bg-zinc-800 text-zinc-200 border border-zinc-700">
                                <Copy className="w-4 h-4" />
                             </button>
                          </div>
                       </div>
                     )}

                     {/* Optimized Prompt Display */}
                     <div className="p-3 border-t border-zinc-800 bg-zinc-900/50">
                        <div className="flex items-start gap-2">
                           <Wand2 className="w-3 h-3 text-purple-400 mt-0.5 flex-shrink-0" />
                           <span className="text-xs text-zinc-400 italic font-mono leading-relaxed">
                             "{msg.optimizedPrompt}"
                           </span>
                        </div>
                     </div>

                     {/* Metadata Footer */}
                     <div className="px-3 py-2 bg-zinc-950 border-t border-zinc-800 flex items-center gap-4 text-[10px] text-zinc-500 font-mono uppercase tracking-wide">
                        <span className="flex items-center gap-1.5">
                            <Bot className="w-3 h-3" /> {msg.metadata?.model}
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Hash className="w-3 h-3" /> {msg.metadata?.seed}
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Clock className="w-3 h-3" /> {msg.metadata?.duration}
                        </span>
                     </div>
                  </div>
                )}
                
                {/* User Timestamp */}
                {msg.role === 'user' && (
                   <span className="text-[10px] text-zinc-600 mt-1 mr-1">
                      {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                   </span>
                )}
            </div>

            {/* Avatar for User */}
            {msg.role === 'user' && (
               <div className="w-8 h-8 rounded-sm bg-zinc-800 border border-zinc-700 flex items-center justify-center ml-3 flex-shrink-0 mt-1">
                 <User className="w-4 h-4 text-zinc-400" />
               </div>
            )}
          </div>
        ))}
        
        {/* Loading Indicator */}
        {isGenerating && (
           <div className="flex w-full justify-start">
              <div className="w-8 h-8 rounded-sm bg-zinc-800 border border-zinc-700 flex items-center justify-center mr-3 flex-shrink-0">
                 <Bot className="w-4 h-4 text-blue-400 animate-pulse" />
              </div>
              <div className="p-4 rounded-sm bg-zinc-900 border border-zinc-800 flex items-center gap-2">
                 <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                 <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                 <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
           </div>
        )}
        
        {/* Invisible element to scroll to */}
        <div ref={scrollRef} />
      </div>

      {/* 2. Input Console (Fixed Bottom) */}
      <div className="bg-zinc-900 border-t border-zinc-800 p-4 flex-shrink-0 shadow-2xl shadow-black z-10">
         <div className="max-w-6xl mx-auto space-y-4">
            
            {/* The Matrix Controls */}
            <div className="flex gap-4">
               <div className="relative">
                  <label className="absolute -top-2 left-2 px-1 bg-zinc-900 text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Model</label>
                  <select 
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                    className="w-40 bg-zinc-950 border border-zinc-700 text-zinc-300 text-xs rounded-sm px-3 py-2 outline-none focus:border-blue-600 appearance-none hover:border-zinc-600 transition-colors"
                  >
                    {MODELS.map(m => <option key={m}>{m}</option>)}
                  </select>
               </div>

               <div className="relative">
                  <label className="absolute -top-2 left-2 px-1 bg-zinc-900 text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Task</label>
                  <select 
                    value={selectedTask}
                    onChange={(e) => setSelectedTask(e.target.value)}
                    className="w-48 bg-zinc-950 border border-zinc-700 text-zinc-300 text-xs rounded-sm px-3 py-2 outline-none focus:border-blue-600 appearance-none hover:border-zinc-600 transition-colors"
                  >
                    {TASKS.map(t => <option key={t}>{t}</option>)}
                  </select>
               </div>
            </div>

            {/* Input Row */}
            <div className="relative">
               <textarea
                 value={inputText}
                 onChange={(e) => setInputText(e.target.value)}
                 onKeyDown={handleKeyDown}
                 placeholder="Describe your vision here..."
                 disabled={isGenerating}
                 className="w-full h-16 bg-zinc-950 border border-zinc-700 rounded-sm pl-4 pr-32 py-3 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/20 resize-none disabled:opacity-50"
               />
               <div className="absolute right-2 bottom-2 flex gap-2">
                  <button 
                     onClick={handleSendMessage}
                     disabled={!inputText.trim() || isGenerating}
                     className={`flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-wide transition-all ${
                        !inputText.trim() || isGenerating
                        ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed'
                        : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/30'
                     }`}
                  >
                     {isGenerating ? 'Generating...' : 'Generate'}
                     <Sparkles className="w-3 h-3" />
                  </button>
               </div>
            </div>

            {/* Footer Hint */}
            <div className="flex justify-between items-center text-[10px] text-zinc-600 px-1">
               <span>Press <kbd className="bg-zinc-800 border border-zinc-700 rounded px-1 text-zinc-400 font-sans">Enter</kbd> to generate, <kbd className="bg-zinc-800 border border-zinc-700 rounded px-1 text-zinc-400 font-sans">Shift + Enter</kbd> for new line</span>
               <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                  <span>System Operational</span>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default QuickLabView;
