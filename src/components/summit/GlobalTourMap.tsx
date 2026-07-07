/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export function GlobalTourMap({ events, activeEventId }: { events: any[], activeEventId: string }) {
  const [hoveredEvent, setHoveredEvent] = useState<string | null>(null);

  // Approximate SVG coordinates for map markers
  const getCoordinates = (location: string) => {
    if (location.includes('San Francisco')) return { x: 180, y: 180 };
    if (location.includes('London')) return { x: 480, y: 150 };
    if (location.includes('Dubai')) return { x: 590, y: 220 };
    if (location.includes('Bengaluru')) return { x: 680, y: 250 };
    if (location.includes('Singapore')) return { x: 740, y: 280 };
    return { x: 500, y: 250 }; // Default center
  };

  return (
    <section className="py-24 px-4 bg-[#020202] border-y border-[#111]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">The Global Tour</h2>
          <p className="text-[#888] uppercase tracking-widest text-sm">Forward Deploy Enterprise AI</p>
        </div>
        
        <div className="relative w-full aspect-video bg-[#050505] border border-[#222] rounded-sm overflow-hidden flex items-center justify-center p-8">
          {/* Abstract SVG Map Background */}
          <svg viewBox="0 0 1000 500" className="w-full h-full opacity-30 absolute inset-0 object-cover">
            {/* Very simple abstract grid and dots representing a high-tech global map */}
            <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <rect width="40" height="40" fill="none" stroke="#222" strokeWidth="1"/>
            </pattern>
            <rect width="1000" height="500" fill="url(#gridPattern)" />
            
            {/* Curved networking lines */}
            <path d="M 590 220 Q 635 150 680 250" fill="none" stroke="#444" strokeWidth="2" strokeDasharray="5,5" className="animate-[dash_10s_linear_infinite]" />
          </svg>

          {/* Markers */}
          {events.map((event) => {
            const coords = getCoordinates(event.location);
            const isActive = event.id === activeEventId;
            const isHovered = hoveredEvent === event.id;

            return (
              <div 
                key={event.id}
                className="absolute"
                style={{ left: `${(coords.x / 1000) * 100}%`, top: `${(coords.y / 500) * 100}%` }}
                onMouseEnter={() => setHoveredEvent(event.id)}
                onMouseLeave={() => setHoveredEvent(null)}
              >
                {/* Marker Pulse */}
                {isActive && (
                  <span className="absolute -inset-3 rounded-full bg-white opacity-20 animate-ping" />
                )}
                
                {/* Marker Dot */}
                <div className={`relative w-4 h-4 rounded-full -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-colors ${isActive ? 'bg-white shadow-[0_0_15px_#FFF]' : 'bg-[#666] hover:bg-[#AAA]'}`} />

                {/* Popup Card */}
                <AnimatePresence>
                  {(isHovered || isActive) && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.9 }}
                      className="absolute z-20 left-1/2 -translate-x-1/2 bottom-full mb-4 w-64 bg-[#0A0A0A] border border-[#333] shadow-2xl p-4 pointer-events-none"
                    >
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#0A0A0A] border-b border-r border-[#333] rotate-45" />
                      <div className="text-[10px] text-[#666] uppercase tracking-widest font-mono mb-2">
                        {event.displayDate}
                      </div>
                      <h3 className="text-sm font-bold text-white leading-snug mb-1">
                        {event.name}
                      </h3>
                      <div className="text-xs text-[#999]">
                        {event.venue ? `${event.venue}, ` : ''}{event.location}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
