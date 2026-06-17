import React, { useState } from 'react';
import { Check, AlertCircle } from 'lucide-react';

export function QuestionForm({ step, equipmentState, onAction }) {
  const [inputValue, setInputValue] = useState('');
  const [hasError, setHasError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  
  const action = step.requiredAction;
  const isMultipleChoice = Array.isArray(action.options);

  const handleInputSubmit = (e) => {
    e.preventDefault();
    if (isSuccess) return;

    const numericValue = parseFloat(inputValue);
    
    if (isNaN(numericValue)) {
      setHasError(true);
      return;
    }

    if (numericValue === action.targetValue) {
      triggerSuccess(numericValue);
    } else {
      triggerFailure(numericValue);
    }
  };

  const handleOptionSelect = (option) => {
    if (isSuccess) return;
    setSelectedOption(option);
    
    if (option === action.targetValue) {
      triggerSuccess(option);
    } else {
      triggerFailure(option);
    }
  };

  const triggerSuccess = (value) => {
    setHasError(false);
    setIsSuccess(true);
    setTimeout(() => {
      onAction('value-input', { itemId: action.itemId, value: value });
    }, 1500);
  };

  const triggerFailure = (value) => {
    setHasError(true);
    onAction('value-input', { itemId: action.itemId, value: value });
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white border-4 border-[var(--color-accent-sky)] rounded-3xl shadow-xl w-full max-w-lg mx-auto mt-6 animate-in zoom-in-95 relative overflow-hidden">
      
      {/* Success Overlay Animation */}
      {isSuccess && (
        <div className="absolute inset-0 z-10 bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center animate-in slide-in-from-bottom-4 duration-300">
          <div className="w-16 h-16 bg-[var(--color-accent-green)] rounded-full flex items-center justify-center mb-2 shadow-lg animate-bounce">
            <Check className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-2xl font-extrabold text-[var(--color-accent-green)] font-fredoka">Correct! Great Job!</h3>
        </div>
      )}

      <h4 className="text-xl font-bold text-[var(--color-text-primary)] mb-6 text-center font-fredoka tracking-wide">{step.instruction}</h4>
      
      {isMultipleChoice ? (
        <div className="w-full flex flex-col gap-3">
          {action.options.map((option, idx) => {
            const isSelected = selectedOption === option;
            const isWrong = hasError && isSelected;
            return (
              <button
                key={idx}
                onClick={() => handleOptionSelect(option)}
                disabled={isSuccess}
                className={`w-full py-3 px-4 rounded-2xl font-bold shadow-sm transition-all text-left flex justify-between items-center border-4 active:translate-y-1 active:shadow-none
                  ${isWrong ? 'border-[var(--color-accent-orange)] bg-[var(--color-accent-yellow)]/20 text-[var(--color-accent-orange)] animate-in shake' : 'border-[var(--color-accent-sky)] bg-white hover:border-[var(--color-accent-blue)] hover:bg-[var(--color-bg-base)] text-[var(--color-text-primary)] hover:shadow-md'}`}
              >
                <span>{option}</span>
                {isWrong && <AlertCircle className="w-5 h-5 text-[var(--color-accent-orange)]" />}
              </button>
            );
          })}
        </div>
      ) : (
        <form onSubmit={handleInputSubmit} className="flex flex-col items-center gap-4 w-full">
          <div className="flex items-center justify-center gap-3 w-full">
            <label className="text-sm font-bold text-[var(--color-text-muted)] whitespace-nowrap font-nunito uppercase tracking-widest">
              {action.label || 'Value:'}
            </label>
            <input
              type="number"
              step="any"
              value={inputValue}
              onChange={(e) => { setInputValue(e.target.value); setHasError(false); }}
              placeholder="?"
              disabled={isSuccess}
              className={`w-24 text-center font-nunito font-black text-2xl py-2 px-3 rounded-2xl border-4 outline-none transition-all ${
                hasError ? 'border-[var(--color-accent-orange)] bg-[var(--color-accent-yellow)]/10 text-[var(--color-accent-orange)] focus:border-[var(--color-accent-orange)]' : 'border-[var(--color-accent-sky)] bg-white text-[var(--color-text-primary)] focus:border-[var(--color-accent-blue)] focus:shadow-md'
              }`}
            />
          </div>
          {hasError && (
            <div className="flex items-center text-[var(--color-accent-orange)] font-bold text-sm gap-1 animate-in shake">
              <AlertCircle className="w-5 h-5" />
              <span>Oops! Try again.</span>
            </div>
          )}
          <button
            type="submit"
            disabled={isSuccess}
            className="mt-2 w-full py-3 px-4 bg-[var(--color-accent-yellow)] hover:bg-[var(--color-accent-orange)] disabled:opacity-50 text-white font-fredoka text-lg font-bold rounded-2xl shadow-md transition-all flex justify-center items-center gap-2 active:translate-y-1 active:shadow-none"
          >
            <Check className="w-6 h-6" />
            SUBMIT
          </button>
        </form>
      )}
    </div>
  );
}
