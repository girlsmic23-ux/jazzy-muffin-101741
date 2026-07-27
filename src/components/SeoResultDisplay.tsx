import React, { useState } from 'react';
import {
  Copy,
  Check,
  Sparkles,
  FileText,
  Tag,
  Hash,
  Image as ImageIcon,
  BarChart3,
  Bookmark,
  BookmarkCheck,
  Share2,
  List,
  Volume2,
  Clock,
  Target,
  Download,
  Zap,
} from 'lucide-react';
import { SeoGenerationResult, TitleOption } from '../types';

interface SeoResultDisplayProps {
  result: SeoGenerationResult;
  onSave: () => void;
  isSaved: boolean;
  onToast: (type: 'success' | 'error' | 'info', text: string) => void;
}

export const SeoResultDisplay: React.FC<SeoResultDisplayProps> = ({
  result,
  onSave,
  isSaved,
  onToast,
}) => {
  const [activeTab, setActiveTab] = useState<
    'titles' | 'description' | 'tags' | 'hashtags' | 'thumbnails' | 'audit' | 'hooks'
  >('titles');

  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, keyName: string, toastMessage: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(keyName);
    onToast('success', toastMessage);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === keyName ? null : prev));
    }, 2000);
  };

  const copyAllSeoData = () => {
    const fullText = `
=== ${result.topic.toUpperCase()} - VIDEO SEO METADATA ===

[OPTIMIZED TITLES]
${result.titles.map((t, idx) => `${idx + 1}. ${t.title} (${t.type} - CTR Score: ${t.score}/100)`).join('\n')}

[DESCRIPTION]
${result.description.fullFormattedText}

[TAGS & KEYWORDS]
${result.tags.commaSeparatedList}

[HASHTAGS]
${result.hashtags.join(' ')}

[SPOKEN RETENTION HOOKS]
${result.viralHooks.map((h, i) => `Hook #${i + 1}: "${h}"`).join('\n')}

[SEO ANALYSIS]
SEO Score: ${result.seoAnalysis.seoScore}/100
Search Intent: ${result.seoAnalysis.searchIntent}
Best Posting Tip: ${result.seoAnalysis.bestPostingTimeTip}
`.trim();

    copyToClipboard(fullText, 'all_seo', 'Copied complete SEO suite to clipboard!');
  };

  const exportAsTxt = () => {
    const content = `
TITLE:
${result.titles[0]?.title || result.topic}

DESCRIPTION:
${result.description.fullFormattedText}

TAGS:
${result.tags.commaSeparatedList}

HASHTAGS:
${result.hashtags.join(' ')}
`.trim();

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${result.topic.slice(0, 30).replace(/[^a-zA-Z0-9]/g, '_')}_SEO.txt`;
    a.click();
    URL.revokeObjectURL(url);
    onToast('info', 'Exported SEO metadata as .txt file');
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-8 space-y-6 animate-fade-in">
      {/* Top Banner & Quick Actions */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 lg:p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-indigo-600/10 text-indigo-400 border border-indigo-500/30">
              {result.platform}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-zinc-900 text-zinc-300 border border-zinc-800">
              {result.tone.replace('_', ' ')}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              SEO Score: {result.seoAnalysis.seoScore}/100
            </span>
          </div>
          <h2 className="text-xl font-bold text-zinc-100 line-clamp-1">{result.topic}</h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onSave}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              isSaved
                ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700/60'
                : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border-zinc-800'
            }`}
          >
            {isSaved ? <BookmarkCheck className="w-4 h-4 text-emerald-400" /> : <Bookmark className="w-4 h-4" />}
            <span>{isSaved ? 'Saved' : 'Save Result'}</span>
          </button>

          <button
            onClick={copyAllSeoData}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-md shadow-indigo-500/20 transition-all cursor-pointer"
          >
            {copiedKey === 'all_seo' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>Copy All</span>
          </button>

          <button
            onClick={exportAsTxt}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition-all cursor-pointer"
            title="Download TXT file"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-1 overflow-x-auto p-1.5 bg-zinc-950 border border-zinc-800 rounded-2xl scrollbar-none">
        {[
          { id: 'titles', label: 'Titles', icon: List, count: result.titles.length },
          { id: 'description', label: 'Description', icon: FileText },
          { id: 'tags', label: 'Tags & Keywords', icon: Tag, count: result.tags.primary.length + result.tags.secondary.length },
          { id: 'hashtags', label: 'Hashtags', icon: Hash, count: result.hashtags.length },
          { id: 'thumbnails', label: 'Thumbnail Ideas', icon: ImageIcon, count: result.thumbnailIdeas.length },
          { id: 'audit', label: 'SEO Audit', icon: BarChart3 },
          { id: 'hooks', label: 'Spoken Hooks', icon: Volume2, count: result.viralHooks.length },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/20'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                    isActive ? 'bg-white/20 text-white' : 'bg-zinc-900 text-zinc-400'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Titles */}
      {activeTab === 'titles' && (
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-zinc-100 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" /> High-CTR Video Title Options
              </h3>
              <p className="text-xs text-zinc-400">
                Ranked and optimized for algorithmic recommendation and maximum click-through rate.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {result.titles.map((titleOpt, index) => (
              <div
                key={index}
                className="group relative p-4 bg-zinc-900 hover:bg-zinc-900/80 border border-zinc-800 hover:border-indigo-500/40 rounded-xl transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-indigo-400">#{index + 1}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold uppercase bg-indigo-600/10 text-indigo-300 border border-indigo-500/20">
                        {titleOpt.type}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          titleOpt.characterCount > 70
                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        }`}
                      >
                        {titleOpt.characterCount} chars {titleOpt.characterCount > 70 && '(YouTube clips best < 70)'}
                      </span>
                    </div>

                    <h4 className="text-base font-semibold text-zinc-100 group-hover:text-indigo-200 transition-colors">
                      {titleOpt.title}
                    </h4>

                    <p className="text-xs text-zinc-400 italic leading-relaxed">
                      💡 {titleOpt.explanation}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right">
                      <div className="text-xs text-zinc-400">CTR Rating</div>
                      <div className="text-base font-black text-emerald-400">{titleOpt.score}/100</div>
                    </div>

                    <button
                      onClick={() =>
                        copyToClipboard(titleOpt.title, `title_${index}`, 'Copied title to clipboard!')
                      }
                      className="p-2 rounded-lg bg-zinc-800 hover:bg-indigo-600 text-zinc-300 hover:text-white transition-all cursor-pointer"
                      title="Copy Title"
                    >
                      {copiedKey === `title_${index}` ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Description */}
      {activeTab === 'description' && (
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-zinc-100 flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-400" /> Search-Optimized Description
              </h3>
              <p className="text-xs text-zinc-400">
                Includes keyword hook, video summary, chapter timestamps, call-to-action, and hashtags.
              </p>
            </div>
            <button
              onClick={() =>
                copyToClipboard(
                  result.description.fullFormattedText,
                  'desc_full',
                  'Copied full description text!'
                )
              }
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white cursor-pointer transition-colors"
            >
              {copiedKey === 'desc_full' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>Copy Description</span>
            </button>
          </div>

          <div className="bg-zinc-900 p-4 lg:p-5 rounded-xl border border-zinc-800 space-y-4 font-mono text-xs text-zinc-300 leading-relaxed overflow-x-auto whitespace-pre-wrap">
            {result.description.fullFormattedText}
          </div>

          {/* Breakdown Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl space-y-2">
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Opening Hook</span>
              <p className="text-xs text-zinc-300">{result.description.hook}</p>
            </div>
            <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl space-y-2">
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Call to Action</span>
              <p className="text-xs text-zinc-300">{result.description.callToAction}</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Tags & Keywords */}
      {activeTab === 'tags' && (
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-zinc-100 flex items-center gap-2">
                <Tag className="w-4 h-4 text-indigo-400" /> Video Tags & Keywords
              </h3>
              <p className="text-xs text-zinc-400">
                Comma-separated tags optimized for search discoverability.
              </p>
            </div>
            <button
              onClick={() =>
                copyToClipboard(
                  result.tags.commaSeparatedList,
                  'tags_comma',
                  'Copied all tags (comma separated)!'
                )
              }
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white cursor-pointer transition-colors"
            >
              {copiedKey === 'tags_comma' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>Copy All Tags</span>
            </button>
          </div>

          {/* YouTube Tag Limit Meter */}
          <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl space-y-2">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-zinc-300">YouTube Tag Character Limit</span>
              <span
                className={
                  result.tags.totalCharacterCount > 500 ? 'text-rose-400 font-bold' : 'text-emerald-400 font-bold'
                }
              >
                {result.tags.totalCharacterCount} / 500 characters
              </span>
            </div>
            <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all ${
                  result.tags.totalCharacterCount > 500 ? 'bg-rose-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${Math.min(100, (result.tags.totalCharacterCount / 500) * 100)}%` }}
              />
            </div>
          </div>

          {/* Comma-Separated Box for YouTube Studio */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
              Paste directly into YouTube Studio Tags box:
            </label>
            <div className="p-3.5 bg-zinc-900 rounded-xl border border-zinc-800 text-xs text-zinc-300 font-mono select-all break-words">
              {result.tags.commaSeparatedList}
            </div>
          </div>

          {/* Tag Categorization */}
          <div className="space-y-4 pt-2">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-2">
                Primary Target Keywords
              </h4>
              <div className="flex flex-wrap gap-2">
                {result.tags.primary.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 bg-indigo-600/10 text-indigo-300 border border-indigo-500/30 rounded-lg text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                Secondary Broad Tags
              </h4>
              <div className="flex flex-wrap gap-2">
                {result.tags.secondary.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 bg-zinc-900 text-zinc-300 border border-zinc-800 rounded-lg text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-violet-400 mb-2">
                Long-Tail Search Queries
              </h4>
              <div className="flex flex-wrap gap-2">
                {result.tags.longtail.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 bg-violet-500/10 text-violet-300 border border-violet-500/30 rounded-lg text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Hashtags */}
      {activeTab === 'hashtags' && (
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-zinc-100 flex items-center gap-2">
                <Hash className="w-4 h-4 text-indigo-400" /> Trending Hashtags
              </h3>
              <p className="text-xs text-zinc-400">
                Boost reach on Shorts, TikTok, Reels, and YouTube descriptions.
              </p>
            </div>
            <button
              onClick={() =>
                copyToClipboard(
                  result.hashtags.join(' '),
                  'hashtags_all',
                  'Copied all hashtags!'
                )
              }
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white cursor-pointer transition-colors"
            >
              {copiedKey === 'hashtags_all' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>Copy All Hashtags</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {result.hashtags.map((tag, i) => (
              <div
                key={i}
                onClick={() => copyToClipboard(tag, `hashtag_${i}`, `Copied ${tag}`)}
                className="group flex items-center justify-between p-3 bg-zinc-900 border border-zinc-800 hover:border-indigo-500/50 rounded-xl cursor-pointer transition-all"
              >
                <span className="text-xs font-semibold text-zinc-200 group-hover:text-indigo-300">
                  {tag}
                </span>
                <Copy className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-100" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: Thumbnail Ideas */}
      {activeTab === 'thumbnails' && (
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 space-y-5">
          <div>
            <h3 className="text-base font-bold text-zinc-100 flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-indigo-400" /> AI Thumbnail Concepts
            </h3>
            <p className="text-xs text-zinc-400">
              High-CTR visual ideas and ready-to-use AI image generation prompts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {result.thumbnailIdeas.map((thumb, i) => (
              <div
                key={i}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-3.5 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
                    Concept #{i + 1}
                  </span>
                  <h4 className="text-sm font-bold text-zinc-100">{thumb.concept}</h4>

                  <div className="p-2.5 bg-zinc-950 rounded-lg border border-zinc-800 space-y-1">
                    <span className="text-[10px] font-semibold uppercase text-zinc-400">Text Overlay:</span>
                    <p className="text-xs font-black text-amber-300 uppercase">{thumb.textOverlay}</p>
                  </div>

                  <div>
                    <span className="text-[11px] font-medium text-zinc-400">Visual Composition:</span>
                    <p className="text-xs text-zinc-300 mt-0.5">{thumb.visualElements}</p>
                  </div>

                  <div>
                    <span className="text-[11px] font-medium text-zinc-400">Recommended Colors:</span>
                    <div className="flex gap-1.5 mt-1">
                      {thumb.colorPalette.map((color, cIdx) => (
                        <div
                          key={cIdx}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-950 border border-zinc-800 text-zinc-300"
                        >
                          {color}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-zinc-800 space-y-2">
                  <span className="text-[10px] font-bold uppercase text-indigo-400">Midjourney / AI Prompt:</span>
                  <div className="p-2.5 bg-zinc-950 rounded-lg border border-zinc-800 text-[11px] text-zinc-300 font-mono line-clamp-3 select-all">
                    {thumb.aiImagePrompt}
                  </div>
                  <button
                    onClick={() =>
                      copyToClipboard(
                        thumb.aiImagePrompt,
                        `thumb_prompt_${i}`,
                        'Copied AI thumbnail prompt!'
                      )
                    }
                    className="w-full py-1.5 rounded-lg bg-zinc-800 hover:bg-indigo-600 text-xs font-semibold text-zinc-200 hover:text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {copiedKey === `thumb_prompt_${i}` ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>Copy AI Prompt</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 6: SEO Audit */}
      {activeTab === 'audit' && (
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 space-y-6">
          <div>
            <h3 className="text-base font-bold text-zinc-100 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-indigo-400" /> Algorithmic SEO Audit
            </h3>
            <p className="text-xs text-zinc-400">
              Technical scores and optimization recommendations for {result.platform}.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 bg-zinc-900 rounded-2xl border border-zinc-800 text-center space-y-1">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">SEO Score</span>
              <div className="text-3xl font-black text-emerald-400">{result.seoAnalysis.seoScore}/100</div>
              <span className="text-[11px] text-zinc-500">Search Discovery Readiness</span>
            </div>

            <div className="p-5 bg-zinc-900 rounded-2xl border border-zinc-800 text-center space-y-1">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Readability</span>
              <div className="text-3xl font-black text-indigo-400">{result.seoAnalysis.readabilityScore}/100</div>
              <span className="text-[11px] text-zinc-500">Human Engagement Meter</span>
            </div>

            <div className="p-5 bg-zinc-900 rounded-2xl border border-zinc-800 text-center space-y-1">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Search Intent</span>
              <div className="text-sm font-bold text-amber-300 capitalize pt-2">{result.seoAnalysis.searchIntent}</div>
              <span className="text-[11px] text-zinc-500">User Search Match</span>
            </div>
          </div>

          <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-400 uppercase">
              <Clock className="w-4 h-4" /> Optimal Posting Schedule Tip
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">{result.seoAnalysis.bestPostingTimeTip}</p>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
              <Target className="w-4 h-4 text-indigo-400" /> Strategic Optimization Checklist
            </h4>
            <div className="space-y-2">
              {result.seoAnalysis.keyRecommendations.map((rec, i) => (
                <div key={i} className="flex items-start gap-2.5 p-3 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-zinc-300">
                  <Zap className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{rec}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 7: Viral Hooks */}
      {activeTab === 'hooks' && (
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 space-y-5">
          <div>
            <h3 className="text-base font-bold text-zinc-100 flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-indigo-400" /> Spoken Retention Hooks (0–5 Seconds)
            </h3>
            <p className="text-xs text-zinc-400">
              Read these word-for-word at the beginning of your video to drop scroll-away rate and double audience retention.
            </p>
          </div>

          <div className="space-y-3">
            {result.viralHooks.map((hook, i) => (
              <div
                key={i}
                className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <span className="text-xs font-bold text-indigo-400 uppercase">Hook Option #{i + 1}</span>
                  <p className="text-sm font-semibold text-zinc-100 italic">"{hook}"</p>
                </div>

                <button
                  onClick={() => copyToClipboard(hook, `hook_${i}`, 'Copied retention hook!')}
                  className="p-2 rounded-lg bg-zinc-800 hover:bg-indigo-600 text-zinc-300 hover:text-white transition-all shrink-0 cursor-pointer"
                  title="Copy Hook"
                >
                  {copiedKey === `hook_${i}` ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
