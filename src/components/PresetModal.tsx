import React from 'react';
import { X, Smartphone, Code, Dumbbell, TrendingUp, Utensils, Zap } from 'lucide-react';
import { PRESET_SAMPLES, PresetSample } from '../data/presets';

interface PresetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPreset: (preset: PresetSample) => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Smartphone,
  Code,
  Dumbbell,
  TrendingUp,
  Utensils,
};

export const PresetModal: React.FC<PresetModalProps> = ({ isOpen, onClose, onSelectPreset }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl p-6 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-600/10 rounded-xl text-indigo-400 border border-indigo-500/20">
              <Zap className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-zinc-100">Select Preset Inspiration</h3>
              <p className="text-xs text-zinc-400">Choose a pre-filled video topic to test instant SEO generation</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Preset Items Grid */}
        <div className="grid grid-cols-1 gap-3 my-5 max-h-[60vh] overflow-y-auto pr-1">
          {PRESET_SAMPLES.map((preset) => {
            const Icon = ICON_MAP[preset.iconName] || Zap;
            return (
              <div
                key={preset.id}
                onClick={() => {
                  onSelectPreset(preset);
                  onClose();
                }}
                className="group p-4 bg-zinc-900 hover:bg-indigo-950/40 border border-zinc-800 hover:border-indigo-500/50 rounded-xl cursor-pointer transition-all duration-200 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-lg bg-zinc-800 text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-semibold text-zinc-100 group-hover:text-indigo-200 transition-colors">
                          {preset.topic}
                        </h4>
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold uppercase bg-zinc-800 text-zinc-300 border border-zinc-700">
                          {preset.platform}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 line-clamp-2 mt-1 leading-relaxed">
                        {preset.details}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-zinc-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer border border-zinc-800"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
