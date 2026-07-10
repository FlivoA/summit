"use client";

import React from 'react';

// Custom corporate SVG logos
const HolcimLogo = () => (
  <svg viewBox="0 0 100 24" className="h-6 fill-white" aria-hidden="true">
    <path d="M10 2c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm0 13c-2.8 0-5-2.2-5-5s2.2-5 5-5 5 2.2 5 5-2.2 5-5 5z" />
    <text x="24" y="16" fontFamily="sans-serif" fontWeight="900" fontSize="14" fill="currentColor" letterSpacing="0.05em">HOLCIM</text>
  </svg>
);

const ShellLogo = () => (
  <svg viewBox="0 0 24 24" className="h-7 fill-white" aria-hidden="true">
    <path d="M12 2C6.5 2 2 6.5 2 12c0 4 2.4 7.4 5.8 9l.2-2.5c-.7-.4-1.3-.9-1.8-1.5-.9-1.1-1.2-2.6-.9-4 .3-1.4 1.2-2.6 2.5-3.2.4-.2.8-.3 1.2-.4l1.3 5.4c-.4.4-.7 1-1 1.6l-.1 1.6c2.4.6 5 .6 7.4 0l-.1-1.6c-.3-.6-.6-1.2-1-1.6l1.3-5.4c.4.1.8.2 1.2.4 1.3.6 2.2 1.8 2.5 3.2.3 1.4 0 2.9-.9 4-.5.6-1.1 1.1-1.8 1.5l.2 2.5c3.4-1.6 5.8-5 5.8-9 0-5.5-4.5-10-10-10zm0 3c.6 0 1.2.1 1.8.3L12.5 10H11.5L10.2 5.3c.6-.2 1.2-.3 1.8-.3z" />
  </svg>
);

const USAFLogo = () => (
  <svg viewBox="0 0 100 28" className="h-7 fill-white" aria-hidden="true">
    {/* Stylized USAF wings and star */}
    <path d="M12 2L4 18h5l3-6 3 6h5L12 2zm0 8l-2 4h4l-2-4z" />
    <text x="26" y="18" fontFamily="sans-serif" fontWeight="900" fontSize="11" fill="currentColor" letterSpacing="0.05em">U.S. AIR FORCE</text>
  </svg>
);

const GPLogo = () => (
  <svg viewBox="0 0 120 24" className="h-6 fill-white" aria-hidden="true">
    {/* stylized GP tree logo and text */}
    <path d="M10 2v14h4v2H6v-2h2V2h2zm4 4c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4h-4V6zm4-2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
    <text x="28" y="16" fontFamily="sans-serif" fontWeight="900" fontSize="11" fill="currentColor" letterSpacing="0.05em">Georgia-Pacific</text>
  </svg>
);

const ConEdLogo = () => (
  <svg viewBox="0 0 100 24" className="h-6 fill-white" aria-hidden="true">
    {/* conEdison style */}
    <circle cx="10" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2.5" />
    <path d="M8 12h4m-2-2v4" stroke="currentColor" strokeWidth="2.5" />
    <text x="24" y="16" fontFamily="sans-serif" fontWeight="bold" fontSize="13" fill="currentColor" letterSpacing="-0.02em">conEdison</text>
  </svg>
);

const BakerHughesLogo = () => (
  <svg viewBox="0 0 120 24" className="h-6 fill-white" aria-hidden="true">
    {/* Baker Hughes interlocking chevrons and text */}
    <path d="M4 6l6 6-6 6M10 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="24" y="16" fontFamily="sans-serif" fontWeight="bold" fontSize="11" fill="currentColor" letterSpacing="0.02em">Baker Hughes</text>
  </svg>
);

export function CustomerResults() {
  const results = [
    {
      logo: HolcimLogo,
      title: "Holcim Redefines the Future of Building with Enterprise AI",
      image: "/images/customers/holcim_facility.png"
    },
    {
      logo: ShellLogo,
      title: "Shell Chooses Stage-X to Digitally Transform Shell",
      image: "/images/customers/shell_offshore.png"
    },
    {
      logo: USAFLogo,
      title: "U.S. Air Force Increases Aircraft Readiness Using Stage-X Readiness",
      image: "/images/customers/usaf_fighter.png"
    },
    {
      logo: GPLogo,
      title: "Georgia-Pacific Optimizes Production and Asset Health",
      image: "/images/customers/gp_factory.png"
    },
    {
      logo: ConEdLogo,
      title: "Con Edison Transforms Energy Efficiency and Grid Reliability",
      image: "/images/customers/coned_skyline.png"
    },
    {
      logo: BakerHughesLogo,
      title: "Baker Hughes Scales Predictive Maintenance Across Operations",
      image: "/images/customers/baker_refinery.png"
    }
  ];

  return (
    <section className="w-full max-w-5xl mx-auto px-6 py-32 border-t border-[#111111]">
      <div className="mb-20">
        <div className="flex items-center space-x-4 mb-6">
          <div className="h-[2px] w-8 bg-white"></div>
          <p className="text-xs tracking-[0.2em] text-[#888888] uppercase font-semibold">
            Proven Performance
          </p>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Driving Results for Customers
        </h2>
        <p className="text-xl text-[#888888] max-w-3xl">
          Leading enterprises globally deploy specialized AI infrastructure to realize massive bottom-line value.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {results.map((result, index) => {
          const Logo = result.logo;
          return (
            <div 
              key={index} 
              className="group flex flex-col bg-[#161616] border border-[#222222] overflow-hidden hover:border-[#444444] transition-all duration-300"
            >
              {/* Top: Image Panel */}
              <div className="relative aspect-video overflow-hidden bg-[#0A0A0A]">
                <img 
                  src={result.image} 
                  alt={result.title} 
                  className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500" 
                />
              </div>

              {/* Bottom: Text Content Panel */}
              <div className="p-8 flex flex-col justify-between flex-grow min-h-[180px]">
                <div>
                  <div className="text-white flex items-center mb-6">
                    <Logo />
                  </div>

                  <h3 className="text-xl font-bold text-white leading-snug tracking-tight mb-2 group-hover:text-gray-300 transition-colors">
                    {result.title}
                  </h3>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
