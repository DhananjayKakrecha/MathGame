/**
 * Math Cricket Central Match Reducer
 * Manages full match state machine with zero broken states.
 */

import { GAME_CONFIG } from '../config/gameConfig.js';

export const INITIAL_STATE = {
  // Screen Routing
  currentScreen: 'START_SCREEN', // START_SCREEN | NAME_SCREEN | INSTRUCTIONS_SCREEN | TOSS_SCREEN | DECISION_SCREEN | GAMEPLAY_SCREEN | INNINGS_BREAK_SCREEN | MATCH_RESULT_SCREEN

  // Global Settings & Preferences
  playerName: typeof window !== 'undefined' ? (localStorage.getItem('math_cricket_player_name') || '') : '',
  difficulty: 'MEDIUM',
  isSoundMuted: false,
  reducedMotion: false,

  // Modals
  isSettingsOpen: false,
  isScorecardOpen: false,
  isPauseOpen: false,

  // Toss State
  tossChoice: null, // 'HEADS' | 'TAILS'
  tossResult: null, // 'HEADS' | 'TAILS'
  tossWinner: null, // 'PLAYER' | 'CPU'
  tossDecision: null, // 'BAT' | 'BOWL'
  playerBattedFirst: true,

  // Innings Data
  currentInningsNum: 1, // 1 | 2
  target: null,

  innings1: {
    battingTeam: 'PLAYER',
    bowlingTeam: 'CPU',
    score: 0,
    wickets: 0,
    ballsPlayed: 0,
    deliveries: [], // array of ball objects
  },

  innings2: {
    battingTeam: 'CPU',
    bowlingTeam: 'PLAYER',
    score: 0,
    wickets: 0,
    ballsPlayed: 0,
    deliveries: [],
  },

  // Active Delivery State
  deliveryState: 'READY', // 'READY' | 'ACTIVE' | 'SUBMITTED' | 'RESOLVED'
  currentQuestion: null,
  deliveryStartTime: null,
  timeRemainingMs: 4500,
  lastOutcome: null, // { type, runs, isWicket, label, speedPercent }
  commentaryLog: [],

  // Match Summary & Stats
  matchResult: null,
  matchStats: {
    playerFastestMs: null,
    playerTotalResponses: 0,
    playerCorrectResponses: 0,
    playerWrongResponses: 0,
    playerResponseTimes: [],
    sixes: 0,
    fours: 0,
    twos: 0,
    singles: 0,
    dots: 0,
    wicketsTakenOrLost: 0,
  },
};

export function gameReducer(state, action) {
  switch (action.type) {
    case 'NAVIGATE':
      return {
        ...state,
        currentScreen: action.payload,
        isPauseOpen: false,
      };

    case 'SET_PLAYER_NAME':
      if (typeof window !== 'undefined') {
        localStorage.setItem('math_cricket_player_name', action.payload);
      }
      return {
        ...state,
        playerName: action.payload,
      };

    case 'SET_DIFFICULTY':
      return {
        ...state,
        difficulty: action.payload,
      };

    case 'SET_SOUND_MUTED':
      return {
        ...state,
        isSoundMuted: action.payload,
      };

    case 'SET_REDUCED_MOTION':
      return {
        ...state,
        reducedMotion: action.payload,
      };

    case 'OPEN_SETTINGS':
      return { ...state, isSettingsOpen: true };
    case 'CLOSE_SETTINGS':
      return { ...state, isSettingsOpen: false };

    case 'OPEN_SCORECARD':
      return { ...state, isScorecardOpen: true };
    case 'CLOSE_SCORECARD':
      return { ...state, isScorecardOpen: false };

    case 'TOGGLE_PAUSE':
      return { ...state, isPauseOpen: !state.isPauseOpen };
    case 'CLOSE_PAUSE':
      return { ...state, isPauseOpen: false };

    case 'SET_TOSS_CHOICE':
      return {
        ...state,
        tossChoice: action.payload,
      };

    case 'RESOLVE_TOSS': {
      const { tossResult, tossWinner } = action.payload;
      return {
        ...state,
        tossResult,
        tossWinner,
      };
    }

    case 'SET_TOSS_DECISION': {
      const { decision, playerBattedFirst } = action.payload;
      const team1Bat = playerBattedFirst ? 'PLAYER' : 'CPU';
      const team1Bowl = playerBattedFirst ? 'CPU' : 'PLAYER';
      const team2Bat = playerBattedFirst ? 'CPU' : 'PLAYER';
      const team2Bowl = playerBattedFirst ? 'PLAYER' : 'CPU';

      return {
        ...state,
        tossDecision: decision,
        playerBattedFirst,
        currentInningsNum: 1,
        target: null,
        innings1: {
          battingTeam: team1Bat,
          bowlingTeam: team1Bowl,
          score: 0,
          wickets: 0,
          ballsPlayed: 0,
          deliveries: [],
        },
        innings2: {
          battingTeam: team2Bat,
          bowlingTeam: team2Bowl,
          score: 0,
          wickets: 0,
          ballsPlayed: 0,
          deliveries: [],
        },
        deliveryState: 'READY',
        lastOutcome: null,
        commentaryLog: [
          `Match underway! ${playerBattedFirst ? state.playerName : 'CPU'} will bat first.`,
        ],
      };
    }

    case 'START_DELIVERY': {
      const { question, startTime, totalTimeMs } = action.payload;
      return {
        ...state,
        deliveryState: 'ACTIVE',
        currentQuestion: question,
        deliveryStartTime: startTime,
        timeRemainingMs: totalTimeMs,
        lastOutcome: null,
      };
    }

    case 'UPDATE_DELIVERY_TIMER':
      return {
        ...state,
        timeRemainingMs: action.payload,
      };

    case 'SUBMIT_DELIVERY': {
      return {
        ...state,
        deliveryState: 'SUBMITTED',
      };
    }

    case 'RESOLVE_DELIVERY': {
      const { outcome, deliveryRecord, commentaryText, isPlayerAction } = action.payload;
      const currentInningsKey = state.currentInningsNum === 1 ? 'innings1' : 'innings2';
      const curInnings = state[currentInningsKey];

      const newScore = curInnings.score + outcome.runs;
      const newWickets = curInnings.wickets + (outcome.isWicket ? 1 : 0);
      const newBalls = curInnings.ballsPlayed + 1;
      const newDeliveries = [...curInnings.deliveries, deliveryRecord];

      // Update match stats if player was involved
      let newStats = { ...state.matchStats };
      if (isPlayerAction && deliveryRecord.elapsedMs !== undefined) {
        newStats.playerTotalResponses += 1;
        if (deliveryRecord.isCorrect) {
          newStats.playerCorrectResponses += 1;
        } else {
          newStats.playerWrongResponses += 1;
        }
        newStats.playerResponseTimes = [...newStats.playerResponseTimes, deliveryRecord.elapsedMs];
        if (newStats.playerFastestMs === null || deliveryRecord.elapsedMs < newStats.playerFastestMs) {
          newStats.playerFastestMs = deliveryRecord.elapsedMs;
        }
      }

      if (outcome.runs === 6) newStats.sixes += 1;
      else if (outcome.runs === 4) newStats.fours += 1;
      else if (outcome.runs === 2) newStats.twos += 1;
      else if (outcome.runs === 1) newStats.singles += 1;
      else if (outcome.runs === 0 && !outcome.isWicket) newStats.dots += 1;
      if (outcome.isWicket) newStats.wicketsTakenOrLost += 1;

      return {
        ...state,
        deliveryState: 'RESOLVED',
        lastOutcome: outcome,
        [currentInningsKey]: {
          ...curInnings,
          score: newScore,
          wickets: newWickets,
          ballsPlayed: newBalls,
          deliveries: newDeliveries,
        },
        commentaryLog: [commentaryText, ...state.commentaryLog.slice(0, 15)],
        matchStats: newStats,
      };
    }

    case 'END_FIRST_INNINGS': {
      const target = state.innings1.score + 1;
      return {
        ...state,
        target,
        currentInningsNum: 2,
        deliveryState: 'READY',
        lastOutcome: null,
        currentScreen: 'INNINGS_BREAK_SCREEN',
      };
    }

    case 'START_SECOND_INNINGS': {
      return {
        ...state,
        currentScreen: 'GAMEPLAY_SCREEN',
        deliveryState: 'READY',
        lastOutcome: null,
      };
    }

    case 'FINISH_MATCH': {
      const matchResult = action.payload;
      return {
        ...state,
        currentScreen: 'MATCH_RESULT_SCREEN',
        matchResult,
        deliveryState: 'READY',
      };
    }

    case 'RESET_MATCH': {
      return {
        ...INITIAL_STATE,
        playerName: state.playerName,
        difficulty: state.difficulty,
        isSoundMuted: state.isSoundMuted,
        reducedMotion: state.reducedMotion,
        currentScreen: 'TOSS_SCREEN',
      };
    }

    case 'RESET_TO_MAIN_MENU': {
      return {
        ...INITIAL_STATE,
        playerName: state.playerName,
        difficulty: state.difficulty,
        isSoundMuted: state.isSoundMuted,
        reducedMotion: state.reducedMotion,
        currentScreen: 'START_SCREEN',
      };
    }

    default:
      return state;
  }
}
