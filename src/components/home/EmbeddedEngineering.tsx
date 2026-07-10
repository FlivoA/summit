import React from 'react';

export function EmbeddedEngineering() {
  return (
    <div className="w-full max-w-5xl mx-auto px-6 mb-32">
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
