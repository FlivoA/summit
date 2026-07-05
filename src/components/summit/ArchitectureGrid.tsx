/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import { motion } from 'framer-motion';
import { summitConfig } from '@/config/summit';

export function ArchitectureGrid() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-24 px-4 bg-[#050505]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">The Architecture</h2>
          <p className="text-[#888] uppercase tracking-widest text-sm">Autonomous Stack Components</p>
        </div>
        
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {summitConfig.architecture.map((arch, index) => (
            <motion.div 
              key={index} 
              variants={item}
              className="border border-[#222] bg-[#0A0A0A] p-8 rounded-sm hover:border-[#555] transition-colors group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-10 transition-opacity" />
              <h3 className="text-xl font-bold text-white mb-2">{arch.title}</h3>
              <p className="text-sm font-mono text-[#666] mb-4 uppercase">{arch.tech}</p>
              <p className="text-[#999] leading-relaxed">{arch.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
