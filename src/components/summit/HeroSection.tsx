/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { summitConfig } from '@/config/summit';
import EPassModal from '@/components/summit/EPassModal';

export function HeroSection({ eventDetails }: { eventDetails: any }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      {/* Background Glows (Monochrome version of neon) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white opacity-[0.03] blur-[100px] rounded-full pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto z-10"
      >
        <p className="text-xs md:text-sm tracking-[0.2em] text-[#999] font-semibold mb-6">
          {summitConfig.hero.preHeader}
        </p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-8 uppercase"
        >
          {eventDetails.name}
        </motion.h1>
        
        <p className="text-lg md:text-xl text-[#AAA] mb-12 max-w-3xl mx-auto leading-relaxed">
          {summitConfig.hero.subheadline}
        </p>

        <div className="mb-12">
          <p className="text-sm font-mono text-[#666] mb-6 uppercase tracking-wider">
            {summitConfig.hero.techStack.split('\n')[0]}
          </p>
          <div className="flex flex-wrap justify-center gap-6 items-center text-[#CCC] font-bold tracking-widest text-sm">
            {summitConfig.hero.techStack.split('\n')[1].split(' | ').map((tech, i) => (
              <span key={i} className="px-4 py-2 border border-[#333] rounded-sm bg-[#111]">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <motion.div
          whileHover={{ scale: 1.05, textShadow: "0 0 8px rgba(255,255,255,0.8)" }}
          whileTap={{ scale: 0.95 }}
          className="inline-block flex flex-col items-center"
        >
          <div className="text-sm md:text-base font-bold tracking-widest text-[#FFF] mb-6 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] uppercase">
            LIVE IN {eventDetails.location} • {eventDetails.displayDate || eventDetails.date}
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-10 py-4 bg-white text-black font-bold uppercase tracking-wider rounded-sm transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.6)]"
          >
            {summitConfig.hero.cta}
          </button>
        </motion.div>
        
        <p className="mt-6 text-[11px] text-[#555] uppercase tracking-wider">
          {summitConfig.hero.ctaMicrocopy}
        </p>
      </motion.div>

      <EPassModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
