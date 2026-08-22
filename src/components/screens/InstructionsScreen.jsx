import React, { useState } from 'react';
import { ArrowLeft, Play, Zap, Shield, Trophy, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import { useGame } from '../../context/GameContext';

export default function InstructionsScreen() {
  const { navigate, state } = useGame();
  const [activeTab, setActiveTab] = useState('BATTING'); // 'BATTING' | 'BOWLING' | 'RULES'

  return (
    <div className="relative min-h-[85vh] flex flex-col items-center justify-start p-4 sm:p-6 select-none max-w-4xl mx-auto">
      {/* Header */}
      <div className="w-full flex items-center justify-between mb-6">
        <button
          onClick={() => navigate('START_SCREEN')}
          className="flex items-center gap-2 px-4 py-2 rounded-xl glass-card-sm text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 transition"
        >
          <ArrowLeft size={18} />
          <span className="font-sports font-bold text-sm">BACK</span>
        </button>

        <h1 className="text-2xl sm:text-3xl font-sports font-black uppercase text-white tracking-wide">
          HOW TO PLAY <span className="text-amber-400">MATH CRICKET</span>
        </h1>

        <button
          onClick={() => navigate(state.playerName ? 'TOSS_SCREEN' : 'NAME_SCREEN')}
          className="flex items-center gap-2 px-5 py-2 rounded-xl font-sports font-black text-slate-950 bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 glow-gold transition active:scale-95"
        >
          <Play size={16} className="fill-slate-950" />
          <span>PLAY NOW</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="w-full flex items-center justify-center gap-2 mb-6">
        <button
          onClick={() => setActiveTab('BATTING')}
          className={`flex-1 max-w-xs py-3 rounded-2xl font-sports font-extrabold text-sm sm:text-base uppercase tracking-wider flex items-center justify-center gap-2 transition ${
            activeTab === 'BATTING'
              ? 'bg-cyan-500 text-slate-950 shadow-lg glow-cyan'
              : 'glass-card-sm text-slate-400 hover:text-white border border-slate-700'
          }`}
        >
          <Zap size={18} />
          <span>BATTING GUIDE</span>
        </button>

        <button
          onClick={() => setActiveTab('BOWLING')}
          className={`flex-1 max-w-xs py-3 rounded-2xl font-sports font-extrabold text-sm sm:text-base uppercase tracking-wider flex items-center justify-center gap-2 transition ${
            activeTab === 'BOWLING'
              ? 'bg-rose-500 text-white shadow-lg glow-red'
              : 'glass-card-sm text-slate-400 hover:text-white border border-slate-700'
          }`}
        >
          <Shield size={18} />
          <span>BOWLING GUIDE</span>
        </button>

        <button
          onClick={() => setActiveTab('RULES')}
          className={`flex-1 max-w-xs py-3 rounded-2xl font-sports font-extrabold text-sm sm:text-base uppercase tracking-wider flex items-center justify-center gap-2 transition ${
            activeTab === 'RULES'
              ? 'bg-emerald-500 text-slate-950 shadow-lg glow-green'
              : 'glass-card-sm text-slate-400 hover:text-white border border-slate-700'
          }`}
        >
          <Trophy size={18} />
          <span>MATCH FORMAT</span>
        </button>
      </div>

      {/* Tab Content Cards */}
      <div className="w-full glass-panel rounded-3xl p-5 sm:p-7 border border-slate-700/80 shadow-2xl space-y-6">
        {activeTab === 'BATTING' && (
          <div className="space-y-5 animate-pop-scale">
            <div className="flex items-center gap-3 border-b border-slate-700/60 pb-3">
              <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-400/40">
                <Zap size={24} />
              </div>
              <div>
                <h3 className="text-xl font-sports font-black text-white uppercase">
                  BATTING SPEED & SCORING TIERS
                </h3>
                <p className="text-xs sm:text-sm text-slate-400">
                  Solve the math problem before the bowler reaches the crease! Fast answers hit bigger boundaries.
                </p>
              </div>
            </div>

            {/* Timing Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-center">
                <span className="text-xs font-sports font-bold text-amber-400 uppercase">
                  ⚡ FAST (0% - 35%)
                </span>
                <div className="text-3xl font-sports font-black text-amber-300 my-1 text-gold-glow">
                  SIX (6)
                </div>
                <p className="text-[11px] text-slate-400">Lofted high into the stadium crowd</p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center">
                <span className="text-xs font-sports font-bold text-emerald-400 uppercase">
                  🏏 GOOD (35% - 65%)
                </span>
                <div className="text-3xl font-sports font-black text-emerald-400 my-1 text-green-glow">
                  FOUR (4)
                </div>
                <p className="text-[11px] text-slate-400">Races across the turf to the boundary</p>
              </div>

              <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/30 text-center">
                <span className="text-xs font-sports font-bold text-blue-400 uppercase">
                  🏃 SLOW (65% - 90%)
                </span>
                <div className="text-3xl font-sports font-black text-blue-300 my-1">
                  1 - 2 RUNS
                </div>
                <p className="text-[11px] text-slate-400">Tucked into gaps with quick running</p>
              </div>

              <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-center">
                <span className="text-xs font-sports font-bold text-rose-400 uppercase">
                  ⏰ TIMEOUT (&gt;100%)
                </span>
                <div className="text-3xl font-sports font-black text-rose-400 my-1 text-red-glow">
                  OUT! (WICKET)
                </div>
                <p className="text-[11px] text-slate-400">Bowler shatters stumps when time expires</p>
              </div>
            </div>

            {/* Wrong Answer Note */}
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-700/80 flex items-start gap-3">
              <AlertTriangle size={22} className="text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-sports font-bold text-slate-200 uppercase">
                  WHAT HAPPENS ON WRONG ANSWERS?
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  An incorrect calculation doesn't always mean OUT! You have a <strong className="text-slate-200">60% chance</strong> of a Dot Ball, a <strong className="text-slate-200">30% chance</strong> of an edge for 1 run, and a <strong className="text-rose-400">10% chance</strong> of a wicket.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'BOWLING' && (
          <div className="space-y-5 animate-pop-scale">
            <div className="flex items-center gap-3 border-b border-slate-700/60 pb-3">
              <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-400/40">
                <Shield size={24} />
              </div>
              <div>
                <h3 className="text-xl font-sports font-black text-white uppercase">
                  BOWLING TACTICS & CPU CONTROL
                </h3>
                <p className="text-xs sm:text-sm text-slate-400">
                  When bowling, your calculation speed dictates delivery quality. Bowl fast to take wickets!
                </p>
              </div>
            </div>

            {/* Bowling Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-center">
                <span className="text-xs font-sports font-bold text-rose-400 uppercase">
                  ⚡ VERY FAST (&lt;30%)
                </span>
                <div className="text-3xl font-sports font-black text-rose-400 my-1 text-red-glow">
                  WICKET!
                </div>
                <p className="text-[11px] text-slate-400">Unplayable yorker shatters CPU stumps</p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center">
                <span className="text-xs font-sports font-bold text-emerald-400 uppercase">
                  🛡️ GOOD (30% - 55%)
                </span>
                <div className="text-3xl font-sports font-black text-emerald-400 my-1">
                  DOT BALL (0)
                </div>
                <p className="text-[11px] text-slate-400">Tight bowling beats the batsman</p>
              </div>

              <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/30 text-center">
                <span className="text-xs font-sports font-bold text-blue-400 uppercase">
                  ⏳ MODERATE (55% - 80%)
                </span>
                <div className="text-3xl font-sports font-black text-blue-300 my-1">
                  1 - 2 RUNS
                </div>
                <p className="text-[11px] text-slate-400">CPU rotates strike safely</p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-center">
                <span className="text-xs font-sports font-bold text-amber-400 uppercase">
                  ⏰ TIMEOUT / SLOW
                </span>
                <div className="text-3xl font-sports font-black text-amber-400 my-1 text-gold-glow">
                  CPU HITS 6!
                </div>
                <p className="text-[11px] text-slate-400">Exceeding the time limit gifts CPU a 6</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'RULES' && (
          <div className="space-y-5 animate-pop-scale">
            <div className="flex items-center gap-3 border-b border-slate-700/60 pb-3">
              <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-400/40">
                <Trophy size={24} />
              </div>
              <div>
                <h3 className="text-xl font-sports font-black text-white uppercase">
                  2-OVER MATCH RULES & TARGET CHASE
                </h3>
                <p className="text-xs sm:text-sm text-slate-400">
                  Short-format arcade cricket rules for quick, high-intensity matches.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
                <div className="text-xs font-sports font-bold text-cyan-400 uppercase mb-1">
                  1. MATCH LENGTH
                </div>
                <p className="text-xs text-slate-300">
                  Each innings consists of exactly <strong className="text-white">2 overs (12 legal balls)</strong> and a maximum of <strong className="text-white">3 wickets</strong>.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
                <div className="text-xs font-sports font-bold text-amber-400 uppercase mb-1">
                  2. TARGET & CHASE
                </div>
                <p className="text-xs text-slate-300">
                  Target is <strong className="text-white">1st Innings Score + 1</strong>. Reaching the target ends the match instantly in victory!
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
                <div className="text-xs font-sports font-bold text-rose-400 uppercase mb-1">
                  3. IMPOSSIBLE CHASE
                </div>
                <p className="text-xs text-slate-300">
                  If the maximum possible score (<strong className="text-white">Remaining Balls × 6</strong>) cannot reach target, the match concludes early.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action */}
      <div className="w-full flex justify-center mt-6">
        <button
          onClick={() => navigate(state.playerName ? 'TOSS_SCREEN' : 'NAME_SCREEN')}
          className="w-full max-w-md py-4 px-8 rounded-2xl font-sports font-black text-xl tracking-wider uppercase text-slate-950 bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 glow-gold transition active:scale-95 flex items-center justify-center gap-2 shadow-2xl"
        >
          <Play size={20} className="fill-slate-950" />
          <span>I'M READY • GO TO TOSS</span>
        </button>
      </div>
    </div>
  );
}
