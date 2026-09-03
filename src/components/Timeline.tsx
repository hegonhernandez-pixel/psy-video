import React, { useState } from 'react';
import { Film, Play, Pause, SkipForward, SkipBack, Layers, Volume2, Sparkles, Clock } from 'lucide-react';
import { SceneItem } from '../types/scene';

interface TimelineProps {
  scenes: SceneItem[];
}

export const Timeline: React.FC<TimelineProps> = ({ scenes }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  const totalDuration = scenes.reduce((acc, s) => acc + s.duration, 0) || 60;

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/20">
            <Film className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-100">Deterministic Timeline & Composition</h2>
            <p className="text-xs text-slate-400">Synchronized track inspector for Remotion renderer</p>
          </div>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-3 bg-slate-950 px-4 py-2 rounded-xl border border-slate-800">
          <button 
            onClick={() => setCurrentTime(0)}
            className="text-slate-400 hover:text-white transition"
          >
            <SkipBack className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-8 h-8 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white flex items-center justify-center transition shadow-md shadow-cyan-500/20"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>
          <button 
            onClick={() => setCurrentTime(totalDuration)}
            className="text-slate-400 hover:text-white transition"
          >
            <SkipForward className="w-4 h-4" />
          </button>
          <span className="font-mono text-xs text-cyan-400 ml-2">
            {currentTime.toFixed(1)}s / {totalDuration}s
          </span>
        </div>
      </div>

      {/* Multitrack Timeline Canvas */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6 overflow-x-auto">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 min-w-[700px]">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
            <Layers className="w-4 h-4 text-cyan-400" />
            <span>Remotion Composition Tracks (30 FPS)</span>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono text-slate-500">
            <span>0s</span>
            <span>{Math.round(totalDuration / 4)}s</span>
            <span>{Math.round(totalDuration / 2)}s</span>
            <span>{Math.round((totalDuration * 3) / 4)}s</span>
            <span>{totalDuration}s</span>
          </div>
        </div>

        <div className="space-y-4 min-w-[700px]">
          {/* Scenes Track */}
          <div className="flex items-center gap-4">
            <div className="w-32 shrink-0 flex items-center gap-2 text-xs font-semibold text-slate-400">
              <Film className="w-3.5 h-3.5 text-cyan-400" />
              <span>SCENES</span>
            </div>
            <div className="flex-1 bg-slate-950 h-12 rounded-xl border border-slate-800 relative flex overflow-hidden p-1">
              {scenes.map((scene, idx) => {
                const widthPercent = (scene.duration / totalDuration) * 100;
                return (
                  <div
                    key={scene.sceneId}
                    style={{ width: `${widthPercent}%` }}
                    className="h-full bg-gradient-to-r from-cyan-600/30 to-indigo-600/30 border border-cyan-500/40 rounded-lg p-2 flex flex-col justify-center truncate mx-0.5 relative group cursor-pointer hover:border-cyan-400 transition"
                  >
                    <span className="font-semibold text-[11px] text-cyan-200 truncate">{scene.name}</span>
                    <span className="text-[9px] font-mono text-slate-400">{scene.duration}s</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Characters Track */}
          <div className="flex items-center gap-4">
            <div className="w-32 shrink-0 flex items-center gap-2 text-xs font-semibold text-slate-400">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>CHARACTERS</span>
            </div>
            <div className="flex-1 bg-slate-950 h-10 rounded-xl border border-slate-800 relative flex overflow-hidden p-1">
              <div className="w-full h-full bg-purple-500/10 border border-purple-500/30 rounded-lg flex items-center px-3 text-xs text-purple-300 font-mono">
                [Flux Dev Consistent Subjects Active Across All Scenes]
              </div>
            </div>
          </div>

          {/* Audio Track */}
          <div className="flex items-center gap-4">
            <div className="w-32 shrink-0 flex items-center gap-2 text-xs font-semibold text-slate-400">
              <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>AUDIO / SFX</span>
            </div>
            <div className="flex-1 bg-slate-950 h-10 rounded-xl border border-slate-800 relative flex overflow-hidden p-1">
              <div className="w-full h-full bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex items-center px-3 text-xs text-emerald-300 font-mono">
                [Orchestral Chinese Score & Dramatic Percussion Muxing]
              </div>
            </div>
          </div>

          {/* Effects & Text Track */}
          <div className="flex items-center gap-4">
            <div className="w-32 shrink-0 flex items-center gap-2 text-xs font-semibold text-slate-400">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>TEXT / SUBTITLES</span>
            </div>
            <div className="flex-1 bg-slate-950 h-10 rounded-xl border border-slate-800 relative flex overflow-hidden p-1">
              <div className="w-full h-full bg-amber-500/10 border border-amber-500/30 rounded-lg flex items-center px-3 text-xs text-amber-300 font-mono">
                [Subtitle Overlay: 凡人之道 & Cinematic Captions]
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
