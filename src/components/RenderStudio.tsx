import React, { useState } from 'react';
import { PlaySquare, Film, Download, Loader2, CheckCircle2, Sliders, Sparkles, Radio } from 'lucide-react';
import { ProductionJSON } from '../types/project';

interface RenderStudioProps {
  productionJson: ProductionJSON;
}

export const RenderStudio: React.FC<RenderStudioProps> = ({ productionJson }) => {
  const [preset, setPreset] = useState('9:16 TikTok / Shorts / Reels');
  const [rendering, setRendering] = useState(false);
  const [renderResult, setRenderResult] = useState<any>(null);
  const [renderError, setRenderError] = useState("");

  const handleRender = async () => {
    setRendering(true);
    setRenderResult(null);
    setRenderError("");
    try {
      const res = await fetch('/api/render', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ finalJson: productionJson, preset })
      });
      const data = await res.json();
      if (data.ok) {
        setRenderResult(data.render);
      } else {
        setRenderError(data.error || "Remotion render could not start.");
      }
    } catch (err: any) {
      setRenderError(err?.message || "Render request failed.");
    } finally {
      setRendering(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
            <PlaySquare className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-100">Remotion Renderer & FFmpeg Packaging</h2>
            <p className="text-xs text-slate-400">Deterministic video composition and final MP4 export pipeline</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-mono text-slate-400">Local Remotion adapter</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Preview Stage */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col items-center justify-center">
          <div className="w-full max-w-sm aspect-[9/16] bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden relative shadow-2xl flex flex-col items-center justify-center group">
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 via-slate-950 to-indigo-950 flex flex-col items-center justify-center p-6 text-center">
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4 shadow-lg shadow-cyan-500/20">
                <Film className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-slate-100 text-base mb-1">{productionJson.project?.title || 'Psy Production'}</h3>
              <p className="text-xs text-slate-400 font-mono mb-6">{productionJson.style?.visual}</p>
              <div className="flex items-center gap-2 bg-slate-900/80 px-3 py-1.5 rounded-xl border border-slate-800 text-[11px] font-mono text-cyan-300">
                <Radio className="w-3.5 h-3.5 text-cyan-400" />
                <span>{productionJson.scenes?.length || 0} Scenes • 30 FPS • {productionJson.project?.durationSeconds || 60}s</span>
              </div>
            </div>
          </div>
        </div>

        {/* Export & Presets Panel */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">Packaging Presets</h3>

            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1.5">Export Format</label>
              <select
                value={preset}
                onChange={(e) => setPreset(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
              >
                <option value="9:16 TikTok / Shorts / Reels">9:16 TikTok / Shorts / Reels</option>
                <option value="16:9 YouTube Cinematic Long">16:9 YouTube Cinematic Long</option>
                <option value="1:1 Instagram Square">1:1 Instagram Square</option>
              </select>
            </div>

            <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 space-y-2 text-xs text-slate-400 font-mono">
              <div className="flex justify-between">
                <span>Resolution:</span>
                <span className="text-slate-200">{productionJson.project?.width || 1080}x{productionJson.project?.height || 1920}</span>
              </div>
              <div className="flex justify-between">
                <span>Frame Rate:</span>
                <span className="text-slate-200">{productionJson.project?.fps || 30} FPS</span>
              </div>
              <div className="flex justify-between">
                <span>Renderer:</span>
                <span className="text-cyan-400">Remotion Deterministic</span>
              </div>
              <div className="flex justify-between">
                <span>Packaging:</span>
                <span className="text-indigo-400">FFmpeg Muxer</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-800">
            <button
              onClick={handleRender}
              disabled={rendering}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-semibold text-sm shadow-lg shadow-cyan-500/25 transition disabled:opacity-50"
            >
              {rendering ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Rendering via Remotion & FFmpeg...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Start Deterministic Render</span>
                </>
              )}
            </button>

            {renderError && <p className="text-xs text-rose-400 font-mono">{renderError}</p>}

            {renderResult && (
              <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-xl p-4 space-y-3 animate-fade-in">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Render Completed Successfully!</span>
                </div>
                <a
                  href={renderResult.outputUrl}
                  download={renderResult.downloadName}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition shadow-md"
                >
                  <Download className="w-4 h-4" />
                  <span>Download MP4 Video</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
