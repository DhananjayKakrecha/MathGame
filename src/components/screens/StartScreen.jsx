import React from 'react';
import { Play, BookOpen, Settings, Trophy, Zap, ShieldAlert, Volume2, VolumeX } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import ParticleCanvas from '../stadium/ParticleCanvas';

export default function StartScreen() {
  const { navigate, openSettings, toggleSound, state } = useGame();
  const { isSoundMuted, playerName } = state;

  return (
    <div className="relative min-h-[85vh] flex flex-col items-center justify-between p-4 sm:p-6 overflow-hidden select-none">
      {/* Background Stadium Glow & Particles */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#071A2B] via-[#040D1A] to-[#02070E] pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-cyan-500/10 via-emerald-500/5 to-transparent pointer-events-none blur-2xl" />
      <ParticleCanvas reducedMotion={state.reducedMotion} />

      {/* Top Bar with Quick Utilities */}
      <div className="relative z-20 w-full max-w-4xl flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-sports font-bold tracking-widest text-slate-400 uppercase">
            ARCADE SPORTS ENGINE V2.0
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleSound}
            className="p-2 rounded-xl glass-card-sm text-slate-300 hover:text-white hover:border-slate-500 transition"
            title={isSoundMuted ? 'Unmute Sound' : 'Mute Sound'}
            aria-label="Toggle Sound"
          >
            {isSoundMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <button
            onClick={openSettings}
            className="p-2 rounded-xl glass-card-sm text-slate-300 hover:text-white hover:border-slate-500 transition"
            title="Open Settings"
            aria-label="Settings"
          >
            <Settings size={18} />
          </button>
        </div>
      </div>

      {/* Center Hero: Game Title & Floating Cricket Visual */}
      <div className="relative z-20 flex flex-col items-center text-center max-w-2xl my-auto py-6">
        {/* Animated Cricket Ball Icon */}
        <div className="relative mb-6 animate-float-ball">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-red-600 via-rose-700 to-red-900 border-2 border-white/80 shadow-2xl glow-red flex items-center justify-center relative overflow-hidden">
            {/* Seam Stitching */}
            <div className="w-full h-1 bg-white/70 transform -rotate-45 shadow-sm" />
            <div className="absolute inset-0 bg-radial from-transparent to-black/30 pointer-events-none" />
          </div>
          {/* Subtle Outer Glow Ring */}
          <div className="absolute -inset-3 rounded-full border border-amber-400/30 animate-pulse pointer-events-none" />
        </div>

        {/* Main Title */}
        <h1 className="text-5xl sm:text-7xl font-sports font-black uppercase tracking-tight text-white drop-shadow-2xl">
          MATH <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-gold-glow">CRICKET</span>
        </h1>
        <p className="text-base sm:text-xl font-medium text-slate-300 mt-2 tracking-wide max-w-lg">
          Think Fast. Score Big. Solve mental math to hit massive sixes and shatter stumps!
        </p>

        {/* Feature Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-6">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
            <Zap size={14} className="text-amber-400" /> 2-Over Arcade Thriller
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 flex items-center gap-1.5">
            <Trophy size={14} className="text-cyan-400" /> Real Match Chases
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-500/10 text-purple-300 border border-purple-500/30 flex items-center gap-1.5">
            <ShieldAlert size={14} className="text-purple-400" /> 3 Wickets Max
          </span>
        </div>

        {/* Action CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mt-8 w-full max-w-md">
          <button
            onClick={() => navigate(playerName ? 'TOSS_SCREEN' : 'NAME_SCREEN')}
            className="w-full sm:flex-1 py-4 px-8 rounded-2xl font-sports font-black text-xl tracking-wider uppercase text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-300 glow-gold border border-amber-200 transition transform hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2 shadow-2xl"
          >
            <Play size={22} className="fill-slate-950" />
            <span>PLAY MATCH</span>
          </button>

          <button
            onClick={() => navigate('INSTRUCTIONS_SCREEN')}
            className="w-full sm:w-auto py-4 px-6 rounded-2xl font-sports font-bold text-base tracking-wider uppercase text-slate-200 glass-card-sm hover:bg-slate-800/80 hover:text-white border border-slate-700 hover:border-slate-500 transition active:scale-95 flex items-center justify-center gap-2"
          >
            <BookOpen size={18} />
            <span>HOW TO PLAY</span>
          </button>
        </div>
      </div>

      {/* Bottom Footer Credits */}
      <div className="relative z-20 text-center text-xs text-slate-500 font-sports tracking-wider">
        PRO SPORTS MATH ARENA • ZERO EXTERNAL DEPENDENCIES • 100% CLIENT SIDE
      </div>
    </div>
  );
}
