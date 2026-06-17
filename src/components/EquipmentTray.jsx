import React from 'react';
import { DraggableItem } from './DraggableItem';

export function EquipmentTray({ equipment, equipmentState, onSelect, selectedItemId }) {
  return (
    <div className="bg-white rounded-3xl p-4 flex flex-col border-4 border-[var(--color-accent-sky)] shadow-xl relative z-20">
      <h3 className="text-[12px] font-bold text-[var(--color-accent-blue)] mb-4 uppercase tracking-[0.1em] px-2 opacity-90 font-fredoka">Equipment Tray</h3>
      <div className="flex flex-row flex-wrap gap-2 overflow-y-auto max-h-48 md:max-h-full">
        {equipment.map(item => {
          const state = equipmentState[item.id];
          const isUsed = state && state.location;

          return (
            <DraggableItem 
              key={item.id} 
              item={item} 
              onSelect={onSelect} 
              isSelected={selectedItemId === item.id} 
              isUsed={isUsed}
            />
          );
        })}
      </div>
    </div>
  );
}
