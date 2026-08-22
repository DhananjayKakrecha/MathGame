import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { gameReducer, INITIAL_STATE } from '../reducers/gameReducer';
import { soundEngine } from '../engine/soundEngine';

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(gameReducer, INITIAL_STATE);

  // Sync sound engine mute state
  useEffect(() => {
    soundEngine.setMuted(state.isSoundMuted);
  }, [state.isSoundMuted]);

  // Context Helper Actions
  const navigate = (screen) => {
    soundEngine.playClick();
    dispatch({ type: 'NAVIGATE', payload: screen });
  };

  const setPlayerName = (name) => {
    dispatch({ type: 'SET_PLAYER_NAME', payload: name });
  };

  const setDifficulty = (diff) => {
    soundEngine.playClick();
    dispatch({ type: 'SET_DIFFICULTY', payload: diff });
  };

  const toggleSound = () => {
    const nextMute = !state.isSoundMuted;
    dispatch({ type: 'SET_SOUND_MUTED', payload: nextMute });
    soundEngine.setMuted(nextMute);
    if (!nextMute) {
      soundEngine.playClick();
    }
  };

  const setReducedMotion = (enabled) => {
    dispatch({ type: 'SET_REDUCED_MOTION', payload: enabled });
  };

  const openSettings = () => {
    soundEngine.playClick();
    dispatch({ type: 'OPEN_SETTINGS' });
  };

  const closeSettings = () => {
    soundEngine.playClick();
    dispatch({ type: 'CLOSE_SETTINGS' });
  };

  const openScorecard = () => {
    soundEngine.playClick();
    dispatch({ type: 'OPEN_SCORECARD' });
  };

  const closeScorecard = () => {
    soundEngine.playClick();
    dispatch({ type: 'CLOSE_SCORECARD' });
  };

  const togglePause = () => {
    soundEngine.playClick();
    dispatch({ type: 'TOGGLE_PAUSE' });
  };

  const closePause = () => {
    soundEngine.playClick();
    dispatch({ type: 'CLOSE_PAUSE' });
  };

  const playAgain = () => {
    soundEngine.playClick();
    dispatch({ type: 'RESET_MATCH' });
  };

  const goToMainMenu = () => {
    soundEngine.playClick();
    dispatch({ type: 'RESET_TO_MAIN_MENU' });
  };

  const value = {
    state,
    dispatch,
    navigate,
    setPlayerName,
    setDifficulty,
    toggleSound,
    setReducedMotion,
    openSettings,
    closeSettings,
    openScorecard,
    closeScorecard,
    togglePause,
    closePause,
    playAgain,
    goToMainMenu,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
