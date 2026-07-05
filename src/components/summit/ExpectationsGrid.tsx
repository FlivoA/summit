/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import { motion } from 'framer-motion';
import { Building2, Cog, Zap } from 'lucide-react';

export function ExpectationsGrid({ expectations }: { expectations: any[] }) {
  const icons = [Building2, Cog, Zap];

  return (
    <section className="py-24 px-4 bg-[#050505]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Core Expectations</h2>
          <p className="text-[#888] uppercase tracking-widest text-sm">What You Will Witness</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {expectations.map((exp: string, index: number) => {
            const hasColon = exp.includes(':');
            const title = hasColon ? exp.split(':')[0] : exp;
            const description = hasColon ? exp.substring(exp.indexOf(':') + 1).trim() : '';
            const Icon = icons[index % icons.length];

            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="border border-[#222] bg-[#0A0A0A] p-8 rounded-sm hover:border-[#555] transition-colors group relative overflow-hidden flex flex-col items-start"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-10 transition-opacity" />
                <div className="mb-6 p-4 bg-[#111] rounded-full text-white group-hover:text-blue-400 group-hover:bg-[#1a1a1a] transition-colors">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 leading-snug">{title}</h3>
                {description && <p className="text-[#999] leading-relaxed mt-auto text-sm">{description}</p>}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
