import React from 'react';
import { Trophy, ArrowRight, ShieldCheck, Flame, Zap } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { formatOvers } from '../../engine/cricketRules';
import { soundEngine } from '../../engine/soundEngine';

export default function InningsBreakScreen() {
  const { state, dispatch } = useGame();
  const {
    playerName,
    target,
    innings1,
    playerBattedFirst,
  } = state;

  const team1Name = playerBattedFirst ? playerName || 'Player' : 'CPU';
  const chasingTeam = playerBattedFirst ? 'CPU' : playerName || 'Player';
  const isPlayerChasing = !playerBattedFirst;

  const rrr = ((target / 12) * 6).toFixed(1);

  const handleStartSecondInnings = () => {
    soundEngine.playClick();
    soundEngine.playCrowdCheer(0.6, 1.2);
    dispatch({ type: 'START_SECOND_INNINGS' });
  };

  return (
    <div className="relative min-h-[85vh] flex items-center justify-center p-4 select-none">
      <div className="w-full max-w-xl glass-panel rounded-3xl p-6 sm:p-8 border border-slate-700/80 shadow-2xl relative overflow-hidden animate-pop-scale text-center">
        {/* Top Header Accent */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-400 via-cyan-400 to-emerald-400" />

        {/* Badge & Title */}
        <div className="flex flex-col items-center mb-6">
          <div className="px-4 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 font-sports font-bold text-xs uppercase tracking-widest mb-2">
            HALF TIME • INNINGS BREAK
          </div>
          <h2 className="text-3xl sm:text-4xl font-sports font-black uppercase text-white tracking-wide">
            1ST INNINGS COMPLETED
          </h2>
        </div>

        {/* 1st Innings Score Summary Card */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-inner max-w-md mx-auto mb-6">
          <div className="text-xs font-sports font-bold text-slate-400 uppercase tracking-wider">
            {team1Name}'S FINAL SCORE
          </div>
          <div className="text-4xl sm:text-5xl font-sports font-black text-amber-400 my-1 font-mono-num text-gold-glow">
            {innings1.score}
            <span className="text-slate-500 text-2xl font-normal mx-1.5">/</span>
            <span className="text-rose-400 text-3xl font-bold">{innings1.wickets}</span>
          </div>
          <div className="text-xs text-slate-400 font-mono-num mt-1">
            {formatOvers(innings1.ballsPlayed)} Overs ({innings1.ballsPlayed} Legal Deliveries)
          </div>
        </div>

        {/* Big Target Announcement Banner */}
        <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/60 via-teal-900/40 to-slate-900/80 border border-emerald-500/40 max-w-md mx-auto mb-6 text-center glow-green">
          <div className="text-xs font-sports font-bold text-emerald-400 uppercase tracking-widest flex items-center justify-center gap-1.5">
            <Flame size={16} className="text-amber-400" />
            TARGET SET FOR 2ND INNINGS
          </div>
          <div className="text-5xl sm:text-6xl font-sports font-black text-emerald-300 my-1 font-mono-num text-green-glow">
            {target} <span className="text-lg text-emerald-400 font-normal">RUNS</span>
          </div>
          <p className="text-sm font-sports font-bold text-slate-200 mt-1">
            {isPlayerChasing ? (
              <span className="text-cyan-300">YOU NEED {target} RUNS FROM 12 BALLS TO WIN</span>
            ) : (
              <span className="text-rose-300">CPU NEEDS {target} RUNS FROM 12 BALLS TO WIN</span>
            )}
          </p>
          <div className="text-xs text-slate-400 mt-1">
            Required Run Rate: <strong className="text-amber-300">{rrr}</strong> runs / over
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleStartSecondInnings}
          className="w-full max-w-md py-4 px-8 rounded-2xl font-sports font-black text-xl tracking-wider uppercase text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 glow-gold border border-amber-200 transition active:scale-95 flex items-center justify-center gap-2 shadow-2xl mx-auto"
        >
          <span>START 2ND INNINGS CHASE</span>
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
