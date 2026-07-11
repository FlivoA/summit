import React from 'react';
import Link from 'next/link';
import { StageXLogo } from '@/components/ui/StageXLogo';

export function GlobalFooter() {
  return (
    <footer className="bg-[#050505] border-t border-[#222222] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <div className="mb-4">
              <Link href="https://stage-x.space" className="inline-block">
                <StageXLogo />
              </Link>
            </div>
            <p className="text-[#777777] text-sm leading-relaxed">
              Forward Deploy Enterprise Infrastructure Space Anywhere
            </p>
          </div>



          <div className="md:justify-self-end">
            <h4 className="text-[#EEEEEE] text-sm font-semibold tracking-wider uppercase mb-4">Resources</h4>
            <ul className="space-y-3">
              <li><Link href="/docs" className="text-[#888888] hover:text-white text-sm transition-colors">Documentation</Link></li>
              <li><Link href="/api-references" target="_blank" className="text-[#888888] hover:text-white text-sm transition-colors">API Reference</Link></li>
              <li><Link href="/events/dubai" className="text-[#888888] hover:text-white text-sm transition-colors">Global Summits</Link></li>
            </ul>
          </div>



        </div>
        
        <div className="border-t border-[#222222] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#666666] text-xs">
            &copy; {new Date().getFullYear()} Stage-X Systems. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="https://x.com/StageXSpace" target="_blank" rel="noopener noreferrer" className="text-[#666666] hover:text-white text-sm transition-colors">X / Twitter</Link>
            <Link href="https://github.com/StageXSpace" target="_blank" rel="noopener noreferrer" className="text-[#666666] hover:text-white text-sm transition-colors">GitHub</Link>
            <Link href="https://discord.gg/dajd6BmDZ" target="_blank" rel="noopener noreferrer" className="text-[#666666] hover:text-white text-sm transition-colors">Discord</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
