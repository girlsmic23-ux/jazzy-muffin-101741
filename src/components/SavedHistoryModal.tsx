import React, { useState } from 'react';
import { X, History, Trash2, Search, ArrowRight, Video, Sparkles, Download } from 'lucide-react';
import { SeoGenerationResult } from '../types';

interface SavedHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedResults: SeoGenerationResult[];
  onSelectResult: (result: SeoGenerationResult) => void;
  onDeleteResult: (id: string) => void;
  onClearAll: () => void;
}

export const SavedHistoryModal: React.FC<SavedHistoryModalProps> = ({
  isOpen,
  onClose,
  savedResults,
  onSelectResult,
  onDeleteResult,
  onClearAll,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const filtered = savedResults.filter(
    (item) =>
      item.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.platform.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl p-6 flex flex-col max-h-[80vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-600/10 rounded-xl text-indigo-400 border border-indigo-500/20">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-zinc-100">Saved Video SEO Generations</h3>
              <p className="text-xs text-zinc-400">{savedResults.length} saved project metadata packages</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        {savedResults.length > 0 && (
          <div className="mt-4 relative">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search saved topics or platforms..."
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-xs text-zinc-100 placeholder-zinc-500 outline-none focus:border-indigo-500"
            />
          </div>
        )}

        {/* List Items */}
        <div className="flex-1 overflow-y-auto my-4 space-y-3 pr-1">
          {savedResults.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <Video className="w-10 h-10 text-zinc-600 mx-auto" />
              <p className="text-sm font-semibold text-zinc-400">No saved SEO generations yet.</p>
              <p className="text-xs text-zinc-500 max-w-xs mx-auto">
                Generate SEO for a video and click "Save Result" to archive it here for future access.
              </p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-zinc-400">
              No matching SEO packages found for "{searchTerm}"
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id || item.topic}
                className="group p-4 bg-zinc-900 border border-zinc-800 hover:border-indigo-500/50 rounded-xl flex items-center justify-between gap-4 transition-all"
              >
                <div
                  onClick={() => {
                    onSelectResult(item);
                    onClose();
                  }}
                  className="flex-1 cursor-pointer space-y-1"
                >
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-indigo-600/10 text-indigo-300 border border-indigo-500/20">
                      {item.platform}
                    </span>
                    <span className="text-[10px] text-zinc-400">
                      {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'Saved'}
                    </span>
                    <span className="text-[10px] text-emerald-400 font-bold ml-auto">
                      SEO: {item.seoAnalysis?.seoScore || 90}/100
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-zinc-100 group-hover:text-indigo-300 transition-colors line-clamp-1">
                    {item.topic}
                  </h4>
                  <p className="text-xs text-zinc-400 line-clamp-1">
                    Top Title: {item.titles[0]?.title}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      onSelectResult(item);
                      onClose();
                    }}
                    className="p-2 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                    title="Load Result"
                  >
                    <span>View</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => item.id && onDeleteResult(item.id)}
                    className="p-2 rounded-lg bg-zinc-950 hover:bg-rose-950 hover:text-rose-400 text-zinc-400 transition-colors cursor-pointer border border-zinc-800"
                    title="Delete Saved Package"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-zinc-800 flex items-center justify-between">
          {savedResults.length > 0 ? (
            <button
              onClick={onClearAll}
              className="text-xs text-rose-400 hover:text-rose-300 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear All History
            </button>
          ) : (
            <div />
          )}

          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer border border-zinc-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
