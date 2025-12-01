import React from 'react';
import { Trash2, RefreshCw, AlertTriangle } from 'lucide-react';

const TrashView: React.FC = () => {
  return (
    <div className="h-full flex items-center justify-center flex-col p-8">
      <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6">
        <Trash2 className="w-8 h-8 text-zinc-600" />
      </div>
      <h2 className="text-xl font-semibold text-zinc-200 mb-2">Trash is Empty</h2>
      <p className="text-zinc-500 text-sm max-w-md text-center mb-8">
        Items moved to the trash will be permanently deleted after 30 days. You have no deleted items currently.
      </p>
      
      <div className="flex gap-4">
         <button className="px-4 py-2 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 rounded-sm text-sm font-medium transition-colors flex items-center gap-2">
            <RefreshCw className="w-3.5 h-3.5" />
            Restore All
         </button>
         <button className="px-4 py-2 bg-red-900/20 border border-red-900/30 hover:bg-red-900/40 text-red-400 rounded-sm text-sm font-medium transition-colors flex items-center gap-2">
            <AlertTriangle className="w-3.5 h-3.5" />
            Empty Trash
         </button>
      </div>
    </div>
  );
};

export default TrashView;