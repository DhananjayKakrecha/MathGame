import React from 'react';
import { X, Settings as SettingsIcon, Volume2, VolumeX, Eye, ShieldAlert, Sparkles, Check } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GAME_CONFIG } from '../../config/gameConfig';

export default function SettingsModal() {
  const {
    state,
    closeSettings,
    setDifficulty,
    toggleSound,
    setReducedMotion,
  } = useGame();
  const { difficulty, isSoundMuted, reducedMotion } = state;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-pop-scale select-none">
      <div className="w-full max-w-lg glass-panel rounded-3xl p-5 sm:p-7 border border-slate-700/80 shadow-2xl relative">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-slate-700/80 pb-4 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <SettingsIcon size={22} />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-sports font-black uppercase text-white tracking-wide">
                GAME SETTINGS
              </h2>
              <p className="text-xs text-slate-400">
                Customize difficulty, sound effects, and animations.
              </p>
            </div>
          </div>

          <button
            onClick={closeSettings}
            className="p-2 rounded-xl glass-card-sm text-slate-400 hover:text-white hover:border-slate-500 transition"
            title="Close Settings"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Setting Groups */}
        <div className="space-y-5">
          {/* Difficulty Mode Selector */}
          <div>
            <label className="block text-xs font-sports font-bold tracking-wider text-slate-300 uppercase mb-2">
              DIFFICULTY LEVEL
            </label>
            <div className="grid grid-cols-3 gap-2">
              {Object.keys(GAME_CONFIG.difficulties).map((key) => {
                const diff = GAME_CONFIG.difficulties[key];
                const isSelected = difficulty === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setDifficulty(key)}
                    className={`p-3 rounded-2xl border text-center transition-all ${
                      isSelected
                        ? 'bg-amber-500/20 border-amber-400 text-white shadow-lg glow-gold'
                        : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-1">
                      <span className="text-xs sm:text-sm font-sports font-black uppercase">
                        {key}
                      </span>
                      {isSelected && <Check size={14} className="text-amber-400" />}
                    </div>
                    <div className="text-[10px] text-amber-300 font-mono-num mt-1">
                      {(diff.deliveryTimeMs / 1000).toFixed(1)}s / ball
                    </div>
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-slate-400 mt-2 px-1">
              {GAME_CONFIG.difficulties[difficulty]?.description}
            </p>
          </div>

          {/* Audio Toggle */}
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400">
                {isSoundMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </div>
              <div>
                <div className="text-sm font-sports font-bold text-slate-200 uppercase">
                  SYNTHESIZED SOUND EFFECTS
                </div>
                <div className="text-xs text-slate-400">
                  Bat crack, timber stumps, crowd cheers, timers
                </div>
              </div>
            </div>

            <button
              onClick={toggleSound}
              className={`w-12 h-7 rounded-full transition-colors relative ${
                !isSoundMuted ? 'bg-emerald-500' : 'bg-slate-700'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform transform ${
                  !isSoundMuted ? 'translate-x-6' : 'translate-x-1'
                } top-1 absolute shadow`}
              />
            </button>
          </div>

          {/* Reduced Motion Toggle */}
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400">
                <Eye size={20} />
              </div>
              <div>
                <div className="text-sm font-sports font-bold text-slate-200 uppercase">
                  REDUCE MOTION & SHAKE
                </div>
                <div className="text-xs text-slate-400">
                  Minimizes camera shakes, coin spins, and confetti
                </div>
              </div>
            </div>

            <button
              onClick={() => setReducedMotion(!reducedMotion)}
              className={`w-12 h-7 rounded-full transition-colors relative ${
                reducedMotion ? 'bg-purple-500' : 'bg-slate-700'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform transform ${
                  reducedMotion ? 'translate-x-6' : 'translate-x-1'
                } top-1 absolute shadow`}
              />
            </button>
          </div>
        </div>

        {/* Footer Action */}
        <div className="pt-4 mt-6 border-t border-slate-700/80 flex justify-end">
          <button
            onClick={closeSettings}
            className="px-6 py-2.5 rounded-xl font-sports font-bold text-sm uppercase text-slate-950 bg-amber-400 hover:bg-amber-300 transition"
          >
            SAVE & CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}
