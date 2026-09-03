import React, { useState } from 'react';
import { FileJson, Copy, Download, Check, RefreshCw, ShieldCheck, AlertCircle } from 'lucide-react';
import { ProductionJSON } from '../types/project';

interface JsonViewerProps {
  productionJson: ProductionJSON;
  onRefresh: () => void;
}

export const JsonViewer: React.FC<JsonViewerProps> = ({ productionJson, onRefresh }) => {
  const [copied, setCopied] = useState(false);
  const [validated, setValidated] = useState<boolean | null>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(productionJson, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(productionJson, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${productionJson.project?.id || 'psy_production'}_final.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleValidate = () => {
    // Basic validation check
    const isValid = !!productionJson.project && !!productionJson.scenes && productionJson.scenes.length > 0;
    setValidated(isValid);
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
            <FileJson className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-100">Production JSON Inspector</h2>
            <p className="text-xs text-slate-400">Canonical schema representation for Remotion & FFmpeg rendering</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onRefresh}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>
          <button
            onClick={handleValidate}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition shadow-md shadow-indigo-500/20"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Validate Schema</span>
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 transition"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-xs font-semibold text-white transition shadow-md shadow-cyan-500/20"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download JSON</span>
          </button>
        </div>
      </div>

      {validated !== null && (
        <div className={`p-4 rounded-xl border flex items-center gap-3 ${validated ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300' : 'bg-rose-950/40 border-rose-500/30 text-rose-300'}`}>
          {validated ? <ShieldCheck className="w-5 h-5 text-emerald-400" /> : <AlertCircle className="w-5 h-5 text-rose-400" />}
          <div className="text-xs font-mono">
            {validated ? 'Schema validation passed successfully. Ready for Remotion deterministic render.' : 'Schema validation failed. Check required fields.'}
          </div>
        </div>
      )}

      {/* JSON Display */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 font-mono text-xs text-cyan-300 overflow-x-auto max-h-[550px] custom-scrollbar">
          <pre>{JSON.stringify(productionJson, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
};
