import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { PipelineStatus } from './components/PipelineStatus';
import { CreativeCanvas } from './components/CreativeCanvas';
import { StoryEditor } from './components/StoryEditor';
import { SceneEditor } from './components/SceneEditor';
import { Timeline } from './components/Timeline';
import { AssetBrowser } from './components/AssetBrowser';
import { GenerationPanel } from './components/GenerationPanel';
import { JsonViewer } from './components/JsonViewer';
import { RenderStudio } from './components/RenderStudio';
import { SettingsView } from './components/SettingsView';
import { MusicStudio } from './components/MusicStudio';
import { CoherenceAudit } from './components/CoherenceAudit';

import { 
  DEMO_PROJECT_CONFIG, 
  DEMO_INGREDIENTS, 
  DEMO_CHARACTERS, 
  DEMO_ASSETS, 
  DEMO_SCENES 
} from './data/demoProject';

import { ProjectConfig, Ingredient, ProductionJSON } from './types/project';
import { SceneItem } from './types/scene';
import { CharacterItem } from './types/character';
import { AssetItem } from './types/asset';
import { Sparkles, Cpu, Layers } from 'lucide-react';

export default function App() {
  const [activeView, setActiveView] = useState('canvas');
  const [projectConfig, setProjectConfig] = useState<ProjectConfig>(DEMO_PROJECT_CONFIG);
  const [ingredients, setIngredients] = useState<Ingredient[]>(DEMO_INGREDIENTS);
  const [scenes, setScenes] = useState<SceneItem[]>(DEMO_SCENES);
  const [characters, setCharacters] = useState<CharacterItem[]>(DEMO_CHARACTERS);
  const [assets, setAssets] = useState<AssetItem[]>(DEMO_ASSETS);
  const [promptInput, setPromptInput] = useState('Una persona atrapada en una ciudad futurista saturada de pantallas y auras de cultivo...');
  
  const [isRunningPipeline, setIsRunningPipeline] = useState(false);
  const [pipelineResult, setPipelineResult] = useState<any>(null);

  // Build canonical production JSON
  const currentProductionJson: ProductionJSON = {
    project: {
      id: projectConfig.id,
      title: projectConfig.title,
      fps: projectConfig.fps,
      width: projectConfig.width,
      height: projectConfig.height,
      durationSeconds: projectConfig.durationSeconds
    },
    style: {
      visual: projectConfig.visualStyle,
      aspectRatio: projectConfig.aspectRatio,
      mood: projectConfig.mood
    },
    pipeline: {
      planner: "Ollama",
      consolidator: "Gemini Flash",
      scenes: "SDXL Turbo (local)",
      characters: "Qwen Image (local)",
      renderer: "Remotion",
      packaging: "FFmpeg"
    },
    characters,
    assets,
    scenes
  };

  const handleRunPipeline = async () => {
    setIsRunningPipeline(true);
    try {
      const res = await fetch('/api/pipeline', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: projectConfig.title,
          prompt: promptInput,
          mode: projectConfig.mode,
          assets,
          scenes,
          style: { visual: projectConfig.visualStyle, aspectRatio: projectConfig.aspectRatio }
        })
      });
      const data = await res.json();
      setPipelineResult(data);
      if (data.finalJson && data.finalJson.scenes) {
        setScenes(data.finalJson.scenes);
      }
    } catch (err: any) {
      setPipelineResult({ ok: false, error: err.message || "Pipeline request failed" });
    } finally {
      setIsRunningPipeline(false);
    }
  };

  const handleNewProject = () => {
    const newProj: ProjectConfig = {
      id: `psy-${Date.now().toString().slice(-4)}`,
      title: 'New Generative Production',
      logline: 'New creative vision...',
      description: 'Describe your new audiovisual project.',
      fps: 30,
      width: 1080,
      height: 1920,
      durationSeconds: 60,
      aspectRatio: '9:16',
      mood: 'Cinematic',
      visualStyle: 'Realistic',
      storyMode: 'linear',
      mode: 'creative'
    };
    setProjectConfig(newProj);
    setIngredients([]);
    setScenes([
      {
        sceneId: 'scene_001',
        name: 'Opening Sequence',
        start: 0,
        end: 10,
        duration: 10,
        environmentPrompt: 'Futuristic sci-fi cityscape with volumetric neon lighting',
        characterIds: [],
        camera: 'Wide angle push-in',
        motion: 'Cinematic flow',
        lighting: 'Neon cyan and magenta',
        audio: 'Electronic ambient drone',
        transition: 'Fade in'
      }
    ]);
    setCharacters([]);
    setAssets([]);
    setPipelineResult(null);
  };

  const handleLoadDemo = () => {
    setProjectConfig(DEMO_PROJECT_CONFIG);
    setIngredients(DEMO_INGREDIENTS);
    setScenes(DEMO_SCENES);
    setCharacters(DEMO_CHARACTERS);
    setAssets(DEMO_ASSETS);
    setPipelineResult(null);
  };

  return (
    <div className="flex h-screen bg-[#050505] text-[#e0e0e0] overflow-hidden font-sans">
      {/* Left Sidebar */}
      <Sidebar
        activeView={activeView}
        setActiveView={setActiveView}
        projectTitle={projectConfig.title}
        onNewProject={handleNewProject}
        onLoadDemo={handleLoadDemo}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden bg-[#0a0a0a]">
        {/* Top Header */}
        <header className="h-16 bg-[#0a0a0a] border-b border-[#1a1a1a] px-8 flex items-center justify-between shrink-0 z-10">
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-mono bg-[#111] text-[#00f2ff] border border-[#222] px-2.5 py-1 rounded uppercase tracking-widest">
              {activeView.toUpperCase()} STUDIO
            </span>
            <h2 className="text-sm font-semibold text-slate-200 hidden sm:block">
              {projectConfig.title}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-[10px] font-mono text-[#888] bg-[#050505] px-3 py-1.5 rounded border border-[#1a1a1a]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00f2ff]" />
              <span>Pipeline: Ollama → Gemini → Flux → Remotion</span>
            </div>
            <button
              onClick={() => setActiveView('render')}
              className="px-4 py-2 rounded bg-[#7000ff] hover:bg-[#8214ff] text-white font-bold text-xs transition shadow-[0_0_10px_rgba(112,0,255,0.3)] flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Render Final Video</span>
            </button>
          </div>
        </header>

        {/* Scrollable Viewport */}
        <main className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar bg-[#0a0a0a]">
          {/* Always show Pipeline Status widget at the top of canvas */}
          <PipelineStatus />

          {activeView === 'canvas' && (
            <CreativeCanvas
              projectConfig={projectConfig}
              setProjectConfig={setProjectConfig}
              ingredients={ingredients}
              setIngredients={setIngredients}
              promptInput={promptInput}
              setPromptInput={setPromptInput}
              onRunPipeline={handleRunPipeline}
              pipelineResult={pipelineResult}
              isRunningPipeline={isRunningPipeline}
            />
          )}

          {activeView === 'story' && (
            <StoryEditor
              projectConfig={projectConfig}
              setProjectConfig={setProjectConfig}
            />
          )}

          {activeView === 'scenes' && (
            <SceneEditor
              scenes={scenes}
              setScenes={setScenes}
            />
          )}

          {activeView === 'characters' && (
            <div className="space-y-6">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-100">Character Consistency Engine (Flux Dev)</h2>
                  <p className="text-xs text-slate-400">Manage persistent characters across multiple scenes</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {characters.map((char) => (
                  <div key={char.characterId} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-mono text-purple-400 bg-purple-950/60 px-2 py-0.5 rounded border border-purple-900">
                          {char.characterId}
                        </span>
                        <h3 className="text-base font-bold text-slate-100 mt-1">{char.nombre}</h3>
                      </div>
                      <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-700 bg-slate-950">
                        {char.imagenesGeneradas[0] && (
                          <img src={char.imagenesGeneradas[0]} alt={char.nombre} className="w-full h-full object-cover" />
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-slate-300">{char.descripcion}</p>
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-[11px] text-cyan-300">
                      {char.promptBase}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeView === 'assets' && (
            <AssetBrowser
              assets={assets}
              setAssets={setAssets}
              onOpenGenerationPanel={() => setActiveView('generation')}
            />
          )}

          {activeView === 'generation' && (
            <GenerationPanel
              onAssetGenerated={(newAsset) => setAssets([newAsset, ...assets])}
            />
          )}

          {activeView === 'timeline' && (
            <Timeline scenes={scenes} />
          )}

          {activeView === 'music' && (
            <MusicStudio projectTitle={projectConfig.title} />
          )}

          {activeView === 'coherence' && (
            <CoherenceAudit scenes={scenes} characters={characters} projectTitle={projectConfig.title} />
          )}

          {activeView === 'json' && (
            <JsonViewer
              productionJson={currentProductionJson}
              onRefresh={() => {}}
            />
          )}

          {activeView === 'render' && (
            <RenderStudio productionJson={currentProductionJson} />
          )}

          {activeView === 'settings' && (
            <SettingsView />
          )}
        </main>
      </div>
    </div>
  );
}
