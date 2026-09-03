import React from 'react';
import { BookOpen, Repeat, Film, Sparkles } from 'lucide-react';
import { ProjectConfig } from '../types/project';

interface StoryEditorProps {
  projectConfig: ProjectConfig;
  setProjectConfig: React.Dispatch<React.SetStateAction<ProjectConfig>>;
}

export const StoryEditor: React.FC<StoryEditorProps> = ({ projectConfig, setProjectConfig }) => {
  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-100">Story & Narrative Engine</h2>
            <p className="text-xs text-slate-400">Configure logline, narrative structure, and flow parameters</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1.5">Project Title</label>
              <input
                type="text"
                value={projectConfig.title}
                onChange={(e) => setProjectConfig({ ...projectConfig, title: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1.5">Logline</label>
              <input
                type="text"
                value={projectConfig.logline}
                onChange={(e) => setProjectConfig({ ...projectConfig, logline: e.target.value })}
                placeholder="One sentence summary of the narrative..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1.5">Detailed Description</label>
              <textarea
                value={projectConfig.description}
                onChange={(e) => setProjectConfig({ ...projectConfig, description: e.target.value })}
                rows={4}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500 resize-none"
              />
            </div>
          </div>

          <div className="space-y-4 bg-slate-950/60 border border-slate-800/80 rounded-xl p-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-4 flex items-center gap-2">
              <Film className="w-4 h-4" />
              <span>Narrative Format & Specs</span>
            </h3>

            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1.5">Story Flow Mode</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setProjectConfig({ ...projectConfig, storyMode: 'linear' })}
                  className={`p-3 rounded-xl border text-left transition ${
                    projectConfig.storyMode === 'linear'
                      ? 'bg-cyan-500/10 border-cyan-500 text-cyan-300'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="font-semibold text-xs mb-1">LINEAR STORY</div>
                  <div className="text-[11px] text-slate-500">Standard beginning to end narrative arc.</div>
                </button>
                <button
                  type="button"
                  onClick={() => setProjectConfig({ ...projectConfig, storyMode: 'loop' })}
                  className={`p-3 rounded-xl border text-left transition ${
                    projectConfig.storyMode === 'loop'
                      ? 'bg-purple-500/10 border-purple-500 text-purple-300'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="font-semibold text-xs mb-1 flex items-center gap-1">
                    <Repeat className="w-3 h-3" /> LOOP STORY
                  </div>
                  <div className="text-[11px] text-slate-500">Seamless loop for short-form platforms (TikTok/Reels).</div>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div>
                <label className="text-xs font-medium text-slate-400 block mb-1.5">Total Duration (s)</label>
                <input
                  type="number"
                  value={projectConfig.durationSeconds}
                  onChange={(e) => setProjectConfig({ ...projectConfig, durationSeconds: Number(e.target.value) })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-400 block mb-1.5">Aspect Ratio</label>
                <select
                  value={projectConfig.aspectRatio}
                  onChange={(e) => setProjectConfig({ ...projectConfig, aspectRatio: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                >
                  <option value="9:16">9:16 (Shorts / TikTok)</option>
                  <option value="16:9">16:9 (YouTube / Cinematic)</option>
                  <option value="1:1">1:1 (Square)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1.5">Visual Style Aesthetic</label>
              <input
                type="text"
                value={projectConfig.visualStyle}
                onChange={(e) => setProjectConfig({ ...projectConfig, visualStyle: e.target.value })}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
