import React, { useState } from 'react';
import { LabSelector } from './components/LabSelector';
import { LabWorkspace } from './components/LabWorkspace';
import { useGamification } from './hooks/useGamification';

function App() {
  const [activeLab, setActiveLab] = useState(null);
  const gamification = useGamification();

  return (
    <>
      {!activeLab ? (
        <LabSelector 
          onSelectLab={setActiveLab} 
          gameState={gamification.gameState}
        />
      ) : (
        <LabWorkspace 
          config={activeLab} 
          onExit={() => setActiveLab(null)} 
          processLabCompletion={gamification.processLabCompletion}
        />
      )}
    </>
  );
}

export default App;
