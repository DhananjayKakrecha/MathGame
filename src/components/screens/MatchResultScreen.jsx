import React, { useEffect } from 'react';
import { Trophy, RotateCcw, Home, FileText, Zap, Award, Sparkles, CheckCircle2 } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { formatOvers } from '../../engine/cricketRules';
import { soundEngine } from '../../engine/soundEngine';
import confetti from 'canvas-confetti';

export default function MatchResultScreen() {
  const { state, playAgain, goToMainMenu, openScorecard } = useGame();
  const { matchResult, innings1, innings2, matchStats, playerName, playerBattedFirst, reducedMotion } = state;

  useEffect(() => {
    if (matchResult?.isPlayerWinner) {
      soundEngine.playVictory();
      if (!reducedMotion) {
        // Confetti burst
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#F7B72F', '#10B981', '#38BDF8', '#FFFFFF'],
        });
      }
    } else {
      soundEngine.playCrowdCheer(0.4, 1.5);
    }
  }, [matchResult, reducedMotion]);

  if (!matchResult) return null;

  const team1Name = playerBattedFirst ? playerName || 'Player' : 'CPU';
  const team2Name = playerBattedFirst ? 'CPU' : playerName || 'Player';

  const accuracyPct =
    matchStats.playerTotalResponses > 0
      ? Math.round(
          (matchStats.playerCorrectResponses / matchStats.playerTotalResponses) * 100
        )
      : 0;

  const fastestSec = matchStats.playerFastestMs
    ? (matchStats.playerFastestMs / 1000).toFixed(2)
    : 'N/A';

  return (
    <div className="relative min-h-[85vh] flex items-center justify-center p-4 select-none">
      <div className="w-full max-w-2xl glass-panel rounded-3xl p-6 sm:p-8 border border-slate-700/80 shadow-2xl relative overflow-hidden animate-pop-scale text-center">
        {/* Top Header Accent */}
        <div
          className={`absolute top-0 inset-x-0 h-2 ${
            matchResult.isPlayerWinner
              ? 'bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400'
              : matchResult.isTie
              ? 'bg-gradient-to-r from-blue-400 to-cyan-400'
              : 'bg-gradient-to-r from-rose-500 to-red-600'
          }`}
        />

        {/* Victory Icon / Banner */}
        <div className="flex flex-col items-center mb-6">
          <div
            className={`w-20 h-20 rounded-3xl flex items-center justify-center mb-3 shadow-2xl ${
              matchResult.isPlayerWinner
                ? 'bg-gradient-to-tr from-amber-500 to-yellow-400 text-slate-950 glow-gold border border-amber-200'
                : matchResult.isTie
                ? 'bg-gradient-to-tr from-blue-600 to-cyan-500 text-white glow-cyan border border-cyan-300'
                : 'bg-gradient-to-tr from-slate-800 to-slate-900 text-rose-400 border border-slate-700'
            }`}
          >
            {matchResult.isPlayerWinner ? (
              <Trophy size={44} className="animate-bounce" />
            ) : matchResult.isTie ? (
              <Award size={44} />
            ) : (
              <Award size={44} />
            )}
          </div>

          <h1
            className={`text-4xl sm:text-5xl font-sports font-black uppercase tracking-tight ${
              matchResult.isPlayerWinner
                ? 'text-amber-400 text-gold-glow'
                : matchResult.isTie
                ? 'text-cyan-400 text-cyan-glow'
                : 'text-rose-400'
            }`}
          >
            {matchResult.title}
          </h1>

          <div className="mt-2 px-6 py-1.5 rounded-full bg-slate-900/90 border border-slate-700 inline-block">
            <span className="text-base sm:text-lg font-sports font-black text-white tracking-wide">
              {matchResult.marginText}
            </span>
          </div>
        </div>

        {/* Team Score Comparisons */}
        <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto mb-6">
          {/* Team 1 Score Card */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
            <div className="text-xs font-sports font-bold text-slate-400 uppercase">
              {team1Name} (1ST INNINGS)
            </div>
            <div className="text-3xl sm:text-4xl font-sports font-black text-amber-300 my-1 font-mono-num">
              {innings1.score}
              <span className="text-slate-600 text-xl font-normal mx-1">/</span>
              <span className="text-rose-400 text-2xl">{innings1.wickets}</span>
            </div>
            <div className="text-[11px] text-slate-400 font-mono-num">
              {formatOvers(innings1.ballsPlayed)} Overs
            </div>
          </div>

          {/* Team 2 Score Card */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
            <div className="text-xs font-sports font-bold text-slate-400 uppercase">
              {team2Name} (2ND INNINGS)
            </div>
            <div className="text-3xl sm:text-4xl font-sports font-black text-emerald-300 my-1 font-mono-num">
              {innings2.score}
              <span className="text-slate-600 text-xl font-normal mx-1">/</span>
              <span className="text-rose-400 text-2xl">{innings2.wickets}</span>
            </div>
            <div className="text-[11px] text-slate-400 font-mono-num">
              {formatOvers(innings2.ballsPlayed)} Overs
            </div>
          </div>
        </div>

        {/* Quick Highlights Grid */}
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 mb-6 max-w-lg mx-auto">
          <div className="text-xs font-sports font-bold text-slate-400 uppercase tracking-wider mb-3">
            YOUR MATCH PERFORMANCE
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
            <div className="p-2 rounded-xl bg-slate-900/80">
              <div className="text-[10px] text-slate-400 font-sports">ACCURACY</div>
              <div className="text-xl font-sports font-bold text-emerald-400 font-mono-num">
                {accuracyPct}%
              </div>
            </div>
            <div className="p-2 rounded-xl bg-slate-900/80">
              <div className="text-[10px] text-slate-400 font-sports">FASTEST</div>
              <div className="text-xl font-sports font-bold text-amber-400 font-mono-num">
                {fastestSec}s
              </div>
            </div>
            <div className="p-2 rounded-xl bg-slate-900/80">
              <div className="text-[10px] text-slate-400 font-sports">SIXES</div>
              <div className="text-xl font-sports font-bold text-yellow-300 font-mono-num">
                {matchStats.sixes}
              </div>
            </div>
            <div className="p-2 rounded-xl bg-slate-900/80">
              <div className="text-[10px] text-slate-400 font-sports">FOURS</div>
              <div className="text-xl font-sports font-bold text-cyan-300 font-mono-num">
                {matchStats.fours}
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto">
          <button
            onClick={openScorecard}
            className="w-full sm:w-auto flex-1 py-3.5 px-5 rounded-2xl font-sports font-bold text-base uppercase text-slate-200 glass-card-sm hover:bg-slate-800 hover:text-white border border-slate-700 transition flex items-center justify-center gap-2"
          >
            <FileText size={18} />
            <span>DETAILED SCORECARD</span>
          </button>

          <button
            onClick={playAgain}
            className="w-full sm:w-auto flex-1 py-3.5 px-6 rounded-2xl font-sports font-black text-lg uppercase text-slate-950 bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 glow-gold border border-amber-300 transition active:scale-95 flex items-center justify-center gap-2"
          >
            <RotateCcw size={18} />
            <span>PLAY AGAIN</span>
          </button>

          <button
            onClick={goToMainMenu}
            className="p-3.5 rounded-2xl glass-card-sm text-slate-400 hover:text-white border border-slate-700 hover:border-slate-500 transition"
            title="Main Menu"
            aria-label="Main Menu"
          >
            <Home size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
