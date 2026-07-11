"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Cog, Zap } from 'lucide-react';
import WorkflowDAG from './WorkflowDAG';

interface Expectation {
  title: string;
  sector: string;
  bottleneck: string;
  blueprint: string;
  stack: string[];
}

interface IndustrialTearDownsProps {
  expectations: (Expectation | string)[];
}

const icons = [Building2, Cog, Zap];

export default function IndustrialTearDowns({ expectations }: IndustrialTearDownsProps) {
  return (
    <section className="w-full py-24 bg-[#000000] text-[#CCCCCC] font-sans border-t border-[#222222]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-white uppercase">
            Industrial Tear-Downs
          </h2>
          <p className="text-[#888888] text-xs font-mono tracking-[0.2em] uppercase max-w-2xl mx-auto">
            Legacy Bottlenecks vs. Autonomous Execution
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {expectations.map((exp, index) => {
            const Icon = icons[index % icons.length] || Building2;
            return (
              <WorkflowCard 
                key={index} 
                index={index}
                item={exp} 
                icon={Icon} 
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WorkflowCard({ 
  item, 
  icon: Icon, 
  index
}: { 
  item: any; 
  icon: React.ElementType; 
  index: number;
}) {
  const [view, setView] = useState<'bottleneck' | 'blueprint'>('bottleneck');

  const isString = typeof item === 'string';

  if (isString) {
    const hasColon = item.includes(':');
    const title = hasColon ? item.split(':')[0] : item;
    const description = hasColon ? item.substring(item.indexOf(':') + 1).trim() : '';

    return (
      <div className="border border-[#222222] bg-[#050505] hover:bg-[#111111] p-6 rounded transition-all duration-300 flex flex-col min-h-[280px]">
        <div className="flex items-center gap-4 mb-6">
          <div className="p-3 bg-[#111111] text-[#888888] border border-[#222222]">
            <Icon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white uppercase tracking-wide leading-snug">
              {title}
            </h3>
          </div>
        </div>
        {description && (
          <p className="text-[#888888] text-sm leading-relaxed mt-2">
            {description}
          </p>
        )}
      </div>
    );
  }

  return (
    <div 
      className={`border p-6 bg-[#050505] transition-all duration-300 flex flex-col min-h-[500px] ${
        view === 'blueprint' 
          ? 'border-white/40 shadow-[0_0_30px_rgba(255,255,255,0.03)]' 
          : 'border-[#222222] hover:border-[#444444]'
      }`}
    >
      <div className="flex items-center gap-4 mb-6">
        <div className={`p-3 border transition-colors duration-300 ${
          view === 'blueprint' ? 'bg-[#111111] text-white border-white/20' : 'bg-[#111111] text-[#888888] border-[#222222]'
        }`}>
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white uppercase tracking-wide leading-snug">
            {item.title}
          </h3>
          <p className="text-[10px] text-[#888888] font-mono tracking-wider uppercase mt-1">{item.sector}</p>
        </div>
      </div>

      {/* Toggle Switch */}
      <div className="flex bg-[#000000] p-1 border border-[#222222] mb-6 w-full">
        <button 
          className={`flex-1 text-[10px] font-mono py-2 uppercase tracking-wider transition-all duration-300 ${
            view === 'bottleneck' 
              ? 'bg-white text-black font-bold' 
              : 'text-[#888888] hover:text-white'
          }`}
          onClick={() => setView('bottleneck')}
        >
          Legacy Bottleneck
        </button>
        <button 
          className={`flex-1 text-[10px] font-mono py-2 uppercase tracking-wider transition-all duration-300 ${
            view === 'blueprint' 
              ? 'bg-white text-black font-bold' 
              : 'text-[#888888] hover:text-white'
          }`}
          onClick={() => setView('blueprint')}
        >
          Autonomous Blueprint
        </button>
      </div>

      {/* Dynamic Content */}
      <div className="flex-grow flex flex-col">
        <AnimatePresence mode="wait">
          {view === 'bottleneck' ? (
            <motion.div
              key="bottleneck"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
              className="flex flex-col flex-grow"
            >
              <h4 className="text-[10px] font-mono tracking-widest text-[#888888] mb-3 uppercase flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#f59e0b] animate-pulse" />
                The Problem
              </h4>
              <p className="text-[#CCCCCC] text-sm leading-relaxed mb-4">
                {item.bottleneck}
              </p>

              <div className="mt-auto">
                <WorkflowDAG activeIndex={index} className="h-[200px]" isLegacy={true} />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="blueprint"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
              className="flex flex-col flex-grow"
            >
              <h4 className="text-[10px] font-mono tracking-widest text-white mb-3 uppercase flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-white" />
                The Solution
              </h4>
              <p className="text-[#CCCCCC] text-sm leading-relaxed mb-4">
                {item.blueprint}
              </p>

              <div className="mt-auto">
                <WorkflowDAG activeIndex={index} className="h-[200px]" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Stack */}
      <div className="mt-6 pt-4 border-t border-[#222222]">
        <div className="flex flex-wrap gap-1.5">
          {item.stack.map((tech: string, idx: number) => (
            <span 
              key={idx} 
              className="text-[10px] px-2.5 py-1 bg-[#111111] text-[#CCCCCC] border border-[#222222] font-mono tracking-tight"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
