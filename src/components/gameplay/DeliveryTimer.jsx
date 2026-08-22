import React, { useEffect, useRef } from 'react';
import { soundEngine } from '../../engine/soundEngine';

export default function DeliveryTimer({
  timeRemainingMs,
  totalTimeMs,
  isActive,
  onExpire,
}) {
  const fraction = Math.max(0, Math.min(1, timeRemainingMs / totalTimeMs));
  const secondsDisplay = (Math.max(0, timeRemainingMs) / 1000).toFixed(2);
  const isDanger = fraction <= 0.28 || timeRemainingMs <= 1200;
  const isWarning = fraction <= 0.55 && !isDanger;

  // Sound ticking hook
  const lastTickSecondRef = useRef(null);

  useEffect(() => {
    if (!isActive) return;
    const currentSec = Math.floor(timeRemainingMs / 500);
    if (lastTickSecondRef.current !== currentSec && timeRemainingMs > 100) {
      lastTickSecondRef.current = currentSec;
      if (isDanger) {
        soundEngine.playTimerTick(true);
      } else if (isWarning && currentSec % 2 === 0) {
        soundEngine.playTimerTick(false);
      }
    }
  }, [timeRemainingMs, isActive, isDanger, isWarning]);

  // SVG Circular progress math
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - fraction * circumference;

  let colorClass = 'text-emerald-400 stroke-emerald-400';
  let barGradient = 'from-emerald-500 to-teal-400';
  let glowClass = 'glow-green';

  if (isDanger) {
    colorClass = 'text-rose-500 stroke-rose-500 animate-pulse';
    barGradient = 'from-rose-600 to-red-500';
    glowClass = 'glow-red';
  } else if (isWarning) {
    colorClass = 'text-amber-400 stroke-amber-400';
    barGradient = 'from-amber-500 to-yellow-400';
    glowClass = 'glow-gold';
  }

  return (
    <div className="flex items-center gap-3 bg-slate-950/70 px-3 py-1.5 rounded-2xl border border-slate-800 shadow-lg">
      {/* Circular Timer SVG */}
      <div className="relative w-12 h-12 flex items-center justify-center flex-shrink-0">
        <svg className="w-12 h-12 -rotate-90" viewBox="0 0 60 60">
          <circle
            cx="30"
            cy="30"
            r={radius}
            className="stroke-slate-800"
            strokeWidth="5"
            fill="none"
          />
          <circle
            cx="30"
            cy="30"
            r={radius}
            className={`transition-all duration-75 ease-linear ${colorClass}`}
            strokeWidth="5"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="none"
          />
        </svg>
        <span
          className={`absolute text-[11px] font-mono-num font-extrabold ${
            isDanger ? 'text-rose-400 animate-ping' : 'text-slate-200'
          }`}
        >
          ⏱️
        </span>
      </div>

      {/* Countdown Digits & Progress Track */}
      <div className="flex flex-col min-w-[76px]">
        <div className="flex items-baseline justify-between gap-1">
          <span className="text-[9px] font-sports font-bold tracking-wider text-slate-400 uppercase">
            TIME LEFT
          </span>
          <span
            className={`text-base font-mono-num font-black leading-none ${
              isDanger
                ? 'text-rose-400 animate-bounce text-red-glow'
                : isWarning
                ? 'text-amber-300'
                : 'text-emerald-300'
            }`}
          >
            {secondsDisplay}s
          </span>
        </div>
        {/* Mini Linear Progress Bar */}
        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1">
          <div
            className={`h-full bg-gradient-to-r ${barGradient} transition-all duration-75 ease-linear`}
            style={{ width: `${fraction * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
