import React from 'react';

export function DeploymentTopology() {
  return (
    <div className="w-full max-w-5xl mx-auto px-6 mb-32">
      <h2 className="text-2xl font-bold tracking-wider text-white mb-8 uppercase border-b border-[#333] pb-4">
        Deployment Topology Blueprint
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 bg-[#000000] border border-[#333]">
        <div className="p-8 border-b md:border-b-0 md:border-r border-[#333]">
          <h3 className="text-lg font-bold text-[#FFFFFF] mb-6">Track A: Frontier Cloud Deploy</h3>
          <ul className="space-y-6">
            <li>
              <span className="block text-xs font-bold text-[#666] uppercase mb-1">Infrastructure</span>
              <span className="text-[#CCC]">Hosted in our high-density compute array</span>
            </li>
            <li>
              <span className="block text-xs font-bold text-[#666] uppercase mb-1">Latency</span>
              <span className="text-[#CCC]">~12ms API Boundary</span>
            </li>
            <li>
              <span className="block text-xs font-bold text-[#666] uppercase mb-1">Security</span>
              <span className="text-[#CCC]">TLS 1.3 + Isolated Sandbox</span>
            </li>
            <li>
              <span className="block text-xs font-bold text-[#666] uppercase mb-1">Field Management</span>
              <span className="text-[#CCC]">Managed entirely by Ingress remote engineers</span>
            </li>
          </ul>
        </div>
        <div className="p-8">
          <h3 className="text-lg font-bold text-[#CCCCCC] mb-6">Track B: Local Core VPC Embed</h3>
          <ul className="space-y-6">
            <li>
              <span className="block text-xs font-bold text-[#666] uppercase mb-1">Infrastructure</span>
              <span className="text-[#CCC]">Fully containerized inside your private cloud</span>
            </li>
            <li>
              <span className="block text-xs font-bold text-[#666] uppercase mb-1">Latency</span>
              <span className="text-[#CCC] font-mono text-sm">&lt;1ms Direct Kernel Level</span>
            </li>
            <li>
              <span className="block text-xs font-bold text-[#666] uppercase mb-1">Security</span>
              <span className="text-[#CCC]">Zero Data Exfiltration (Air-gapped compatible)</span>
            </li>
            <li>
              <span className="block text-xs font-bold text-[#666] uppercase mb-1">Field Management</span>
              <span className="text-[#CCC]">Shared terminal with your internal systems team</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
