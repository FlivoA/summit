/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from "react";

export function QuantumButton({ onClick }: { onClick?: () => void }) {
  const [isClicking, setIsClicking] = useState(false);

  const handleClick = () => {
    setIsClicking(true);
    setTimeout(() => {
      setIsClicking(false);
      if (onClick) onClick();
    }, 150);
  };

  return (
    <button
      onClick={handleClick}
      className={`
        relative group overflow-hidden px-8 py-3 bg-transparent 
        border border-[#FFFFFF] transition-all duration-300 font-mono font-bold
        ${isClicking ? "bg-white border-white scale-95" : ""}
      `}
    >
      {/* Glitch Overlay */}
      {isClicking && (
        <div className="absolute inset-0 flex flex-wrap content-start overflow-hidden opacity-30 z-20 pointer-events-none">
           {Array.from({length: 40}).map((_, i) => (
             <span key={i} className="text-[6px] leading-[6px] text-black w-3 h-2 block opacity-50">
               {i % 2 === 0 ? '1' : '0'}
             </span>
           ))}
        </div>
      )}

      {/* Scanning Line */}
      <div className="absolute top-0 bottom-0 left-[-100%] w-1/2 bg-gradient-to-r from-transparent via-[#FFFFFF]/40 to-transparent group-hover:animate-scan z-0 pointer-events-none" />

      {/* Content wrapper */}
      <div className="relative z-10 flex items-center justify-center gap-2">
        {/* Left Bracket */}
        <span className="text-[#FFFFFF] opacity-70 group-hover:opacity-100 group-hover:-translate-x-1 transition-all duration-300">
          [
        </span>

        {/* Text */}
        <span className="text-[#FFFFFF] opacity-70 group-hover:opacity-100 group-hover:text-white group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] transition-all duration-300 tracking-wide">
          Start an engagement
        </span>

        {/* Right Bracket */}
        <span className="text-[#FFFFFF] opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
          ]
        </span>
      </div>
    </button>
  );
}
