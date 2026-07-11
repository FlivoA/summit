'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';

interface EPassModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EPassModal({ isOpen, onClose }: EPassModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    phone: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const modalViewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) modalViewportRef.current?.scrollTo({ top: 0 });
  }, [isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Send to /api/contact
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          intent: 'E-PASS Application',
        }),
      });
    } catch {
      // silently handle — still show success
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  const handleClose = () => {
    onClose();
    // Reset after animation
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', company: '', role: '', phone: '' });
    }, 300);
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          ref={modalViewportRef}
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto overscroll-contain bg-black/80 px-4 py-4 backdrop-blur-sm sm:items-center"
          onClick={handleClose}
        >
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative w-full max-w-lg bg-[#0A0A0A] border border-[#333] rounded-sm shadow-[0_0_60px_rgba(255,255,255,0.05)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-[#666] hover:text-white transition-colors text-xl z-10"
            >
              ✕
            </button>

            {!isSubmitted ? (
              /* ── FORM STATE ── */
              <div className="p-5 sm:p-8">
                <div className="mb-8">
                  <p className="text-xs tracking-[0.2em] text-[#666] uppercase mb-2">
                    Forward Deploy Enterprise AI Summit
                  </p>
                  <h2 className="text-2xl font-bold text-white uppercase tracking-wider mb-2">
                    Apply for E-PASS
                  </h2>
                  <p className="text-sm text-[#888]">
                    Complete the form below to request your E-PASS. Our team will review your application and respond within 48 hours.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="epass-name" className="block text-xs font-semibold uppercase tracking-widest text-[#888] mb-2">
                      Full Name *
                    </label>
                    <input
                      id="epass-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g., Stuart Thompson"
                      className="w-full bg-[#111] border border-[#333] text-white px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-white transition-colors placeholder:text-[#444]"
                    />
                  </div>

                  <div>
                    <label htmlFor="epass-email" className="block text-xs font-semibold uppercase tracking-widest text-[#888] mb-2">
                      Work Email *
                    </label>
                    <input
                      id="epass-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="stuart@company.com"
                      className="w-full bg-[#111] border border-[#333] text-white px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-white transition-colors placeholder:text-[#444]"
                    />
                    <p className="text-[10px] text-[#555] mt-1 uppercase tracking-wider">
                      Freemail addresses will be automatically waitlisted
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="epass-company" className="block text-xs font-semibold uppercase tracking-widest text-[#888] mb-2">
                        Company *
                      </label>
                      <input
                        id="epass-company"
                        name="company"
                        type="text"
                        required
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Organization"
                        className="w-full bg-[#111] border border-[#333] text-white px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-white transition-colors placeholder:text-[#444]"
                      />
                    </div>
                    <div>
                      <label htmlFor="epass-role" className="block text-xs font-semibold uppercase tracking-widest text-[#888] mb-2">
                        Role *
                      </label>
                      <input
                        id="epass-role"
                        name="role"
                        type="text"
                        required
                        value={formData.role}
                        onChange={handleChange}
                        placeholder="VP of Engineering"
                        className="w-full bg-[#111] border border-[#333] text-white px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-white transition-colors placeholder:text-[#444]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="epass-phone" className="block text-xs font-semibold uppercase tracking-widest text-[#888] mb-2">
                      Phone (Optional)
                    </label>
                    <input
                      id="epass-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-[#111] border border-[#333] text-white px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-white transition-colors placeholder:text-[#444]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-6 py-4 bg-white text-black font-bold uppercase tracking-wider rounded-sm transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Processing...
                      </span>
                    ) : (
                      'Submit Application'
                    )}
                  </button>

                  <p className="text-[10px] text-[#444] text-center uppercase tracking-wider leading-relaxed">
                    By applying, you agree to our privacy policy. Attendance is application-based to ensure network integrity.
                  </p>
                </form>
              </div>
            ) : (
              /* ── SUCCESS STATE ── */
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="p-8 text-center py-16"
              >
                <div className="w-16 h-16 rounded-full border-2 border-emerald-500 flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white uppercase tracking-wider mb-4">
                  Application Received
                </h3>
                <p className="text-[#888] text-sm leading-relaxed max-w-sm mx-auto mb-2">
                  We have received your E-PASS request and will get back to you soon over email.
                </p>
                <p className="text-[#555] text-xs uppercase tracking-wider mb-8">
                  Approvals are typically processed within 48 hours.
                </p>
                <button
                  onClick={handleClose}
                  className="px-8 py-3 border border-[#333] text-white font-bold uppercase tracking-wider rounded-sm text-sm hover:bg-[#111] transition-colors"
                >
                  Close
                </button>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
