import React from 'react';
import { formatOvers } from '../../engine/cricketRules';
import { GAME_CONFIG } from '../../config/gameConfig';
import { Volume2, VolumeX, Settings, Pause } from 'lucide-react';
import { useGame } from '../../context/GameContext';

export default function MatchHeader() {
  const { state, toggleSound, openSettings, togglePause } = useGame();
  const {
    playerName,
    currentInningsNum,
    target,
    innings1,
    innings2,
    playerBattedFirst,
    isSoundMuted,
  } = state;

  const currentInnings = currentInningsNum === 1 ? innings1 : innings2;
  const isPlayerBatting = currentInnings.battingTeam === 'PLAYER';

  const battingTeamName = isPlayerBatting ? playerName : 'CPU';
  const bowlingTeamName = isPlayerBatting ? 'CPU' : playerName;

  const ballsRemaining = GAME_CONFIG.maxBalls - currentInnings.ballsPlayed;
  const runsNeeded = target ? Math.max(0, target - currentInnings.score) : null;
  const rrr =
    target && ballsRemaining > 0
      ? ((runsNeeded / ballsRemaining) * 6).toFixed(1)
      : null;

  return (
    <header className="w-full glass-panel rounded-xl sm:rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5 mb-1.5 sm:mb-2 border border-slate-700/80 shadow-xl relative overflow-hidden">
      {/* Background Accent Bar */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-500 via-amber-400 to-emerald-500" />

      <div className="flex flex-col md:flex-row items-center justify-between gap-2 sm:gap-3">
        {/* Left: Team Names & Innings Status */}
        <div className="flex items-center gap-2.5 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400">
                  INNINGS {currentInningsNum} OF 2
                </span>
                <span
                  className={`text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded-full uppercase ${
                    isPlayerBatting
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                      : 'bg-rose-500/20 text-rose-300 border border-rose-400/40'
                  }`}
                >
                  {isPlayerBatting ? 'YOU ARE BATTING' : 'YOU ARE BOWLING'}
                </span>
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-base sm:text-lg font-sports font-black text-white tracking-wide">
                  {battingTeamName}
                </span>
                <span className="text-[11px] text-slate-400 font-medium">vs</span>
                <span className="text-xs sm:text-sm font-sports font-bold text-slate-300">
                  {bowlingTeamName}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Header Action Buttons (Mobile) */}
          <div className="flex items-center gap-1 md:hidden">
            <button
              onClick={toggleSound}
              className="p-1 rounded-lg bg-slate-800/80 text-slate-300 hover:text-white border border-slate-700"
              title={isSoundMuted ? 'Unmute Sound' : 'Mute Sound'}
              aria-label="Toggle Sound"
            >
              {isSoundMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>
            <button
              onClick={togglePause}
              className="p-1 rounded-lg bg-slate-800/80 text-slate-300 hover:text-white border border-slate-700"
              title="Pause Match"
              aria-label="Pause"
            >
              <Pause size={15} />
            </button>
          </div>
        </div>

        {/* Center: Live Main Scoreboard Card */}
        <div className="flex items-center justify-center gap-3 sm:gap-5 bg-slate-900/90 px-3 sm:px-5 py-1.5 rounded-xl border border-slate-800 shadow-inner w-full md:w-auto">
          {/* Runs / Wickets */}
          <div className="text-center">
            <div className="text-[9px] sm:text-[10px] text-slate-400 uppercase font-bold tracking-wider">
              SCORE
            </div>
            <div className="text-xl sm:text-2xl font-sports font-black text-amber-400 font-mono-num flex items-baseline justify-center gap-0.5">
              <span>{currentInnings.score}</span>
              <span className="text-slate-500 text-base">/</span>
              <span className="text-rose-400 text-lg">{currentInnings.wickets}</span>
            </div>
          </div>

          <div className="w-px h-6 sm:h-7 bg-slate-700/60" />

          {/* Overs */}
          <div className="text-center">
            <div className="text-[9px] sm:text-[10px] text-slate-400 uppercase font-bold tracking-wider">
              OVERS
            </div>
            <div className="text-xl sm:text-2xl font-sports font-extrabold text-white font-mono-num">
              {formatOvers(currentInnings.ballsPlayed)}
              <span className="text-[10px] sm:text-xs text-slate-400 font-normal ml-1">/ 2.0</span>
            </div>
          </div>

          {/* Target / Chase Info (if 2nd Innings) */}
          {target !== null && (
            <>
              <div className="w-px h-6 sm:h-7 bg-slate-700/60" />
              <div className="text-center">
                <div className="text-[9px] sm:text-[10px] text-amber-300 uppercase font-bold tracking-wider">
                  TARGET
                </div>
                <div className="text-xl sm:text-2xl font-sports font-black text-emerald-400 font-mono-num">
                  {target}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right: Chase Requirements & Desktop Utility Buttons */}
        <div className="flex items-center justify-between md:justify-end gap-2 w-full md:w-auto">
          {target !== null ? (
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl px-2.5 py-1 text-center">
              <div className="text-[11px] sm:text-xs font-bold text-amber-300 font-sports">
                NEED {runsNeeded} FROM {ballsRemaining} BALL{ballsRemaining !== 1 ? 'S' : ''}
              </div>
              <div className="text-[9px] sm:text-[10px] text-slate-400">
                REQ. RR: <span className="text-emerald-400 font-bold">{rrr}</span> / ov
              </div>
            </div>
          ) : (
            <div className="hidden md:block text-right">
              <div className="text-[11px] sm:text-xs font-bold text-slate-300 font-sports">
                1ST INNINGS • MAX 12 BALLS
              </div>
              <div className="text-[9px] sm:text-[10px] text-slate-400">Set a challenging target!</div>
            </div>
          )}

          {/* Desktop Utilities */}
          <div className="hidden md:flex items-center gap-1.5">
            <button
              onClick={toggleSound}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition"
              title={isSoundMuted ? 'Unmute Sound' : 'Mute Sound'}
              aria-label="Toggle Sound"
            >
              {isSoundMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
            <button
              onClick={openSettings}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition"
              title="Game Settings"
              aria-label="Game Settings"
            >
              <Settings size={16} />
            </button>
            <button
              onClick={togglePause}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition"
              title="Pause Match"
              aria-label="Pause Match"
            >
              <Pause size={16} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
