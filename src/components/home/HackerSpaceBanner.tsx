import React from 'react';

export function HackerSpaceBanner() {
  return (
    <div className="h-full p-16 lg:p-24 bg-[#000000] flex flex-col justify-between text-center min-h-[380px]">
      <div>
        <h2 className="text-4xl lg:text-5xl font-bold mb-4">
          Hacker<br/>
          <span className="text-[#666]">Space</span>
        </h2>
        <p className="text-[#888] tracking-widest uppercase text-sm mb-10">
          Collaborate • Build • Launch • Scale • Deploy
        </p>
      </div>
      <div className="flex justify-center mt-auto">
        <a href="https://hacker-space.stage-x.space" className="border border-[#555] bg-transparent text-[#FFF] font-bold uppercase tracking-widest px-10 py-4 hover:bg-[#FFF] hover:text-black transition-colors">
          Explore Hacker Space
        </a>
      </div>
    </div>
  );
}
