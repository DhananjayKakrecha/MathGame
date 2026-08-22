import React from 'react';

export default function BallTracker({ deliveries = [], currentBallIndex = 0, deliveryState = 'READY' }) {
  // 12 balls total: 6 in Over 1, 6 in Over 2
  const over1 = Array.from({ length: 6 }).map((_, i) => deliveries[i] || null);
  const over2 = Array.from({ length: 6 }).map((_, i) => deliveries[i + 6] || null);

  const renderBall = (deliv, globalIndex) => {
    const isPast = deliv !== null;
    const isCurrent = globalIndex === currentBallIndex && deliveryState !== 'RESOLVED';
    const isUpcoming = globalIndex > currentBallIndex;

    let badgeContent = globalIndex + 1;
    let badgeClass = 'bg-slate-800 text-slate-500 border-slate-700';

    if (isPast) {
      if (deliv.outcome?.runs === 6) {
        badgeContent = '6';
        badgeClass = 'bg-gradient-to-br from-amber-400 to-yellow-500 text-slate-950 font-black border-amber-300 shadow-md shadow-amber-500/30';
      } else if (deliv.outcome?.runs === 4) {
        badgeContent = '4';
        badgeClass = 'bg-gradient-to-br from-emerald-500 to-green-600 text-white font-black border-emerald-300 shadow-md shadow-emerald-500/30';
      } else if (deliv.outcome?.isWicket) {
        badgeContent = 'W';
        badgeClass = 'bg-gradient-to-br from-rose-600 to-red-700 text-white font-black border-rose-300 shadow-md shadow-rose-500/40 animate-pulse';
      } else if (deliv.outcome?.runs === 2) {
        badgeContent = '2';
        badgeClass = 'bg-blue-600 text-white font-bold border-blue-400';
      } else if (deliv.outcome?.runs === 1) {
        badgeContent = '1';
        badgeClass = 'bg-teal-700 text-teal-100 font-bold border-teal-500';
      } else {
        badgeContent = '0';
        badgeClass = 'bg-slate-700 text-slate-300 font-medium border-slate-600';
      }
    } else if (isCurrent) {
      badgeClass = 'bg-cyan-500/20 text-cyan-300 border-cyan-400 ring-2 ring-cyan-400/60 ring-offset-2 ring-offset-slate-900 animate-pulse font-bold';
    }

    return (
      <div
        key={globalIndex}
        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-mono-num border transition-all duration-300 ${badgeClass} ${
          isPast ? 'scale-100' : isUpcoming ? 'opacity-40 scale-90' : 'scale-105'
        }`}
        title={`Ball ${globalIndex + 1}${deliv ? `: ${deliv.outcome?.label || deliv.outcome?.runs + ' runs'}` : ''}`}
      >
        {badgeContent}
      </div>
    );
  };

  return (
    <div className="w-full glass-card-sm rounded-xl p-2.5 sm:p-3 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 border border-slate-700/60">
      {/* Over 1 */}
      <div className="flex items-center gap-2">
        <span className="text-[11px] font-sports font-bold tracking-wider text-slate-400 uppercase">
          OVER 1:
        </span>
        <div className="flex items-center gap-1.5">
          {over1.map((deliv, idx) => renderBall(deliv, idx))}
        </div>
      </div>

      <div className="hidden sm:block w-px h-6 bg-slate-700" />

      {/* Over 2 */}
      <div className="flex items-center gap-2">
        <span className="text-[11px] font-sports font-bold tracking-wider text-slate-400 uppercase">
          OVER 2:
        </span>
        <div className="flex items-center gap-1.5">
          {over2.map((deliv, idx) => renderBall(deliv, idx + 6))}
        </div>
      </div>
    </div>
  );
}
