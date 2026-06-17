import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'lab_gamification_state';

const defaultState = {
  totalPoints: 0,
  badges: [],
  labRatings: {} // { [labId]: starCount (1-3) }
};

export const BADGE_DEFS = {
  FIRST_LAB: { id: 'FIRST_LAB', name: 'First Lab Complete', icon: '🌟' },
  NO_MISTAKES: { id: 'NO_MISTAKES', name: 'Flawless Execution', icon: '🎯' },
  THREE_LABS: { id: 'THREE_LABS', name: 'Dedicated Scientist', icon: '🔬' },
};

export function useGamification() {
  const [gameState, setGameState] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : defaultState;
    } catch {
      return defaultState;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
  }, [gameState]);

  const awardBadge = useCallback((badgeId) => {
    setGameState(prev => {
      if (prev.badges.includes(badgeId)) return prev;
      return { ...prev, badges: [...prev.badges, badgeId] };
    });
  }, []);

  const addPoints = useCallback((points) => {
    if (points <= 0) return;
    setGameState(prev => ({ ...prev, totalPoints: prev.totalPoints + points }));
  }, []);

  const saveLabRating = useCallback((labId, stars) => {
    setGameState(prev => {
      const currentStars = prev.labRatings[labId] || 0;
      // Only update if the new rating is higher
      if (stars > currentStars) {
        return {
          ...prev,
          labRatings: { ...prev.labRatings, [labId]: stars }
        };
      }
      return prev;
    });
  }, []);

  const processLabCompletion = useCallback((labId, stats) => {
    const { pointsEarned, mistakesMade, isFirstCompletion } = stats;
    
    // Calculate Stars
    let stars = 1;
    if (mistakesMade === 0) stars = 3;
    else if (mistakesMade <= 2) stars = 2;

    // Apply updates
    addPoints(pointsEarned);
    saveLabRating(labId, stars);

    // Check Badges
    awardBadge(BADGE_DEFS.FIRST_LAB.id); // Awarded on any completion
    if (mistakesMade === 0) {
      awardBadge(BADGE_DEFS.NO_MISTAKES.id);
    }
    
    // We defer the 3-lab badge logic or check it via state:
    setGameState(prev => {
      if (Object.keys(prev.labRatings).length >= 3 && !prev.badges.includes(BADGE_DEFS.THREE_LABS.id)) {
        return { ...prev, badges: [...prev.badges, BADGE_DEFS.THREE_LABS.id] };
      }
      return prev;
    });

    return { stars, pointsEarned }; // Return what was earned this session for the UI
  }, [addPoints, saveLabRating, awardBadge]);

  return {
    gameState,
    processLabCompletion,
    // exposing directly for any debug/reset if needed
    resetGame: () => setGameState(defaultState)
  };
}
