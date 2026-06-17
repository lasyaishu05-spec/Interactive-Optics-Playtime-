import React from 'react';
import { DropZone } from './DropZone';
import { QuestionForm } from './QuestionForm';
import { OpticsRenderer } from './simulations/OpticsRenderer';

export function LabCanvas({ config, equipmentState, currentStep, onAction, selectedItemId }) {
  // Extract all unique targets from drag-drop steps
  const dragDropTargets = Array.from(new Set(
    config.steps
      .filter(s => s.requiredAction.type === 'drag-drop')
      .map(s => s.requiredAction.targetId)
  ));

  const getItemsInTarget = (targetId) => {
    return config.equipment.filter(item => {
      const state = equipmentState[item.id];
      return state && state.location === targetId;
    });
  };

  const handleDrop = (itemId, targetId) => {
    const idToMove = itemId || selectedItemId;
    if (idToMove) {
      onAction('drag-drop', { itemId: idToMove, targetId });
    }
  };

  const activeTargetId = currentStep?.requiredAction?.type === 'drag-drop' ? currentStep.requiredAction.targetId : null;
  const isQuestionStep = currentStep?.requiredAction?.type === 'question';

  // Determine if we need to render the dynamic simulation
  const isOpticsSimulation = config.simulationRenderer === 'optics';

  return (
    <div className="flex-1 p-4 md:p-8 relative flex flex-col gap-8 glass-panel min-h-[500px]">
      
      {/* Simulation Renderer (if specified in config) */}
      {isOpticsSimulation && (
        <div className="w-full mb-4">
          <OpticsRenderer equipmentState={equipmentState} config={config} />
        </div>
      )}

      {/* Dynamic Drop Zones */}
      <div className="flex-1 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-max">
        {dragDropTargets.map(targetId => {
          const itemsHere = getItemsInTarget(targetId);
          const isCompleted = itemsHere.length > 0;
          
          return (
            <DropZone 
              key={targetId} 
              targetId={targetId} 
              onDrop={handleDrop} 
              label={targetId.replace('-', ' ')}
              isActive={activeTargetId === targetId}
              isCompleted={isCompleted}
            >
              <div className="flex flex-wrap gap-2 justify-center items-center h-full">
                {itemsHere.map(item => (
                  <div 
                    key={item.id} 
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('application/json', JSON.stringify({ itemId: item.id }));
                      e.dataTransfer.effectAllowed = 'move';
                    }}
                    className="flex flex-col items-center justify-center animate-in zoom-in duration-300 cursor-grab active:cursor-grabbing hover:scale-110 transition-transform"
                  >
                    <span className="text-4xl drop-shadow-md">{item.icon}</span>
                    <span className="text-[10px] font-bold text-[var(--color-text-primary)] bg-white/80 px-2 py-0.5 rounded-full shadow-sm mt-1 border border-slate-200">{item.name}</span>
                  </div>
                ))}
              </div>
            </DropZone>
          );
        })}
      </div>

      {/* Render active question form if current step requires it */}
      {isQuestionStep && (
        <QuestionForm 
          key={currentStep.id}
          step={currentStep} 
          equipmentState={equipmentState} 
          onAction={onAction} 
        />
      )}

    </div>
  );
}
