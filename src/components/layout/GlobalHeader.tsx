"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { StageXLogo } from '@/components/ui/StageXLogo';
import EPassModal from '@/components/summit/EPassModal';

export function GlobalHeader() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLoginClick = () => {
    setIsModalOpen(true);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#000000]/80 backdrop-blur-md border-b border-[#222222]">
      <div className="flex h-16 items-center justify-between px-6 lg:px-12">
          
          {/* Logo */}
          <div className="flex items-center">
            <Link href="https://stage-x.space" className="flex-shrink-0">
              <StageXLogo />
            </Link>
          </div>

          {/* Right CTA */}
          <div className="flex items-center gap-4">
            <button 
              onClick={handleLoginClick}
              className="text-sm font-medium bg-[#FFFFFF] text-[#000000] px-4 py-2 hover:bg-[#CCCCCC] transition-colors shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.2)]"
            >
              Get Started
            </button>
          </div>

        </div>
        <EPassModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </header>
  );
}
