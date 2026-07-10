import React from 'react';

export function EmbeddedEngineering() {
  return (
    <div className="w-full max-w-5xl mx-auto px-6 mb-32">
      {/* Header section matching the image styling */}
      <div className="mb-10 text-left">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
          Embedded AI Engineering
        </h2>
        <p className="text-lg text-[#888888] max-w-3xl leading-relaxed">
          We embed with your team, understand your world, and engineer AI solutions that deliver real operational impact.
        </p>
      </div>

      {/* Image container with premium styling */}
      <div className="w-full bg-[#000000] border border-[#222] overflow-hidden rounded-lg shadow-2xl transition-all duration-300 hover:border-[#3b82f6]/50">
        <img 
          src="/images/embedded_engineering.jpg" 
          alt="Embedded AI Engineering Process Diagram" 
          className="w-full h-auto object-cover block"
        />
      </div>
    </div>
  );
}
