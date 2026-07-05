/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import { motion } from 'framer-motion';
import { summitConfig } from '@/config/summit';

export function RetrospectiveSection() {
  return (
    <section className="py-24 px-4 bg-[#020202] border-y border-[#222]">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left: Content */}
          <div>
            <p className="text-xs font-mono text-[#666] tracking-widest uppercase mb-4">
              {summitConfig.retrospective.label}
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {summitConfig.retrospective.headline}
            </h2>
            <p className="text-lg text-[#999] leading-relaxed mb-12">
              {summitConfig.retrospective.description}
            </p>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-8">
              {summitConfig.retrospective.stats.map((stat, i) => (
                <div key={i} className="border-l-2 border-[#333] pl-4">
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-[10px] uppercase tracking-widest text-[#666]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right: Abstract Visual representing SF Summit / Crowd */}
          <div className="relative aspect-square md:aspect-video lg:aspect-square bg-[#050505] border border-[#111] overflow-hidden flex items-center justify-center p-8">
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#222] to-transparent opacity-20" />
            
            {/* Minimalist Tech Graphic representing connected attendees */}
            <svg viewBox="0 0 200 200" className="w-full h-full opacity-60">
              <defs>
                <pattern id="dotGrid" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1" fill="#333" />
                </pattern>
              </defs>
              <rect width="200" height="200" fill="url(#dotGrid)" />
              
              {/* Central node (SF) */}
              <circle cx="100" cy="100" r="40" fill="none" stroke="#555" strokeWidth="1" strokeDasharray="4,4" className="animate-[spin_20s_linear_infinite]" />
              <circle cx="100" cy="100" r="20" fill="#222" />
              <text x="100" y="103" fontSize="8" fill="#FFF" textAnchor="middle" fontWeight="bold">SF &apos;25</text>
              
              {/* Connecting lines simulating high demand/network */}
              <path d="M 100 80 L 50 30 M 100 120 L 160 170 M 120 100 L 180 60 M 80 100 L 20 150 M 100 60 L 120 20 M 100 140 L 70 190" fill="none" stroke="#444" strokeWidth="1" />
              <circle cx="50" cy="30" r="3" fill="#FFF" />
              <circle cx="160" cy="170" r="3" fill="#FFF" />
              <circle cx="180" cy="60" r="3" fill="#FFF" />
              <circle cx="20" cy="150" r="3" fill="#FFF" />
              <circle cx="120" cy="20" r="3" fill="#FFF" />
              <circle cx="70" cy="190" r="3" fill="#FFF" />
            </svg>
            
            {/* Fog overlay to give it that cinematic FOMO edge */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#020202] via-transparent to-transparent opacity-50" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
