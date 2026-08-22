import React, { useState } from 'react';
import { X, FileText, Zap, Award, Target, Clock, ShieldCheck } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { formatOvers } from '../../engine/cricketRules';

export default function ScorecardModal() {
  const { state, closeScorecard } = useGame();
  const {
    innings1,
    innings2,
    playerName,
    playerBattedFirst,
    matchStats,
    difficulty,
    matchResult,
  } = state;

  const [activeTab, setActiveTab] = useState('INNINGS1'); // 'INNINGS1' | 'INNINGS2' | 'STATS'

  const team1Name = playerBattedFirst ? playerName || 'Player' : 'CPU';
  const team2Name = playerBattedFirst ? 'CPU' : playerName || 'Player';

  const avgResponseTimeSec =
    matchStats.playerResponseTimes.length > 0
      ? (
          matchStats.playerResponseTimes.reduce((a, b) => a + b, 0) /
          matchStats.playerResponseTimes.length /
          1000
        ).toFixed(2)
      : 'N/A';

  const fastestSec = matchStats.playerFastestMs
    ? (matchStats.playerFastestMs / 1000).toFixed(2)
    : 'N/A';

  const accuracyPct =
    matchStats.playerTotalResponses > 0
      ? Math.round(
          (matchStats.playerCorrectResponses / matchStats.playerTotalResponses) * 100
        )
      : 0;

  const renderDeliveryTable = (deliveries = [], isBatting) => {
    if (deliveries.length === 0) {
      return (
        <div className="py-8 text-center text-slate-500 font-sports">
          No deliveries recorded in this innings.
        </div>
      );
    }

    return (
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-700/80 text-slate-400 font-sports font-bold tracking-wider uppercase">
              <th className="py-2.5 px-3">BALL</th>
              <th className="py-2.5 px-3">QUESTION</th>
              <th className="py-2.5 px-3">ANSWER</th>
              <th className="py-2.5 px-3">TIME</th>
              <th className="py-2.5 px-3 text-center">OUTCOME</th>
              <th className="py-2.5 px-3 text-right">RUNS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-mono-num">
            {deliveries.map((deliv, idx) => {
              const outcome = deliv.outcome || {};
              const isWicket = outcome.isWicket;
              const runs = outcome.runs || 0;
              const elapsedSec = deliv.elapsedMs
                ? (deliv.elapsedMs / 1000).toFixed(2) + 's'
                : 'N/A';

              return (
                <tr key={idx} className="hover:bg-slate-900/60 transition-colors">
                  <td className="py-2 px-3 font-bold text-slate-300">
                    Ball {deliv.ballNumber || idx + 1}
                  </td>
                  <td className="py-2 px-3 text-amber-300 font-bold">
                    {deliv.questionText || '—'}
                  </td>
                  <td className="py-2 px-3">
                    {deliv.userAnswer !== undefined && deliv.userAnswer !== null ? (
                      <span
                        className={
                          deliv.isCorrect ? 'text-emerald-400 font-bold' : 'text-rose-400 line-through'
                        }
                      >
                        {deliv.userAnswer}
                      </span>
                    ) : (
                      <span className="text-slate-500">Timeout</span>
                    )}
                  </td>
                  <td className="py-2 px-3 text-slate-400">{elapsedSec}</td>
                  <td className="py-2 px-3 text-center">
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-[10px] font-sports font-bold uppercase ${
                        runs === 6
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : runs === 4
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : isWicket
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {outcome.label || `${runs} RUNS`}
                    </span>
                  </td>
                  <td
                    className={`py-2 px-3 text-right font-black ${
                      isWicket
                        ? 'text-rose-400'
                        : runs >= 4
                        ? 'text-amber-400 font-black'
                        : 'text-slate-200'
                    }`}
                  >
                    {isWicket ? 'W' : `+${runs}`}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-pop-scale select-none">
      <div className="w-full max-w-3xl glass-panel rounded-3xl p-5 sm:p-7 border border-slate-700/80 shadow-2xl relative max-h-[90vh] flex flex-col">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-slate-700/80 pb-4 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <FileText size={22} />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-sports font-black uppercase text-white tracking-wide">
                OFFICIAL MATCH SCORECARD
              </h2>
              <p className="text-xs text-slate-400">
                Difficulty: <strong className="text-amber-400">{difficulty}</strong> • Format: 2 Overs
              </p>
            </div>
          </div>

          <button
            onClick={closeScorecard}
            className="p-2 rounded-xl glass-card-sm text-slate-400 hover:text-white hover:border-slate-500 transition"
            title="Close Scorecard"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-2 mb-4">
          <button
            onClick={() => setActiveTab('INNINGS1')}
            className={`flex-1 py-2.5 rounded-xl font-sports font-bold text-xs sm:text-sm uppercase tracking-wider transition ${
              activeTab === 'INNINGS1'
                ? 'bg-amber-500 text-slate-950 glow-gold'
                : 'glass-card-sm text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            1ST INNINGS ({team1Name}: {innings1.score}/{innings1.wickets})
          </button>

          <button
            onClick={() => setActiveTab('INNINGS2')}
            className={`flex-1 py-2.5 rounded-xl font-sports font-bold text-xs sm:text-sm uppercase tracking-wider transition ${
              activeTab === 'INNINGS2'
                ? 'bg-emerald-500 text-slate-950 glow-green'
                : 'glass-card-sm text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            2ND INNINGS ({team2Name}: {innings2.score}/{innings2.wickets})
          </button>

          <button
            onClick={() => setActiveTab('STATS')}
            className={`py-2.5 px-4 rounded-xl font-sports font-bold text-xs sm:text-sm uppercase tracking-wider transition ${
              activeTab === 'STATS'
                ? 'bg-cyan-500 text-slate-950 glow-cyan'
                : 'glass-card-sm text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            MATCH STATS
          </button>
        </div>

        {/* Scrollable Content Container */}
        <div className="flex-1 overflow-y-auto pr-1">
          {activeTab === 'INNINGS1' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/90 border border-slate-800">
                <span className="text-xs font-sports font-bold text-slate-300 uppercase">
                  {team1Name} BATTING SUMMARY
                </span>
                <span className="text-sm font-sports font-black text-amber-400 font-mono-num">
                  {innings1.score} / {innings1.wickets} ({formatOvers(innings1.ballsPlayed)} Overs)
                </span>
              </div>
              {renderDeliveryTable(innings1.deliveries, playerBattedFirst)}
            </div>
          )}

          {activeTab === 'INNINGS2' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/90 border border-slate-800">
                <span className="text-xs font-sports font-bold text-slate-300 uppercase">
                  {team2Name} BATTING SUMMARY
                </span>
                <span className="text-sm font-sports font-black text-emerald-400 font-mono-num">
                  {innings2.score} / {innings2.wickets} ({formatOvers(innings2.ballsPlayed)} Overs)
                </span>
              </div>
              {renderDeliveryTable(innings2.deliveries, !playerBattedFirst)}
            </div>
          )}

          {activeTab === 'STATS' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 text-center">
                  <div className="text-[10px] font-sports font-bold text-slate-400 uppercase">
                    ACCURACY
                  </div>
                  <div className="text-2xl font-sports font-black text-emerald-400 font-mono-num my-0.5">
                    {accuracyPct}%
                  </div>
                  <div className="text-[10px] text-slate-500">
                    {matchStats.playerCorrectResponses}/{matchStats.playerTotalResponses} Correct
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 text-center">
                  <div className="text-[10px] font-sports font-bold text-slate-400 uppercase">
                    AVG RESPONSE
                  </div>
                  <div className="text-2xl font-sports font-black text-amber-400 font-mono-num my-0.5">
                    {avgResponseTimeSec}s
                  </div>
                  <div className="text-[10px] text-slate-500">Across all deliveries</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 text-center">
                  <div className="text-[10px] font-sports font-bold text-slate-400 uppercase">
                    FASTEST SHOT
                  </div>
                  <div className="text-2xl font-sports font-black text-cyan-400 font-mono-num my-0.5">
                    {fastestSec}s
                  </div>
                  <div className="text-[10px] text-slate-500">Best delivery reaction</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 text-center">
                  <div className="text-[10px] font-sports font-bold text-slate-400 uppercase">
                    BOUNDARIES
                  </div>
                  <div className="text-2xl font-sports font-black text-yellow-300 font-mono-num my-0.5">
                    {matchStats.sixes + matchStats.fours}
                  </div>
                  <div className="text-[10px] text-slate-500">
                    {matchStats.sixes} Sixes • {matchStats.fours} Fours
                  </div>
                </div>
              </div>

              {/* Delivery Outcome Breakdown */}
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
                <h4 className="text-xs font-sports font-bold text-slate-300 uppercase tracking-wider mb-3">
                  SCORING DISTRIBUTIONS
                </h4>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center text-xs">
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-amber-400 font-bold">6s:</span>{' '}
                    <strong className="text-white font-mono-num">{matchStats.sixes}</strong>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-emerald-400 font-bold">4s:</span>{' '}
                    <strong className="text-white font-mono-num">{matchStats.fours}</strong>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-blue-400 font-bold">2s:</span>{' '}
                    <strong className="text-white font-mono-num">{matchStats.twos}</strong>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-teal-400 font-bold">1s:</span>{' '}
                    <strong className="text-white font-mono-num">{matchStats.singles}</strong>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-slate-400 font-bold">Dots:</span>{' '}
                    <strong className="text-white font-mono-num">{matchStats.dots}</strong>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-rose-400 font-bold">Wkts:</span>{' '}
                    <strong className="text-white font-mono-num">{matchStats.wicketsTakenOrLost}</strong>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Close */}
        <div className="pt-4 mt-4 border-t border-slate-700/80 flex justify-end">
          <button
            onClick={closeScorecard}
            className="px-6 py-2.5 rounded-xl font-sports font-bold text-sm uppercase text-slate-950 bg-amber-400 hover:bg-amber-300 transition"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}
