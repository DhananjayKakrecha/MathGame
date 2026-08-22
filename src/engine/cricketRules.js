/**
 * Cricket Rules & Match Calculations
 * Pure calculation functions for delivery evaluation, overs formatting, chase limits, and match results.
 */

import { GAME_CONFIG } from '../config/gameConfig.js';

/**
 * Format total legal balls into standard cricket notation (e.g., 10 balls => "1.4")
 * @param {number} ballsPlayed
 * @returns {string}
 */
export function formatOvers(ballsPlayed = 0) {
  const overs = Math.floor(ballsPlayed / 6);
  const balls = ballsPlayed % 6;
  return `${overs}.${balls}`;
}

/**
 * Calculates batting delivery outcome based on correctness and elapsed time percentage
 * @param {boolean} isCorrect
 * @param {number} elapsedMs
 * @param {number} totalTimeMs
 * @param {boolean} isTimeout
 * @returns {{ type: string, runs: number, isWicket: boolean, label: string, commentaryKey: string, speedPercent: number }}
 */
export function evaluateBattingOutcome(isCorrect, elapsedMs, totalTimeMs, isTimeout = false) {
  if (isTimeout || elapsedMs >= totalTimeMs) {
    return {
      type: 'WICKET',
      runs: 0,
      isWicket: true,
      label: 'TIMEOUT - OUT!',
      commentaryKey: 'TIMEOUT_BAT',
      speedPercent: 100,
    };
  }

  const speedPercent = Math.min(100, (elapsedMs / totalTimeMs) * 100);
  const speedRatio = elapsedMs / totalTimeMs;

  if (isCorrect) {
    if (speedRatio <= GAME_CONFIG.battingThresholds.FAST_MAX_PERCENT) {
      return {
        type: 'SIX',
        runs: 6,
        isWicket: false,
        label: 'PERFECT TIMING! SIX!',
        commentaryKey: 'SIX',
        speedPercent,
      };
    } else if (speedRatio <= GAME_CONFIG.battingThresholds.GOOD_MAX_PERCENT) {
      return {
        type: 'FOUR',
        runs: 4,
        isWicket: false,
        label: 'GREAT SHOT! FOUR!',
        commentaryKey: 'FOUR',
        speedPercent,
      };
    } else if (speedRatio <= GAME_CONFIG.battingThresholds.SLOW_MAX_PERCENT) {
      const runs = Math.random() < 0.5 ? 2 : 1;
      return {
        type: runs === 2 ? 'TWO_RUNS' : 'ONE_RUN',
        runs,
        isWicket: false,
        label: runs === 2 ? 'GOOD RUNNING! 2 RUNS' : 'QUICK SINGLE! 1 RUN',
        commentaryKey: runs === 2 ? 'TWO_RUNS' : 'ONE_RUN',
        speedPercent,
      };
    } else {
      return {
        type: 'ONE_RUN',
        runs: 1,
        isWicket: false,
        label: 'TUCKED AWAY! 1 RUN',
        commentaryKey: 'ONE_RUN',
        speedPercent,
      };
    }
  } else {
    // Incorrect answer outcome weights
    const roll = Math.random();
    if (roll < GAME_CONFIG.battingWrongAnswerWeights.DOT) {
      return {
        type: 'DOT',
        runs: 0,
        isWicket: false,
        label: 'MISSED! DOT BALL',
        commentaryKey: 'DOT',
        speedPercent,
      };
    } else if (roll < GAME_CONFIG.battingWrongAnswerWeights.DOT + GAME_CONFIG.battingWrongAnswerWeights.SINGLE) {
      return {
        type: 'ONE_RUN',
        runs: 1,
        isWicket: false,
        label: 'EDGE & RUN! 1 RUN',
        commentaryKey: 'ONE_RUN',
        speedPercent,
      };
    } else {
      return {
        type: 'WICKET',
        runs: 0,
        isWicket: true,
        label: 'MISTIMED! WICKET!',
        commentaryKey: 'WICKET',
        speedPercent,
      };
    }
  }
}

/**
 * Calculates bowling delivery outcome (Player bowling, CPU batting)
 * @param {boolean} isCorrect
 * @param {number} elapsedMs
 * @param {number} totalTimeMs
 * @param {boolean} isTimeout
 * @returns {{ type: string, runs: number, isWicket: boolean, label: string, commentaryKey: string, speedPercent: number }}
 */
export function evaluateBowlingOutcome(isCorrect, elapsedMs, totalTimeMs, isTimeout = false) {
  if (isTimeout || elapsedMs >= totalTimeMs) {
    return {
      type: 'SIX',
      runs: 6,
      isWicket: false,
      label: 'TIMEOUT! CPU HITS SIX!',
      commentaryKey: 'TIMEOUT_BOWL',
      speedPercent: 100,
    };
  }

  const speedPercent = Math.min(100, (elapsedMs / totalTimeMs) * 100);
  const speedRatio = elapsedMs / totalTimeMs;

  if (isCorrect) {
    if (speedRatio <= GAME_CONFIG.bowlingThresholds.WICKET_MAX_PERCENT) {
      return {
        type: 'WICKET',
        runs: 0,
        isWicket: true,
        label: 'LETHAL DELIVERY! WICKET!',
        commentaryKey: 'WICKET',
        speedPercent,
      };
    } else if (speedRatio <= GAME_CONFIG.bowlingThresholds.DOT_MAX_PERCENT) {
      return {
        type: 'DOT',
        runs: 0,
        isWicket: false,
        label: 'TIGHT BOWLING! DOT BALL',
        commentaryKey: 'DOT',
        speedPercent,
      };
    } else if (speedRatio <= GAME_CONFIG.bowlingThresholds.MODERATE_MAX_PERCENT) {
      const runs = Math.random() < 0.5 ? 2 : 1;
      return {
        type: runs === 2 ? 'TWO_RUNS' : 'ONE_RUN',
        runs,
        isWicket: false,
        label: `CPU TAKES ${runs} RUN${runs > 1 ? 'S' : ''}`,
        commentaryKey: runs === 2 ? 'TWO_RUNS' : 'ONE_RUN',
        speedPercent,
      };
    } else {
      return {
        type: 'FOUR',
        runs: 4,
        isWicket: false,
        label: 'LOOSE BALL! CPU HITS FOUR',
        commentaryKey: 'FOUR',
        speedPercent,
      };
    }
  } else {
    // Incorrect answer while bowling
    const roll = Math.random();
    if (roll < 0.5) {
      return {
        type: 'FOUR',
        runs: 4,
        isWicket: false,
        label: 'BAD LINE! CPU HITS FOUR',
        commentaryKey: 'FOUR',
        speedPercent,
      };
    } else if (roll < 0.8) {
      return {
        type: 'TWO_RUNS',
        runs: 2,
        isWicket: false,
        label: 'CPU STEALS 2 RUNS',
        commentaryKey: 'TWO_RUNS',
        speedPercent,
      };
    } else {
      return {
        type: 'ONE_RUN',
        runs: 1,
        isWicket: false,
        label: 'CPU ROTATES STRIKE (1 RUN)',
        commentaryKey: 'ONE_RUN',
        speedPercent,
      };
    }
  }
}

/**
 * Check if chasing team mathematically cannot reach the target
 * @param {number} currentScore
 * @param {number} target
 * @param {number} ballsRemaining
 * @returns {boolean}
 */
export function isChaseImpossible(currentScore, target, ballsRemaining) {
  if (target === null || target === undefined) return false;
  return (currentScore + (ballsRemaining * 6)) < target;
}

/**
 * Checks if current innings should conclude
 * @param {number} ballsPlayed
 * @param {number} wickets
 * @param {boolean} isChase
 * @param {number} currentScore
 * @param {number|null} target
 * @returns {{ isOver: boolean, reason: string }}
 */
export function checkInningsEnd(ballsPlayed, wickets, isChase, currentScore, target) {
  if (isChase && target !== null && currentScore >= target) {
    return { isOver: true, reason: 'TARGET_REACHED' };
  }
  if (wickets >= GAME_CONFIG.maxWickets) {
    return { isOver: true, reason: 'ALL_OUT' };
  }
  if (ballsPlayed >= GAME_CONFIG.maxBalls) {
    return { isOver: true, reason: 'OVERS_COMPLETED' };
  }
  if (isChase && target !== null && isChaseImpossible(currentScore, target, GAME_CONFIG.maxBalls - ballsPlayed)) {
    return { isOver: true, reason: 'CHASE_IMPOSSIBLE' };
  }
  return { isOver: false, reason: '' };
}

/**
 * Calculates final match result and margins
 */
export function calculateMatchResult({
  innings1,
  innings2,
  playerName,
  playerBattedFirst,
}) {
  const team1Name = playerBattedFirst ? playerName : 'CPU';
  const team2Name = playerBattedFirst ? 'CPU' : playerName;

  const team1Score = innings1.score;
  const team2Score = innings2.score;
  const team2Wickets = innings2.wickets;
  const remainingWickets = GAME_CONFIG.maxWickets - team2Wickets;

  if (team2Score > team1Score) {
    // Chasing team won
    const winnerName = team2Name;
    const isPlayerWinner = winnerName === playerName;
    return {
      winnerName,
      isPlayerWinner,
      isTie: false,
      title: isPlayerWinner ? '🏆 VICTORY!' : 'MATCH LOST',
      marginText: `${winnerName} WON BY ${remainingWickets} WICKET${remainingWickets > 1 ? 'S' : ''}`,
      team1Score,
      team2Score,
      team1Name,
      team2Name,
    };
  } else if (team1Score > team2Score) {
    // Batting first team won
    const winnerName = team1Name;
    const isPlayerWinner = winnerName === playerName;
    const runMargin = team1Score - team2Score;
    return {
      winnerName,
      isPlayerWinner,
      isTie: false,
      title: isPlayerWinner ? '🏆 VICTORY!' : 'MATCH LOST',
      marginText: `${winnerName} WON BY ${runMargin} RUN${runMargin > 1 ? 'S' : ''}`,
      team1Score,
      team2Score,
      team1Name,
      team2Name,
    };
  } else {
    // Exact Tie
    return {
      winnerName: 'NO ONE',
      isPlayerWinner: false,
      isTie: true,
      title: 'MATCH TIED!',
      marginText: `MATCH TIED (${team1Score} - ${team2Score})`,
      team1Score,
      team2Score,
      team1Name,
      team2Name,
    };
  }
}
