import React, { useState, useEffect, useRef } from 'react';
import DeliveryTimer from './DeliveryTimer';
import { Send, Delete, CornerDownLeft, Sparkles } from 'lucide-react';
import { soundEngine } from '../../engine/soundEngine';

export default function MathQuestionCard({
  question,
  deliveryState, // 'READY' | 'ACTIVE' | 'SUBMITTED' | 'RESOLVED'
  timeRemainingMs,
  totalTimeMs,
  isPlayerBatting = true,
  onSubmitAnswer,
}) {
  const [answerInput, setAnswerInput] = useState('');
  const [showNumpad, setShowNumpad] = useState(false);
  const inputRef = useRef(null);

  // Auto-focus input on every new active delivery
  useEffect(() => {
    if (deliveryState === 'ACTIVE') {
      setAnswerInput('');
      const focusTimer = setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }, 50);
      return () => clearTimeout(focusTimer);
    }
  }, [deliveryState, question?.id]);

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (deliveryState !== 'ACTIVE') return;
    if (answerInput.trim() === '') return;

    soundEngine.playClick();
    onSubmitAnswer(answerInput.trim());
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleNumpadPress = (digit) => {
    if (deliveryState !== 'ACTIVE') return;
    soundEngine.playClick();
    if (digit === 'BACKSPACE') {
      setAnswerInput((prev) => prev.slice(0, -1));
    } else if (digit === 'CLEAR') {
      setAnswerInput('');
    } else {
      if (answerInput.length < 5) {
        setAnswerInput((prev) => prev + digit);
      }
    }
  };

  const isDanger = timeRemainingMs <= 1200;
  const isInputDisabled = deliveryState !== 'ACTIVE';

  return (
    <div
      className={`w-full glass-panel rounded-2xl p-3.5 sm:p-4 lg:p-5 border transition-all duration-300 shadow-2xl relative overflow-hidden flex flex-col justify-between ${
        isDanger && deliveryState === 'ACTIVE'
          ? 'border-rose-500/80 shadow-rose-500/30'
          : 'border-slate-700/80'
      }`}
    >
      {/* Top Banner: Action Title & Timer */}
      <div className="flex items-center justify-between gap-2 mb-3 border-b border-slate-700/60 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Sparkles size={16} />
          </div>
          <div>
            <h2 className="text-xs sm:text-sm font-sports font-black tracking-widest text-slate-200 uppercase">
              {isPlayerBatting ? 'SOLVE TO HIT THE BALL' : 'SOLVE TO BOWL THE BALL'}
            </h2>
            <p className="text-[10px] sm:text-[11px] text-slate-400">
              {isPlayerBatting
                ? '⚡ Fast = SIX (6) • Good = FOUR (4)'
                : '⚡ Fast = WICKET • Good = DOT BALL'}
            </p>
          </div>
        </div>

        {/* Delivery Countdown Timer */}
        <DeliveryTimer
          timeRemainingMs={timeRemainingMs}
          totalTimeMs={totalTimeMs}
          isActive={deliveryState === 'ACTIVE'}
        />
      </div>

      {/* Main Mathematical Expression Display */}
      <div className="flex flex-col items-center justify-center py-1 sm:py-2">
        {question ? (
          <div className="flex items-center justify-center gap-2 sm:gap-3.5 my-1">
            <div className="px-4 sm:px-6 py-2 sm:py-3 rounded-2xl bg-slate-950/90 border border-slate-800 shadow-inner">
              <span className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-mono-num font-black tracking-wider text-amber-300 text-gold-glow">
                {question.text}
              </span>
            </div>
            <span className="text-2xl sm:text-3xl font-sports font-black text-slate-400">
              =
            </span>
            <div className="w-16 sm:w-24 lg:w-28 h-11 sm:h-14 rounded-2xl bg-slate-900/90 border-2 border-dashed border-amber-400/50 flex items-center justify-center">
              <span className="text-xl sm:text-2xl lg:text-3xl font-mono-num font-black text-white">
                {answerInput || (
                  <span className="text-slate-600 animate-pulse">?</span>
                )}
              </span>
            </div>
          </div>
        ) : (
          <div className="py-4 text-center text-slate-400 font-sports tracking-wide text-sm">
            GETTING NEXT DELIVERY READY...
          </div>
        )}

        {/* Input Form & Action Bar */}
        <form onSubmit={handleSubmit} className="w-full max-w-md mt-3 flex items-center gap-2 sm:gap-2.5">
          <input
            ref={inputRef}
            type="number"
            inputMode="numeric"
            pattern="[0-9]*"
            value={answerInput}
            onChange={(e) => setAnswerInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isInputDisabled}
            placeholder="Type answer..."
            aria-label="Math answer input"
            className="flex-1 bg-slate-950/90 border border-slate-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30 rounded-xl px-3.5 py-2.5 sm:py-3 text-base sm:text-lg font-mono-num font-bold text-center text-white placeholder-slate-600 outline-none transition disabled:opacity-50 disabled:cursor-not-allowed"
          />

          <button
            type="submit"
            disabled={isInputDisabled || answerInput.trim() === ''}
            className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-sports font-extrabold text-sm sm:text-base uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-lg active:scale-95 whitespace-nowrap ${
              isInputDisabled || answerInput.trim() === ''
                ? 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
                : 'bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 glow-gold border border-amber-300'
            }`}
          >
            <span>SUBMIT</span>
            <CornerDownLeft size={16} />
          </button>
        </form>

        {/* Quick Keyboard Tip & Toggle Numpad */}
        <div className="flex items-center justify-between w-full max-w-md mt-2 px-1 text-[11px] text-slate-400">
          <span className="hidden sm:inline text-slate-500">
            Press <kbd className="px-1 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300 font-mono text-[10px]">Enter ↵</kbd> to submit
          </span>
          <button
            type="button"
            onClick={() => setShowNumpad(!showNumpad)}
            className="text-slate-400 hover:text-amber-300 underline transition ml-auto"
          >
            {showNumpad ? 'Hide Numpad' : '📱 On-Screen Numpad'}
          </button>
        </div>

        {/* Mobile / Touch On-Screen Numpad */}
        {showNumpad && (
          <div className="w-full max-w-xs grid grid-cols-3 gap-1.5 mt-2.5 p-2.5 bg-slate-950/90 rounded-xl border border-slate-800 animate-pop-scale">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <button
                key={num}
                type="button"
                disabled={isInputDisabled}
                onClick={() => handleNumpadPress(num.toString())}
                className="py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-mono-num font-bold text-base active:scale-95 transition disabled:opacity-40"
              >
                {num}
              </button>
            ))}
            <button
              type="button"
              disabled={isInputDisabled}
              onClick={() => handleNumpadPress('CLEAR')}
              className="py-2 rounded-lg bg-rose-900/40 hover:bg-rose-800/60 text-rose-300 font-sports font-bold text-xs active:scale-95 transition disabled:opacity-40"
            >
              CLR
            </button>
            <button
              type="button"
              disabled={isInputDisabled}
              onClick={() => handleNumpadPress('0')}
              className="py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-mono-num font-bold text-base active:scale-95 transition disabled:opacity-40"
            >
              0
            </button>
            <button
              type="button"
              disabled={isInputDisabled}
              onClick={() => handleNumpadPress('BACKSPACE')}
              className="py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 flex items-center justify-center active:scale-95 transition disabled:opacity-40"
            >
              <Delete size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
