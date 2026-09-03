import React, { useState } from 'react';
import { Sparkles, Loader2, CheckCircle2, AlertTriangle, Image as ImageIcon } from 'lucide-react';
import { AssetItem } from '../types/asset';

interface GenerationPanelProps {
  onAssetGenerated: (asset: AssetItem) => void;
}

export const GenerationPanel: React.FC<GenerationPanelProps> = ({ onAssetGenerated }) => {
  const [model, setModel] = useState<'Flux Schnell' | 'Flux Dev'>('Flux Schnell');
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState('9:16');
  const [quality, setQuality] = useState('Cinematic 8k');
  const [status, setStatus] = useState<'IDLE' | 'QUEUED' | 'GENERATING' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [errorMsg, setErrorMsg] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setStatus('QUEUED');
    setErrorMsg('');

    setTimeout(async () => {
      setStatus('GENERATING');
      try {
        const endpoint = model === 'Flux Schnell' ? '/api/generate/scene' : '/api/generate/character';
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt, aspectRatio, name: prompt.slice(0, 25) })
        });
        const data = await res.json();
        if (data.ok) {
          setStatus('SUCCESS');
          onAssetGenerated(data.asset || data.character);
          setPrompt('');
        } else {
          setStatus('ERROR');
          setErrorMsg(data.error || 'Generation failed');
        }
      } catch (err: any) {
        setStatus('ERROR');
        setErrorMsg(err.message || 'Network error');
      }
    }, 1000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl max-w-xl mx-auto">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-100">Generation Panel</h2>
          <p className="text-xs text-slate-400">Generate environments with Flux Schnell or consistent characters with Flux Dev</p>
        </div>
      </div>

      <form onSubmit={handleGenerate} className="space-y-4">
        <div>
          <label className="text-xs font-medium text-slate-400 block mb-1.5">Target Model</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setModel('Flux Schnell')}
              className={`p-3 rounded-xl border text-left transition ${
                model === 'Flux Schnell'
                  ? 'bg-cyan-500/10 border-cyan-500 text-cyan-300'
                  : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}
            >
              <div className="font-semibold text-xs mb-0.5">Flux Schnell</div>
              <div className="text-[10px] text-slate-500">Fast environment & background generation</div>
            </button>
            <button
              type="button"
              onClick={() => setModel('Flux Dev')}
              className={`p-3 rounded-xl border text-left transition ${
                model === 'Flux Dev'
                  ? 'bg-purple-500/10 border-purple-500 text-purple-300'
                  : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}
            >
              <div className="font-semibold text-xs mb-0.5">Flux Dev</div>
              <div className="text-[10px] text-slate-500">Consistent characters & subject details</div>
            </button>
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-slate-400 block mb-1.5">Prompt</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the environment or character in cinematic detail..."
            rows={3}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500 resize-none font-mono text-xs"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-slate-400 block mb-1.5">Aspect Ratio</label>
            <select
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
            >
              <option value="9:16">9:16 (Vertical)</option>
              <option value="16:9">16:9 (Landscape)</option>
              <option value="1:1">1:1 (Square)</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400 block mb-1.5">Quality Profile</label>
            <select
              value={quality}
              onChange={(e) => setQuality(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
            >
              <option value="Cinematic 8k">Cinematic 8k</option>
              <option value="High Detail">High Detail</option>
              <option value="Fast Draft">Fast Draft</option>
            </select>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={status === 'QUEUED' || status === 'GENERATING'}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-semibold text-sm shadow-lg shadow-cyan-500/25 transition disabled:opacity-50"
          >
            {status === 'QUEUED' && (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Queuing Generation Task...</span>
              </>
            )}
            {status === 'GENERATING' && (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Processing via {model}...</span>
              </>
            )}
            {status === 'IDLE' && (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Asset ({model})</span>
              </>
            )}
            {status === 'SUCCESS' && (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                <span>Asset Generated Successfully!</span>
              </>
            )}
            {status === 'ERROR' && (
              <>
                <AlertTriangle className="w-4 h-4 text-rose-300" />
                <span>Generation Failed (Retry)</span>
              </>
            )}
          </button>
        </div>

        {errorMsg && (
          <p className="text-xs text-rose-400 text-center font-mono">{errorMsg}</p>
        )}
      </form>
    </div>
  );
};
