import { mathEngine } from '../mathEngine.js';
import {
  formatOvers,
  evaluateBattingOutcome,
  evaluateBowlingOutcome,
  isChaseImpossible,
  checkInningsEnd,
  calculateMatchResult,
} from '../cricketRules.js';
import { gameReducer, INITIAL_STATE } from '../../reducers/gameReducer.js';
import { GAME_CONFIG } from '../../config/gameConfig.js';

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`✅ PASS: ${message}`);
    passed++;
  } else {
    console.error(`❌ FAIL: ${message}`);
    failed++;
  }
}

console.log('--- TEST SUITE 1: Math Engine ---');
mathEngine.resetSession();

// Test 100 questions across all difficulties
for (let i = 0; i < 30; i++) {
  const easyQ = mathEngine.generateQuestion('EASY', i % 12);
  const evalEasy = mathEngine.evaluateAnswer(easyQ.answer.toString(), easyQ.answer);
  assert(evalEasy.isCorrect, `Easy question #${i + 1} (${easyQ.text} = ${easyQ.answer}) evaluated correctly`);

  const medQ = mathEngine.generateQuestion('MEDIUM', i % 12);
  const evalMed = mathEngine.evaluateAnswer(medQ.answer.toString(), medQ.answer);
  assert(evalMed.isCorrect, `Medium question #${i + 1} (${medQ.text} = ${medQ.answer}) evaluated correctly`);

  const hardQ = mathEngine.generateQuestion('HARD', i % 12);
  const evalHard = mathEngine.evaluateAnswer(hardQ.answer.toString(), hardQ.answer);
  assert(evalHard.isCorrect, `Hard question #${i + 1} (${hardQ.text} = ${hardQ.answer}) evaluated correctly`);
}

// Division integer check
for (let i = 0; i < 20; i++) {
  const q = mathEngine.generateQuestion('MEDIUM', 10);
  if (q.operator === '÷') {
    assert(Number.isInteger(q.answer), `Division question (${q.text} = ${q.answer}) produces clean integer`);
  }
}

// Wrong answer check
const sampleQ = mathEngine.generateQuestion('EASY', 0);
assert(!mathEngine.evaluateAnswer('999999', sampleQ.answer).isCorrect, 'Wrong answer correctly rejected');
assert(!mathEngine.evaluateAnswer('', sampleQ.answer).isCorrect, 'Empty answer correctly rejected');
assert(!mathEngine.evaluateAnswer('abc', sampleQ.answer).isCorrect, 'Non-numeric answer correctly rejected');


console.log('\n--- TEST SUITE 2: Cricket Scoring & Thresholds ---');
const totalTime = 4500;

// Batting outcomes
const batFast = evaluateBattingOutcome(true, 1000, totalTime, false);
assert(batFast.runs === 6 && batFast.type === 'SIX', 'Fast batting answer (1.0s / 4.5s) produces SIX (6 runs)');

const batGood = evaluateBattingOutcome(true, 2200, totalTime, false);
assert(batGood.runs === 4 && batGood.type === 'FOUR', 'Good batting answer (2.2s / 4.5s) produces FOUR (4 runs)');

const batSlow = evaluateBattingOutcome(true, 3500, totalTime, false);
assert((batSlow.runs === 1 || batSlow.runs === 2), 'Slow batting answer (3.5s / 4.5s) produces 1 or 2 runs');

const batTimeout = evaluateBattingOutcome(false, 4500, totalTime, true);
assert(batTimeout.isWicket && batTimeout.runs === 0, 'Batting timeout produces OUT / Wicket');

// Bowling outcomes
const bowlFast = evaluateBowlingOutcome(true, 1000, totalTime, false);
assert(bowlFast.isWicket && bowlFast.runs === 0, 'Fast bowling answer (1.0s / 4.5s) produces WICKET');

const bowlGood = evaluateBowlingOutcome(true, 2000, totalTime, false);
assert(bowlGood.runs === 0 && bowlGood.type === 'DOT', 'Good bowling answer (2.0s / 4.5s) produces DOT BALL');

const bowlTimeout = evaluateBowlingOutcome(false, 4500, totalTime, true);
assert(bowlTimeout.runs === 6 && bowlTimeout.type === 'SIX', 'Bowling timeout allows CPU to hit SIX');


console.log('\n--- TEST SUITE 3: Overs Notation & Chase Logic ---');
assert(formatOvers(0) === '0.0', '0 balls = 0.0 overs');
assert(formatOvers(1) === '0.1', '1 ball = 0.1 overs');
assert(formatOvers(5) === '0.5', '5 balls = 0.5 overs');
assert(formatOvers(6) === '1.0', '6 balls = 1.0 overs');
assert(formatOvers(10) === '1.4', '10 balls = 1.4 overs');
assert(formatOvers(12) === '2.0', '12 balls = 2.0 overs');

// Impossible Chase: Need 25 from 3 balls (max possible = 3 * 6 = 18) -> impossible!
assert(isChaseImpossible(10, 35, 3), 'Target 35 with score 10 and 3 balls left detected as impossible');
assert(!isChaseImpossible(20, 35, 3), 'Target 35 with score 20 and 3 balls left (max 20+18=38) detected as possible');

// Innings End Checks
assert(checkInningsEnd(12, 0, false, 30, null).isOver, 'Innings ends at 12 legal balls');
assert(checkInningsEnd(7, 3, false, 20, null).isOver, 'Innings ends at 3 wickets');
assert(checkInningsEnd(5, 1, true, 42, 40).isOver, '2nd Innings ends immediately when target 40 is reached (score 42)');


console.log('\n--- TEST SUITE 4: Match Result & Margin Calculations ---');
// Batting first team wins by runs
const res1 = calculateMatchResult({
  innings1: { score: 72, wickets: 2, ballsPlayed: 12 },
  innings2: { score: 64, wickets: 3, ballsPlayed: 12 },
  playerName: 'Dhananjay',
  playerBattedFirst: true,
});
assert(res1.isPlayerWinner && res1.marginText === 'Dhananjay WON BY 8 RUNS', 'Batting first team won by 8 runs');

// Chasing team wins by wickets (Target 51, chased with 1 wicket lost => 3 - 1 = 2 wickets left)
const res2 = calculateMatchResult({
  innings1: { score: 50, wickets: 2, ballsPlayed: 12 },
  innings2: { score: 52, wickets: 1, ballsPlayed: 8 },
  playerName: 'Dhananjay',
  playerBattedFirst: false,
});
assert(res2.isPlayerWinner && res2.marginText === 'Dhananjay WON BY 2 WICKETS', 'Chasing team won by 2 wickets');

// Match Tied
const res3 = calculateMatchResult({
  innings1: { score: 55, wickets: 2, ballsPlayed: 12 },
  innings2: { score: 55, wickets: 2, ballsPlayed: 12 },
  playerName: 'Dhananjay',
  playerBattedFirst: true,
});
assert(res3.isTie && res3.title === 'MATCH TIED!', 'Exact tie correctly detected');


console.log('\n--- TEST SUITE 5: Full Game Reducer Flow ---');
let state = INITIAL_STATE;

state = gameReducer(state, { type: 'SET_PLAYER_NAME', payload: 'Dhananjay' });
assert(state.playerName === 'Dhananjay', 'Player name set in state');

state = gameReducer(state, {
  type: 'SET_TOSS_DECISION',
  payload: { decision: 'BAT', playerBattedFirst: true },
});
assert(state.innings1.battingTeam === 'PLAYER' && state.playerBattedFirst, 'Toss decision initialized 1st innings');

// Ball 1: User hits SIX
const q1 = mathEngine.generateQuestion('MEDIUM', 0);
state = gameReducer(state, {
  type: 'START_DELIVERY',
  payload: { question: q1, startTime: 1000, totalTimeMs: 4500 },
});
assert(state.deliveryState === 'ACTIVE', 'Delivery state transitioned to ACTIVE');

state = gameReducer(state, {
  type: 'RESOLVE_DELIVERY',
  payload: {
    outcome: { type: 'SIX', runs: 6, isWicket: false, label: 'SIX!' },
    deliveryRecord: { ballNumber: 1, questionText: q1.text, isCorrect: true, elapsedMs: 1100, outcome: { runs: 6 } },
    commentaryText: 'Massive hit!',
    isPlayerAction: true,
  },
});
assert(state.innings1.score === 6 && state.innings1.ballsPlayed === 1, 'Score updated to 6/0 in 1 ball');

console.log(`\n========================================`);
console.log(`TEST RESULTS: ${passed} PASSED, ${failed} FAILED`);
console.log(`========================================\n`);

if (failed > 0) {
  process.exit(1);
}
