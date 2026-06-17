import React, { useEffect, useState } from 'react';

// A dynamic SVG simulation of an optical bench
export function OpticsRenderer({ equipmentState, config }) {
  const [animate, setAnimate] = useState(false);

  // Equipment checks
  const hasMirror = !!equipmentState['mirror']?.location;
  
  // Concave Mirror Lab
  const hasCandle = !!equipmentState['candle']?.location;
  const candleLoc = equipmentState['candle']?.location;
  
  // Sunlight Focus Lab
  const hasSunlight = !!equipmentState['sunlight']?.location;
  const hasPaper = !!equipmentState['paper']?.location;

  // Normal Line Lab
  const hasCenterC = !!equipmentState['center_c']?.location;
  const hasNormalLine = !!equipmentState['normal_line']?.location;

  // Optical Constants (in px)
  const P = 600; // Pole of mirror X coordinate
  const axisY = 200; // Principal axis Y coordinate
  
  const f = config?.opticsParams?.f || (hasCandle ? 150 : 100); 
  const C = P - 2 * f; 
  const F = P - f; 

  // Determine u based on candle drag-drop location
  let u = config?.opticsParams?.u || 300; 
  if (hasCandle) {
    if (candleLoc === 'Beyond C') u = 2.5 * f; 
    else if (candleLoc === 'At C') u = 2.0 * f; 
    else if (candleLoc === 'Between C and F') u = 1.5 * f; 
    else if (candleLoc === 'At F') u = 1.0 * f; 
    else if (candleLoc === 'Between F and P') u = 0.5 * f; 
  }

  const objX = P - u; 
  const objHeight = 60; 

  // Math checks
  const isInfinity = Math.abs(u - f) < 0.1;
  const v = isInfinity ? 99999 : (f * u) / (u - f); 
  const isVirtual = v < 0;
  
  const imgX = isInfinity ? -9999 : P - v; 
  const mag = isInfinity ? 0 : -v / u; 
  const imgHeight = isInfinity ? 0 : objHeight * mag;

  // Trigger animations
  useEffect(() => {
    // Reset animation on location change
    setAnimate(false);
    if ((hasMirror && hasCandle) || (hasMirror && hasSunlight) || (hasMirror && hasNormalLine)) {
      const timer = setTimeout(() => setAnimate(true), 100);
      return () => clearTimeout(timer);
    }
  }, [hasMirror, hasCandle, candleLoc, hasSunlight, hasNormalLine]);

  // Utility to make text readable over lines
  const textHalo = { stroke: "#0f172a", strokeWidth: 4, paintOrder: "stroke" };

  return (
    <div className="w-full overflow-x-auto bg-white rounded-[2rem] border-4 border-[var(--color-accent-sky)] flex justify-center items-center p-4 shadow-xl">
      <svg width="800" height="400" className="bg-[#f8fafc] rounded-xl max-w-full h-auto border-2 border-slate-200" viewBox="0 0 800 400">
        
        {/* Grid / Background */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--color-accent-sky)" strokeWidth="1" opacity="0.5"/>
          </pattern>
        </defs>
        <rect width="800" height="400" fill="url(#grid)" />

        {/* Principal Axis */}
        <line x1="0" y1={axisY} x2="800" y2={axisY} stroke="var(--color-accent-blue)" strokeWidth="3" strokeDasharray="8,8" opacity="0.3" />
        <text x="740" y={axisY - 10} fill="var(--color-accent-blue)" fontSize="14" fontWeight="bold" className="font-nunito opacity-50">P Axis</text>

        {/* Mirror (if placed) */}
        {hasMirror && (
          <g className="animate-in zoom-in duration-500 origin-center">
            {/* Mirror Arc (Concave) */}
            <path 
              d={`M ${P + 20} ${axisY - 100} Q ${P - 10} ${axisY} ${P + 20} ${axisY + 100}`} 
              fill="none" 
              stroke="var(--color-accent-blue)" 
              strokeWidth="8" strokeLinecap="round"
            />
            {/* Shading lines on the back */}
            <path d={`M ${P + 22} ${axisY - 80} L ${P + 32} ${axisY - 70} M ${P + 6} ${axisY - 40} L ${P + 16} ${axisY - 30} M ${P - 2} ${axisY} L ${P + 8} ${axisY + 10} M ${P + 6} ${axisY + 40} L ${P + 16} ${axisY + 50} M ${P + 22} ${axisY + 80} L ${P + 32} ${axisY + 90}`} stroke="var(--color-accent-sky)" strokeWidth="3" strokeLinecap="round"/>
            
            <text x={P + 30} y={axisY - 110} fill="var(--color-accent-blue)" fontSize="18" fontWeight="bold" className="font-fredoka">M</text>
            <circle cx={P} cy={axisY} r="5" fill="var(--color-accent-blue)" />
            <text x={P + 10} y={axisY + 20} fill="var(--color-text-muted)" fontSize="14" fontWeight="bold" className="font-nunito">P</text>

            <circle cx={F} cy={axisY} r="6" fill="var(--color-accent-orange)" />
            <text x={F - 5} y={axisY + 25} fill="var(--color-accent-orange)" fontSize="16" fontWeight="bold" className="font-nunito">F</text>

            <circle cx={C} cy={axisY} r="6" fill="var(--color-accent-orange)" />
            <text x={C - 5} y={axisY + 25} fill="var(--color-accent-orange)" fontSize="16" fontWeight="bold" className="font-nunito">C</text>
          </g>
        )}

        {/* LAB 1: Concave Mirror Image Formation */}
        {hasCandle && (
          <g className="animate-in slide-in-from-top duration-500">
            {/* Object Graphic */}
            <rect x={objX - 8} y={axisY - objHeight + 10} width="16" height={objHeight - 10} fill="var(--color-accent-yellow)" rx="4" />
            <path d={`M ${objX} ${axisY - objHeight - 5} Q ${objX + 8} ${axisY - objHeight + 2} ${objX} ${axisY - objHeight + 15} Q ${objX - 8} ${axisY - objHeight + 2} ${objX} ${axisY - objHeight - 5}`} fill="var(--color-accent-orange)" />
            <text x={objX - 25} y={axisY - objHeight - 15} fill="var(--color-text-primary)" fontSize="14" fontWeight="bold" className="font-fredoka tracking-wide">Object</text>
            
            {/* Measurement U */}
            <line x1={objX} y1={axisY + 120} x2={P} y2={axisY + 120} stroke="var(--color-accent-blue)" strokeWidth="3" opacity="0.4" />
            <line x1={objX} y1={axisY + 110} x2={objX} y2={axisY + 130} stroke="var(--color-accent-blue)" strokeWidth="3" opacity="0.4" />
            <line x1={P} y1={axisY + 110} x2={P} y2={axisY + 130} stroke="var(--color-accent-blue)" strokeWidth="3" opacity="0.4" />
            <text x={(objX + P)/2 - 30} y={axisY + 115} fill="var(--color-accent-blue)" fontSize="14" fontWeight="bold" className="font-nunito">U = {u/10}cm</text>
          </g>
        )}

        {animate && hasCandle && (
          <g>
            {/* Ray 1: Parallel to Principal Axis -> Hits Mirror -> Through F */}
            <g className="animate-[dash_1.5s_linear_forwards]">
              <line x1={objX} y1={axisY - objHeight} x2={P} y2={axisY - objHeight} stroke="var(--color-accent-orange)" strokeWidth="4" strokeLinecap="round" strokeDasharray="1000" strokeDashoffset="1000" className="animate-[dash_0.5s_linear_forwards]" />
              
              {/* Reflected real part (goes left, through F) */}
              <line x1={P} y1={axisY - objHeight} x2={P - 800} y2={axisY - objHeight + 800 * (objHeight / f)} stroke="var(--color-accent-orange)" strokeWidth="4" strokeLinecap="round" strokeDasharray="1000" strokeDashoffset="1000" className="animate-[dash_1s_linear_forwards_0.5s]" />
              
              {/* Virtual extension (goes right, if virtual) */}
              {isVirtual && (
                <line x1={P} y1={axisY - objHeight} x2={P + 800} y2={axisY - objHeight - 800 * (objHeight / f)} stroke="var(--color-accent-orange)" strokeWidth="4" strokeDasharray="10,10" className="animate-in fade-in duration-500 delay-1000 fill-mode-both" />
              )}
            </g>

            {/* Ray 2: To Pole P -> Hits Mirror -> Reflects symmetrically */}
            <g>
              <line x1={objX} y1={axisY - objHeight} x2={P} y2={axisY} stroke="var(--color-accent-orange)" strokeWidth="4" strokeLinecap="round" strokeDasharray="1000" strokeDashoffset="1000" className="animate-[dash_0.5s_linear_forwards_0.2s]" />
              
              {/* Reflected real part (goes left) */}
              <line x1={P} y1={axisY} x2={P - 800} y2={axisY + 800 * (objHeight / u)} stroke="var(--color-accent-orange)" strokeWidth="4" strokeLinecap="round" strokeDasharray="1000" strokeDashoffset="1000" className="animate-[dash_1s_linear_forwards_0.7s]" />

              {/* Virtual extension (goes right, if virtual) */}
              {isVirtual && (
                <line x1={P} y1={axisY} x2={P + 800} y2={axisY - 800 * (objHeight / u)} stroke="var(--color-accent-orange)" strokeWidth="4" strokeDasharray="10,10" className="animate-in fade-in duration-500 delay-1000 fill-mode-both" />
              )}
            </g>

            {/* Render Image if not at infinity */}
            {!isInfinity && (
              <g className="animate-in fade-in zoom-in delay-[1500ms] duration-500 fill-mode-both origin-bottom">
                {/* The Image */}
                <rect x={imgX - 4} y={isVirtual ? axisY - imgHeight : axisY} width="8" height={Math.abs(imgHeight) - 5} fill="var(--color-accent-blue)" opacity={isVirtual ? 0.3 : 0.8} rx="3" />
                <path d={`M ${imgX} ${axisY - imgHeight} Q ${imgX + 5} ${axisY - imgHeight + (isVirtual?3:-3)} ${imgX} ${axisY - imgHeight + (isVirtual?8:-8)} Q ${imgX - 5} ${axisY - imgHeight + (isVirtual?3:-3)} ${imgX} ${axisY - imgHeight}`} fill="var(--color-accent-sky)" />
                
                <text x={imgX - 22} y={isVirtual ? axisY - imgHeight - 15 : axisY - imgHeight + 20} fill="var(--color-accent-blue)" fontSize="14" fontWeight="bold" className="font-fredoka tracking-wide">Image</text>
                
                {/* Measurement V */}
                <line x1={imgX} y1={axisY + 150} x2={P} y2={axisY + 150} stroke="var(--color-accent-green)" strokeWidth="3" opacity="0.5" />
                <line x1={imgX} y1={axisY + 140} x2={imgX} y2={axisY + 160} stroke="var(--color-accent-green)" strokeWidth="3" opacity="0.5" />
                <line x1={P} y1={axisY + 140} x2={P} y2={axisY + 160} stroke="var(--color-accent-green)" strokeWidth="3" opacity="0.5" />
                <text x={(imgX + P)/2 - 30} y={axisY + 145} fill="var(--color-accent-green)" fontSize="14" fontWeight="bold" className="font-nunito">V = {Math.abs(v/10).toFixed(1)}cm</text>
              </g>
            )}

            {/* Render Infinity Label */}
            {isInfinity && (
              <g className="animate-in fade-in zoom-in delay-[1500ms] duration-500 fill-mode-both">
                <text x={100} y={axisY + 50} fill="#fde047" fontSize="14" fontWeight="bold" style={textHalo}>Rays are parallel</text>
                <text x={100} y={axisY + 70} fill="#cbd5e1" fontSize="12" style={textHalo}>Image forms at infinity</text>
              </g>
            )}
          </g>
        )}

        {/* LAB 2: Finding Focus Using Sunlight */}
        {animate && hasSunlight && (
           <g>
             <line x1="50" y1={axisY - 60} x2={P - 8} y2={axisY - 60} stroke="#fbbf24" strokeWidth="3" strokeDasharray="1000" strokeDashoffset="1000" className="animate-[dash_1s_linear_forwards]" />
             <polygon points={`${P - 150},${axisY - 65} ${P - 135},${axisY - 60} ${P - 150},${axisY - 55}`} fill="#fbbf24" className="animate-in fade-in delay-500 duration-300 fill-mode-both" />
             <line x1={P - 8} y1={axisY - 60} x2={F - 100} y2={axisY + 60} stroke="#fbbf24" strokeWidth="3" strokeDasharray="1000" strokeDashoffset="1000" className="animate-[dash_1s_linear_forwards_1s]" />
             
             <line x1="50" y1={axisY + 60} x2={P - 8} y2={axisY + 60} stroke="#fbbf24" strokeWidth="3" strokeDasharray="1000" strokeDashoffset="1000" className="animate-[dash_1s_linear_forwards]" />
             <polygon points={`${P - 150},${axisY + 55} ${P - 135},${axisY + 60} ${P - 150},${axisY + 65}`} fill="#fbbf24" className="animate-in fade-in delay-500 duration-300 fill-mode-both" />
             <line x1={P - 8} y1={axisY + 60} x2={F - 100} y2={axisY - 60} stroke="#fbbf24" strokeWidth="3" strokeDasharray="1000" strokeDashoffset="1000" className="animate-[dash_1s_linear_forwards_1s]" />
             
             <text x="80" y={axisY - 75} fill="#fbbf24" fontSize="14" fontWeight="bold" className="animate-in fade-in duration-500 fill-mode-both" style={textHalo}>Parallel Rays from Sun</text>
           </g>
        )}
        {hasPaper && (
          <g className="animate-in slide-in-from-bottom duration-500 delay-[2000ms] fill-mode-both">
            <line x1={F} y1={axisY - 40} x2={F} y2={axisY + 40} stroke="#cbd5e1" strokeWidth="4" />
            <rect x={F - 15} y={axisY + 40} width="30" height="10" fill="#cbd5e1" />
            <text x={F - 18} y={axisY + 65} fill="#cbd5e1" fontSize="12" style={textHalo}>Paper</text>
            <circle cx={F} cy={axisY} r="6" fill="#fbbf24" className="animate-pulse" />
            <line x1={F} y1={axisY - 70} x2={P} y2={axisY - 70} stroke="#94a3b8" strokeWidth="1" />
            <line x1={F} y1={axisY - 75} x2={F} y2={axisY - 65} stroke="#94a3b8" strokeWidth="1" />
            <line x1={P} y1={axisY - 75} x2={P} y2={axisY - 65} stroke="#94a3b8" strokeWidth="1" />
            <text x={(F + P)/2 - 20} y={axisY - 80} fill="#94a3b8" fontSize="12" style={textHalo}>f = 10cm</text>
          </g>
        )}

        {/* LAB 3: Finding Normal */}
        {hasCenterC && (
           <g className="animate-in fade-in duration-500">
             <circle cx={C} cy={axisY} r="8" fill="none" stroke="#f43f5e" strokeWidth="2" className="animate-ping" />
           </g>
        )}
        {animate && hasNormalLine && (
           <g>
             <line x1={C} y1={axisY} x2={P - 15} y2={axisY - 80} stroke="#f43f5e" strokeWidth="3" strokeDasharray="1000" strokeDashoffset="1000" className="animate-[dash_1.5s_linear_forwards]" />
             <text x={(C + P - 15)/2 - 10} y={axisY - 50} fill="#f43f5e" fontSize="14" fontWeight="bold" className="animate-in fade-in delay-[1500ms] fill-mode-both" style={textHalo}>Normal</text>
             <line x1={P - 30} y1={axisY - 110} x2={P + 10} y2={axisY - 30} stroke="#10b981" strokeWidth="2" strokeDasharray="1000" strokeDashoffset="1000" className="animate-[dash_1s_linear_forwards_1.5s]" />
             <text x={P - 60} y={axisY - 100} fill="#10b981" fontSize="12" className="animate-in fade-in delay-[2500ms] fill-mode-both" style={textHalo}>Tangent</text>
             <path d={`M ${P - 15 - 5} ${axisY - 80 + 10} L ${P - 15 - 15} ${axisY - 80 + 5} L ${P - 15 - 10} ${axisY - 80 - 5}`} fill="none" stroke="#f43f5e" strokeWidth="2" className="animate-in fade-in delay-[2500ms] fill-mode-both" />
           </g>
        )}

      </svg>
    </div>
  );
}
