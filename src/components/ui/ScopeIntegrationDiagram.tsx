/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from 'react';

interface ScopeIntegrationDiagramProps {
  onViewSpecs?: () => void;
}

export const ScopeIntegrationDiagram: React.FC<ScopeIntegrationDiagramProps> = ({ onViewSpecs }) => {
  const [animate, setAnimate] = useState(false);

  // Telemetry packet animation loop
  useEffect(() => {
    const id = setInterval(() => setAnimate((a) => !a), 2000);
    return () => clearInterval(id);
  }, []);

  // Simple CSS animation class (defined in globals.css) will move dots along the path
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <svg viewBox="0 0 400 500" className="w-full h-full overflow-visible">
        {/* Pipeline line */}
        <path d="M 200 80 L 200 250" fill="none" stroke="#888" strokeWidth="2" />
        <path d="M 200 250 C 200 320, 100 320, 100 420" fill="none" stroke="#888" strokeWidth="2" />
        <path d="M 200 250 C 200 320, 300 320, 300 420" fill="none" stroke="#888" strokeWidth="2" />
        
        {/* Nodes */}
        <circle cx="200" cy="80" r="8" fill="#888" />
        <circle cx="200" cy="250" r="8" fill="#888" />
        <circle cx="100" cy="420" r="8" fill="#FFFFFF" />
        <circle cx="300" cy="420" r="8" fill="#CCCCCC" />
        
        {/* Labels */}
        <text x="200" y="55" fontSize="14" fill="#999" className="uppercase" textAnchor="middle">FRONTIER API INPUT</text>
        <text x="220" y="255" fontSize="14" fill="#999" className="uppercase" textAnchor="start">[ STAGE X ENGINE DEPLOY ]</text>
        <text x="320" y="425" fontSize="14" fill="#999" className="uppercase" textAnchor="start">YOUR VPC / CORE</text>
        
        {/* Telemetry packets (optional, since it was horizontal before, we can just omit or make them vertical) */}
        <g className={animate ? 'animate-telemetry' : ''}>
          {/* We'll leave the telemetry out or animate it differently later if needed */}
        </g>
      </svg>
      {/* HUD overlay */}
      <div className="absolute -top-4 left-4 bg-[#0A0A0A]/90 border border-[#333] backdrop-blur text-[#888] px-4 py-2 rounded-md text-xs font-mono tracking-widest z-10 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
        STATUS: <span className="text-[#3b82f6] font-bold ml-1 mr-3">ACTIVE</span>
        LATENCY: <span className="text-[#10b981] font-bold ml-1">&lt; 50ms</span>
      </div>
      {/* Button */}
      <button
        className="absolute bottom-4 right-4 bg-white text-black border border-black px-3 py-1 rounded hover:bg-black hover:text-white transition text-xs font-bold"
        onClick={onViewSpecs}
      >
        View Specs
      </button>
    </div>
  );
};
