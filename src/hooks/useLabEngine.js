import { useState, useCallback, useRef } from 'react';
import { soundManager } from '../audio/soundManager';

export function useLabEngine(labConfig, processLabCompletion) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [equipmentState, setEquipmentState] = useState(
    labConfig.equipment.reduce((acc, item) => {
      acc[item.id] = { ...item.initialState, id: item.id };
      return acc;
    }, {})
  );
  const [isComplete, setIsComplete] = useState(false);
  const [sessionStats, setSessionStats] = useState(null); // stores result after completion

  // Track mistakes internally (not necessarily causing re-renders)
  const mistakesMadeRef = useRef(0);
  const pointsEarnedRef = useRef(0);

  const currentStep = labConfig.steps[currentStepIndex];

  const handleAction = useCallback((actionType, payload) => {
    soundManager.init();
    
    if (isComplete || !currentStep) return;

    const { requiredAction, onSuccess, onFailure } = currentStep;

    let isSuccess = false;

    if (actionType === 'drag-drop' && requiredAction.type === 'drag-drop') {
      if (payload.itemId === requiredAction.itemId && payload.targetId === requiredAction.targetId) {
        isSuccess = true;
        setEquipmentState(prev => ({
          ...prev,
          [payload.itemId]: { ...prev[payload.itemId], location: payload.targetId }
        }));
      }
    } else if (actionType === 'value-input' && (requiredAction.type === 'value-input' || requiredAction.type === 'question')) {
      if (payload.value === requiredAction.targetValue) {
        isSuccess = true;
      }
    }

    if (isSuccess) {
      soundManager.playSound(onSuccess.sound || 'success');
      
      // Calculate step points
      // Start with 10, deduct for mistakes (minimum 0)
      pointsEarnedRef.current += Math.max(0, 10 - (mistakesMadeRef.current * 2));
      
      if (onSuccess.advanceTo) {
        const nextIndex = labConfig.steps.findIndex(s => s.id === onSuccess.advanceTo);
        if (nextIndex !== -1) {
          setCurrentStepIndex(nextIndex);
        }
      } else {
        setIsComplete(true);
        // Calculate final bonuses
        if (mistakesMadeRef.current === 0) {
          pointsEarnedRef.current += 50; // Bonus for flawless
        }
        
        // Pass to gamification layer if provided
        if (processLabCompletion) {
          const stats = processLabCompletion(labConfig.id, {
            pointsEarned: pointsEarnedRef.current,
            mistakesMade: mistakesMadeRef.current
          });
          setSessionStats(stats);
        }
      }
    } else {
      mistakesMadeRef.current += 1;
      soundManager.playSound(onFailure.sound || 'error');
    }
  }, [currentStep, isComplete, labConfig, processLabCompletion]);

  const resetLab = useCallback(() => {
    setCurrentStepIndex(0);
    setIsComplete(false);
    setSessionStats(null);
    mistakesMadeRef.current = 0;
    pointsEarnedRef.current = 0;
    setEquipmentState(
      labConfig.equipment.reduce((acc, item) => {
        acc[item.id] = { ...item.initialState, id: item.id };
        return acc;
      }, {})
    );
  }, [labConfig]);

  return {
    currentStep,
    currentStepIndex,
    totalSteps: labConfig.steps.length,
    equipmentState,
    isComplete,
    sessionStats,
    handleAction,
    resetLab
  };
}
