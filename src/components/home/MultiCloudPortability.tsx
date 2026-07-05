import React from 'react';

export function MultiCloudPortability() {
  return (
    <div className="w-full max-w-4xl mx-auto border border-[#333] bg-[#000000] rounded shadow-sm p-8 mb-12">
      <h2 className="text-xl font-bold tracking-wider text-white mb-8 uppercase text-center">Multi-Cloud Portability</h2>
      <div className="w-full flex justify-center relative overflow-hidden">
        <svg viewBox="0 0 800 350" className="w-full h-auto max-w-3xl">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#666"></path>
            </marker>
          </defs>
          <path d="M 400 160 L 140 80" fill="none" stroke="#333" strokeWidth="2" strokeDasharray="4,4" markerEnd="url(#arrow)"></path>
          <path d="M 400 160 L 310 80" fill="none" stroke="#333" strokeWidth="2" strokeDasharray="4,4" markerEnd="url(#arrow)"></path>
          <path d="M 400 160 L 480 80" fill="none" stroke="#333" strokeWidth="2" strokeDasharray="4,4" markerEnd="url(#arrow)"></path>
          <path d="M 400 160 L 670 80" fill="none" stroke="#333" strokeWidth="2" strokeDasharray="4,4" markerEnd="url(#arrow)"></path>
          <path d="M 400 270 L 400 215" fill="none" stroke="#333" strokeWidth="2" strokeDasharray="4,4" markerEnd="url(#arrow)"></path>
          <path d="M 400 160 L 140 80" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="4,12" className="animate-[dash_2s_linear_infinite]"></path>
          <path d="M 400 160 L 310 80" fill="none" stroke="#CCCCCC" strokeWidth="2" strokeDasharray="4,12" className="animate-[dash_2s_linear_infinite]" style={{animationDelay: '0.25s'}}></path>
          <path d="M 400 160 L 480 80" fill="none" stroke="#999" strokeWidth="2" strokeDasharray="4,12" className="animate-[dash_2s_linear_infinite]" style={{animationDelay: '0.5s'}}></path>
          <path d="M 400 160 L 670 80" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="4,12" className="animate-[dash_2s_linear_infinite]" style={{animationDelay: '0.75s'}}></path>
          <path d="M 400 270 L 400 215" fill="none" stroke="#CCCCCC" strokeWidth="2" strokeDasharray="4,12" className="animate-[dash_2s_linear_infinite]"></path>
          <rect x="90" y="40" width="100" height="40" rx="4" fill="#111" stroke="#333" strokeWidth="2"></rect>
          <text x="140" y="65" fontSize="14" fill="#FFF" textAnchor="middle" fontWeight="bold">AWS VPC</text>
          <rect x="260" y="40" width="100" height="40" rx="4" fill="#111" stroke="#333" strokeWidth="2"></rect>
          <text x="310" y="65" fontSize="14" fill="#FFF" textAnchor="middle" fontWeight="bold">GCP VPC</text>
          <rect x="430" y="40" width="100" height="40" rx="4" fill="#111" stroke="#333" strokeWidth="2"></rect>
          <text x="480" y="65" fontSize="14" fill="#FFF" textAnchor="middle" fontWeight="bold">AZURE VNET</text>
          <rect x="580" y="40" width="180" height="40" rx="4" fill="#111" stroke="#333" strokeWidth="2"></rect>
          <text x="670" y="65" fontSize="14" fill="#FFF" textAnchor="middle" fontWeight="bold">ON-PREM ENTERPRISE</text>
          <rect x="300" y="160" width="200" height="50" rx="4" fill="#2C2D30" stroke="#2C2D30" strokeWidth="2"></rect>
          <text x="400" y="190" fontSize="16" fill="#FFF" textAnchor="middle" fontWeight="bold" letterSpacing="0.1em">FD TEAM EMBED</text>
          <rect x="300" y="270" width="200" height="40" rx="4" fill="#111" stroke="#333" strokeWidth="2"></rect>
          <text x="400" y="295" fontSize="14" fill="#FFF" textAnchor="middle" fontWeight="bold">FRONTIER MODEL API</text>
        </svg>
      </div>
    </div>
  );
}
