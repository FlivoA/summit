/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';

export function StageXLogo() {
  return (
    <div className="flex items-center gap-3">
      <span 
        className="text-white text-3xl tracking-wide uppercase" 
        style={{ 
          fontFamily: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
          transform: "scaleY(1.1)" // Slight vertical stretch to match the image's tall blocky look
        }}
      >
        STAGE
      </span>
      
      <svg viewBox="0 0 85 100" className="w-10 h-10 fill-white">
        {/* Left chevron */}
        <polygon points="0,0 30,0 60,50 30,100 0,100 30,50" />
        {/* Right top triangle */}
        <polygon points="55,0 85,0 70,25" />
        {/* Right bottom triangle */}
        <polygon points="55,100 85,100 70,75" />
      </svg>
      
      <span 
        className="text-white text-3xl tracking-wide uppercase" 
        style={{ 
          fontFamily: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
          transform: "scaleY(1.1)"
        }}
      >
        SPACE
      </span>
    </div>
  );
}
