/**
 * Dynamic Mental Math Generator
 * Produces balanced arithmetic questions (Addition, Subtraction, Multiplication, Division)
 * with difficulty scaling, anti-repetition memory, and strict integer evaluations.
 */

export class MathEngine {
  constructor() {
    this.usedQuestions = new Set();
  }

  resetSession() {
    this.usedQuestions.clear();
  }

  /**
   * Generates a unique arithmetic question based on difficulty
   * @param {string} difficulty - 'EASY' | 'MEDIUM' | 'HARD'
   * @param {number} ballIndex - 0 to 11 (gradually increases pressure)
   * @returns {{ id: string, text: string, num1: number, num2: number, operator: string, answer: number }}
   */
  generateQuestion(difficulty = 'MEDIUM', ballIndex = 0) {
    const operations = ['+', '-', '×', '÷'];
    let attempts = 0;

    while (attempts < 50) {
      attempts++;
      // Bias operator: early balls get more + and -, later balls get x and ÷
      let op = operations[Math.floor(Math.random() * operations.length)];
      if (ballIndex < 2 && Math.random() < 0.6) {
        op = Math.random() < 0.5 ? '+' : '-';
      }

      let num1 = 0;
      let num2 = 0;
      let answer = 0;

      if (difficulty === 'EASY') {
        if (op === '+') {
          num1 = Math.floor(Math.random() * 25) + 6;
          num2 = Math.floor(Math.random() * 20) + 4;
          answer = num1 + num2;
        } else if (op === '-') {
          num1 = Math.floor(Math.random() * 35) + 15;
          num2 = Math.floor(Math.random() * (num1 - 5)) + 4;
          answer = num1 - num2;
        } else if (op === '×') {
          num1 = Math.floor(Math.random() * 8) + 2;
          num2 = Math.floor(Math.random() * 9) + 2;
          answer = num1 * num2;
        } else if (op === '÷') {
          num2 = Math.floor(Math.random() * 8) + 2;
          answer = Math.floor(Math.random() * 8) + 2;
          num1 = num2 * answer;
        }
      } else if (difficulty === 'MEDIUM') {
        if (op === '+') {
          num1 = Math.floor(Math.random() * 55) + 15;
          num2 = Math.floor(Math.random() * 45) + 12;
          answer = num1 + num2;
        } else if (op === '-') {
          num1 = Math.floor(Math.random() * 75) + 25;
          num2 = Math.floor(Math.random() * (num1 - 10)) + 12;
          answer = num1 - num2;
        } else if (op === '×') {
          num1 = Math.floor(Math.random() * 11) + 4;
          num2 = Math.floor(Math.random() * 11) + 3;
          answer = num1 * num2;
        } else if (op === '÷') {
          num2 = Math.floor(Math.random() * 10) + 3;
          answer = Math.floor(Math.random() * 12) + 3;
          num1 = num2 * answer;
        }
      } else {
        // HARD
        if (op === '+') {
          num1 = Math.floor(Math.random() * 120) + 45;
          num2 = Math.floor(Math.random() * 110) + 35;
          answer = num1 + num2;
        } else if (op === '-') {
          num1 = Math.floor(Math.random() * 160) + 50;
          num2 = Math.floor(Math.random() * (num1 - 20)) + 25;
          answer = num1 - num2;
        } else if (op === '×') {
          num1 = Math.floor(Math.random() * 15) + 6;
          num2 = Math.floor(Math.random() * 14) + 6;
          answer = num1 * num2;
        } else if (op === '÷') {
          num2 = Math.floor(Math.random() * 14) + 4;
          answer = Math.floor(Math.random() * 15) + 4;
          num1 = num2 * answer;
        }
      }

      const qText = `${num1} ${op} ${num2}`;
      if (!this.usedQuestions.has(qText)) {
        this.usedQuestions.add(qText);
        return {
          id: `q_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
          text: qText,
          num1,
          num2,
          operator: op,
          answer,
        };
      }
    }

    // Fallback if set collision occurs
    const n1 = Math.floor(Math.random() * 30) + 10;
    const n2 = Math.floor(Math.random() * 20) + 5;
    return {
      id: `q_fallback_${Date.now()}`,
      text: `${n1} + ${n2}`,
      num1: n1,
      num2: n2,
      operator: '+',
      answer: n1 + n2,
    };
  }

  /**
   * Evaluates user input against expected answer
   * @param {string|number} userAnswer
   * @param {number} correctAnswer
   * @returns {{ isCorrect: boolean, numericValue: number|null }}
   */
  evaluateAnswer(userAnswer, correctAnswer) {
    if (userAnswer === '' || userAnswer === null || userAnswer === undefined) {
      return { isCorrect: false, numericValue: null };
    }
    const cleanStr = String(userAnswer).trim();
    const parsed = parseInt(cleanStr, 10);
    if (isNaN(parsed)) {
      return { isCorrect: false, numericValue: null };
    }
    return {
      isCorrect: parsed === correctAnswer,
      numericValue: parsed,
    };
  }
}

export const mathEngine = new MathEngine();
