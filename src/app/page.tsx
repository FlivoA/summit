"use client";

import React, { useState } from "react";
import { QuantumButton } from "@/components/ui/QuantumButton";
import { ScheduleModal } from "@/components/ui/ScheduleModal";
import { HeroInteractive } from "@/components/ui/HeroInteractive";
import { ScopeIntegrationDiagram } from "@/components/ui/ScopeIntegrationDiagram";
import { AuthorityTicker } from "@/components/home/AuthorityTicker";
import { ProductPillars } from "@/components/home/ProductPillars";
import { DeploymentTopology } from "@/components/home/DeploymentTopology";
import { MultiCloudPortability } from "@/components/home/MultiCloudPortability";
import { GlobalSummitsBanner } from "@/components/home/GlobalSummitsBanner";
import { HackerSpaceBanner } from "@/components/home/HackerSpaceBanner";
import { CustomerResults } from "@/components/home/CustomerResults";
import { EmbeddedEngineering } from "@/components/home/EmbeddedEngineering";


export default function Home() {
  const [activePhase, setActivePhase] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const scrollToHowItWorks = () => {
    document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-[#000000] text-[#FFFFFF] font-sans flex flex-col selection:bg-[#FFFFFF] selection:text-white">

      {/* Landing Hero */}
      <main className="flex flex-col items-center justify-center px-6 pt-24 pb-16 max-w-5xl mx-auto w-full">
        <div className="w-full">
          {/* Subheading */}
          <div className="flex items-center space-x-4 mb-6">
            <div className="h-[2px] w-8 bg-[#FFFFFF]"></div>
            <p className="text-xs tracking-[0.2em] text-[#9A9A9A] uppercase font-semibold">
              Forward Deployed Enterprise
            </p>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8 text-[#E8E6E1] capitalize">
            <span className="text-[#FFFFFF]">Forward Deploy</span> Any{" "}
            <span className="text-[#CCCCCC]">Frontier Models In Any Enterprise Space</span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-[#767676] leading-relaxed max-w-2xl mb-12">
            The sandbox era is over. Join elite AI Architects deploying multi-agent infrastructure into high-margin physical industries—from sovereign real estate compliance to zero-latency precision manufacturing.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-24 items-center">
            <QuantumButton onClick={() => setIsModalOpen(true)} />
            <button 
              onClick={scrollToHowItWorks}
              className="border border-[#555] text-[#555] px-8 py-3 hover:bg-[#555] hover:text-white transition-colors font-medium"
            >
              See How It Works
            </button>
          </div>



          {/* Symbolic Diagram */}
          <div className="w-full flex justify-center mt-12 opacity-80 mb-32">
            <HeroInteractive />
          </div>
        </div>
      </main>

      <AuthorityTicker />
      <ProductPillars />
      <CustomerResults />

      {/* Deep Tech Section */}
      <section id="how-it-works" className="w-full max-w-5xl mx-auto px-6 py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-end">
          <div>
            <h2 className="text-4xl font-bold mb-8">Architected for<br/><span className="text-[#888]">Zero Trust</span></h2>
            <p className="text-[#666] leading-relaxed mb-6 text-lg">
              When working with sovereign data, you cannot rely on public API endpoints. 
              We use <strong className="text-white">orchestrator space</strong> to provision isolated, 
              single-tenant clusters directly onto your own cloud perimeter.
            </p>
            <div className="space-y-4">
              <div className="border border-[#222] p-4 bg-[#0A0A0A]">
                <p className="text-sm font-mono text-[#888]">Data Residency</p>
                <p className="text-white mt-1">100% weights and telemetry stored in your region</p>
              </div>
              <div className="border border-[#222] p-4 bg-[#0A0A0A]">
                <p className="text-sm font-mono text-[#888]">Air-Gapped Clusters</p>
                <p className="text-white mt-1">Isolated inference nodes disconnected from external routing</p>
              </div>
            </div>
          </div>
          
          <div className="relative h-[400px] w-full border border-[#222] bg-[#050505] overflow-hidden flex items-center justify-center p-8">
             <ScopeIntegrationDiagram />
          </div>
        </div>
      </section>

      {/* The Protocol */}
      <section className="w-full bg-[#050505] py-32">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">The Implementation Protocol</h2>
            <p className="text-[#666] max-w-xl">We don't do consultants. We deploy engineers. Here is the operational sequence.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div 
              onMouseEnter={() => setActivePhase(1)}
              className={`p-6 cursor-pointer border transition-all duration-300 ${activePhase === 1 ? 'border-[#FFFFFF] bg-[#111] shadow-sm' : 'border-[#222] bg-[#050505] opacity-50 hover:opacity-80'}`}
            >
              <div className="flex justify-between items-center mb-4">
                <span className={`text-sm font-mono ${activePhase === 1 ? 'text-[#FFFFFF]' : 'text-[#999]'}`}>[PHASE 01]</span>
                <span className="text-[#444]">01</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Scope & Ingest</h3>
              <p className="text-[#666] text-sm leading-relaxed">
                We ingest your raw data schema, map the regulatory boundaries, and define the loss function for the final deployment
              </p>
            </div>

            <div 
              onMouseEnter={() => setActivePhase(2)}
              className={`p-6 cursor-pointer border transition-all duration-300 ${activePhase === 2 ? 'border-[#FFFFFF] bg-[#111] shadow-sm' : 'border-[#222] bg-[#050505] opacity-50 hover:opacity-80'}`}
            >
              <div className="flex justify-between items-center mb-4">
                <span className={`text-sm font-mono ${activePhase === 2 ? 'text-[#FFFFFF]' : 'text-[#999]'}`}>[PHASE 02]</span>
                <span className="text-[#444]">02</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Orchestration</h3>
              <p className="text-[#666] text-sm leading-relaxed">
                Multi-agent generation of the routing logic. Anthropic Claude parses context while Fireworks handles raw throughput.
              </p>
            </div>

            <div 
              onMouseEnter={() => setActivePhase(3)}
              className={`p-6 cursor-pointer border transition-all duration-300 ${activePhase === 3 ? 'border-[#FFFFFF] bg-[#111] shadow-sm' : 'border-[#222] bg-[#050505] opacity-50 hover:opacity-80'}`}
            >
              <div className="flex justify-between items-center mb-4">
                <span className={`text-sm font-mono ${activePhase === 3 ? 'text-[#FFFFFF]' : 'text-[#999]'}`}>[PHASE 03]</span>
                <span className="text-[#444]">03</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Production Hand-off</h3>
              <p className="text-[#666] text-sm leading-relaxed">
                CI/CD pipelines are locked. Weight tensors are frozen. We hand over the keys to the cluster and exit the VPC.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-[#050505]">
        <MultiCloudPortability />
        <DeploymentTopology />
        <EmbeddedEngineering />
      </div>



      <ScheduleModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-[#1a1a1a]">
        <div className="flex flex-col justify-between p-16 lg:p-24 bg-[#000000] border-b lg:border-b-0 lg:border-r border-[#1a1a1a] text-center h-full min-h-[380px]">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">Start<br/><span className="text-[#666]">orchestrating</span></h2>
            <p className="text-[#888] tracking-widest uppercase text-sm mb-10">
              AWS • GCP • Azure • On-Premises
            </p>
          </div>
          <div className="flex justify-center mt-auto">
            <button onClick={() => setIsModalOpen(true)} className="border border-[#555] bg-transparent text-[#FFF] font-bold uppercase tracking-widest px-10 py-4 hover:bg-[#FFF] hover:text-black transition-colors">
              Start An Engagement
            </button>
          </div>
        </div>
        <div className="border-b lg:border-b-0 lg:border-r border-[#1a1a1a]">
          <GlobalSummitsBanner />
        </div>
        <div>
          <HackerSpaceBanner />
        </div>
      </div>
    </div>
  );
}
