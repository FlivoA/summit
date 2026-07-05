"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Cog, Zap, ChevronDown } from 'lucide-react';
import WorkflowDAG from './WorkflowDAG';

interface Expectation {
  title: string;
  sector: string;
  bottleneck: string;
  blueprint: string;
  stack: string[];
}

interface IndustrialTearDownsProps {
  expectations: Expectation[];
}

const icons = [Building2, Cog, Zap];

export default function IndustrialTearDowns({ expectations }: IndustrialTearDownsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full py-20 bg-slate-950 text-slate-100 font-sans">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3 text-white">
            Industrial Tear-Downs
          </h2>
          <p className="text-slate-400 text-lg md:text-xl">
            Legacy Bottlenecks vs. Autonomous Execution
          </p>
        </div>

        <div className="space-y-4">
          {expectations.map((exp, index) => {
            const Icon = icons[index % icons.length] || Building2;
            const isOpen = openIndex === index;

            return (
              <WorkflowAccordionItem 
                key={index} 
                index={index}
                item={exp} 
                icon={Icon} 
                isOpen={isOpen} 
                onToggle={() => setOpenIndex(isOpen ? null : index)} 
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WorkflowAccordionItem({ 
  item, 
  icon: Icon, 
  isOpen, 
  onToggle,
  index
}: { 
  item: Expectation; 
  icon: React.ElementType; 
  isOpen: boolean; 
  onToggle: () => void;
  index: number;
}) {
  const [view, setView] = useState<'bottleneck' | 'blueprint'>('bottleneck');

  // Reset to bottleneck view when closing
  React.useEffect(() => {
    if (!isOpen) {
      const timeout = setTimeout(() => setView('bottleneck'), 300);
      return () => clearTimeout(timeout);
    }
  }, [isOpen]);

  return (
    <motion.div 
      className={`border rounded-2xl overflow-hidden bg-slate-900 transition-colors duration-500 ${
        isOpen 
          ? (view === 'blueprint' ? 'border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.08)]' : 'border-amber-500/50 shadow-[0_0_30px_rgba(245,158,11,0.08)]') 
          : 'border-slate-800 hover:border-slate-700'
      }`}
      layout
    >
      <button 
        className="w-full flex items-center justify-between p-5 md:p-6 text-left cursor-pointer focus:outline-none"
        onClick={onToggle}
      >
        <div className="flex items-center gap-4 md:gap-6">
          <div className={`p-3 md:p-4 rounded-xl transition-colors duration-500 ${
            isOpen 
              ? (view === 'blueprint' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400') 
              : 'bg-slate-800 text-slate-400'
          }`}>
            <Icon className="w-6 h-6 md:w-7 md:h-7" />
          </div>
          <div>
            <h3 className={`text-lg md:text-xl font-semibold transition-colors duration-300 ${isOpen ? 'text-white' : 'text-slate-200'}`}>
              {item.title}
            </h3>
            <p className="text-sm text-slate-500 font-medium mt-1">{item.sector}</p>
          </div>
        </div>
        <div className="flex items-center justify-center p-2">
          <ChevronDown className={`w-6 h-6 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="p-5 md:p-8 pt-0 border-t border-slate-800/50">
              
              {/* Toggle Switch */}
              <div className="flex bg-slate-950 rounded-full p-1 border border-slate-800 my-6 w-full max-w-sm">
                <button 
                  className={`flex-1 text-sm py-2.5 rounded-full transition-all duration-300 ${
                    view === 'bottleneck' 
                      ? 'bg-amber-500/20 text-amber-400 font-semibold shadow-[0_0_15px_rgba(245,158,11,0.15)]' 
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                  onClick={() => setView('bottleneck')}
                >
                  Legacy Bottleneck
                </button>
                <button 
                  className={`flex-1 text-sm py-2.5 rounded-full transition-all duration-300 ${
                    view === 'blueprint' 
                      ? 'bg-emerald-500/20 text-emerald-400 font-semibold shadow-[0_0_15px_rgba(16,185,129,0.15)]' 
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                  onClick={() => setView('blueprint')}
                >
                  Autonomous Blueprint
                </button>
              </div>

              {/* Dynamic Content */}
              <div className="relative min-h-[160px]">
                <AnimatePresence mode="wait">
                  {view === 'bottleneck' ? (
                    <motion.div
                      key="bottleneck"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col h-full"
                    >
                      <h4 className="text-lg font-bold text-amber-500 mb-3 flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                        The Problem
                      </h4>
                      <p className="text-slate-300 md:text-lg leading-relaxed">
                        {item.bottleneck}
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="blueprint"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col h-full"
                    >
                      <h4 className="text-lg font-bold text-emerald-400 mb-3 flex items-center gap-2">
                        <Zap className="w-4 h-4 text-emerald-400" />
                        The Solution
                      </h4>
                      <p className="text-slate-300 md:text-lg leading-relaxed">
                        {item.blueprint}
                      </p>

                      <WorkflowDAG activeIndex={index} />
                      
                      {/* Stack */}
                      <div className="mt-auto pt-4 border-t border-slate-800">
                        <div className="flex flex-wrap gap-2">
                          {item.stack.map((tech, idx) => (
                            <span 
                              key={idx} 
                              className="text-xs px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.15)] font-mono tracking-tight"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
