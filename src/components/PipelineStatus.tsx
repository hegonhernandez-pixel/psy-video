import React, { useEffect, useState } from 'react';
import { Cpu, CheckCircle2, AlertTriangle, RefreshCw, Radio, Zap } from 'lucide-react';

interface ServicesStatus {
  ollama: string;
  gemini: string;
  replicate: string;
  orchestrator: string;
  remotion: string;
  ffmpeg: string;
}

export const PipelineStatus: React.FC = () => {
  const [status, setStatus] = useState<ServicesStatus>({
    ollama: 'CHECKING',
    gemini: 'CHECKING',
    replicate: 'NOT CONFIGURED',
    orchestrator: 'CHECKING',
    remotion: 'NOT CONFIGURED',
    ffmpeg: 'NOT CONFIGURED'
  });
  const [loading, setLoading] = useState(false);
  const [prewarming, setPrewarming] = useState(false);
  const [prewarmMessage, setPrewarmMessage] = useState("");

  const checkHealth = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/health');
      const data = await res.json();
      if (data.ok && data.services) {
        setStatus(data.services);
      }
    } catch {
      setStatus({
        ollama: 'OFFLINE',
        gemini: 'NOT CONFIGURED',
        replicate: 'NOT CONFIGURED',
        orchestrator: 'OFFLINE',
        remotion: 'NOT CONFIGURED',
        ffmpeg: 'NOT CONFIGURED'
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkHealth();
  }, []);

  const prewarmModels = async () => {
    setPrewarming(true);
    setPrewarmMessage("");
    try {
      const res = await fetch("/api/orchestrator/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "prewarm" })
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Prewarm failed");
      setPrewarmMessage("Model cache ready. Interpreter: " + String(data.interpreter || "NOT_CONFIGURED"));
      await checkHealth();
    } catch (error: any) {
      setPrewarmMessage(error?.message || "Prewarm failed");
    } finally {
      setPrewarming(false);
    }
  };

  const getBadge = (st: string) => {
    switch (st) {
      case 'CONNECTED':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Connected</span>;
      case 'BUSY':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/15 text-amber-400 border border-amber-500/30">Busy</span>;
      case 'OFFLINE':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> Offline</span>;
      default:
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-400 border border-slate-700">Not Configured</span>;
    }
  };

  const steps = [
    { name: 'Ollama Planner', key: 'ollama', role: 'Story & Scene Structuring' },
    { name: 'Gemini Flash', key: 'gemini', role: 'JSON Consolidation & QA' },
    { name: 'CompressOS Orchestrator', key: 'orchestrator', role: 'Local job control & resource profiles' },
    { name: 'SDXL Turbo', key: 'orchestrator', role: 'Local environments & scenery' },
    { name: 'Qwen Image', key: 'orchestrator', role: 'Local character references' },
    { name: 'Remotion', key: 'remotion', role: 'Deterministic Composition' },
    { name: 'FFmpeg', key: 'ffmpeg', role: 'Multiplexing & Packaging' },
  ];

  return (
    <div className="bg-[#0e0e0e] border border-[#1a1a1a] rounded-xl p-5 shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#7000ff]/10 border border-[#7000ff]/20 flex items-center justify-center text-[#7000ff]">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-semibold text-sm text-slate-100">Pipeline Architecture & Health</h3>
            <p className="text-xs text-[#666]">Live status of generative agents and render engines</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={prewarmModels}
            disabled={prewarming}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-cyan-950/50 hover:bg-cyan-900/60 text-xs font-medium text-cyan-200 transition border border-cyan-800/60 disabled:opacity-50"
          >
            <Zap className={\`w-3.5 h-3.5 \${prewarming ? 'animate-pulse' : ''}\`} />
            <span>{prewarming ? "Prewarming..." : "Prewarm models"}</span>
          </button>
          <button
            onClick={checkHealth}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#161616] hover:bg-[#222] text-xs font-medium text-slate-200 transition border border-[#262626]"
          >
            <RefreshCw className={\`w-3.5 h-3.5 \${loading ? 'animate-spin' : ''}\`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-7 gap-3">
        {steps.map((step, idx) => {
          const st = (status as any)[step.key] || 'NOT CONFIGURED';
          return (
            <div key={idx} className="bg-[#080808] border border-[#1a1a1a] rounded-lg p-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono text-[#00f2ff] uppercase">0{idx+1}</span>
                  <Radio className="w-3 h-3 text-[#444]" />
                </div>
                <h4 className="font-semibold text-xs text-slate-200 mb-0.5">{step.name}</h4>
                <p className="text-[11px] text-[#666] leading-tight mb-3">{step.role}</p>
              </div>
              <div>
                {getBadge(st)}
              </div>
            </div>
          );
        })}
      </div>
      {prewarmMessage && <p className="mt-3 text-xs font-mono text-slate-400">{prewarmMessage}</p>}
    </div>
  );
};
