/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState, useEffect } from "react";

export function HeroInteractive() {
  const [viewState, setViewState] = useState<'scope' | 'architecture'>('architecture');
  const [hudStatus, setHudStatus] = useState("TOPOLOGY ARCHITECTURE");
  const [hudGoal, setHudGoal] = useState("AIR-GAPPED COMPATIBLE");
  
  // Digit scrambling effect
  useEffect(() => {
    let iterations = 0;
    const finalStatus = viewState === 'scope' ? "PIPELINE MAPPING" : "TOPOLOGY ARCHITECTURE";
    const finalGoal = viewState === 'scope' ? "UNIFIED INGRESS" : "AIR-GAPPED COMPATIBLE";
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
    
    const interval = setInterval(() => {
      setHudStatus(() => finalStatus.split("").map((c, i) => {
        if (i < iterations) return finalStatus[i];
        if (c === " ") return " ";
        return chars[Math.floor(Math.random() * chars.length)];
      }).join(""));
      
      setHudGoal(() => finalGoal.split("").map((c, i) => {
        if (i < iterations) return finalGoal[i];
        if (c === " ") return " ";
        return chars[Math.floor(Math.random() * chars.length)];
      }).join(""));
      
      iterations += 1;
      if (iterations >= Math.max(finalStatus.length, finalGoal.length)) {
        clearInterval(interval);
        setHudStatus(finalStatus);
        setHudGoal(finalGoal);
      }
    }, 30);
    
    return () => clearInterval(interval);
  }, [viewState]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32 items-center">
      {/* Left Column (The Thesis) */}
      <div>
        <h2 className="text-3xl font-bold tracking-wider text-[#2C2D30] mb-4">
          FORWARD DEPLOYED ENGINEERING AT SCALE
        </h2>
        <p className="text-[#666] text-lg mb-8 leading-relaxed">
          We don&apos;t just hand off a PDF or a reference architecture. We embed elite AI engineers directly into your team to take frontier models from API prototype to production-grade deployment.
        </p>
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <button 
            onMouseEnter={() => setViewState('scope')}
            onClick={() => setViewState('scope')}
            className={`border-2 px-6 py-3 font-semibold transition-all ${
              viewState === 'scope' 
              ? 'border-[#FFFFFF] bg-[#FFFFFF] text-white shadow-[0_0_15px_rgba(255,255,255,0.3)]' 
              : 'border-[#CCC] text-[#777] hover:bg-[#F5F5F5]'
            }`}
          >
            [ Scope an Integration ]
          </button>
          <button 
            onMouseEnter={() => setViewState('architecture')}
            onClick={() => setViewState('architecture')}
            className={`border-2 px-6 py-3 font-semibold transition-all ${
              viewState === 'architecture' 
              ? 'border-[#CCCCCC] bg-[#CCCCCC] text-white shadow-[0_0_15px_rgba(200,200,200,0.3)]' 
              : 'border-[#CCC] text-[#777] hover:bg-[#F5F5F5]'
            }`}
          >
            [ View Architecture Specs ]
          </button>
        </div>
      </div>

      {/* Right Column (The Interactive Core) */}
      <div className="relative border border-[#E5E5E5] bg-[#FAFAFA] h-[350px] rounded flex items-center justify-center overflow-hidden group">
        
        {/* HUD */}
        <div className="absolute top-4 left-4 bg-[#000]/90 backdrop-blur border border-[#333] p-3 text-xs font-mono text-[#999] shadow-sm z-20 transition-all">
          <div className="flex items-center justify-between gap-4 mb-1">
            <span>STATUS:</span>
            <span className={`${viewState === 'scope' ? 'text-[#FFF]' : 'text-[#CCC]'} font-bold min-w-[150px] text-right`}>{hudStatus}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span>FLOW:</span>
            <span className={`${viewState === 'scope' ? 'text-[#FFF]' : 'text-[#FFF]'} font-bold min-w-[150px] text-right`}>{hudGoal}</span>
          </div>
          {viewState === 'scope' ? (
             <div className="mt-2 pt-2 border-t border-[#333] text-[10px] text-[#666]">DATA PATH: EXT API -&gt; SECURE KERNEL</div>
          ) : (
             <div className="mt-2 pt-2 border-t border-[#333] text-[10px] text-[#666]">ENCRYPTION: TLS 1.3 KERNEL COMPRESSED</div>
          )}
        </div>
        
        {/* STATE A: Pipeline */}
        <div className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ease-in-out transform ${viewState === 'scope' ? 'opacity-100 scale-100' : 'opacity-0 scale-50 pointer-events-none'}`}>
          <svg viewBox="0 -40 500 340" className="w-full h-full">
             <defs>
                <pattern id="gridScope" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E0E0E0" strokeWidth="1" />
                </pattern>
             </defs>
             <rect x="0" y="-40" width="500" height="340" fill="url(#gridScope)" />
             
             {/* Base Axis Line */}
             <line x1="50" y1="150" x2="450" y2="150" stroke="#E5E5E5" strokeWidth="2" />
             
             {/* Animated Telemetry Streams */}
             <line x1="50" y1="150" x2="450" y2="150" stroke="#888888" strokeWidth="2" strokeDasharray="4,8" className="animate-[dash_1s_linear_infinite]" />
             <line x1="50" y1="140" x2="450" y2="140" stroke="#CCCCCC" strokeWidth="1" strokeDasharray="2,6" className="animate-[dash_0.5s_linear_infinite]" opacity="0.6" />
             <line x1="50" y1="160" x2="450" y2="160" stroke="#CCCCCC" strokeWidth="1" strokeDasharray="2,6" className="animate-[dash_0.5s_linear_infinite]" opacity="0.6" />

             {/* Left Node (Input) */}
             <circle cx="80" cy="150" r="25" fill="#FAFAFA" stroke="#CCCCCC" strokeWidth="2" />
             <circle cx="80" cy="150" r="8" fill="#888888" className="animate-ping" />
             <text x="80" y="105" fontSize="10" fill="#333333" textAnchor="middle" fontWeight="bold" letterSpacing="0.1em">FRONTIER API</text>
             <text x="80" y="195" fontSize="10" fill="#333333" textAnchor="middle" fontWeight="bold" letterSpacing="0.1em">INPUT</text>

             {/* Right Node (VPC Target) */}
             <rect x="380" y="125" width="50" height="50" rx="4" fill="#FAFAFA" stroke="#CCCCCC" strokeWidth="2" />
             <rect x="390" y="135" width="30" height="30" rx="2" fill="#888888" />
             <text x="405" y="105" fontSize="10" fill="#333333" textAnchor="middle" fontWeight="bold" letterSpacing="0.1em">YOUR VPC</text>
             <text x="405" y="195" fontSize="10" fill="#333333" textAnchor="middle" fontWeight="bold" letterSpacing="0.1em">CORE</text>

             {/* Center Bridge (Stage X Embed) */}
             <rect x="200" y="90" width="100" height="120" rx="8" fill="rgba(0, 0, 0, 0.02)" stroke="#AAAAAA" strokeWidth="2" strokeDasharray="4,4" />
             <rect x="220" y="130" width="60" height="40" fill="#2C2D30" />
             <text x="250" y="75" fontSize="11" fill="#333333" textAnchor="middle" fontWeight="bold" letterSpacing="0.05em">STAGE X ENGINE DEPLOY</text>
             
             {/* Floating telemetry dots inside bridge */}
             <circle cx="230" cy="150" r="3" fill="#FFF" className="animate-pulse" />
             <circle cx="250" cy="150" r="3" fill="#FFF" className="animate-pulse" style={{animationDelay: '0.2s'}} />
             <circle cx="270" cy="150" r="3" fill="#FFF" className="animate-pulse" style={{animationDelay: '0.4s'}} />
          </svg>
        </div>

        {/* STATE B: Architecture Topology */}
        <div className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ease-in-out transform ${viewState === 'architecture' ? 'opacity-100 scale-100' : 'opacity-0 scale-150 pointer-events-none'}`}>
          <svg viewBox="-80 -50 500 350" className="w-full h-full">
            {/* Outer Perimeter */}
            <circle cx="250" cy="150" r="130" fill="none" stroke="#CCCCCC" strokeWidth="1" strokeDasharray="10,5" className="animate-[spin_20s_linear_infinite] origin-center" />
            <text x="250" y="30" fontSize="10" fill="#FFFFFF" textAnchor="middle" fontWeight="bold" letterSpacing="0.1em">SANDBOX / EDGE DEPLOY</text>
            
            {/* Middle Layer */}
            <circle cx="250" cy="150" r="80" fill="rgba(0, 0, 0, 0.02)" stroke="#AAAAAA" strokeWidth="2" />
            <circle cx="250" cy="150" r="70" fill="none" stroke="#999999" strokeWidth="1" strokeDasharray="2,4" opacity="0.5" className="animate-[spin_10s_linear_infinite_reverse] origin-center" />
            <text x="250" y="85" fontSize="10" fill="#DDDDDD" textAnchor="middle" fontWeight="bold" letterSpacing="0.05em">EVAL LOOPS &amp; TELEMETRY SHIELD</text>
            
            {/* Inner Core */}
            <path d="M 250 110 L 290 150 L 250 190 L 210 150 Z" fill="#2C2D30" stroke="#2C2D30" strokeWidth="2" />
            <path d="M 250 120 L 280 150 L 250 180 L 220 150 Z" fill="none" stroke="#FFF" strokeWidth="1" strokeDasharray="2,2" className="animate-pulse" />
            <text x="250" y="215" fontSize="10" fill="#FFFFFF" textAnchor="middle" fontWeight="bold" letterSpacing="0.1em">MODEL RUNTIME</text>
            <text x="250" y="230" fontSize="9" fill="#CCCCCC" textAnchor="middle" fontWeight="bold" letterSpacing="0.1em">ZERO EXFILTRATION</text>
          </svg>
        </div>

      </div>
    </div>
  );
}
