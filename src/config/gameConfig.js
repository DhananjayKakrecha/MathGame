/**
 * Math Cricket - Central Game Configuration
 * All rules, thresholds, timings, and CPU behavior profiles.
 */

export const GAME_CONFIG = {
  // Cricket Match Limits
  maxOvers: 2,
  ballsPerOver: 6,
  maxBalls: 12,
  maxWickets: 3,

  // Difficulty Settings
  difficulties: {
    EASY: {
      id: 'EASY',
      name: 'Rookie (Easy)',
      deliveryTimeMs: 5000,
      description: '5.0s per ball • Basic arithmetic • Casual CPU',
      mathComplexity: 'easy',
      cpuSkill: 0.35, // Probability of CPU making strong shots
    },
    MEDIUM: {
      id: 'MEDIUM',
      name: 'Pro (Medium)',
      deliveryTimeMs: 5000,
      description: '5.0s per ball • Mixed operations • Balanced CPU',
      mathComplexity: 'medium',
      cpuSkill: 0.60,
    },
    HARD: {
      id: 'HARD',
      name: 'Legend (Hard)',
      deliveryTimeMs: 4000,
      description: '4.0s per ball • Rapid 2-3 digit math • Elite CPU',
      mathComplexity: 'hard',
      cpuSkill: 0.85,
    },
  },
  defaultDifficulty: 'MEDIUM',

  // Batting Outcome Timing Thresholds (% of delivery time elapsed)
  // [0% - 35%] = SIX (Fast)
  // [35% - 65%] = FOUR (Good)
  // [65% - 90%] = 1 or 2 RUNS (Slow)
  // [90% - 100%] = 1 RUN (Very Slow)
  // [100%+] = OUT (Timeout)
  battingThresholds: {
    FAST_MAX_PERCENT: 0.35,
    GOOD_MAX_PERCENT: 0.65,
    SLOW_MAX_PERCENT: 0.90,
  },

  // Probabilities when batting answer is INCORRECT
  battingWrongAnswerWeights: {
    DOT: 0.60,     // 60% chance Dot Ball
    SINGLE: 0.30,  // 30% chance 1 Run
    WICKET: 0.10,  // 10% chance Wicket
  },

  // Bowling Outcome Thresholds (Player bowls, solves math quickly to get CPU out)
  // Very fast (<30% time) = WICKET
  // Fast (30% - 55%) = DOT BALL
  // Moderate (55% - 80%) = CPU scores 1-2 runs
  // Slow (80% - 100%) = CPU scores 4 runs
  // Timeout (100%+) = CPU scores 6 runs
  bowlingThresholds: {
    WICKET_MAX_PERCENT: 0.30,
    DOT_MAX_PERCENT: 0.55,
    MODERATE_MAX_PERCENT: 0.80,
  },

  // Delivery Animation Duration (ms) before resolving next ball
  deliveryAnimationMs: 1600,

  // Commentary Lines categorized by event
  commentary: {
    MATCH_START: [
      "Welcome to the Math Cricket Arena! The crowd is electric!",
      "A packed house tonight under the floodlights! Play is about to begin.",
      "The captains are in position. Let's see some explosive cricket!",
    ],
    SIX: [
      "BOOM! That is massive! Straight into the upper deck!",
      "What a shot! High, handsome and out of the park! SIX RUNS!",
      "Pure perfection! Cleared the boundary with ease!",
      "That's gone into orbit! What a breathtaking stroke!",
      "Calculated to perfection! Struck with venom into the stands!",
    ],
    FOUR: [
      "Cracking shot! Races across the turf for FOUR!",
      "Pierced the gap brilliantly! No chance for the fielder!",
      "Sublime timing! The ball sizzles to the boundary rope!",
      "Sweet stroke through extra cover! That's a boundary!",
      "Driven with elegance! Four valuable runs added!",
    ],
    TWO_RUNS: [
      "Pushed into the gap, aggressive running between the wickets gets two!",
      "Good placement and great hustle for a couple of runs!",
      "Turned off the pads, swift running turns one into two!",
    ],
    ONE_RUN: [
      "Pushed into the offside for a quick single.",
      "Smart cricket, works it away and rotates the strike.",
      "Tucked towards mid-on for a sharp single.",
    ],
    DOT: [
      "Beaten outside off! No run.",
      "Solid defense, straight to the fielder. Dot ball.",
      "Swings and misses! Pressure mounting.",
      "Good length delivery, well negotiated but no run.",
    ],
    WICKET: [
      "OUT! TIMBER! The stumps are shattered into pieces!",
      "GONE! The batsman is completely bamboozled! Wicket falls!",
      "WHAT A DELIVERY! Clean bowled, bails flying everywhere!",
      "Caught! Mistimed the shot and pays the ultimate price!",
    ],
    TIMEOUT_BAT: [
      "TOO SLOW! The clock ran out and the batsman is clean bowled!",
      "Frozen at the crease! Time expires and a wicket falls!",
    ],
    TIMEOUT_BOWL: [
      "Too slow on the delivery! The batsman punished it for a MONSTER SIX!",
      "Bowler took too long! Dispatched over deep midwicket for SIX!",
    ],
    LAST_BALL: [
      "Last ball of the innings! Every single run matters now!",
      "Final delivery! The tension in the stadium is palpable!",
    ],
    CHASE_TIGHT: [
      "This chase is going down to the wire! Nail-biting finish!",
      "Just a handful of runs needed! Who will hold their nerve?",
    ],
    MATCH_WIN: [
      "WHAT A GLORIOUS VICTORY! Pure masterclass under pressure!",
      "CHAMPIONS! A sensational finish to an unforgettable game!",
    ],
    MATCH_LOSE: [
      "So close yet so far! CPU claims the match in a thriller!",
      "A gallant effort, but CPU takes the honors today!",
    ],
    MATCH_TIE: [
      "INCREDIBLE! IT'S A TIE! What an absolute classic match!",
      "Unbelievable scenes! Scores level at the end of 24 balls!",
    ]
  }
};
