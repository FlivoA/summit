/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import { motion } from 'framer-motion';

const getBrandLogo = (entity: string) => {
  const name = entity.toLowerCase();
  if (name.includes('google cloud')) {
    return (
      <svg viewBox="0 0 24 24" className="w-12 h-12 fill-[#888888] group-hover:fill-white transition-colors duration-300">
        <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
      </svg>
    );
  }
  if (name.includes('deepmind')) {
    return (
      <svg viewBox="0 0 24 24" className="w-10 h-10 stroke-[#888888] group-hover:stroke-white fill-none transition-colors duration-300" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <circle cx="6" cy="6" r="2" />
        <circle cx="18" cy="6" r="2" />
        <circle cx="6" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
        <line x1="8" y1="8" x2="10.5" y2="10.5" />
        <line x1="16" y1="8" x2="13.5" y2="10.5" />
        <line x1="8" y1="16" x2="10.5" y2="13.5" />
        <line x1="16" y1="16" x2="13.5" y2="13.5" />
      </svg>
    );
  }
  if (name.includes('anthropic')) {
    return (
      <svg viewBox="0 0 24 24" className="w-10 h-10 stroke-[#888888] group-hover:stroke-white fill-none transition-colors duration-300" strokeWidth="1.5">
        <path d="M4 20L12 4L20 20M8 14H16" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name.includes('fireworks')) {
    return (
      <svg viewBox="0 0 24 24" className="w-10 h-10 stroke-[#888888] group-hover:stroke-white fill-none transition-colors duration-300" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="12" cy="12" r="2" className="fill-[#888888] group-hover:fill-white transition-colors duration-300" />
        <path d="M12 4v2M12 18v2M4 12h2M18 12h2M6.34 6.34l1.42 1.42M16.24 16.24l1.42 1.42M6.34 17.66l1.42-1.42M16.24 7.76l1.42-1.42" />
      </svg>
    );
  }
  if (name.includes('nvidia')) {
    return (
      <svg viewBox="0 0 24 24" className="w-10 h-10 stroke-[#888888] group-hover:stroke-white fill-none transition-colors duration-300" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c3.1 0 5.86-1.41 7.73-3.63" />
        <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6c1.66 0 3.16-.67 4.24-1.76" />
        <path d="M12 10c-1.1 0-2 .9-2 2s.9 2 2 2" />
      </svg>
    );
  }
  if (name.includes('meta')) {
    return (
      <svg viewBox="0 0 24 24" className="w-12 h-12 stroke-[#888888] group-hover:stroke-white fill-none transition-colors duration-300" strokeWidth="1.5">
        <path d="M16.5 7.5C13.5 7.5 12 10 12 12C12 14 10.5 16.5 7.5 16.5C4.5 16.5 3 14 3 12C3 10 4.5 7.5 7.5 7.5C10.5 7.5 12 10 12 12C12 14 13.5 16.5 16.5 16.5C19.5 16.5 21 14 21 12C21 10 19.5 7.5 16.5 7.5Z" />
      </svg>
    );
  }
  if (name.includes('openai')) {
    return (
      <svg viewBox="0 0 24 24" className="w-10 h-10 stroke-[#888888] group-hover:stroke-white fill-none transition-colors duration-300" strokeWidth="1.5" strokeLinecap="round">
        <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
        <path d="M12 9c0-3 2-4 4-4s3 2 3 4c0 3-4 6-7 8" />
        <path d="M14.6 10.5c2.6-1.5 4.4-.9 4.9 1s-.9 3.5-3.5 4.5" />
        <path d="M14.6 13.5c2.6 1.5 2.6 3.1 1.1 4s-3.5-.9-4.5-3.5" />
        <path d="M12 15c0 3-2 4-4 4s-3-2-3-4c0-3 4-6 7-8" />
        <path d="M9.4 13.5c-2.6 1.5-4.4 .9-4.9-1s.9-3.5 3.5-4.5" />
        <path d="M9.4 10.5c-2.6-1.5-2.6-3.1-1.1-4s3.5 .9 4.5 3.5" />
      </svg>
    );
  }
  return (
    <span className="text-3xl font-bold text-[#888] font-mono group-hover:text-white transition-colors">
      {entity.charAt(0).toUpperCase()}
    </span>
  );
};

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
                {/* Brand Logo Avatar */}
                <div className="w-24 h-24 rounded-full bg-[#1A1A1A] border-2 border-[#333] flex items-center justify-center mb-6 shadow-inner relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#444] to-transparent opacity-0 group-hover:opacity-30 transition-opacity" />
                  {getBrandLogo(speaker.entity)}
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
