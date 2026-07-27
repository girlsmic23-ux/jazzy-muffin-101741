import React from 'react';
import { Sparkles, Youtube, Video, Radio, Globe2, Layers, AlignLeft, Users, RefreshCw, Wand2 } from 'lucide-react';
import { Platform, Tone, GenerateSeoRequest } from '../types';

interface SeoFormProps {
  form: GenerateSeoRequest;
  onChange: (updates: Partial<GenerateSeoRequest>) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
  onOpenPresets: () => void;
  onClear: () => void;
}

const PLATFORMS: { id: Platform; name: string; icon: React.ElementType; color: string }[] = [
  { id: 'youtube', name: 'YouTube', icon: Youtube, color: 'hover:text-red-400 border-red-500/30' },
  { id: 'shorts', name: 'Shorts', icon: Video, color: 'hover:text-red-400 border-rose-500/30' },
  { id: 'tiktok', name: 'TikTok', icon: Radio, color: 'hover:text-cyan-400 border-cyan-500/30' },
  { id: 'reels', name: 'IG Reels', icon: Layers, color: 'hover:text-pink-400 border-pink-500/30' },
  { id: 'linkedin', name: 'LinkedIn', icon: Globe2, color: 'hover:text-sky-400 border-sky-500/30' },
  { id: 'x', name: 'X / Twitter', icon: AlignLeft, color: 'hover:text-slate-200 border-slate-500/30' },
];

const TONES: { id: Tone; label: string; emoji: string }[] = [
  { id: 'viral', label: 'Viral & Hooky', emoji: '🔥' },
  { id: 'educational', label: 'Educational & Clear', emoji: '🎓' },
  { id: 'high_energy', label: 'High Energy & Hype', emoji: '⚡' },
  { id: 'professional', label: 'Professional & Authoritative', emoji: '💼' },
  { id: 'storytelling', label: 'Storytelling & Emotional', emoji: '📖' },
  { id: 'clickbait', label: 'Urgent Curiosity', emoji: '🚨' },
];

const LANGUAGES = [
  'English',
  'Spanish',
  'French',
  'German',
  'Portuguese',
  'Hindi',
  'Japanese',
  'Korean',
  'Arabic',
  'Italian',
];

export const SeoForm: React.FC<SeoFormProps> = ({
  form,
  onChange,
  onSubmit,
  isLoading,
  onOpenPresets,
  onClear,
}) => {
  return (
    <form onSubmit={onSubmit} className="w-full max-w-4xl mx-auto space-y-6">
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 lg:p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden">
        {/* Subtle decorative background gradient */}
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Top Controls Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-800/80 mb-6">
          <div className="flex items-center gap-2">
            <Wand2 className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base font-bold text-white">Video Details & Configuration</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenPresets}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Use Sample Presets</span>
            </button>
            {(form.topic || form.details) && (
              <button
                type="button"
                onClick={onClear}
                className="text-xs text-slate-400 hover:text-slate-200 px-2 py-1 rounded transition-colors"
              >
                Clear Input
              </button>
            )}
          </div>
        </div>

        {/* Input: Topic */}
        <div className="space-y-2 mb-5">
          <label htmlFor="topic" className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Video Topic / Main Focus <span className="text-rose-400">*</span>
          </label>
          <input
            id="topic"
            type="text"
            required
            value={form.topic}
            onChange={(e) => onChange({ topic: e.target.value })}
            placeholder="e.g. iPhone 16 Pro Max Camera Review after 30 Days"
            className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all"
          />
        </div>

        {/* Input: Details */}
        <div className="space-y-2 mb-6">
          <label htmlFor="details" className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Video Details / Key Highlights / Outline
          </label>
          <textarea
            id="details"
            rows={4}
            value={form.details}
            onChange={(e) => onChange({ details: e.target.value })}
            placeholder="Describe what happens in your video, key takeaways, products mentioned, or main timestamps..."
            className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 rounded-xl p-4 text-sm text-white placeholder-slate-500 outline-none transition-all resize-y min-h-[110px]"
          />
        </div>

        {/* Target Platform Selection */}
        <div className="space-y-2 mb-6">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Target Platform
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
            {PLATFORMS.map((p) => {
              const Icon = p.icon;
              const isSelected = form.platform === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onChange({ platform: p.id })}
                  className={`flex items-center justify-center gap-2 p-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/30'
                      : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{p.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desired Tone Selection */}
        <div className="space-y-2 mb-6">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Desired Brand Tone
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {TONES.map((t) => {
              const isSelected = form.tone === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onChange({ tone: t.id })}
                  className={`flex items-center gap-2 p-2.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-950/80 text-indigo-200 border-indigo-500/80 shadow-sm'
                      : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-300'
                  }`}
                >
                  <span className="text-base">{t.emoji}</span>
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Secondary Filters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {/* Target Audience */}
          <div>
            <label htmlFor="audience" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              <span className="flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-indigo-400" /> Target Audience
              </span>
            </label>
            <input
              id="audience"
              type="text"
              value={form.targetAudience || ''}
              onChange={(e) => onChange({ targetAudience: e.target.value })}
              placeholder="e.g. Beginners, Tech lovers, Students"
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 outline-none"
            />
          </div>

          {/* Output Language */}
          <div>
            <label htmlFor="language" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              <span className="flex items-center gap-1">
                <Globe2 className="w-3.5 h-3.5 text-indigo-400" /> Language
              </span>
            </label>
            <select
              id="language"
              value={form.language || 'English'}
              onChange={(e) => onChange({ language: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-lg px-3 py-2 text-xs text-white outline-none cursor-pointer"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>

          {/* Timestamps Option */}
          <div className="flex items-center justify-between sm:justify-start sm:gap-3 p-2 bg-slate-950/60 border border-slate-800 rounded-lg self-end h-[38px]">
            <span className="text-xs text-slate-300 font-medium">Include Timestamps</span>
            <input
              type="checkbox"
              checked={form.includeTimestamps !== false}
              onChange={(e) => onChange({ includeTimestamps: e.target.checked })}
              className="w-4 h-4 accent-indigo-600 rounded cursor-pointer"
            />
          </div>
        </div>

        {/* Generate CTA Button */}
        <button
          type="submit"
          disabled={isLoading || !form.topic.trim()}
          className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm tracking-wide shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer group"
        >
          {isLoading ? (
            <>
              <RefreshCw className="w-5 h-5 animate-spin" />
              <span>Analyzing Video & Generating High-Rank SEO...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-amber-300 group-hover:scale-110 transition-transform" />
              <span>Generate Full Video SEO Optimization</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};
