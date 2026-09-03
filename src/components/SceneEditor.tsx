import React, { useState } from 'react';
import { Clapperboard, Plus, Trash2, Camera, Move, SunMedium, Volume2, ArrowRightLeft, Clock, Sparkles, Loader2, Image as ImageIcon, RefreshCw, CheckCircle2 } from 'lucide-react';
import { SceneItem } from '../types/scene';

interface SceneEditorProps {
  scenes: SceneItem[];
  setScenes: React.Dispatch<React.SetStateAction<SceneItem[]>>;
}

export const SceneEditor: React.FC<SceneEditorProps> = ({ scenes, setScenes }) => {
  const [selectedSceneId, setSelectedSceneId] = useState<string>(scenes[0]?.sceneId || '');
  const [isGeneratingMoodBoard, setIsGeneratingMoodBoard] = useState(false);
  const [isPredicting, setIsPredicting] = useState(false);
  const [predictionPrompt, setPredictionPrompt] = useState('');
  const [showPredictModal, setShowPredictModal] = useState(false);

  const selectedScene = scenes.find(s => s.sceneId === selectedSceneId) || scenes[0];

  const handleAddScene = () => {
    const newId = `scene_${Date.now().toString().slice(-4)}`;
    const newScene: SceneItem = {
      sceneId: newId,
      name: `Scene ${scenes.length + 1}`,
      start: scenes.reduce((acc, s) => acc + s.duration, 0),
      end: scenes.reduce((acc, s) => acc + s.duration, 0) + 10,
      duration: 10,
      environmentPrompt: 'Cinematic environment with detailed lighting...',
      characterIds: [],
      camera: 'Medium shot',
      motion: 'Subtle motion',
      lighting: 'Dramatic ambient',
      audio: 'Orchestral score',
      transition: 'Hard cut',
      dialogue: ''
    };
    setScenes([...scenes, newScene]);
    setSelectedSceneId(newId);
  };

  const handleDeleteScene = (sceneId: string) => {
    const updated = scenes.filter(s => s.sceneId !== sceneId);
    setScenes(updated);
    if (updated.length > 0) {
      setSelectedSceneId(updated[0].sceneId);
    }
  };

  const updateSelectedScene = (field: keyof SceneItem, value: any) => {
    setScenes(scenes.map(s => {
      if (s.sceneId === selectedSceneId) {
        return { ...s, [field]: value };
      }
      return s;
    }));
  };

  const handleGenerateMoodBoard = async () => {
    if (!selectedScene) return;
    setIsGeneratingMoodBoard(true);
    try {
      const res = await fetch('/api/generate/scene', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: selectedScene.environmentPrompt,
          aspectRatio: '16:9'
        })
      });
      const data = await res.json();
      if (data.ok && data.asset && data.asset.url) {
        updateSelectedScene('moodBoardUrl', data.asset.url);
      }
    } catch (err) {
      console.error("Failed to generate mood board thumbnail", err);
    } finally {
      setIsGeneratingMoodBoard(false);
    }
  };

  const handleAiPredictScenes = async () => {
    setIsPredicting(true);
    try {
      const res = await fetch('/api/ai/predict-scenes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: predictionPrompt || selectedScene?.environmentPrompt || "Epic cultivation showdown",
          currentScenes: scenes
        })
      });
      const data = await res.json();
      if (data.ok && data.predictedScenes) {
        setScenes([...scenes, ...data.predictedScenes]);
        setShowPredictModal(false);
        setPredictionPrompt('');
      }
    } catch (err) {
      console.error("Failed to predict scenes", err);
    } finally {
      setIsPredicting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
            <Clapperboard className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-100">Scene Engine & Breakdown</h2>
            <p className="text-xs text-slate-400">Manage scene continuity, duration, camera, and lighting parameters</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowPredictModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-xs transition shadow-lg shadow-purple-500/25"
          >
            <Sparkles className="w-4 h-4 text-cyan-300 animate-pulse" />
            <span>AI Scene & Motion Predictor</span>
          </button>
          <button
            onClick={handleAddScene}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs transition shadow-md shadow-cyan-500/20"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Scene</span>
          </button>
        </div>
      </div>

      {/* AI Prediction Modal */}
      {showPredictModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-fade-in">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-100 text-base">AI Scene & Movement Predictor</h3>
                  <p className="text-xs text-slate-400">Powered by Gemini & Ollama production planning</p>
                </div>
              </div>
              <button
                onClick={() => setShowPredictModal(false)}
                className="text-slate-400 hover:text-white text-sm font-bold px-2 py-1 rounded bg-slate-800"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-medium text-slate-300 block">
                Describe the creative prompt, story arc, or action sequence you want AI to predict:
              </label>
              <textarea
                value={predictionPrompt}
                onChange={(e) => setPredictionPrompt(e.target.value)}
                placeholder="e.g., El despertar del aura de Liang Feng frente a Dao Zi Yu con movimientos de cámara orbitales y tensión dramática..."
                rows={4}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-purple-500 font-sans resize-none"
              />
              <p className="text-[11px] text-slate-500 italic">
                The AI will automatically predict optimal camera movements, lighting, environment prompts, and transitions.
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                onClick={() => setShowPredictModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition"
              >
                Cancel
              </button>
              <button
                onClick={handleAiPredictScenes}
                disabled={isPredicting}
                className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-xs shadow-lg shadow-purple-500/25 transition disabled:opacity-50"
              >
                {isPredicting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Predicting Scenes & Motion...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate AI Prediction</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scene List Sidebar */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-2.5 h-[620px] overflow-y-auto custom-scrollbar">
          <div className="px-2 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400 border-b border-slate-800">
            Production Scenes ({scenes.length})
          </div>
          {scenes.map((scene, index) => {
            const isSelected = scene.sceneId === selectedSceneId;
            return (
              <div
                key={scene.sceneId}
                onClick={() => setSelectedSceneId(scene.sceneId)}
                className={`p-3.5 rounded-xl border transition cursor-pointer flex items-center justify-between group ${
                  isSelected
                    ? 'bg-gradient-to-r from-cyan-500/15 to-indigo-500/15 border-cyan-500/50 text-cyan-200 shadow-sm'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-[10px] text-cyan-400 bg-cyan-950/80 px-1.5 py-0.5 rounded border border-cyan-900/50">
                      SCENE 0{index + 1}
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {scene.duration}s
                    </span>
                  </div>
                  <h4 className="font-semibold text-sm text-slate-100">{scene.name}</h4>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteScene(scene.sceneId);
                  }}
                  className="text-slate-600 hover:text-rose-400 p-1.5 opacity-0 group-hover:opacity-100 transition"
                  title="Delete scene"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Selected Scene Editor Form */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl h-[620px] overflow-y-auto custom-scrollbar">
          {selectedScene ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">Editing {selectedScene.sceneId}</span>
                  <h3 className="text-lg font-bold text-slate-100">{selectedScene.name}</h3>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-xs text-slate-300 font-mono">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Duration: {selectedScene.duration}s</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-slate-400 block mb-1">Scene Name</label>
                  <input
                    type="text"
                    value={selectedScene.name}
                    onChange={(e) => updateSelectedScene('name', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-400 block mb-1">Duration (Seconds)</label>
                  <input
                    type="number"
                    value={selectedScene.duration}
                    onChange={(e) => updateSelectedScene('duration', Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
                    <SunMedium className="w-3.5 h-3.5 text-[#00f2ff]" />
                    <span>Environment & Scenery Prompt (Flux Schnell)</span>
                  </label>
                  <button
                    type="button"
                    onClick={handleGenerateMoodBoard}
                    disabled={isGeneratingMoodBoard}
                    className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#7000ff]/20 hover:bg-[#7000ff]/30 text-[#00f2ff] font-mono text-[11px] border border-[#7000ff]/30 transition disabled:opacity-50"
                  >
                    {isGeneratingMoodBoard ? (
                      <>
                        <Loader2 className="w-3 h-3 animate-spin" />
                        <span>Rendering Mood Board...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3 h-3 text-[#00f2ff]" />
                        <span>Generate Mood Board Thumbnail</span>
                      </>
                    )}
                  </button>
                </div>
                <textarea
                  value={selectedScene.environmentPrompt}
                  onChange={(e) => updateSelectedScene('environmentPrompt', e.target.value)}
                  rows={3}
                  className="w-full bg-[#050505] border border-[#1a1a1a] rounded-lg p-3 text-sm text-slate-100 focus:outline-none focus:border-[#7000ff] resize-none font-mono text-xs"
                />
                
                {/* Mood Board Thumbnail Preview Card */}
                {selectedScene.moodBoardUrl && (
                  <div className="mt-3 bg-[#080808] border border-[#1a1a1a] rounded-xl p-3 flex items-center gap-4 animate-fade-in">
                    <div className="w-24 h-14 rounded-lg overflow-hidden bg-[#050505] border border-[#222] shrink-0 relative group">
                      <img src={selectedScene.moodBoardUrl} alt="Mood Board" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                        <span className="text-[9px] text-white font-mono uppercase bg-black/60 px-1 rounded">Preview</span>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        <span className="text-xs font-semibold text-slate-200">Mood Board Thumbnail Ready</span>
                        <span className="text-[10px] font-mono text-[#666]">Flux Schnell</span>
                      </div>
                      <p className="text-[11px] text-[#888] truncate font-mono">{selectedScene.environmentPrompt}</p>
                    </div>
                    <button
                      onClick={handleGenerateMoodBoard}
                      className="p-2 rounded-lg bg-[#161616] hover:bg-[#222] text-[#888] hover:text-white transition border border-[#262626]"
                      title="Regenerate thumbnail"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingMoodBoard ? 'animate-spin' : ''}`} />
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-slate-400 block mb-1 flex items-center gap-1.5">
                    <Camera className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Camera Directing</span>
                  </label>
                  <input
                    type="text"
                    value={selectedScene.camera}
                    onChange={(e) => updateSelectedScene('camera', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-400 block mb-1 flex items-center gap-1.5">
                    <Move className="w-3.5 h-3.5 text-purple-400" />
                    <span>Motion & Physics</span>
                  </label>
                  <input
                    type="text"
                    value={selectedScene.motion}
                    onChange={(e) => updateSelectedScene('motion', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-slate-400 block mb-1 flex items-center gap-1.5">
                    <SunMedium className="w-3.5 h-3.5 text-amber-400" />
                    <span>Lighting</span>
                  </label>
                  <input
                    type="text"
                    value={selectedScene.lighting}
                    onChange={(e) => updateSelectedScene('lighting', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-400 block mb-1 flex items-center gap-1.5">
                    <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Audio / SFX</span>
                  </label>
                  <input
                    type="text"
                    value={selectedScene.audio}
                    onChange={(e) => updateSelectedScene('audio', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-400 block mb-1 flex items-center gap-1.5">
                    <ArrowRightLeft className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Transition</span>
                  </label>
                  <input
                    type="text"
                    value={selectedScene.transition}
                    onChange={(e) => updateSelectedScene('transition', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              {selectedScene.dialogue !== undefined && (
                <div>
                  <label className="text-xs font-medium text-slate-400 block mb-1">Dialogue / Voiceover</label>
                  <textarea
                    value={selectedScene.dialogue}
                    onChange={(e) => updateSelectedScene('dialogue', e.target.value)}
                    rows={2}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500 resize-none"
                  />
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-slate-500">
              Select a scene to edit parameters.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
