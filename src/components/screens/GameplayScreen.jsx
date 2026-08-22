import React, { useEffect, useRef, useCallback } from 'react';
import { useGame } from '../../context/GameContext';
import { GAME_CONFIG } from '../../config/gameConfig';
import { mathEngine } from '../../engine/mathEngine';
import { soundEngine } from '../../engine/soundEngine';
import {
  evaluateBattingOutcome,
  evaluateBowlingOutcome,
  checkInningsEnd,
  calculateMatchResult,
} from '../../engine/cricketRules';

import MatchHeader from '../gameplay/MatchHeader';
import CricketArena from '../stadium/CricketArena';
import MathQuestionCard from '../gameplay/MathQuestionCard';
import BallTracker from '../gameplay/BallTracker';
import CommentaryBox from '../gameplay/CommentaryBox';

export default function GameplayScreen() {
  const { state, dispatch } = useGame();
  const {
    currentInningsNum,
    target,
    innings1,
    innings2,
    deliveryState,
    currentQuestion,
    deliveryStartTime,
    timeRemainingMs,
    lastOutcome,
    commentaryLog,
    difficulty,
    playerName,
    playerBattedFirst,
    isPauseOpen,
    reducedMotion,
  } = state;

  const currentInnings = currentInningsNum === 1 ? innings1 : innings2;
  const isPlayerBatting = currentInnings.battingTeam === 'PLAYER';
  const totalTimeMs = GAME_CONFIG.difficulties[difficulty]?.deliveryTimeMs || 4500;

  const timerRef = useRef(null);
  const deliveryLockRef = useRef(false);

  // Authoritative Delivery Resolution
  const resolveDelivery = useCallback(
    (userAnswer = null, isTimeout = false) => {
      if (deliveryLockRef.current) return;
      deliveryLockRef.current = true;

      // Calculate authoritative elapsed time
      const now = performance.now();
      const elapsedMs = deliveryStartTime
        ? Math.min(totalTimeMs, Math.max(0, now - deliveryStartTime))
        : totalTimeMs;

      // Evaluate answer correctness
      const evalResult = currentQuestion
        ? mathEngine.evaluateAnswer(userAnswer, currentQuestion.answer)
        : { isCorrect: false, numericValue: null };

      // Calculate cricket outcome
      let outcome;
      if (isPlayerBatting) {
        outcome = evaluateBattingOutcome(
          evalResult.isCorrect,
          elapsedMs,
          totalTimeMs,
          isTimeout
        );
      } else {
        outcome = evaluateBowlingOutcome(
          evalResult.isCorrect,
          elapsedMs,
          totalTimeMs,
          isTimeout
        );
      }

      // Trigger realistic sound effects
      if (outcome.type === 'SIX') {
        soundEngine.playSixFanfare();
      } else if (outcome.type === 'FOUR') {
        soundEngine.playFourCheer();
      } else if (outcome.isWicket) {
        soundEngine.playWicketBuzzer();
      } else if (outcome.type === 'DOT') {
        soundEngine.playDotSwoosh();
      } else {
        soundEngine.playBatHit();
      }

      // Pick contextual commentary
      const commentaryList =
        GAME_CONFIG.commentary[outcome.commentaryKey] ||
        GAME_CONFIG.commentary.DOT;
      const commentaryText =
        commentaryList[Math.floor(Math.random() * commentaryList.length)];

      const ballIndex = currentInnings.ballsPlayed + 1;
      const deliveryRecord = {
        ballNumber: ballIndex,
        questionText: currentQuestion ? currentQuestion.text : 'Timeout',
        userAnswer: evalResult.numericValue,
        correctAnswer: currentQuestion ? currentQuestion.answer : null,
        isCorrect: evalResult.isCorrect,
        elapsedMs: Math.round(elapsedMs),
        outcome,
      };

      // Dispatch resolution to reducer
      dispatch({
        type: 'RESOLVE_DELIVERY',
        payload: {
          outcome,
          deliveryRecord,
          commentaryText,
          isPlayerAction: true,
        },
      });

      // Pause briefly for result animation, then prepare next delivery or conclude
      setTimeout(() => {
        deliveryLockRef.current = false;
      }, GAME_CONFIG.deliveryAnimationMs);
    },
    [
      currentInnings,
      currentQuestion,
      deliveryStartTime,
      dispatch,
      isPlayerBatting,
      totalTimeMs,
    ]
  );

  // Active Countdown Timer Loop
  useEffect(() => {
    if (deliveryState !== 'ACTIVE' || isPauseOpen) {
      if (timerRef.current) {
        cancelAnimationFrame(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    const tick = () => {
      if (!deliveryStartTime) return;
      const elapsed = performance.now() - deliveryStartTime;
      const remaining = Math.max(0, totalTimeMs - elapsed);

      dispatch({ type: 'UPDATE_DELIVERY_TIMER', payload: remaining });

      if (remaining <= 0) {
        resolveDelivery(null, true);
      } else {
        timerRef.current = requestAnimationFrame(tick);
      }
    };

    timerRef.current = requestAnimationFrame(tick);

    return () => {
      if (timerRef.current) {
        cancelAnimationFrame(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [
    deliveryState,
    deliveryStartTime,
    dispatch,
    isPauseOpen,
    resolveDelivery,
    totalTimeMs,
  ]);

  // Next Ball / Innings End Orchestration
  useEffect(() => {
    if (deliveryState === 'RESOLVED') {
      const timer = setTimeout(() => {
        // Check if current innings is completed
        const inningsEndCheck = checkInningsEnd(
          currentInnings.ballsPlayed,
          currentInnings.wickets,
          currentInningsNum === 2,
          currentInnings.score,
          target
        );

        if (inningsEndCheck.isOver) {
          if (currentInningsNum === 1) {
            // First innings completed -> Innings Break
            dispatch({ type: 'END_FIRST_INNINGS' });
          } else {
            // Match completed -> Calculate Winner and Finish
            const matchResult = calculateMatchResult({
              innings1,
              innings2: currentInnings,
              playerName,
              playerBattedFirst,
            });
            dispatch({ type: 'FINISH_MATCH', payload: matchResult });
          }
        } else {
          // Prepare next delivery
          const nextQuestion = mathEngine.generateQuestion(
            difficulty,
            currentInnings.ballsPlayed
          );
          dispatch({
            type: 'START_DELIVERY',
            payload: {
              question: nextQuestion,
              startTime: performance.now(),
              totalTimeMs,
            },
          });
        }
      }, GAME_CONFIG.deliveryAnimationMs);

      return () => clearTimeout(timer);
    } else if (deliveryState === 'READY') {
      // First delivery of an innings
      const startTimer = setTimeout(() => {
        const nextQuestion = mathEngine.generateQuestion(
          difficulty,
          currentInnings.ballsPlayed
        );
        dispatch({
          type: 'START_DELIVERY',
          payload: {
            question: nextQuestion,
            startTime: performance.now(),
            totalTimeMs,
          },
        });
      }, 400);

      return () => clearTimeout(startTimer);
    }
  }, [
    currentInnings,
    currentInningsNum,
    deliveryState,
    difficulty,
    dispatch,
    innings1,
    playerBattedFirst,
    playerName,
    target,
    totalTimeMs,
  ]);

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col gap-2 sm:gap-2.5 select-none py-0.5 sm:py-1">
      {/* Broadcast TV Match Header */}
      <MatchHeader />

      {/* Main Gameplay Cockpit: 2-Column Side-by-Side Arena on Laptop/Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-3 items-stretch">
        {/* Left Column: Math Question Cockpit & Live Commentary */}
        <div className="lg:col-span-5 flex flex-col gap-2.5 justify-between order-2 lg:order-1">
          {/* Central Interactive Math Question Card */}
          <MathQuestionCard
            question={currentQuestion}
            deliveryState={deliveryState}
            timeRemainingMs={timeRemainingMs}
            totalTimeMs={totalTimeMs}
            isPlayerBatting={isPlayerBatting}
            onSubmitAnswer={(ans) => resolveDelivery(ans, false)}
          />

          {/* Live Match Commentary */}
          <CommentaryBox commentaryLog={commentaryLog} />
        </div>

        {/* Right Column: Dynamic Stadium Pitch Arena & Ball Tracker */}
        <div className="lg:col-span-7 flex flex-col gap-2.5 justify-between order-1 lg:order-2">
          {/* Main Cricket Arena Visualizer */}
          <CricketArena
            deliveryState={deliveryState}
            lastOutcome={lastOutcome}
            isPlayerBatting={isPlayerBatting}
            reducedMotion={reducedMotion}
          />

          {/* Delivery Ball Tracker (Over 1 & 2) */}
          <BallTracker
            deliveries={currentInnings.deliveries}
            currentBallIndex={currentInnings.ballsPlayed}
            deliveryState={deliveryState}
          />
        </div>
      </div>
    </div>
  );
}
