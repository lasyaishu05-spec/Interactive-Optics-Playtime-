import React, { useState } from 'react';
import { Check } from 'lucide-react';

export function DropZone({ targetId, onDrop, children, label, isActive, isCompleted }) {
  const [isOver, setIsOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    if (isCompleted) return;
    e.dataTransfer.dropEffect = 'move';
    setIsOver(true);
  };

  const handleDragLeave = () => {
    setIsOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsOver(false);
    if (isCompleted) return;
    const data = e.dataTransfer.getData('application/json');
    if (data) {
      const { itemId } = JSON.parse(data);
      onDrop(itemId, targetId);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => { if (!isCompleted) onDrop(null, targetId); }}
      className={`relative rounded-3xl border-4 transition-all p-4 min-h-[140px] flex flex-col items-center justify-center bg-white/90
        ${isCompleted ? 'border-slate-200 bg-slate-50 cursor-default' : 
          isActive ? 'border-dashed border-[var(--color-accent-orange)] bg-[var(--color-accent-yellow)]/10 cursor-pointer hover:bg-[var(--color-accent-yellow)]/20 ' + (isOver ? 'scale-105 shadow-xl border-solid' : 'animate-bounce shadow-md') : 
          'border-dashed border-[var(--color-accent-sky)] bg-white cursor-pointer hover:border-[var(--color-accent-blue)]/50 hover:shadow-md'} 
        `}
      role={isCompleted ? "presentation" : "button"}
      tabIndex={isCompleted ? -1 : 0}
      aria-label={`Drop target ${label}`}
      onKeyDown={(e) => { if (!isCompleted && (e.key === 'Enter' || e.key === ' ')) onDrop(null, targetId); }}
    >
      <div className="absolute top-0 left-0 w-full flex justify-between items-center px-4 py-2">
        <span className={`text-[12px] font-extrabold uppercase tracking-widest font-fredoka ${isCompleted ? 'text-[var(--color-text-muted)] opacity-50' : isActive ? 'text-[var(--color-accent-orange)]' : 'text-[var(--color-text-muted)]'}`}>
          {label}
        </span>
        {isCompleted && (
          <div className="bg-[var(--color-accent-green)]/20 rounded-full p-1 border-2 border-[var(--color-accent-green)] shadow-sm">
            <Check className="w-4 h-4 text-[var(--color-accent-green)]" />
          </div>
        )}
      </div>
      <div className="w-full h-full flex items-center justify-center pt-4">
        {children}
      </div>
    </div>
  );
}
