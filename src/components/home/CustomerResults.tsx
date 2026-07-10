"use client";

import React from 'react';
import { ArrowUpRight, ShieldCheck, Database, Zap, Cpu } from 'lucide-react';

export function CustomerResults() {
  const results = [
    {
      client: "Shell",
      industry: "Energy",
      stat: "13,000+",
      label: "Equipment Monitored Globally",
      description: "Scale predictive maintenance across global assets, minimizing unplanned downtime and optimizing security protocols.",
      outcome: "Hundreds of Millions in Economic Value",
      icon: Cpu,
    },
    {
      client: "Con Edison",
      industry: "Utilities",
      stat: "$854M+",
      label: "Identified Annual Benefits",
      description: "AMI Operations optimization, consolidating 800B+ data points from 27 source systems into a single-pane runtime.",
      outcome: "80% Analyst Productivity Increase",
      icon: Database,
    },
    {
      client: "U.S. Air Force",
      industry: "Defense",
      stat: "40%",
      label: "Reduction in Unscheduled Maintenance",
      description: "Predictive maintenance and contested logistics models, forecasting supply-chain bottlenecks 120 days in advance.",
      outcome: "6% Mission Capability Increase",
      icon: ShieldCheck,
    },
    {
      client: "Enel",
      industry: "Power Grid",
      stat: "47M+",
      label: "Smart Sensors Integrated",
      description: "Unified virtual data lake enabling real-time consumption forecasting, load balancing, and edge-grid analytics.",
      outcome: "15-Minute Increment Forecasting",
      icon: Zap,
    }
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-6 py-32 border-t border-[#111111]">
      <div className="mb-20">
        <div className="flex items-center space-x-4 mb-6">
          <div className="h-[2px] w-8 bg-[#3b82f6]"></div>
          <p className="text-xs tracking-[0.2em] text-[#3b82f6] uppercase font-semibold">
            Realized Impact
          </p>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Driving Results<br/>
          <span className="text-[#666]">for Customers</span>
        </h2>
        <p className="text-xl text-[#888888] max-w-3xl">
          Turnkey Enterprise AI applications delivering targeted economic value and operational resilience at global scale.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {results.map((result, index) => {
          const Icon = result.icon;
          return (
            <div 
              key={index} 
              className="group border border-[#222222] bg-[#050505] p-8 hover:bg-[#111111] hover:border-[#444444] transition-all duration-300 relative overflow-hidden flex flex-col justify-between min-h-[420px]"
            >
              {/* Subtle hover gradient top border */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#3b82f6] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div>
                <div className="flex justify-between items-start mb-6">
                  <span className="text-xs font-mono text-[#666] tracking-[0.15em] uppercase">
                    {result.client} • {result.industry}
                  </span>
                  <Icon className="w-4 h-4 text-[#444] group-hover:text-[#3b82f6] transition-colors" />
                </div>

                <div className="mb-4">
                  <span className="text-5xl md:text-6xl font-bold text-white tracking-tight group-hover:text-[#3b82f6] transition-colors">
                    {result.stat}
                  </span>
                </div>

                <h4 className="text-lg font-semibold text-[#EEEEEE] mb-3 leading-snug">
                  {result.label}
                </h4>

                <p className="text-[#777777] text-sm leading-relaxed group-hover:text-[#AAAAAA] transition-colors mb-6">
                  {result.description}
                </p>
              </div>

              <div className="border-t border-[#1a1a1a] pt-4 mt-auto">
                <span className="text-[10px] font-mono text-[#666] uppercase tracking-wider block mb-1">
                  Targeted Outcome
                </span>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-white group-hover:text-white">
                    {result.outcome}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#444] group-hover:text-white transition-colors" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
