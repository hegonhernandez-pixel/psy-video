import React, { useState } from 'react';
import { Boxes, Trash2, RefreshCw, Eye, Sparkles, Filter, Plus } from 'lucide-react';
import { AssetItem, AssetType } from '../types/asset';

interface AssetBrowserProps {
  assets: AssetItem[];
  setAssets: React.Dispatch<React.SetStateAction<AssetItem[]>>;
  onOpenGenerationPanel: () => void;
}

export const AssetBrowser: React.FC<AssetBrowserProps> = ({ assets, setAssets, onOpenGenerationPanel }) => {
  const [filter, setFilter] = useState<string>('ALL');
  const [previewAsset, setPreviewAsset] = useState<AssetItem | null>(null);

  const filteredAssets = filter === 'ALL' 
    ? assets 
    : assets.filter(a => a.tipo === filter || (filter === 'IMAGES' && (a.tipo === 'ENVIRONMENT' || a.tipo === 'CHARACTER')));

  const handleDelete = (id: string) => {
    setAssets(assets.filter(a => a.assetId !== id));
  };

  const categories = ['ALL', 'CHARACTER', 'ENVIRONMENT', 'IMAGES', 'AUDIO', 'VIDEO'];

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
            <Boxes className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-100">Asset Browser & Generator</h2>
            <p className="text-xs text-slate-400">Manage local SDXL Turbo backgrounds and Qwen Image character references</p>
          </div>
        </div>
        <button
          onClick={onOpenGenerationPanel}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-xs transition shadow-md shadow-cyan-500/25"
        >
          <Sparkles className="w-4 h-4" />
          <span>Generate New Asset</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition ${
              filter === cat
                ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                : 'bg-slate-900 text-slate-400 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Assets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredAssets.length === 0 ? (
          <div className="col-span-full py-16 text-center bg-slate-900 border border-slate-800 rounded-2xl">
            <Boxes className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <h3 className="text-sm font-semibold text-slate-300">No assets found</h3>
            <p className="text-xs text-slate-500 mt-1">Generate or add assets to populate the library.</p>
          </div>
        ) : (
          filteredAssets.map((asset) => (
            <div key={asset.assetId} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg flex flex-col group">
              <div className="relative aspect-[9/16] bg-slate-950 overflow-hidden">
                <img
                  src={asset.url}
                  alt={asset.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent opacity-60" />
                <div className="absolute top-3 left-3 flex gap-1.5">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-950/80 backdrop-blur-md text-cyan-300 border border-slate-800">
                    {asset.tipo}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-950/80 backdrop-blur-md text-indigo-300 border border-indigo-900">
                    {asset.modelo}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition">
                  <button
                    onClick={() => setPreviewAsset(asset)}
                    className="p-2 rounded-xl bg-slate-900/90 text-white hover:bg-cyan-600 transition shadow"
                    title="Preview asset"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(asset.assetId)}
                    className="p-2 rounded-xl bg-slate-900/90 text-rose-400 hover:bg-rose-600 hover:text-white transition shadow"
                    title="Delete asset"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="p-4 flex flex-col justify-between flex-1">
                <div>
                  <h4 className="font-semibold text-sm text-slate-100 truncate">{asset.name}</h4>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{asset.prompt}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                  <span>{new Date(asset.fecha).toLocaleDateString()}</span>
                  <span className="text-emerald-400 font-semibold">{asset.estado}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Preview Modal */}
      {previewAsset && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl animate-fade-in">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-slate-100 text-sm">{previewAsset.name}</h3>
              <button onClick={() => setPreviewAsset(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>
            <div className="p-6 flex flex-col items-center">
              <img src={previewAsset.url} alt={previewAsset.name} className="max-h-[450px] rounded-xl object-contain shadow-2xl mb-4" />
              <p className="text-xs text-slate-300 text-center font-mono bg-slate-950 p-3 rounded-xl border border-slate-800 w-full">
                {previewAsset.prompt}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
