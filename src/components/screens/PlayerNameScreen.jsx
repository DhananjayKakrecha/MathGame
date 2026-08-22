import React, { useState } from 'react';
import { User, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { soundEngine } from '../../engine/soundEngine';

export default function PlayerNameScreen() {
  const { state, setPlayerName, navigate } = useGame();
  const [nameInput, setNameInput] = useState(state.playerName || '');
  const [touched, setTouched] = useState(false);

  // Validation Logic
  const trimmed = nameInput.trim();
  let errorMessage = '';

  if (touched) {
    if (trimmed.length === 0) {
      errorMessage = 'Player name is required';
    } else if (trimmed.length < 2) {
      errorMessage = 'Name must be at least 2 characters';
    } else if (trimmed.length > 20) {
      errorMessage = 'Name cannot exceed 20 characters';
    } else if (!/^[a-zA-Z0-9\s-_]+$/.test(trimmed)) {
      errorMessage = 'Only letters, numbers, spaces, and hyphens allowed';
    }
  }

  const isValid =
    trimmed.length >= 2 &&
    trimmed.length <= 20 &&
    /^[a-zA-Z0-9\s-_]+$/.test(trimmed);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!isValid) return;

    soundEngine.playClick();
    setPlayerName(trimmed);
    navigate('TOSS_SCREEN');
  };

  return (
    <div className="relative min-h-[85vh] flex items-center justify-center p-4 select-none">
      <div className="w-full max-w-md glass-panel rounded-3xl p-6 sm:p-8 border border-slate-700/80 shadow-2xl relative overflow-hidden animate-pop-scale">
        {/* Top Header Accent */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-400" />

        {/* Icon & Title */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500/20 to-emerald-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400 mb-3 glow-gold">
            <User size={32} />
          </div>
          <h2 className="text-2xl sm:text-3xl font-sports font-black uppercase text-white tracking-wide">
            ENTER YOUR NAME
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Your name will be displayed on the stadium scoreboard & match report.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-sports font-bold tracking-wider text-slate-300 uppercase mb-1.5">
              PLAYER / TEAM CAPTAIN NAME
            </label>
            <div className="relative">
              <input
                type="text"
                autoFocus
                maxLength={20}
                value={nameInput}
                onChange={(e) => {
                  setNameInput(e.target.value);
                  if (!touched) setTouched(true);
                }}
                onBlur={() => setTouched(true)}
                placeholder="e.g. Dhananjay"
                className={`w-full bg-slate-950/90 border rounded-2xl px-4 py-3.5 text-base sm:text-lg font-bold text-white placeholder-slate-600 outline-none transition ${
                  errorMessage
                    ? 'border-rose-500 ring-2 ring-rose-500/30'
                    : isValid
                    ? 'border-emerald-500 ring-1 ring-emerald-500/30'
                    : 'border-slate-700 focus:border-amber-400'
                }`}
              />
              {isValid && (
                <CheckCircle2
                  size={20}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-emerald-400"
                />
              )}
            </div>

            {/* Inline Error or Character Count */}
            <div className="flex items-center justify-between mt-1.5 px-1 min-h-[20px]">
              {errorMessage ? (
                <span className="text-xs font-medium text-rose-400 flex items-center gap-1">
                  <AlertCircle size={14} />
                  {errorMessage}
                </span>
              ) : (
                <span className="text-[11px] text-slate-500">2 - 20 characters</span>
              )}
              <span className="text-[11px] text-slate-500 font-mono-num">
                {trimmed.length}/20
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('START_SCREEN')}
              className="px-4 py-3.5 rounded-xl font-sports font-bold text-sm text-slate-400 hover:text-white glass-card-sm border border-slate-700 transition"
            >
              BACK
            </button>
            <button
              type="submit"
              disabled={!isValid}
              className={`flex-1 py-3.5 px-6 rounded-xl font-sports font-black text-lg uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-xl ${
                !isValid
                  ? 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
                  : 'bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 glow-gold border border-amber-300 active:scale-95'
              }`}
            >
              <span>CONTINUE TO TOSS</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
