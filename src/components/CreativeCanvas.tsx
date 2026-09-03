import React, { useState } from 'react';
import { 
  Sparkles, 
  Sliders, 
  Plus, 
  Trash2, 
  Play, 
  Layers, 
  Wand2, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  Box,
  Compass,
  Zap
} from 'lucide-react';
import { ProjectConfig, Ingredient, ProductionJSON } from '../types/project';
import { SceneItem } from '../types/scene';
import { CharacterItem } from '../types/character';
import { AssetItem } from '../types/asset';

interface CreativeCanvasProps {
  projectConfig: ProjectConfig;
  setProjectConfig: React.Dispatch<React.SetStateAction<ProjectConfig>>;
  ingredients: Ingredient[];
  setIngredients: React.Dispatch<React.SetStateAction<Ingredient[]>>;
  promptInput: string;
  setPromptInput: (p: string) => void;
  onRunPipeline: () => Promise<void>;
  pipelineResult: {
    ok: boolean;
    intermediate?: any;
    finalJson?: ProductionJSON;
    connected?: { ollama: boolean; gemini: boolean };
    error?: string;
  } | null;
  isRunningPipeline: boolean;
}

export const CreativeCanvas: React.FC<CreativeCanvasProps> = ({
  projectConfig,
  setProjectConfig,
  ingredients,
  setIngredients,
  promptInput,
  setPromptInput,
  onRunPipeline,
  pipelineResult,
  isRunningPipeline,
}) => {
  const [newIngName, setNewIngName] = useState('');
  const [newIngType, setNewIngType] = useState<'SUBJECT' | 'SCENE' | 'STYLE'>('SUBJECT');
  const [newIngPrompt, setNewIngPrompt] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const handleAddIngredient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIngName.trim()) return;
    const ing: Ingredient = {
      id: `ing_${Date.now()}`,
      type: newIngType,
      name: newIngName,
      description: newIngPrompt || 'Custom visual ingredient',
      prompt: newIngPrompt || newIngName
    };
    setIngredients([...ingredients, ing]);
    setNewIngName('');
    setNewIngPrompt('');
    setShowAddModal(false);
  };

  const handleRemoveIngredient = (id: string) => {
    setIngredients(ingredients.filter(i => i.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Mode Toggle */}
      <div className="bg-[#0e0e0e] border border-[#1a1a1a] rounded-xl p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#111] text-[#00f2ff] border border-[#222] uppercase tracking-widest">
              Creative Studio
            </span>
            <span className="text-xs text-[#666] font-mono">ID: {projectConfig.id}</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100">{projectConfig.title}</h2>
          <p className="text-xs text-[#888] mt-1 max-w-xl">{projectConfig.logline || projectConfig.description}</p>
        </div>

        {/* Creative vs Precise Mode Selector */}
        <div className="flex items-center gap-2 bg-[#050505] p-1.5 rounded border border-[#1a1a1a]">
          <button
            onClick={() => setProjectConfig({ ...projectConfig, mode: 'creative' })}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded text-xs font-semibold transition ${
              projectConfig.mode === 'creative'
                ? 'bg-[#7000ff] text-white shadow-[0_0_10px_rgba(112,0,255,0.3)]'
                : 'text-[#888] hover:text-slate-200'
            }`}
          >
            <Wand2 className="w-3.5 h-3.5" />
            <span>Creative Mode</span>
          </button>
          <button
            onClick={() => setProjectConfig({ ...projectConfig, mode: 'precise' })}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded text-xs font-semibold transition ${
              projectConfig.mode === 'precise'
                ? 'bg-[#00f2ff] text-black font-bold shadow-[0_0_10px_rgba(0,242,255,0.3)]'
                : 'text-[#888] hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Precise Mode</span>
          </button>
        </div>
      </div>

      {/* Prompt Workspace */}
      <div className="bg-[#0e0e0e] border border-[#1a1a1a] rounded-xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
          <Sparkles className="w-48 h-48 text-[#00f2ff]" />
        </div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#00f2ff]" />
            <span>Prompt Workspace & Creative Direction</span>
          </label>
          <span className="text-xs text-[#666] font-mono">Ollama & Gemini Compiler Input</span>
        </div>
        <textarea
          value={promptInput}
          onChange={(e) => setPromptInput(e.target.value)}
          placeholder="Describe what you want to create (e.g., Una persona atrapada en una ciudad futurista saturada de pantallas...)"
          rows={3}
          className="w-full bg-[#050505] border border-[#1a1a1a] rounded-lg p-4 text-slate-100 placeholder-[#555] focus:outline-none focus:border-[#7000ff] text-sm font-sans transition resize-none shadow-inner"
        />
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2 text-xs text-[#888]">
            <span className="font-mono bg-[#161616] px-2 py-1 rounded text-[#00f2ff] border border-[#262626]">Aspect: {projectConfig.aspectRatio}</span>
            <span className="font-mono bg-[#161616] px-2 py-1 rounded text-[#7000ff] border border-[#262626]">FPS: {projectConfig.fps}</span>
            <span className="font-mono bg-[#161616] px-2 py-1 rounded text-pink-400 border border-[#262626]">Duration: {projectConfig.durationSeconds}s</span>
          </div>
          <button
            onClick={onRunPipeline}
            disabled={isRunningPipeline}
            className="flex items-center gap-2 px-6 py-2.5 rounded bg-gradient-to-r from-[#7000ff] to-[#00f2ff] hover:brightness-110 text-black font-bold text-xs tracking-wider uppercase transition disabled:opacity-50 cursor-pointer shadow-[0_0_15px_rgba(112,0,255,0.4)]"
          >
            {isRunningPipeline ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Running Pipeline (Ollama → Gemini)...</span>
              </>
            ) : (
              <>
                <Zap className="w-4 h-4" />
                <span>Execute Production Pipeline</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Ingredient System: Subject / Scene / Style */}
      <div className="bg-[#0e0e0e] border border-[#1a1a1a] rounded-xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#7000ff]/10 border border-[#7000ff]/20 flex items-center justify-center text-[#7000ff]">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-200 text-sm">Visual Ingredient System</h3>
              <p className="text-xs text-[#666]">Combine Subject, Scene, and Style elements for generation</p>
            </div>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded bg-[#161616] hover:bg-[#222] text-xs font-semibold text-slate-200 border border-[#262626] transition"
          >
            <Plus className="w-4 h-4" />
            <span>Add Ingredient</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {['SUBJECT', 'SCENE', 'STYLE'].map((type) => {
            const items = ingredients.filter(i => i.type === type);
            return (
              <div key={type} className="bg-[#080808] border border-[#1a1a1a] rounded-lg p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3 border-b border-[#1a1a1a] pb-2">
                    <span className="text-xs font-bold font-mono tracking-widest text-[#00f2ff] uppercase">{type}</span>
                    <span className="text-[10px] bg-[#161616] px-2 py-0.5 rounded text-[#888] font-mono">{items.length} items</span>
                  </div>
                  <div className="space-y-2.5">
                    {items.length === 0 ? (
                      <p className="text-xs text-[#555] italic py-4 text-center">No {type.toLowerCase()} ingredients added yet.</p>
                    ) : (
                      items.map((ing) => (
                        <div key={ing.id} className="bg-[#111] border border-[#222] rounded p-3 flex items-start justify-between gap-2 group hover:border-[#333] transition">
                          <div>
                            <h4 className="font-semibold text-xs text-slate-200">{ing.name}</h4>
                            <p className="text-[11px] text-[#888] mt-0.5 line-clamp-2">{ing.description}</p>
                            <span className="inline-block mt-2 font-mono text-[10px] text-[#00f2ff] bg-[#050505] px-1.5 py-0.5 rounded border border-[#222] truncate max-w-[180px]">
                              {ing.prompt}
                            </span>
                          </div>
                          <button
                            onClick={() => handleRemoveIngredient(ing.id)}
                            className="text-[#666] hover:text-rose-400 p-1 opacity-0 group-hover:opacity-100 transition"
                            title="Remove ingredient"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pipeline Result Inspector */}
      {pipelineResult && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              {pipelineResult.ok ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              ) : (
                <AlertCircle className="w-5 h-5 text-rose-400" />
              )}
              <h3 className="font-semibold text-slate-200 text-sm">Pipeline Execution Result</h3>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className={`px-2 py-0.5 rounded ${pipelineResult.connected?.ollama ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-500/15 text-amber-400'}`}>
                Ollama: {pipelineResult.connected?.ollama ? 'Active' : 'Fallback'}
              </span>
              <span className={`px-2 py-0.5 rounded ${pipelineResult.connected?.gemini ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-500/15 text-amber-400'}`}>
                Gemini Flash: {pipelineResult.connected?.gemini ? 'Consolidated' : 'Local Fallback'}
              </span>
            </div>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-cyan-300 max-h-60 overflow-y-auto custom-scrollbar">
            <pre>{JSON.stringify(pipelineResult.finalJson || pipelineResult.error, null, 2)}</pre>
          </div>
        </div>
      )}

      {/* Add Ingredient Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 w-full max-w-md shadow-2xl animate-fade-in">
            <h3 className="text-base font-bold text-slate-100 mb-4">Add Visual Ingredient</h3>
            <form onSubmit={handleAddIngredient} className="space-y-4">
              <div>
                <label className="text-xs font-medium text-slate-400 block mb-1">Ingredient Type</label>
                <select
                  value={newIngType}
                  onChange={(e: any) => setNewIngType(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
                >
                  <option value="SUBJECT">SUBJECT (Character / Hero)</option>
                  <option value="SCENE">SCENE (Environment / Background)</option>
                  <option value="STYLE">STYLE (Visual Aesthetic)</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-400 block mb-1">Name</label>
                <input
                  type="text"
                  value={newIngName}
                  onChange={(e) => setNewIngName(e.target.value)}
                  placeholder="e.g. Cyberpunk Alleyway"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-400 block mb-1">Prompt / Description</label>
                <textarea
                  value={newIngPrompt}
                  onChange={(e) => setNewIngPrompt(e.target.value)}
                  placeholder="Detailed prompt for Flux / Generation..."
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-cyan-500 resize-none"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-medium hover:bg-slate-700 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-medium transition shadow-md shadow-cyan-500/20"
                >
                  Add Ingredient
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
