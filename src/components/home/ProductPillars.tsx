"use client";

import React from 'react';

export function ProductPillars() {
  const pillars = [
    {
      title: "Sovereign Compute",
      subtitle: "Air-gapped by default",
      description: "Deploy models directly into your VPC. Zero data leaves your network. Full compliance with SOC2, HIPAA, and GDPR standards out of the box.",
      icon: "shield"
    },
    {
      title: "Agentic CI/CD",
      subtitle: "Code that writes code",
      description: "Integrate autonomous multi-agent swarms into your GitHub Actions. Let models review, test, and refactor code before it hits production.",
      icon: "zap"
    },
    {
      title: "Edge Inference",
      subtitle: "Sub-second latency",
      description: "Route traffic globally to the nearest edge node. Powered by Fireworks AI optimizations to run 70B parameter models with zero lag.",
      icon: "globe"
    }
  ];

  return (
    <section className="w-full max-w-5xl mx-auto px-6 py-32">
      <div className="mb-20">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Foundational Infrastructure <br/>for Specialized Intelligence</h2>
        <p className="text-xl text-[#888888] max-w-3xl">
          Define the frontier of your craft. Own the learning loop that transforms open source models and your data into an edge that sharpens with every iteration.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {pillars.map((pillar, index) => (
          <div 
            key={index} 
            className="group border border-[#222222] bg-[#050505] p-10 hover:bg-[#111111] hover:border-[#444444] transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#3b82f6] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <p className="text-[#3b82f6] text-xs font-bold tracking-[0.2em] uppercase mb-4">{pillar.subtitle}</p>
            <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#3b82f6] transition-colors">{pillar.title}</h3>
            <p className="text-[#888888] leading-relaxed group-hover:text-[#CCCCCC] transition-colors">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
