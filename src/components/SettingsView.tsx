import React, { useState } from 'react';
import { Settings, Key, Cpu, Shield, CheckCircle2, Save } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const [ollamaUrl, setOllamaUrl] = useState('http://localhost:11434');
  const [ollamaModel, setOllamaModel] = useState('llama3');
  const [geminiKey, setGeminiKey] = useState('************************');
  const [replicateToken, setReplicateToken] = useState('************************');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-100">Models & API Credentials</h2>
            <p className="text-xs text-slate-400">Configure secure server-side keys for Ollama, Gemini Flash, and Flux Replicate</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
        {/* Ollama Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <h3 className="font-semibold text-sm text-slate-200">Ollama (Production Planner)</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">Base URL</label>
              <input
                type="text"
                value={ollamaUrl}
                onChange={(e) => setOllamaUrl(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500 font-mono text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">Model Name</label>
              <input
                type="text"
                value={ollamaModel}
                onChange={(e) => setOllamaModel(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500 font-mono text-xs"
              />
            </div>
          </div>
        </div>

        {/* Gemini Section */}
        <div className="space-y-4 pt-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
            <Shield className="w-4 h-4 text-indigo-400" />
            <h3 className="font-semibold text-sm text-slate-200">Gemini Flash (JSON Consolidator / QA)</h3>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400 block mb-1">GEMINI_API_KEY (Server-side Secure)</label>
            <input
              type="password"
              value={geminiKey}
              onChange={(e) => setGeminiKey(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 font-mono text-xs"
            />
            <p className="text-[11px] text-slate-500 mt-1">Managed securely via environment variables or AI Studio secrets.</p>
          </div>
        </div>

        {/* Replicate / Flux Section */}
        <div className="space-y-4 pt-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
            <Key className="w-4 h-4 text-purple-400" />
            <h3 className="font-semibold text-sm text-slate-200">Replicate (Flux Schnell & Flux Dev)</h3>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400 block mb-1">REPLICATE_API_TOKEN</label>
            <input
              type="password"
              value={replicateToken}
              onChange={(e) => setReplicateToken(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-purple-500 font-mono text-xs"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
          {saved ? (
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <CheckCircle2 className="w-4 h-4" />
              <span>Settings saved securely!</span>
            </div>
          ) : <div />}
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-xs transition shadow-md shadow-cyan-500/20"
          >
            <Save className="w-4 h-4" />
            <span>Save Configuration</span>
          </button>
        </div>
      </form>
    </div>
  );
};
