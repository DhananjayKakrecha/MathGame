import React, { useState } from 'react';
import { Coins, ArrowRight, Trophy, Zap, Shield, Sparkles } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { soundEngine } from '../../engine/soundEngine';

export default function TossScreen() {
  const { state, dispatch, navigate } = useGame();
  const { playerName, difficulty } = state;

  const [tossPhase, setTossPhase] = useState('CHOICE'); // 'CHOICE' | 'SPINNING' | 'DECISION' | 'SUMMARY'
  const [selectedSide, setSelectedSide] = useState(null); // 'HEADS' | 'TAILS'
  const [coinResult, setCoinResult] = useState(null); // 'HEADS' | 'TAILS'
  const [winner, setWinner] = useState(null); // 'PLAYER' | 'CPU'
  const [chosenAction, setChosenAction] = useState(null); // 'BAT' | 'BOWL'

  const handleChooseSide = (side) => {
    soundEngine.playClick();
    soundEngine.playCoinToss();
    setSelectedSide(side);
    setTossPhase('SPINNING');

    // Simulate 3D coin spin in air
    setTimeout(() => {
      const outcome = Math.random() < 0.5 ? 'HEADS' : 'TAILS';
      const playerWon = outcome === side;
      const coinWinner = playerWon ? 'PLAYER' : 'CPU';

      setCoinResult(outcome);
      setWinner(coinWinner);

      dispatch({
        type: 'RESOLVE_TOSS',
        payload: { tossResult: outcome, tossWinner: coinWinner },
      });

      if (coinWinner === 'PLAYER') {
        setTossPhase('DECISION');
      } else {
        // CPU automatically decides based on difficulty
        let cpuDecision = 'BAT';
        if (difficulty === 'EASY') {
          cpuDecision = Math.random() < 0.5 ? 'BAT' : 'BOWL';
        } else if (difficulty === 'MEDIUM') {
          cpuDecision = Math.random() < 0.6 ? 'BAT' : 'BOWL';
        } else {
          cpuDecision = Math.random() < 0.65 ? 'BAT' : 'BOWL';
        }

        setChosenAction(cpuDecision);
        dispatch({
          type: 'SET_TOSS_DECISION',
          payload: {
            decision: cpuDecision,
            playerBattedFirst: cpuDecision === 'BOWL',
          },
        });
        setTossPhase('SUMMARY');
      }
    }, 1800);
  };

  const handlePlayerDecision = (decision) => {
    soundEngine.playClick();
    setChosenAction(decision);
    dispatch({
      type: 'SET_TOSS_DECISION',
      payload: {
        decision,
        playerBattedFirst: decision === 'BAT',
      },
    });
    setTossPhase('SUMMARY');
  };

  const handleStartMatch = () => {
    soundEngine.playClick();
    soundEngine.playCrowdCheer(0.6, 1.5);
    navigate('GAMEPLAY_SCREEN');
  };

  return (
    <div className="relative min-h-[85vh] flex items-center justify-center p-4 select-none">
      <div className="w-full max-w-xl glass-panel rounded-3xl p-6 sm:p-8 border border-slate-700/80 shadow-2xl relative overflow-hidden animate-pop-scale text-center">
        {/* Top Header Accent */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-400" />

        {/* Phase 1: Player Choice (HEADS / TAILS) */}
        {tossPhase === 'CHOICE' && (
          <div className="space-y-6">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-400/40 flex items-center justify-center mb-3 glow-gold">
                <Coins size={32} />
              </div>
              <h2 className="text-3xl sm:text-4xl font-sports font-black uppercase text-white tracking-wide">
                MATCH TOSS
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-sm">
                Captain <strong className="text-amber-400">{playerName || 'Player'}</strong>, call the toss to decide who bats or bowls first.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
              <button
                onClick={() => handleChooseSide('HEADS')}
                className="group py-6 px-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border-2 border-slate-700 hover:border-amber-400 transition-all flex flex-col items-center gap-2 active:scale-95 shadow-xl hover:shadow-amber-500/20"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-300 text-slate-950 font-sports font-black text-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  H
                </div>
                <span className="text-lg font-sports font-black text-white uppercase tracking-wider">
                  HEADS
                </span>
              </button>

              <button
                onClick={() => handleChooseSide('TAILS')}
                className="group py-6 px-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border-2 border-slate-700 hover:border-amber-400 transition-all flex flex-col items-center gap-2 active:scale-95 shadow-xl hover:shadow-amber-500/20"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-300 text-slate-950 font-sports font-black text-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  T
                </div>
                <span className="text-lg font-sports font-black text-white uppercase tracking-wider">
                  TAILS
                </span>
              </button>
            </div>
          </div>
        )}

        {/* Phase 2: Coin Spinning in Air Animation */}
        {tossPhase === 'SPINNING' && (
          <div className="py-12 flex flex-col items-center space-y-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-500 text-slate-950 font-sports font-black text-4xl flex items-center justify-center shadow-2xl glow-gold border-2 border-amber-200 animate-coin-spin">
              {selectedSide === 'HEADS' ? 'H' : 'T'}
            </div>
            <div>
              <h3 className="text-2xl font-sports font-black text-amber-300 uppercase tracking-widest animate-pulse">
                TOSSING THE COIN...
              </h3>
              <p className="text-xs text-slate-400 mt-1">Spinning high into the stadium lights</p>
            </div>
          </div>
        )}

        {/* Phase 3: Player Won Toss -> Choose BAT or BOWL */}
        {tossPhase === 'DECISION' && (
          <div className="space-y-6 animate-pop-scale">
            <div className="flex flex-col items-center">
              <div className="p-3 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-400/40 mb-2 glow-green">
                <Trophy size={36} />
              </div>
              <div className="text-xs font-sports font-bold text-amber-400 uppercase tracking-wider">
                IT'S {coinResult}!
              </div>
              <h2 className="text-3xl sm:text-4xl font-sports font-black uppercase text-emerald-400 tracking-wide text-green-glow">
                YOU WON THE TOSS!
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                What would you like to do first?
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
              <button
                onClick={() => handlePlayerDecision('BAT')}
                className="py-5 px-4 rounded-2xl bg-gradient-to-br from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600 text-white font-sports font-black text-xl uppercase tracking-wider flex flex-col items-center gap-2 border border-cyan-300 glow-cyan transition active:scale-95 shadow-xl"
              >
                <Zap size={28} />
                <span>BAT FIRST</span>
                <span className="text-[10px] text-cyan-200 font-normal">Set a big target</span>
              </button>

              <button
                onClick={() => handlePlayerDecision('BOWL')}
                className="py-5 px-4 rounded-2xl bg-gradient-to-br from-rose-600 to-red-700 hover:from-rose-500 hover:to-red-600 text-white font-sports font-black text-xl uppercase tracking-wider flex flex-col items-center gap-2 border border-rose-300 glow-red transition active:scale-95 shadow-xl"
              >
                <Shield size={28} />
                <span>BOWL FIRST</span>
                <span className="text-[10px] text-rose-200 font-normal">Restrict the CPU</span>
              </button>
            </div>
          </div>
        )}

        {/* Phase 4: Final Summary & Walk into Stadium */}
        {tossPhase === 'SUMMARY' && (
          <div className="space-y-6 animate-pop-scale">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-slate-900 border-2 border-amber-400 flex items-center justify-center text-amber-300 font-sports font-black text-2xl mb-3 shadow-lg">
                {coinResult === 'HEADS' ? 'H' : 'T'}
              </div>
              <div className="text-xs font-sports font-bold text-slate-400 uppercase tracking-widest">
                COIN RESULT: {coinResult}
              </div>
              <h2 className="text-2xl sm:text-3xl font-sports font-black uppercase text-white tracking-wide mt-1">
                {winner === 'PLAYER'
                  ? 'YOU WON THE TOSS'
                  : 'CPU WON THE TOSS'}
              </h2>
              <div className="mt-3 px-6 py-2.5 rounded-2xl bg-slate-900/90 border border-slate-700/80 inline-block">
                <span className="text-base sm:text-lg font-sports font-bold text-amber-300">
                  {winner === 'PLAYER'
                    ? `YOU ELECTED TO ${chosenAction}`
                    : `CPU ELECTED TO ${chosenAction}`}
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-left text-xs text-slate-300 space-y-1 max-w-md mx-auto">
              <div className="font-sports font-bold text-emerald-400 uppercase text-sm">
                1ST INNINGS CONFIGURATION:
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Batting Team:</span>
                <strong className="text-white">
                  {(winner === 'PLAYER' && chosenAction === 'BAT') ||
                  (winner === 'CPU' && chosenAction === 'BOWL')
                    ? playerName || 'Player'
                    : 'CPU'}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Bowling Team:</span>
                <strong className="text-white">
                  {(winner === 'PLAYER' && chosenAction === 'BAT') ||
                  (winner === 'CPU' && chosenAction === 'BOWL')
                    ? 'CPU'
                    : playerName || 'Player'}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Match Limit:</span>
                <strong className="text-amber-400">2 Overs (12 Balls) • 3 Wickets</strong>
              </div>
            </div>

            <button
              onClick={handleStartMatch}
              className="w-full max-w-md py-4 px-8 rounded-2xl font-sports font-black text-xl tracking-wider uppercase text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 glow-gold border border-amber-200 transition active:scale-95 flex items-center justify-center gap-2 shadow-2xl mx-auto"
            >
              <span>WALK INTO STADIUM</span>
              <ArrowRight size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
