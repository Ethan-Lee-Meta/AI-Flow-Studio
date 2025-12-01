
import React, { useState } from 'react';
import { Project, ProjectType } from '../../types';
import { MoreHorizontal, Clock, Film, Plus, Search, Filter, BookOpen, Clapperboard, ShoppingBag } from 'lucide-react';
import CreateProjectModal from '../modals/CreateProjectModal';

interface ProjectListViewProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
  onCreateProject: (name: string, type: ProjectType) => void;
}

const ProjectListView: React.FC<ProjectListViewProps> = ({ projects, onSelectProject, onCreateProject }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getTypeIcon = (type: ProjectType) => {
    switch(type) {
      case ProjectType.NOVEL_TWEET: return <BookOpen className="w-3 h-3" />;
      case ProjectType.MOVIE_SHORT: return <Clapperboard className="w-3 h-3" />;
      case ProjectType.COMMERCIAL: return <ShoppingBag className="w-3 h-3" />;
    }
  };

  const getTypeLabel = (type: ProjectType) => {
    switch(type) {
      case ProjectType.NOVEL_TWEET: return 'Novel Mode';
      case ProjectType.MOVIE_SHORT: return 'Movie Short';
      case ProjectType.COMMERCIAL: return 'Commercial';
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'DONE': return 'bg-green-500';
      case 'RENDERING': return 'bg-yellow-500';
      case 'DRAFT': return 'bg-zinc-500';
      default: return 'bg-zinc-500';
    }
  };

  return (
    <div className="h-full flex flex-col bg-zinc-950 relative">
      <CreateProjectModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={(name, type) => {
          onCreateProject(name, type);
          setIsModalOpen(false);
        }}
      />

      {/* Toolbar */}
      <div className="p-8 pb-0 flex-shrink-0">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-semibold text-zinc-100 mb-1">Projects</h2>
            <p className="text-zinc-400 text-sm">Manage and organize your video compositions.</p>
          </div>
          <div className="flex gap-3">
             <div className="relative">
                 <Search className="w-4 h-4 absolute left-3 top-2.5 text-zinc-500" />
                 <input 
                    type="text" 
                    placeholder="Search projects..." 
                    className="pl-9 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-sm text-sm text-zinc-200 focus:outline-none focus:border-zinc-600 w-64"
                 />
             </div>
             <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-sm text-sm font-medium transition-colors flex items-center gap-2 shadow-lg shadow-blue-900/20"
                onClick={() => setIsModalOpen(true)}
             >
                <Plus className="w-4 h-4" />
                New Project
             </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-8 pt-0">
        
        {projects.length === 0 ? (
          // Empty State
          <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-zinc-800 rounded-lg bg-zinc-900/20">
             <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mb-6 shadow-xl border border-zinc-800">
                <Film className="w-10 h-10 text-zinc-600" />
             </div>
             <h3 className="text-xl font-medium text-zinc-200 mb-2">No Projects Yet</h3>
             <p className="text-zinc-500 max-w-sm text-center mb-8">
               Start by creating your first project. Select a workflow type and let AI handle the heavy lifting.
             </p>
             <button 
                onClick={() => setIsModalOpen(true)}
                className="px-6 py-3 bg-zinc-100 text-zinc-900 font-bold rounded-sm hover:bg-white transition-colors flex items-center gap-2"
             >
                <Plus className="w-4 h-4" />
                Create First Project
             </button>
          </div>
        ) : (
          // Grid Layout
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-12">
            
            {projects.map((project) => (
              <div 
                key={project.id} 
                className="group bg-zinc-900 border border-zinc-800 rounded-sm overflow-hidden hover:border-zinc-600 transition-all duration-300 cursor-pointer relative hover:-translate-y-1 hover:shadow-2xl hover:shadow-black"
                onClick={() => onSelectProject(project)}
              >
                {/* Thumbnail */}
                <div className="relative aspect-video bg-zinc-800 overflow-hidden">
                  <img 
                    src={project.thumbnail} 
                    alt={project.name} 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                  
                  {/* Status Badge */}
                  <div className="absolute top-2 left-2 flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[10px] text-white font-medium border border-white/10">
                     <div className={`w-1.5 h-1.5 rounded-full ${getStatusColor(project.status)}`}></div>
                     {project.status}
                  </div>

                  {/* Duration */}
                  <div className="absolute bottom-2 right-2 bg-black/80 px-1.5 py-0.5 rounded text-[10px] font-mono text-zinc-200 backdrop-blur-sm border border-white/10">
                    {project.duration}
                  </div>
                  
                  {/* Hover Overlay Button */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px]">
                     <span className="px-4 py-2 bg-white text-black text-xs font-bold uppercase tracking-wider rounded-sm transform translate-y-2 group-hover:translate-y-0 transition-transform">
                        Open Studio
                     </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-zinc-100 font-medium text-sm truncate pr-4">{project.name}</h3>
                    <button className="text-zinc-500 hover:text-zinc-200" onClick={(e) => e.stopPropagation()}>
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-3">
                     <span className="flex items-center gap-1 text-[10px] text-zinc-400 bg-zinc-950 px-2 py-1 rounded border border-zinc-800">
                        {getTypeIcon(project.type)}
                        {getTypeLabel(project.type)}
                     </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-zinc-500 border-t border-zinc-800 pt-3 mt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {project.lastModified.toLocaleDateString()}
                    </span>
                    <span className="font-mono opacity-50">
                       ID: {project.id.slice(0,4)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectListView;
