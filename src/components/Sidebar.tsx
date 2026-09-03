import React from 'react';
import { 
  FolderKanban, 
  BookOpen, 
  Users, 
  Clapperboard, 
  Boxes, 
  Film, 
  FileJson, 
  PlaySquare, 
  Settings, 
  Sparkles,
  PlusCircle,
  FolderOpen,
  Music,
  ShieldCheck
} from 'lucide-react';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  projectTitle: string;
  onNewProject: () => void;
  onLoadDemo: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  setActiveView,
  projectTitle,
  onNewProject,
  onLoadDemo,
}) => {
  const navItems = [
    { id: 'story', label: 'Story & Concept', icon: BookOpen },
    { id: 'canvas', label: 'Creative Canvas', icon: Sparkles },
    { id: 'scenes', label: 'Scene Editor', icon: Clapperboard },
    { id: 'characters', label: 'Characters', icon: Users },
    { id: 'assets', label: 'Asset Manager', icon: Boxes },
    { id: 'timeline', label: 'Timeline', icon: Film },
    { id: 'music', label: 'Music Studio (Lyria)', icon: Music },
    { id: 'coherence', label: 'AI Coherence Audit', icon: ShieldCheck },
    { id: 'json', label: 'Production JSON', icon: FileJson },
    { id: 'render', label: 'Render & Export', icon: PlaySquare },
  ];

  return (
    <aside className="w-72 bg-[#080808] border-r border-[#1a1a1a] flex flex-col h-screen select-none shrink-0 z-20">
      {/* Studio Header */}
      <div className="p-5 border-b border-[#1a1a1a] flex items-center justify-between bg-[#0a0a0a]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00f2ff] to-[#7000ff] flex items-center justify-center shadow-[0_0_15px_rgba(112,0,255,0.4)]">
            <span className="text-black font-bold text-xs">PF</span>
          </div>
          <div>
            <h1 className="font-bold text-slate-100 tracking-tight text-sm">PSY FLOW <span className="text-[#7000ff] italic font-light">STUDIO</span></h1>
            <p className="text-[10px] text-[#00f2ff] font-mono tracking-widest uppercase">AI FILM PIPELINE</p>
          </div>
        </div>
      </div>

      {/* Project Selector Box */}
      <div className="p-4 border-b border-[#1a1a1a] bg-[#050505]">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] uppercase tracking-widest text-[#666] font-bold">Projects</span>
          <div className="flex gap-1">
            <button 
              onClick={onNewProject}
              title="New Project"
              className="p-1.5 hover:bg-[#1a1a1a] rounded text-slate-300 hover:text-white transition"
            >
              <PlusCircle className="w-4 h-4" />
            </button>
            <button 
              onClick={onLoadDemo}
              title="Load Demo Project"
              className="p-1.5 hover:bg-[#1a1a1a] rounded text-[#00f2ff] hover:text-[#00f2ff]/80 transition text-xs font-mono flex items-center gap-1"
            >
              <FolderOpen className="w-4 h-4" />
              <span className="text-[10px]">Demo</span>
            </button>
          </div>
        </div>
        <div className="bg-[#111] border border-[#222] rounded-lg p-2.5 flex items-center gap-2">
          <FolderKanban className="w-4 h-4 text-[#00f2ff] shrink-0" />
          <span className="text-xs font-medium text-slate-200 truncate">{projectTitle || 'Untitled Production'}</span>
        </div>
      </div>

      {/* Navigation Menu */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1 custom-scrollbar">
        <div className="px-3 pb-2 text-[10px] font-bold tracking-widest text-[#444] uppercase">
          Workspace
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded text-sm transition group relative ${
                isActive
                  ? 'bg-[#111] text-[#fff] border-l-2 border-[#7000ff] font-medium'
                  : 'text-[#888] hover:bg-[#111] hover:text-slate-200'
              }`}
            >
              <Icon className={`w-4 h-4 transition ${isActive ? 'text-[#00f2ff]' : 'text-[#666] group-hover:text-slate-300'}`} />
              <span>{item.label}</span>
              {isActive && (
                <div className="absolute right-2 w-1.5 h-1.5 rounded-full bg-[#00f2ff] shadow-[0_0_8px_rgba(0,242,255,0.8)]" />
              )}
            </button>
          );
        })}

        <div className="pt-6 px-3 pb-2 text-[10px] font-bold tracking-widest text-[#444] uppercase">
          System
        </div>
        <button
          onClick={() => setActiveView('settings')}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded text-sm transition ${
            activeView === 'settings'
              ? 'bg-[#111] text-[#00f2ff] border-l-2 border-[#00f2ff]'
              : 'text-[#888] hover:bg-[#111] hover:text-slate-200'
          }`}
        >
          <Settings className="w-4 h-4 text-[#666]" />
          <span>Models & Settings</span>
        </button>
      </div>

      {/* Footer System Status */}
      <div className="p-4 border-t border-[#1a1a1a] bg-[#050505]">
        <div className="p-3 bg-[#111] rounded-lg border border-[#222]">
          <p className="text-[10px] text-[#555] uppercase mb-1">Active Pipeline</p>
          <p className="text-xs text-[#aaa] italic font-mono">Ollama 3.1 &bull; Flux.1 Dev</p>
        </div>
      </div>
    </aside>
  );
};
