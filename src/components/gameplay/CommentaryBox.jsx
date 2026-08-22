import React from 'react';
import { Radio } from 'lucide-react';

export default function CommentaryBox({ commentaryLog = [] }) {
  const latestComment = commentaryLog[0] || 'Play underway under the floodlights!';
  const history = commentaryLog.slice(1, 5);

  return (
    <div className="w-full glass-card-sm rounded-xl p-3 border border-slate-700/60 shadow-lg">
      <div className="flex items-center gap-2 mb-1.5 border-b border-slate-800 pb-1">
        <div className="p-1 rounded bg-cyan-500/20 text-cyan-400">
          <Radio size={14} className="animate-pulse" />
        </div>
        <span className="text-[10px] font-sports font-bold tracking-widest text-slate-400 uppercase">
          LIVE MATCH COMMENTARY
        </span>
      </div>

      {/* Latest Primary Commentary Line */}
      <div className="flex items-start gap-2 py-1">
        <span className="text-amber-400 font-bold text-xs mt-0.5">🎙️</span>
        <p className="text-xs sm:text-sm font-medium text-slate-100 italic tracking-wide">
          "{latestComment}"
        </p>
      </div>

      {/* Previous Commentary History (Faded) */}
      {history.length > 0 && (
        <div className="mt-1 pt-1 border-t border-slate-800/80 space-y-1">
          {history.map((line, idx) => (
            <div
              key={idx}
              className="text-[11px] text-slate-400 flex items-center gap-1.5 opacity-70"
            >
              <span className="w-1 h-1 rounded-full bg-slate-600" />
              <span className="truncate">{line}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
