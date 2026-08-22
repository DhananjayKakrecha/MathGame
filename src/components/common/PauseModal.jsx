import React, { useState } from 'react';
import { Play, RotateCcw, Home, Volume2, VolumeX, AlertCircle, Pause } from 'lucide-react';
import { useGame } from '../../context/GameContext';

export default function PauseModal() {
  const { state, closePause, toggleSound, playAgain, goToMainMenu } = useGame();
  const { isPauseOpen, isSoundMuted } = state;
  const [confirmRestart, setConfirmRestart] = useState(false);

  if (!isPauseOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-pop-scale select-none">
      <div className="w-full max-w-md glass-panel rounded-3xl p-6 sm:p-8 border border-slate-700/80 shadow-2xl relative text-center">
        {/* Top Header Accent */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-400 to-cyan-400" />

        {/* Icon & Title */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-700 text-amber-400 flex items-center justify-center mb-3 shadow-lg">
            <Pause size={32} />
          </div>
          <h2 className="text-3xl font-sports font-black uppercase text-white tracking-wide">
            MATCH PAUSED
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Take a breather before resuming the action!
          </p>
        </div>

        {/* Normal Menu vs Restart Confirmation */}
        {!confirmRestart ? (
          <div className="space-y-3">
            <button
              onClick={closePause}
              className="w-full py-4 px-6 rounded-2xl font-sports font-black text-lg uppercase text-slate-950 bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 glow-gold border border-amber-300 transition active:scale-95 flex items-center justify-center gap-2 shadow-xl"
            >
              <Play size={20} className="fill-slate-950" />
              <span>RESUME PLAY</span>
            </button>

            <button
              onClick={toggleSound}
              className="w-full py-3.5 px-6 rounded-2xl font-sports font-bold text-sm uppercase text-slate-200 glass-card-sm hover:bg-slate-800 hover:text-white border border-slate-700 transition flex items-center justify-center gap-2"
            >
              {isSoundMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              <span>{isSoundMuted ? 'UNMUTE SOUND' : 'MUTE SOUND'}</span>
            </button>

            <button
              onClick={() => setConfirmRestart(true)}
              className="w-full py-3.5 px-6 rounded-2xl font-sports font-bold text-sm uppercase text-amber-300 glass-card-sm hover:bg-amber-950/40 border border-amber-500/40 transition flex items-center justify-center gap-2"
            >
              <RotateCcw size={18} />
              <span>RESTART MATCH</span>
            </button>

            <button
              onClick={goToMainMenu}
              className="w-full py-3 px-6 rounded-2xl font-sports font-bold text-xs uppercase text-slate-400 hover:text-white transition flex items-center justify-center gap-2"
            >
              <Home size={16} />
              <span>EXIT TO MAIN MENU</span>
            </button>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-500/40 space-y-4 animate-pop-scale">
            <div className="flex items-center justify-center gap-2 text-rose-400">
              <AlertCircle size={24} />
              <h3 className="text-base font-sports font-black uppercase">
                RESTART CONFIRMATION
              </h3>
            </div>
            <p className="text-xs text-slate-300">
              Are you sure? Your current innings and match progress will be lost.
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setConfirmRestart(false)}
                className="flex-1 py-3 rounded-xl font-sports font-bold text-sm uppercase text-slate-300 glass-card-sm border border-slate-700 hover:text-white"
              >
                CANCEL
              </button>
              <button
                onClick={() => {
                  setConfirmRestart(false);
                  playAgain();
                }}
                className="flex-1 py-3 rounded-xl font-sports font-black text-sm uppercase text-white bg-rose-600 hover:bg-rose-500 glow-red border border-rose-400"
              >
                CONFIRM RESTART
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
