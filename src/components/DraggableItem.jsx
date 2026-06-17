import React from 'react';

export function DraggableItem({ item, onSelect, isSelected, isUsed }) {
  const handleDragStart = (e) => {
    e.dataTransfer.setData('application/json', JSON.stringify({ itemId: item.id }));
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onClick={() => onSelect(item.id)}
      className={`flex flex-col items-center justify-center p-3 m-2 rounded-2xl cursor-grab active:cursor-grabbing border-4 transition-all active:translate-y-1 active:shadow-none ${
        isSelected 
          ? 'border-[var(--color-accent-blue)] bg-[var(--color-accent-sky)]/30 scale-105 shadow-md' 
          : 'bg-white border-white hover:border-[var(--color-accent-sky)] hover:bg-[var(--color-bg-base)] shadow-sm hover:shadow-md hover:-translate-y-1'
      }`}
      role="button"
      tabIndex={0}
      aria-label={`Select ${item.name}`}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onSelect(item.id); }}
    >
      <span className={`text-4xl mb-2 drop-shadow-sm ${isUsed ? 'opacity-30 grayscale' : 'hover:scale-110 transition-transform'}`}>{item.icon}</span>
      <span className={`text-[11px] text-center font-bold font-nunito tracking-wide ${isUsed ? 'text-[var(--color-text-muted)] opacity-50' : 'text-[var(--color-text-primary)]'}`}>{item.name}</span>
    </div>
  );
}
