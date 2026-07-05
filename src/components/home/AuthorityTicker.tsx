"use client";

import React from 'react';

export function AuthorityTicker() {
  const logos = [
    "Google Cloud",
    "Anthropic",
    "GitHub Copilot",
    "Fireworks AI",
    "AWS",
    "OpenAI",
    "Microsoft Azure",
    "Vercel",
  ];

  return (
    <div className="w-full bg-[#0A0A0A] overflow-hidden py-10 relative">
      {/* Gradient Mask */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#000000] to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#000000] to-transparent z-10 pointer-events-none"></div>
      
      <div className="flex w-full items-center">
        <p className="text-[#666666] text-xs font-semibold tracking-[0.2em] uppercase absolute left-1/2 -translate-x-1/2 top-3 z-20 bg-[#000000] px-4">
          Trusted by foundational teams
        </p>
        <div className="flex animate-[scroll_40s_linear_infinite] whitespace-nowrap mt-4">
          {[...logos, ...logos, ...logos].map((logo, index) => (
            <div key={index} className="flex-shrink-0 mx-12">
              <span className="text-xl font-bold text-[#444444] opacity-50 hover:opacity-100 transition-opacity duration-300">
                {logo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
