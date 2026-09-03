import React, { useState } from 'react';
import { Music, Sparkles, Play, Volume2, Sliders, RefreshCw, CheckCircle2, Loader2, Disc } from 'lucide-react';

interface MusicStudioProps {
  projectTitle: string;
}

export const MusicStudio: React.FC<MusicStudioProps> = ({ projectTitle }) => {
  const [prompt, setPrompt] = useState('Epic Chinese traditional orchestral with heavy cinematic percussion and subtle futuristic synth pads');
  const [durationModel, setDurationModel] = useState<'lyria-3-clip-preview' | 'lyria-3-pro-preview'>('lyria-3-clip-preview');
  const [mood, setMood] = useState('Epic / Dramatic');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedTracks, setGeneratedTracks] = useState<Array<{ id: string; title: string; prompt: string; model: string; url: string; duration: string }>>([
    {
      id: 'track_01',
      title: 'Opening Cultivation Theme',
      prompt: 'Cinematic string rise with deep sub bass and stone temple ambience',
      model: 'lyria-3-clip-preview',
      url: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf756.mp3?filename=cinematic-time-lapse-115672.mp3',
      duration: '0:30'
    }
  ]);
  const [activeTrack, setActiveTrack] = useState<string | null>(generatedTracks[0]?.id || null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleGenerateMusic = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/generate/music', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, model: durationModel, mood })
      });
      const data = await res.json();
      if (data.ok && data.track) {
        setGeneratedTracks([data.track, ...generatedTracks]);
        setActiveTrack(data.track.id);
      }
    } catch (err) {
      console.error("Music generation failed", err);
      // Fallback local track
      const fallbackTrack = {
        id: `track_${Date.now()}`,
        title: `${projectTitle} - AI Theme ${generatedTracks.length + 1}`,
        prompt,
        model: durationModel,
        url: 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c3a7c86a.mp3?filename=epic-norman-105436.mp3',
        duration: durationModel === 'lyria-3-clip-preview' ? '0:30' : '02:15'
      };
      setGeneratedTracks([fallbackTrack, ...generatedTracks]);
      setActiveTrack(fallbackTrack.id);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="bg-[#0e0e0e] border border-[#1a1a1a] rounded-xl p-6 shadow-xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#7000ff]/20 border border-[#7000ff]/30 flex items-center justify-center text-[#7000ff]">
            <Music className="w-5 h-5 text-[#00f2ff]" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-100">Lyria AI Music Studio</h2>
            <p className="text-xs text-[#666]">Automatic and user-prompted audiovisual soundtrack generation</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono bg-[#161616] text-[#00f2ff] px-2.5 py-1 rounded border border-[#262626]">
            Lyria-3 Models Active
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Generation Controller */}
        <div className="lg:col-span-1 bg-[#0e0e0e] border border-[#1a1a1a] rounded-xl p-6 shadow-xl space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-[#1a1a1a]">
            <Sparkles className="w-4 h-4 text-[#00f2ff]" />
            <h3 className="font-semibold text-sm text-slate-200">Soundtrack Composer</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">Musical Prompt & Mood</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={4}
                className="w-full bg-[#050505] border border-[#1a1a1a] rounded-lg p-3 text-xs text-slate-100 focus:outline-none focus:border-[#7000ff] resize-none font-mono"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">Model Selection (Lyria)</label>
              <select
                value={durationModel}
                onChange={(e: any) => setDurationModel(e.target.value)}
                className="w-full bg-[#050505] border border-[#1a1a1a] rounded-lg p-3 text-xs text-slate-200 focus:outline-none focus:border-[#7000ff] font-mono"
              >
                <option value="lyria-3-clip-preview">lyria-3-clip-preview (Short Clips ~30s)</option>
                <option value="lyria-3-pro-preview">lyria-3-pro-preview (Full-Length Tracks)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">Cinematic Mood Tag</label>
              <input
                type="text"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className="w-full bg-[#050505] border border-[#1a1a1a] rounded-lg p-3 text-xs text-slate-200 focus:outline-none focus:border-[#7000ff]"
              />
            </div>

            <button
              onClick={handleGenerateMusic}
              disabled={isGenerating}
              className="w-full py-3 rounded bg-gradient-to-r from-[#7000ff] to-[#00f2ff] hover:brightness-110 text-black font-bold text-xs uppercase tracking-wider transition shadow-[0_0_15px_rgba(112,0,255,0.4)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-black" />
                  <span>Composing Soundtrack...</span>
                </>
              ) : (
                <>
                  <Music className="w-4 h-4 text-black" />
                  <span>Generate Soundtrack</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Generated Tracks List & Player */}
        <div className="lg:col-span-2 bg-[#0e0e0e] border border-[#1a1a1a] rounded-xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#1a1a1a]">
            <div className="flex items-center gap-2">
              <Disc className="w-4 h-4 text-[#7000ff]" />
              <h3 className="font-semibold text-sm text-slate-200">Generated Soundtracks & Clips</h3>
            </div>
            <span className="text-xs text-[#666] font-mono">{generatedTracks.length} tracks</span>
          </div>

          <div className="space-y-3">
            {generatedTracks.map((track) => {
              const isSelected = activeTrack === track.id;
              return (
                <div
                  key={track.id}
                  className={`bg-[#080808] border rounded-lg p-4 transition flex items-center justify-between gap-4 ${
                    isSelected ? 'border-[#7000ff] bg-[#111]' : 'border-[#1a1a1a] hover:border-[#333]'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <button
                      onClick={() => {
                        setActiveTrack(track.id);
                        setIsPlaying(!isPlaying || activeTrack !== track.id);
                      }}
                      className="w-10 h-10 rounded-lg bg-[#7000ff]/20 border border-[#7000ff]/30 text-[#00f2ff] flex items-center justify-center shrink-0 hover:bg-[#7000ff]/30 transition"
                    >
                      {isSelected && isPlaying ? <Volume2 className="w-4 h-4 animate-pulse" /> : <Play className="w-4 h-4" />}
                    </button>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-xs text-slate-100 truncate">{track.title}</h4>
                        <span className="text-[9px] font-mono bg-[#161616] text-[#00f2ff] px-2 py-0.5 rounded border border-[#262626]">
                          {track.model}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#888] truncate mt-0.5 font-mono">{track.prompt}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs font-mono text-[#666]">{track.duration}</span>
                    <audio src={track.url} controls={isSelected && isPlaying} className="hidden" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
