import React from 'react';
import { ArrowRight, Clock, BarChart, Star, Award, Zap } from 'lucide-react';
import { getAllLabs } from '../labs/curvedSurfacesConfig';
import { BADGE_DEFS } from '../hooks/useGamification';

export function LabSelector({ onSelectLab, gameState }) {
  const allLabs = getAllLabs();
  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-primary)] flex flex-col items-center relative overflow-hidden">
      
      {/* Background Layers */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none"></div>
      <div className="absolute inset-0 bg-radial-glow pointer-events-none"></div>

      {/* Gamification Header */}
      <div className="w-full bg-white border-b-4 border-[var(--color-accent-sky)] shadow-sm py-4 px-8 flex justify-between items-center z-10 sticky top-0 rounded-none stagger-1">
        <div className="flex items-center gap-3 font-fredoka font-bold text-[var(--color-text-primary)] text-xl">
          <Zap className="text-[var(--color-accent-yellow)] w-7 h-7 animate-bounce" />
          <span className="text-[var(--color-accent-orange)]">{gameState.totalPoints} <span className="text-[var(--color-text-muted)] font-mono text-sm">PTS</span></span>
        </div>
        <div className="flex gap-2 items-center">
          <span className="text-sm font-bold text-[var(--color-accent-blue)] mr-2 uppercase tracking-widest hidden sm:block">Badges</span>
          {gameState.badges.length === 0 && (
            <span className="text-sm text-[var(--color-text-muted)] font-medium">No badges yet</span>
          )}
          {gameState.badges.map(badgeId => {
            const badge = BADGE_DEFS[badgeId];
            return (
              <div key={badgeId} className="w-10 h-10 rounded-full border-4 border-[var(--color-accent-sky)] flex items-center justify-center text-xl bg-white shadow-sm" title={badge.name}>
                {badge.icon}
              </div>
            );
          })}
        </div>
      </div>

      <div className="w-full max-w-[1200px] p-8 md:p-16 flex flex-col items-center z-10">
        
        <div className="text-center mb-16 stagger-2 bg-white/80 backdrop-blur-sm p-8 rounded-[3rem] border-4 border-white shadow-xl">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 font-fredoka text-[var(--color-accent-blue)]">
            PHYSICS LAB
          </h1>
          <p className="text-xl text-[var(--color-text-muted)] font-bold tracking-wide">
            Interactive Optics Playtime!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {allLabs.map((lab, index) => {
            const stars = gameState.labRatings[lab.id] || 0;
            // Apply staggering classes dynamically
            const staggerClass = `stagger-${Math.min(index + 3, 6)}`;
            
            return (
              <div 
                key={lab.id}
                className={`glass-panel p-6 flex flex-col group hover:-translate-y-3 active:translate-y-1 transition-all duration-300 cursor-pointer relative overflow-hidden ${staggerClass} hover:border-[var(--color-accent-blue)]`}
                onClick={() => onSelectLab(lab)}
              >
                {/* Subtle internal gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent-sky)]/0 to-[var(--color-accent-sky)]/30 transition-colors pointer-events-none"></div>

                {/* Star Overlay if completed */}
                {stars > 0 && (
                  <div className="absolute top-4 right-4 flex gap-1 z-10 bg-white/80 p-2 rounded-2xl border-2 border-[var(--color-accent-sky)]">
                    {[1, 2, 3].map(i => (
                      <Star 
                        key={i} 
                        className={`w-5 h-5 ${i <= stars ? 'fill-[var(--color-accent-yellow)] text-[var(--color-accent-orange)]' : 'fill-slate-100 text-slate-300'}`} 
                      />
                    ))}
                  </div>
                )}

                <div className="flex justify-between items-start mb-6 mt-2 relative z-10">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-sm border-4 border-[var(--color-accent-sky)] bg-white group-hover:scale-110 transition-transform bounce">
                    {lab.subjectEmoji || '⚛️'}
                  </div>
                  <span className="px-3 py-1.5 bg-[var(--color-accent-sky)]/30 text-[var(--color-accent-blue)] font-bold uppercase tracking-widest rounded-full mr-12 text-xs">
                    {lab.subject}
                  </span>
                </div>
                
                <h2 className="text-2xl leading-tight font-extrabold mb-3 text-[var(--color-text-primary)] pr-4 font-fredoka group-hover:text-[var(--color-accent-blue)] transition-colors relative z-10">
                  {lab.title}
                </h2>
                
                <p className="text-[var(--color-text-muted)] text-base font-medium mb-8 flex-1 line-clamp-3 leading-relaxed relative z-10">
                  {lab.description}
                </p>
                
                <div className="flex items-center justify-between mt-auto relative z-10 bg-[var(--color-bg-base)] p-3 rounded-2xl border-2 border-[var(--color-accent-sky)]">
                  <div className="flex gap-4">
                     <div className="flex items-center text-sm text-[var(--color-text-muted)] font-bold gap-1.5">
                       <Clock className="w-5 h-5 text-[var(--color-accent-blue)]" />
                       {lab.duration || '5 min'}
                     </div>
                     <div className="flex items-center text-sm text-[var(--color-text-muted)] font-bold gap-1.5">
                       <BarChart className="w-5 h-5 text-[var(--color-accent-blue)]" />
                       {lab.difficulty || 'Beginner'}
                     </div>
                  </div>
                  <div className="flex items-center text-[var(--color-accent-blue)] bg-white rounded-full p-1 shadow-sm">
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
