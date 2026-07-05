/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from 'react';

export function ScheduleModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    query: ''
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setIsSuccess(true);
      } else {
        console.error('Submission failed');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsSuccess(false); // reset state
    setFormData({ name: '', email: '', query: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      {/* Modal Container */}
      <div 
        className="w-full max-w-lg bg-[#050505] border border-[#333] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="bg-[#111] border-b border-[#333] px-6 py-4 flex justify-between items-center text-white">
          <div className="flex items-center space-x-3">
            <div className="h-2 w-2 bg-[#FFFFFF] rounded-full animate-pulse"></div>
            <h3 className="font-mono text-sm tracking-widest uppercase text-white">Schedule a Deployment</h3>
          </div>
          <button onClick={handleClose} className="text-[#999] hover:text-white transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-8">
          {!isSuccess ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-xs font-mono text-[#888] mb-2">FULL NAME</label>
                  <input 
                    required 
                    type="text" 
                    className="w-full bg-[#111] border border-[#333] text-white p-3 text-sm focus:outline-none focus:border-white transition-colors" 
                    placeholder="Stuart"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#888] mb-2">WORK EMAIL</label>
                  <input 
                    required 
                    type="email" 
                    className="w-full bg-[#111] border border-[#333] text-white p-3 text-sm focus:outline-none focus:border-white transition-colors" 
                    placeholder="stuart@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-[#999] uppercase tracking-wider mb-2">Your Query</label>
                  <textarea 
                    required 
                    rows={4}
                    className="w-full bg-[#111] border border-[#333] text-white p-3 text-sm focus:outline-none focus:border-white transition-colors resize-none" 
                    placeholder="How can we help you?"
                    value={formData.query}
                    onChange={(e) => setFormData({...formData, query: e.target.value})}
                  />
                </div>
              </div>

              <button 
                disabled={isSubmitting}
                type="submit"
                className="w-full bg-white text-black py-4 font-bold tracking-widest uppercase transition-colors hover:bg-[#DDD] flex justify-center items-center mt-6 disabled:opacity-70"
              >
                {isSubmitting ? (
                  <svg className="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : (
                  "Schedule Deployment"
                )}
              </button>
            </form>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-[#111] border border-[#444] rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="text-white w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2 uppercase tracking-widest">Deployment Scheduled</h3>
              <p className="text-[#888] text-sm mb-8">
                Your details have been received securely
              </p>
              <button 
                onClick={handleClose}
                className="border border-[#333] text-[#999] px-6 py-2 font-semibold hover:bg-[#111] hover:text-white transition-colors uppercase tracking-widest text-xs"
              >
                Close Window
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
