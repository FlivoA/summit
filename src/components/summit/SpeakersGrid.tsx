/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import { motion } from 'framer-motion';

export function SpeakersGrid({ speakers }: { speakers: any[] }) {
  return (
    <section className="py-24 px-4 bg-[#000000]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">The Stack & Speakers</h2>
          <p className="text-[#888] uppercase tracking-widest text-sm">Frontier Deployment Partners</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {speakers.map((speaker, index) => {
            // Generate fallback monogram based on the first letter of the entity
            const monogram = speaker.entity.charAt(0).toUpperCase();
            const isDeepMind = speaker.entity === "Google DeepMind";

            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`flex flex-col items-center text-center p-6 border border-[#222] bg-[#050505] hover:bg-[#111] transition-colors ${
                  isDeepMind ? 'md:col-span-2 lg:col-span-1 lg:col-start-2 md:max-w-[350px] md:mx-auto md:w-full lg:max-w-none' : ''
                }`}
              >
                {/* Fallback Monogram Avatar */}
                <div className="w-24 h-24 rounded-full bg-[#1A1A1A] border-2 border-[#333] flex items-center justify-center mb-6 shadow-inner relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#444] to-transparent opacity-0 group-hover:opacity-30 transition-opacity" />
                  <span className="text-3xl font-bold text-[#888] font-mono group-hover:text-white transition-colors">
                    {monogram}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-1">{speaker.entity}</h3>
                <p className="text-xs text-[#FFF] uppercase tracking-widest bg-[#222] px-3 py-1 rounded-sm mb-4">
                  {speaker.technology}
                </p>
                <p className="text-[#888] text-sm font-semibold mb-2">{speaker.role}</p>
                <p className="text-[#666] text-xs leading-relaxed border-t border-[#222] pt-4 mt-2 w-full">
                  {speaker.deliverable}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
