/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import { motion } from 'framer-motion';

export function ScheduleTimeline({ agendaItems }: { agendaItems: any[] }) {
  return (
    <section className="py-24 px-4 bg-[#000000]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">The Schedule</h2>
          <p className="text-[#888] uppercase tracking-widest text-sm">Master Deployment Agenda</p>
        </div>
        
        <div className="relative pl-4 md:pl-0 flex flex-col space-y-12 pb-12">
          {/* Vertical center line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[1px] bg-[#333] pointer-events-none" />

          {agendaItems.map((event, index) => {
            const isLeft = index % 2 === 0;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: isLeft ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1 }}
                className={`relative pl-8 md:pl-0 w-full md:w-1/2 flex flex-col group ${
                  isLeft 
                    ? 'md:self-start md:text-right md:items-end md:pr-12' 
                    : 'md:self-end md:text-left md:items-start md:pl-12 md:ml-auto'
                }`}
              >
                {/* Dot */}
                <div className={`absolute top-1.5 w-[10px] h-[10px] rounded-full bg-[#111] border-2 border-[#555] group-hover:border-white group-hover:bg-white transition-colors z-10 ${
                  isLeft
                    ? 'left-[-5px] md:left-auto md:right-[-5px]'
                    : 'left-[-5px] md:right-auto md:left-[-5px]'
                }`} />
                
                <div className="text-sm font-mono text-[#888] mb-1">{event.time}</div>
                <div className="text-lg text-white font-medium mb-2">{event.title}</div>
                <p className="text-sm text-[#999] mb-3">{event.description}</p>
                <div className={`flex flex-wrap gap-2 ${isLeft ? 'md:justify-end' : 'md:justify-start'}`}>
                  {event.techUsed.map((tech: string, i: number) => (
                    <span key={i} className="text-[10px] uppercase font-bold tracking-widest text-black bg-white px-2 py-1 rounded-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
