
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import QuickLabView from './components/views/QuickLabView';
import ProjectListView from './components/views/ProjectListView';
import LibraryView from './components/views/LibraryView';
import TrashView from './components/views/TrashView';
import ProjectWorkspaceView from './components/views/ProjectWorkspaceView';
import ExportModal from './components/modals/ExportModal';
import SettingsModal from './components/modals/SettingsModal';
import BottomStatusBar from './components/BottomStatusBar';
import { ViewState, Project, ProjectType, AssetStatus, SystemConfig } from './types';

// Mock Initial Data
const INITIAL_PROJECTS: Project[] = [
  { 
    id: '1', 
    name: 'Cyberpunk City Intro', 
    type: ProjectType.MOVIE_SHORT,
    thumbnail: 'https://picsum.photos/seed/cyber/800/450',
    createdAt: new Date('2023-10-01'),
    lastModified: new Date('2023-10-02'),
    status: 'DONE',
    duration: '00:45',
    shots: [],
    characters: []
  },
  { 
    id: '2', 
    name: 'Product Demo v2', 
    type: ProjectType.COMMERCIAL,
    thumbnail: 'https://picsum.photos/seed/product/800/450',
    createdAt: new Date('2023-10-05'),
    lastModified: new Date('2023-10-06'),
    status: 'DRAFT',
    duration: '02:30',
    shots: [],
    characters: []
  }
];

const INITIAL_CONFIG: SystemConfig = {
  models: {
    story: 'Claude 3.5 Sonnet',
    image: 'Flux Pro',
    video: 'Runway Gen-3'
  },
  apiStatus: {
    openai: false,
    anthropic: true,
    replicate: true,
    runway: false,
    elevenlabs: true
  }
};

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewState>(ViewState.QUICK_LAB);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  
  // Modal States
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  
  // System Config State
  const [systemConfig, setSystemConfig] = useState<SystemConfig>(INITIAL_CONFIG);

  // Project Management Handlers
  const handleCreateProject = (name: string, type: ProjectType) => {
    const newProject: Project = {
      id: Date.now().toString(),
      name: name,
      type: type,
      thumbnail: `https://picsum.photos/seed/${Date.now()}/800/450`,
      createdAt: new Date(),
      lastModified: new Date(),
      status: 'DRAFT',
      duration: '00:00',
      shots: [],
      characters: []
    };

    setProjects(prev => [newProject, ...prev]);
    setCurrentProject(newProject);
    setActiveView(ViewState.PROJECT_WORKSPACE);
  };

  const handleSelectProject = (project: Project) => {
    setCurrentProject(project);
    setActiveView(ViewState.PROJECT_WORKSPACE);
  };

  const handleBackToProjects = () => {
    setCurrentProject(null);
    setActiveView(ViewState.PROJECTS);
  };

  // --- Library Logic ---
  const handleNavigateToProject = (projectId: string) => {
     const project = projects.find(p => p.id === projectId);
     if (project) {
        setCurrentProject(project);
        setActiveView(ViewState.PROJECT_WORKSPACE);
     }
  };

  const handleDeleteAssets = (assetIds: string[]) => {
     setProjects(prevProjects => prevProjects.map(project => ({
        ...project,
        shots: project.shots.map(shot => ({
           ...shot,
           assets: shot.assets.map(asset => {
              if (assetIds.includes(asset.id)) {
                 return { ...asset, status: 'TRASH' as AssetStatus };
              }
              return asset;
           })
        }))
     })));
  };

  const renderContent = () => {
    switch (activeView) {
      case ViewState.QUICK_LAB:
        return <QuickLabView />;
      
      case ViewState.PROJECTS:
        return (
          <ProjectListView 
            projects={projects} 
            onSelectProject={handleSelectProject} 
            onCreateProject={handleCreateProject}
          />
        );
      
      case ViewState.PROJECT_WORKSPACE:
        if (!currentProject) return <ProjectListView projects={projects} onSelectProject={handleSelectProject} onCreateProject={handleCreateProject} />;
        return (
          <ProjectWorkspaceView 
            project={currentProject} 
            onBack={handleBackToProjects} 
          />
        );

      case ViewState.LIBRARY:
        return (
          <LibraryView 
             projects={projects}
             onNavigateToProject={handleNavigateToProject}
             onDeleteAssets={handleDeleteAssets}
          />
        );
      
      case ViewState.TRASH:
        return <TrashView />;
      
      default:
        return <QuickLabView />;
    }
  };

  return (
    <div className="flex h-screen w-screen bg-zinc-950 text-zinc-100 font-sans antialiased overflow-hidden selection:bg-blue-500/30 selection:text-blue-200 flex-col">
      
      {/* Global Modals */}
      <ExportModal 
        isOpen={isExportModalOpen} 
        onClose={() => setIsExportModalOpen(false)} 
        project={currentProject} // Exports current project if active, or logic to select one
      />
      
      <SettingsModal
         isOpen={isSettingsModalOpen}
         onClose={() => setIsSettingsModalOpen(false)}
         config={systemConfig}
         onUpdateConfig={setSystemConfig}
      />

      <div className="flex-1 flex overflow-hidden">
         <Sidebar 
            activeView={activeView === ViewState.PROJECT_WORKSPACE ? ViewState.PROJECTS : activeView} 
            setActiveView={setActiveView} 
            onOpenSettings={() => setIsSettingsModalOpen(true)}
         />
         
         <div className="flex-1 flex flex-col min-w-0">
           <Header 
              activeView={activeView} 
              onExport={() => setIsExportModalOpen(true)} 
              onSettings={() => setIsSettingsModalOpen(true)}
           />
           
           <main className="flex-1 overflow-hidden relative">
              {/* Subtle background pattern */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
              
              {renderContent()}
           </main>
         </div>
      </div>

      <BottomStatusBar config={systemConfig} />
    </div>
  );
};

export default App;
