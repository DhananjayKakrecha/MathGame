import React, { useEffect } from 'react';
import { GameProvider, useGame } from './context/GameContext';
import StartScreen from './components/screens/StartScreen';
import PlayerNameScreen from './components/screens/PlayerNameScreen';
import InstructionsScreen from './components/screens/InstructionsScreen';
import TossScreen from './components/screens/TossScreen';
import GameplayScreen from './components/screens/GameplayScreen';
import InningsBreakScreen from './components/screens/InningsBreakScreen';
import MatchResultScreen from './components/screens/MatchResultScreen';

import SettingsModal from './components/screens/SettingsModal';
import ScorecardModal from './components/screens/ScorecardModal';
import PauseModal from './components/common/PauseModal';

function MatchGameApp() {
  const { state, togglePause } = useGame();
  const { currentScreen, isSettingsOpen, isScorecardOpen, isPauseOpen } = state;

  // Keyboard shortcut listener for in-game Pause (Escape or P)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        if (currentScreen === 'GAMEPLAY_SCREEN') {
          togglePause();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentScreen, togglePause]);

  return (
    <div className="min-h-screen w-full bg-[#040D1A] text-slate-100 flex flex-col justify-between relative overflow-x-hidden">
      {/* Dynamic Background Stadium Lighting Mesh */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute -top-40 left-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -top-40 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 left-1/3 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-3xl" />
      </div>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 flex flex-col justify-center p-1.5 sm:p-3 md:p-4">
        {currentScreen === 'START_SCREEN' && <StartScreen />}
        {currentScreen === 'NAME_SCREEN' && <PlayerNameScreen />}
        {currentScreen === 'INSTRUCTIONS_SCREEN' && <InstructionsScreen />}
        {currentScreen === 'TOSS_SCREEN' && <TossScreen />}
        {currentScreen === 'GAMEPLAY_SCREEN' && <GameplayScreen />}
        {currentScreen === 'INNINGS_BREAK_SCREEN' && <InningsBreakScreen />}
        {currentScreen === 'MATCH_RESULT_SCREEN' && <MatchResultScreen />}
      </main>

      {/* Global Modals */}
      {isSettingsOpen && <SettingsModal />}
      {isScorecardOpen && <ScorecardModal />}
      {isPauseOpen && <PauseModal />}
    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <MatchGameApp />
    </GameProvider>
  );
}
