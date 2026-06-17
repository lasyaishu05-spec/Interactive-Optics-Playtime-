import React, { useState } from 'react';
import { useLabEngine } from '../hooks/useLabEngine';
import { EquipmentTray } from './EquipmentTray';
import { LabCanvas } from './LabCanvas';
import { CompletionScreen } from './CompletionScreen';
import { Volume2, VolumeX, ArrowLeft, RotateCcw, Lightbulb } from 'lucide-react';
import { soundManager } from '../audio/soundManager';

export function LabWorkspace({ config, onExit, processLabCompletion }) {
  const {
    currentStep,
    currentStepIndex,
    totalSteps,
    equipmentState,
    isComplete,
    sessionStats,
    handleAction,
    resetLab
  } = useLabEngine(config, processLabCompletion);

  const [isMuted, setIsMuted] = useState(soundManager.isMuted());
  const [selectedItemId, setSelectedItemId] = useState(null);

  const toggleMute = () => {
    setIsMuted(soundManager.toggleMute());
  };

  const handleItemSelect = (itemId) => {
    if (selectedItemId === itemId) {
      setSelectedItemId(null);
    } else {
      setSelectedItemId(itemId);
    }
  };

  const handleActionWrapper = (type, payload) => {
    handleAction(type, payload);
    setSelectedItemId(null); 
  };

  const progressPercent = Math.round((currentStepIndex / totalSteps) * 100);

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-primary)] flex flex-col p-2 md:p-4 gap-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none z-0"></div>
      {/* Top Header */}
      <header className="flex justify-between items-center glass-panel p-3 md:p-4 relative z-10 stagger-1">
        <div className="flex items-center gap-3 md:gap-4">
          <button 
            onClick={onExit}
            className="p-2 hover:bg-[var(--color-accent-sky)]/50 rounded-full text-[var(--color-accent-blue)] transition-all active:scale-95"
            title="Back to Lab Selector"
          >
            <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <div>
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-[var(--color-accent-blue)] bg-[var(--color-accent-sky)]/30 px-3 py-1 rounded-full mb-1 inline-block">
              {config.subject}
            </span>
            <h1 className="text-base md:text-xl font-extrabold text-[var(--color-text-primary)] font-fredoka tracking-wide">
              {config.title}
            </h1>
          </div>
        </div>
        
        <div className="hidden md:flex flex-col items-end mr-4 flex-1 pr-4">
           <div className="flex justify-between w-full max-w-xs mb-1 text-xs font-bold text-[var(--color-text-muted)] font-nunito">
             <span>Step {currentStepIndex + 1} of {totalSteps}</span>
             <span className="text-[var(--color-accent-blue)]">{progressPercent}%</span>
           </div>
           <div className="w-full max-w-xs bg-[var(--color-bg-base)] h-4 rounded-full overflow-hidden border-2 border-[var(--color-accent-sky)] shadow-inner">
             <div 
               className="bg-[var(--color-accent-yellow)] h-full transition-all duration-500 ease-out shadow-sm rounded-r-full" 
               style={{ width: `${progressPercent}%` }} 
             />
           </div>
        </div>

        <div className="flex items-center gap-1 md:gap-2">
          <button 
            onClick={resetLab}
            className="p-2 bg-[var(--color-accent-sky)]/20 hover:bg-[var(--color-accent-sky)]/50 rounded-full text-[var(--color-accent-blue)] transition-all active:scale-95"
            title="Reset Experiment"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
          <button 
            onClick={toggleMute}
            className="p-2 bg-[var(--color-accent-sky)]/20 hover:bg-[var(--color-accent-sky)]/50 rounded-full text-[var(--color-accent-blue)] transition-all active:scale-95"
            title={isMuted ? "Unmute sounds" : "Mute sounds"}
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col max-w-7xl mx-auto w-full gap-4 relative z-10">
        
        {/* Instruction Banner */}
        {!isComplete && currentStep && (
          <div className="bg-white border-4 border-[var(--color-accent-blue)] rounded-3xl p-4 text-[var(--color-text-primary)] flex items-center gap-4 animate-in slide-in-from-top-4 stagger-2 shadow-xl">
            <div className="bg-[var(--color-accent-yellow)]/20 p-3 rounded-2xl flex-shrink-0 border-2 border-[var(--color-accent-yellow)]">
              <Lightbulb className="w-7 h-7 text-[var(--color-accent-orange)]" />
            </div>
            <div>
              <p className="text-sm text-[var(--color-accent-blue)] font-bold uppercase tracking-widest mb-1">Current Instruction</p>
              <h2 className="text-xl md:text-2xl font-bold font-fredoka">{currentStep.instruction}</h2>
            </div>
          </div>
        )}

        {/* Canvas & Tray Layout */}
        <div className="flex-1 flex flex-col gap-4">
          <LabCanvas 
            config={config} 
            equipmentState={equipmentState}
            currentStep={currentStep} 
            onAction={handleActionWrapper}
            selectedItemId={selectedItemId}
          />
          {!isComplete && (
            <EquipmentTray 
              equipment={config.equipment} 
              equipmentState={equipmentState}
              onSelect={handleItemSelect}
              selectedItemId={selectedItemId}
            />
          )}
        </div>
      </div>

      {isComplete && (
        <CompletionScreen 
          message={config.completionMessage} 
          takeaways={config.takeaways}
          sessionStats={sessionStats}
          onRetry={resetLab} 
          onHome={onExit} 
        />
      )}
    </div>
  );
}
