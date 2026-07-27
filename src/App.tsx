import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { SeoForm } from './components/SeoForm';
import { SeoResultDisplay } from './components/SeoResultDisplay';
import { PresetModal } from './components/PresetModal';
import { SavedHistoryModal } from './components/SavedHistoryModal';
import { ToastContainer, ToastMessage } from './components/Toast';
import { GenerateSeoRequest, SeoGenerationResult } from './types';
import { PresetSample } from './data/presets';
import { Sparkles, Video, ArrowDown, Zap, ShieldCheck } from 'lucide-react';

const STORAGE_KEY = 'ai_video_seo_history_v1';

export default function App() {
  const [form, setForm] = useState<GenerateSeoRequest>({
    topic: '',
    details: '',
    platform: 'youtube',
    tone: 'viral',
    targetAudience: '',
    language: 'English',
    includeTimestamps: true,
  });

  const [result, setResult] = useState<SeoGenerationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Modals & Notifications
  const [isPresetModalOpen, setIsPresetModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // LocalStorage Saved History
  const [savedResults, setSavedResults] = useState<SeoGenerationResult[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedResults));
    } catch (e) {
      console.error('Failed to save history to localStorage', e);
    }
  }, [savedResults]);

  const addToast = (type: 'success' | 'error' | 'info', text: string) => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, type, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleFormChange = (updates: Partial<GenerateSeoRequest>) => {
    setForm((prev) => ({ ...prev, ...updates }));
  };

  const handleClearForm = () => {
    setForm({
      topic: '',
      details: '',
      platform: 'youtube',
      tone: 'viral',
      targetAudience: '',
      language: 'English',
      includeTimestamps: true,
    });
    setResult(null);
    addToast('info', 'Form cleared');
  };

  const handleSelectPreset = (preset: PresetSample) => {
    setForm({
      topic: preset.topic,
      details: preset.details,
      platform: preset.platform,
      tone: preset.tone,
      targetAudience: preset.targetAudience,
      language: 'English',
      includeTimestamps: true,
    });
    addToast('success', `Loaded "${preset.label}" preset!`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.topic.trim()) {
      addToast('error', 'Please enter a video topic.');
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/generate-seo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to generate video SEO');
      }

      const generatedResult: SeoGenerationResult = {
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        ...data.data,
      };

      setResult(generatedResult);
      addToast('success', 'Video SEO metadata generated successfully!');

      // Auto scroll to results
      setTimeout(() => {
        window.scrollTo({ top: 400, behavior: 'smooth' });
      }, 100);
    } catch (err: any) {
      console.error(err);
      addToast('error', err.message || 'An error occurred during generation.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveResult = () => {
    if (!result) return;
    const exists = savedResults.some((item) => item.id === result.id || item.topic === result.topic);
    if (exists) {
      addToast('info', 'This SEO generation is already saved in history.');
      return;
    }

    setSavedResults((prev) => [result, ...prev]);
    addToast('success', 'Saved SEO package to local history!');
  };

  const handleDeleteResult = (id: string) => {
    setSavedResults((prev) => prev.filter((item) => item.id !== id));
    addToast('info', 'Removed item from saved history.');
  };

  const handleClearAllHistory = () => {
    setSavedResults([]);
    addToast('info', 'Cleared all saved history.');
  };

  const isCurrentSaved = result
    ? savedResults.some((item) => item.id === result.id || item.topic === result.topic)
    : false;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white antialiased">
      {/* Top Application Bar */}
      <Header
        onOpenHistory={() => setIsHistoryModalOpen(true)}
        savedCount={savedResults.length}
        onSelectPreset={() => setIsPresetModalOpen(true)}
        onNewGeneration={handleClearForm}
        hasResult={!!result}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-8 py-8 md:py-12 space-y-10">
        {/* Hero Headline Section */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-600/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span>AI-Powered YouTube & Social Media Growth Suite</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-zinc-100 tracking-tight leading-tight">
            Generate High-Ranking <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-300 bg-clip-text text-transparent">
              Video SEO Metadata Instantly
            </span>
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Get 100/100 algorithm-ready titles, search descriptions, 500-char tags, viral hooks, and AI thumbnail concepts tailored for your video.
          </p>
        </div>

        {/* Input Form Box */}
        <SeoForm
          form={form}
          onChange={handleFormChange}
          onSubmit={handleSubmit}
          isLoading={isLoading}
          onOpenPresets={() => setIsPresetModalOpen(true)}
          onClear={handleClearForm}
        />

        {/* Generated Output Display */}
        {result && (
          <div className="pt-6 border-t border-zinc-800">
            <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-400 mb-4">
              <ArrowDown className="w-4 h-4 animate-bounce" /> Optimization Output Ready
            </div>
            <SeoResultDisplay
              result={result}
              onSave={handleSaveResult}
              isSaved={isCurrentSaved}
              onToast={addToast}
            />
          </div>
        )}

        {/* Feature Pillars (When no result yet) */}
        {!result && !isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-zinc-800 max-w-5xl mx-auto">
            <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-2">
              <div className="p-2.5 bg-indigo-600/10 text-indigo-400 rounded-xl w-fit">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-zinc-100">5 High-CTR Title Styles</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Generates High CTR, Keyword Heavy, Curiosity Hooks, and Short & Punchy title formats with CTR probability scores.
              </p>
            </div>

            <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-2">
              <div className="p-2.5 bg-violet-600/10 text-violet-400 rounded-xl w-fit">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-zinc-100">Copy-Paste YouTube Tags</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Provides primary, secondary, and longtail keywords neatly formatted into a single comma-separated block under 500 chars.
              </p>
            </div>

            <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-2">
              <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-xl w-fit">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-zinc-100">Spoken Hooks & Thumbnail AI Prompts</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Hook viewers in the first 5 seconds and generate Midjourney prompts for eye-catching high click-through thumbnails.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-6 text-center text-xs text-zinc-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>AI Video SEO Generator • Powered by Gemini 3.6 Flash</p>
          <div className="flex items-center gap-4 text-zinc-400">
            <span>YouTube</span>
            <span>TikTok</span>
            <span>Shorts</span>
            <span>Instagram Reels</span>
          </div>
        </div>
      </footer>

      {/* Modals & Toast Containers */}
      <PresetModal
        isOpen={isPresetModalOpen}
        onClose={() => setIsPresetModalOpen(false)}
        onSelectPreset={handleSelectPreset}
      />

      <SavedHistoryModal
        isOpen={isHistoryModalOpen}
        onClose={() => setIsHistoryModalOpen(false)}
        savedResults={savedResults}
        onSelectResult={(selected) => setResult(selected)}
        onDeleteResult={handleDeleteResult}
        onClearAll={handleClearAllHistory}
      />

      <ToastContainer toasts={toasts} onDismiss={handleDismissToast} />
    </div>
  );
}
