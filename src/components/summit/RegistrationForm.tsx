'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export function RegistrationForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDispatching, setIsDispatching] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsDispatching(true);
    
    // Simulate network request
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setIsDispatching(false);
    setIsSubmitted(true);
  };

  return (
    <section className="py-24 px-4 bg-[#000000]">
      <div className="max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div 
              key="form"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="border border-[#333] bg-[#000] p-8 md:p-12 shadow-2xl relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-5 blur-sm -z-10" />

              <div className="text-center mb-10">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 uppercase tracking-tight">Contact Us</h3>
                <p className="text-[#888] text-sm leading-relaxed max-w-xl mx-auto">
                  Please provide your details and query below Our engineering team will get back to you shortly
                </p>
              </div>

              <form className="space-y-6" onSubmit={handleSubmit}>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-[10px] font-mono uppercase tracking-wider text-[#999]">Full Name</label>
                    <input required type="text" id="name" className="w-full bg-[#111] border border-[#333] text-white p-3 text-sm focus:outline-none focus:border-white transition-colors" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-[10px] font-mono uppercase tracking-wider text-[#999]">Email Address</label>
                    <input required type="email" id="email" className="w-full bg-[#111] border border-[#333] text-white p-3 text-sm focus:outline-none focus:border-white transition-colors" />
                  </div>
                </div>

                <div className="flex flex-col gap-2 pt-2">
                  <label htmlFor="query" className="text-[10px] font-mono uppercase tracking-wider text-[#999]">
                    Your Query
                  </label>
                  <textarea 
                    required
                    id="query" 
                    rows={6} 
                    placeholder="How can we help you?"
                    className="w-full bg-[#111] border border-[#333] text-white p-3 text-sm focus:outline-none focus:border-white transition-colors resize-none placeholder:text-[#444]"
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isDispatching}
                  className="w-full bg-white text-black font-bold uppercase tracking-widest py-4 mt-8 hover:bg-[#DDD] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                >
                  {isDispatching ? (
                    <>
                      <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      SUBMITTING...
                    </>
                  ) : (
                    "SUBMIT"
                  )}
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="border border-[#333] bg-[#0A0A0A] p-12 shadow-2xl relative text-center flex flex-col items-center justify-center min-h-[400px]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#222] via-[#0A0A0A] to-[#0A0A0A] opacity-50 pointer-events-none" />
              
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
                className="w-16 h-16 rounded-full bg-[#111] border border-[#444] flex items-center justify-center mb-8"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </motion.div>

              <h3 className="text-xl md:text-2xl font-bold text-white mb-2 uppercase tracking-widest">Query Submitted</h3>
              <p className="text-[#888] text-sm mb-8">We have successfully received your details</p>
              
              <p className="text-[11px] text-[#666] max-w-md mx-auto leading-relaxed uppercase tracking-wider">
                Our team will review your query and reach out to you at the provided email address shortly
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
