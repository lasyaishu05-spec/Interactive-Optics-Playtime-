import React, { useEffect } from 'react';
import { PartyPopper, RotateCcw, Home, GraduationCap, Star, Award } from 'lucide-react';
import { soundManager } from '../audio/soundManager';
import confetti from 'canvas-confetti';

export function CompletionScreen({ message, takeaways, sessionStats, onRetry, onHome }) {
  useEffect(() => {
    soundManager.playSound('triumphant');
    
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: 0.2, y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: 0.8, y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  const stars = sessionStats?.stars || 1;
  const points = sessionStats?.pointsEarned || 0;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-300">
      <div className="bg-white p-8 max-w-lg w-full text-center flex flex-col items-center rounded-3xl shadow-2xl animate-in zoom-in-95 duration-500">
        
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
          <PartyPopper className="w-10 h-10 text-green-600" />
        </div>
        
        <h2 className="text-3xl font-black text-slate-900 mb-2">Lab Complete!</h2>
        
        {/* Gamification Stats */}
        <div className="flex flex-col items-center mb-6 gap-2">
          <div className="flex gap-1">
            {[1, 2, 3].map(i => (
              <Star 
                key={i} 
                className={`w-8 h-8 ${i <= stars ? 'fill-yellow-400 text-yellow-400' : 'fill-slate-100 text-slate-200'}`} 
              />
            ))}
          </div>
          <div className="flex items-center gap-1.5 text-blue-600 font-bold bg-blue-50 px-4 py-1.5 rounded-full">
            <Award className="w-4 h-4" />
            <span>+{points} Points Earned</span>
          </div>
        </div>

        <p className="text-slate-500 text-lg mb-8">
          {message}
        </p>

        {takeaways && takeaways.length > 0 && (
          <div className="w-full bg-blue-50/50 border border-blue-100 rounded-2xl p-5 mb-8 text-left">
            <div className="flex items-center gap-2 mb-3 text-blue-800 font-bold">
              <GraduationCap className="w-5 h-5" />
              <h3>What You Learned</h3>
            </div>
            <ul className="space-y-3">
              {takeaways.map((item, idx) => (
                <li key={idx} className="flex gap-3 text-slate-700 text-sm leading-relaxed">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span dangerouslySetInnerHTML={{ __html: item }} />
                </li>
              ))}
            </ul>
          </div>
        )}
        
        <div className="flex gap-4 w-full mt-auto">
          <button 
            onClick={onRetry}
            className="flex-1 py-3.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Try Again
          </button>
          <button 
            onClick={onHome}
            className="flex-1 py-3.5 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
