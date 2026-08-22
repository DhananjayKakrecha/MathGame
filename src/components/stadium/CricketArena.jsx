import React, { useState, useEffect } from 'react';
import ParticleCanvas from './ParticleCanvas';

export default function CricketArena({
  deliveryState, // 'READY' | 'ACTIVE' | 'SUBMITTED' | 'RESOLVED'
  lastOutcome, // { type: 'SIX'|'FOUR'|'WICKET'|'DOT'|'ONE_RUN'|'TWO_RUNS', runs, isWicket, label }
  isPlayerBatting = true,
  reducedMotion = false,
}) {
  const [screenShake, setScreenShake] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [batsmenRunning, setBatsmenRunning] = useState(false);

  useEffect(() => {
    if (deliveryState === 'RESOLVED' && lastOutcome) {
      if (lastOutcome.type === 'SIX' || lastOutcome.isWicket) {
        setScreenShake(true);
        const timer = setTimeout(() => setScreenShake(false), 500);
        return () => clearTimeout(timer);
      }
      if (lastOutcome.type === 'ONE_RUN' || lastOutcome.type === 'TWO_RUNS') {
        setBatsmenRunning(true);
        const timer = setTimeout(() => setBatsmenRunning(false), 1400);
        return () => clearTimeout(timer);
      }
      setShowCelebration(true);
      const timer = setTimeout(() => setShowCelebration(false), 1600);
      return () => clearTimeout(timer);
    } else {
      setShowCelebration(false);
      setBatsmenRunning(false);
    }
  }, [deliveryState, lastOutcome]);

  const outcomeType = lastOutcome?.type || null;

  return (
    <div
      className={`relative w-full h-64 sm:h-72 lg:h-[330px] xl:h-[350px] rounded-2xl overflow-hidden shadow-2xl border border-slate-700/70 bg-gradient-to-b from-[#06182B] via-[#092B3E] to-[#041520] select-none ${
        screenShake && !reducedMotion ? 'animate-screen-shake' : ''
      }`}
    >
      {/* Dynamic Floodlights Cones */}
      <div className="absolute top-0 left-8 w-44 h-80 bg-gradient-to-b from-cyan-400/20 via-cyan-400/5 to-transparent -rotate-25 origin-top pointer-events-none blur-md animate-sweep-left" />
      <div className="absolute top-0 right-8 w-44 h-80 bg-gradient-to-b from-amber-300/20 via-amber-300/5 to-transparent rotate-25 origin-top pointer-events-none blur-md animate-sweep-right" />

      {/* Stadium Crowd Stands */}
      <div className="absolute top-0 inset-x-0 h-20 sm:h-24 bg-gradient-to-b from-[#05111E] to-transparent flex flex-col justify-start pt-2 px-4 opacity-90">
        <div className="flex justify-between items-center text-[10px] sm:text-xs font-bold tracking-widest text-slate-400 uppercase border-b border-slate-700/40 pb-1">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            STADIUM ARENA • 65,000 CAPACITY
          </span>
          <span className="text-amber-400 font-sports">FLOODLIGHTS ON</span>
        </div>
        {/* Animated Crowd Silhouette Spectators */}
        <div className="flex justify-between items-end gap-1 mt-1.5 overflow-hidden h-9 sm:h-10 opacity-75">
          {Array.from({ length: 32 }).map((_, i) => (
            <div
              key={i}
              className={`w-2 sm:w-2.5 rounded-t-full transition-all duration-300 ${
                i % 4 === 0
                  ? 'bg-blue-500/60'
                  : i % 4 === 1
                  ? 'bg-emerald-500/60'
                  : i % 4 === 2
                  ? 'bg-amber-500/60'
                  : 'bg-rose-500/60'
              } ${
                outcomeType === 'SIX' || outcomeType === 'FOUR'
                  ? 'h-8 sm:h-9 -translate-y-1'
                  : outcomeType === 'WICKET'
                  ? 'h-4 opacity-40'
                  : 'h-6'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Outfield Grass & Pitch Perspective */}
      <div className="absolute bottom-0 inset-x-0 h-44 sm:h-48 lg:h-52 bg-gradient-to-t from-[#0B6E4F] via-[#0D7F5B] to-[#0A5A41] flex items-center justify-center overflow-hidden">
        {/* Grass Striping */}
        <div className="absolute inset-0 opacity-20 bg-[repeating-linear-gradient(90deg,#000_0px,#000_30px,transparent_30px,transparent_60px)]" />

        {/* Boundary Rope Marker */}
        <div className="absolute bottom-2 inset-x-4 sm:inset-x-6 h-1 bg-white/40 rounded-full shadow-sm" />

        {/* 2.5D Cricket Pitch (Clay / Soil Strip) */}
        <div className="relative w-[92%] sm:w-4/5 max-w-lg h-24 sm:h-28 bg-gradient-to-r from-[#8B5A2B]/80 via-[#A0703B] to-[#8B5A2B]/80 rounded-md border-y-2 border-amber-900/40 shadow-inner flex items-center justify-between px-4 sm:px-8 transform perspective-500">
          {/* Pitch Texture & Creases */}
          {/* Bowling Crease (Left) */}
          <div className="relative flex flex-col items-center">
            <div className="w-1 h-20 bg-white/80 rounded-sm shadow" />
            <div className="absolute -left-3 top-1/2 -translate-y-1/2 flex flex-col items-center">
              {/* Bowling End Stumps */}
              <div className="flex gap-1">
                <div className="w-1 h-8 bg-amber-200 rounded-t" />
                <div className="w-1 h-8 bg-amber-200 rounded-t" />
                <div className="w-1 h-8 bg-amber-200 rounded-t" />
              </div>
              <div className="w-4 h-0.5 bg-amber-100 -mt-8" />
            </div>

            {/* Bowler Figure */}
            <div
              className={`absolute -left-10 top-1/2 -translate-y-1/2 flex flex-col items-center transition-all duration-300 ${
                deliveryState === 'ACTIVE' ? 'translate-x-3 scale-105' : ''
              }`}
            >
              {/* Bowler Head */}
              <div className="w-3.5 h-3.5 rounded-full bg-amber-300 border border-slate-900" />
              {/* Bowler Jersey */}
              <div
                className={`w-5 h-6 rounded-t-sm ${
                  isPlayerBatting ? 'bg-rose-600' : 'bg-cyan-500'
                } border border-slate-900 flex items-center justify-center text-[7px] font-bold text-white`}
              >
                {isPlayerBatting ? 'CPU' : 'YOU'}
              </div>
              {/* Bowler Legs */}
              <div className="flex gap-1">
                <div className="w-1.5 h-4 bg-slate-900 rounded-b" />
                <div className="w-1.5 h-4 bg-slate-900 rounded-b" />
              </div>
            </div>
          </div>

          {/* Running Batsman 1 (Non-Striker / Striker Running Animation) */}
          {batsmenRunning && (
            <div className="absolute inset-x-12 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-20">
              <div className="animate-[ping_1s_infinite] text-xs font-bold text-amber-300 bg-slate-900/80 px-2 py-0.5 rounded-full">
                🏃 RUNNING!
              </div>
            </div>
          )}

          {/* Batting Crease (Right) */}
          <div className="relative flex flex-col items-center">
            <div className="w-1 h-20 bg-white/80 rounded-sm shadow" />

            {/* Batsman Stumps (Middle, Off, Leg + Bails) */}
            <div className="absolute -right-3 top-1/2 -translate-y-1/2 flex flex-col items-center">
              <div
                className={`flex gap-1 transition-transform duration-300 ${
                  outcomeType === 'WICKET' ? 'rotate-45 translate-x-2' : ''
                }`}
              >
                <div className="w-1 h-8 bg-amber-200 rounded-t shadow-sm" />
                <div className="w-1 h-8 bg-amber-200 rounded-t shadow-sm" />
                <div className="w-1 h-8 bg-amber-200 rounded-t shadow-sm" />
              </div>
              {/* Bails */}
              <div
                className={`w-4 h-0.5 bg-amber-100 -mt-8 transition-all duration-300 ${
                  outcomeType === 'WICKET' ? '-translate-y-6 rotate-90 opacity-0' : ''
                }`}
              />
            </div>

            {/* Batsman Figure */}
            <div
              className={`absolute right-4 top-1/2 -translate-y-1/2 flex flex-col items-center transition-all duration-300 ${
                outcomeType === 'SIX'
                  ? '-translate-y-8 -rotate-12'
                  : outcomeType === 'FOUR'
                  ? 'translate-x-2 rotate-6'
                  : outcomeType === 'WICKET'
                  ? 'rotate-90 translate-y-3 opacity-60'
                  : ''
              }`}
            >
              {/* Helmet */}
              <div className="w-4 h-4 rounded-full bg-blue-700 border border-slate-900 flex items-center justify-center">
                <div className="w-2 h-1 bg-amber-400 rounded-xs" />
              </div>
              {/* Jersey */}
              <div
                className={`w-5 h-6 rounded-t-sm ${
                  isPlayerBatting ? 'bg-cyan-500' : 'bg-rose-600'
                } border border-slate-900 flex items-center justify-center text-[7px] font-bold text-white shadow`}
              >
                {isPlayerBatting ? 'YOU' : 'CPU'}
              </div>
              {/* Cricket Bat */}
              <div
                className={`absolute -left-2 top-3 w-1.5 h-7 bg-amber-700 rounded-sm origin-top transition-transform duration-300 ${
                  deliveryState === 'ACTIVE'
                    ? '-rotate-45'
                    : outcomeType === 'SIX'
                    ? '-rotate-90 scale-110'
                    : outcomeType === 'FOUR'
                    ? '-rotate-60'
                    : 'rotate-12'
                }`}
              >
                <div className="w-full h-2 bg-slate-900 rounded-t-sm" />
              </div>
              {/* Pads/Legs */}
              <div className="flex gap-1">
                <div className="w-1.5 h-4 bg-slate-200 border border-slate-400 rounded-b" />
                <div className="w-1.5 h-4 bg-slate-200 border border-slate-400 rounded-b" />
              </div>
            </div>
          </div>

          {/* Animated Cricket Ball Trajectory */}
          <div
            className={`absolute z-30 transition-all ${
              deliveryState === 'READY'
                ? 'left-8 top-1/2 -translate-y-1/2 opacity-0 scale-50'
                : deliveryState === 'ACTIVE'
                ? 'left-1/2 top-1/2 -translate-y-1/2 opacity-100 duration-700 ease-linear'
                : outcomeType === 'SIX'
                ? 'left-full -top-16 opacity-100 scale-150 duration-500'
                : outcomeType === 'FOUR'
                ? 'left-full top-2/3 opacity-100 duration-400'
                : outcomeType === 'WICKET'
                ? 'right-6 top-1/2 -translate-y-1/2 opacity-100 duration-300'
                : 'right-12 top-1/2 -translate-y-1/2 opacity-60'
            }`}
          >
            <div className="relative">
              {/* Ball */}
              <div className="w-3.5 h-3.5 rounded-full bg-red-600 border border-white/80 shadow-md shadow-red-900 flex items-center justify-center">
                <div className="w-full h-0.5 bg-white/60 -rotate-45" />
              </div>
              {/* Ball glow/trail */}
              {outcomeType === 'SIX' && (
                <div className="absolute -inset-1 bg-amber-400/50 rounded-full blur-xs animate-ping" />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Particle Effects Canvas */}
      <ParticleCanvas
        triggerFireworks={outcomeType === 'SIX'}
        triggerSparks={outcomeType === 'WICKET'}
        reducedMotion={reducedMotion}
      />

      {/* Big Impact Delivery Result Banner Overlay */}
      {deliveryState === 'RESOLVED' && lastOutcome && (
        <div className="absolute inset-0 flex items-center justify-center z-40 pointer-events-none bg-black/20 backdrop-blur-[2px]">
          <div
            className={`px-6 py-2.5 rounded-2xl font-sports text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-wider shadow-2xl border transform animate-pop-scale flex items-center gap-3 ${
              outcomeType === 'SIX'
                ? 'bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-slate-950 border-amber-300 glow-gold text-gold-glow'
                : outcomeType === 'FOUR'
                ? 'bg-gradient-to-r from-emerald-600 via-green-500 to-teal-600 text-white border-emerald-300 glow-green'
                : outcomeType === 'WICKET'
                ? 'bg-gradient-to-r from-rose-700 via-red-600 to-rose-800 text-white border-red-300 glow-red text-red-glow'
                : outcomeType === 'TWO_RUNS' || outcomeType === 'ONE_RUN'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white border-cyan-300 glow-cyan'
                : 'bg-slate-800/95 text-slate-300 border-slate-600'
            }`}
          >
            <span>{lastOutcome.label}</span>
          </div>
        </div>
      )}
    </div>
  );
}
