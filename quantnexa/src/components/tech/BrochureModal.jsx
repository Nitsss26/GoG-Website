"use client";
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  FileDown, 
  CheckCircle2, 
  ChevronDown,
  User, 
  Mail, 
  Phone, 
  Check, 
  AlertCircle,
  Briefcase
} from 'lucide-react';

const SERVICES_OPTIONS = [
  { id: 'ai', label: 'AI & Machine Learning Solutions' },
  { id: 'web', label: 'Web & SaaS Architecture' },
  { id: 'mobile', label: 'Mobile App Development (iOS & Android)' },
  { id: 'govtech', label: 'GovTech & Public Infrastructure' },
  { id: 'edtech', label: 'EdTech Platforms & LMS' },
  { id: 'enterprise', label: 'Enterprise Systems (ERP & CRM)' },
  { id: 'blockchain', label: 'Blockchain & Verification Vaults' },
  { id: 'cloud', label: 'Cloud Architecture & Security' }
];

export default function BrochureModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: '',
    services: []
  });
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success'
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close modal on ESC key & prevent body scrolling when open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
      setTimeout(() => {
        setStatus('idle');
        setErrors({});
        setDropdownOpen(false);
      }, 250);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const toggleService = (id) => {
    setFormData(prev => {
      const exists = prev.services.includes(id);
      const nextServices = exists 
        ? prev.services.filter(s => s !== id) 
        : [...prev.services, id];

      if (errors.services && nextServices.length > 0) {
        setErrors(err => ({ ...err, services: null }));
      }
      return { ...prev, services: nextServices };
    });
  };

  const handleSelectAll = () => {
    if (formData.services.length === SERVICES_OPTIONS.length) {
      setFormData(prev => ({ ...prev, services: [] }));
    } else {
      setFormData(prev => ({ ...prev, services: SERVICES_OPTIONS.map(s => s.id) }));
      if (errors.services) {
        setErrors(err => ({ ...err, services: null }));
      }
    }
  };

  const triggerDownload = () => {
    const link = document.createElement('a');
    link.href = '/QuantNexa.pdf';
    link.download = 'QuantNexa-Brochure.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email';
    }
    if (!formData.contact.trim()) {
      newErrors.contact = 'Contact number is required';
    }
    if (formData.services.length === 0) {
      newErrors.services = 'Select at least one service';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    setDropdownOpen(false);

    try {
      // 1. Save lead locally
      const storedLeads = JSON.parse(localStorage.getItem('quantnexa_brochure_leads') || '[]');
      storedLeads.push({
        ...formData,
        submittedAt: new Date().toISOString()
      });
      localStorage.setItem('quantnexa_brochure_leads', JSON.stringify(storedLeads));

      // 2. Transmit to backend
      fetch('/api/brochure-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.contact,
          services: formData.services
        })
      }).catch(() => {});

      // 3. Short animation then trigger download
      await new Promise(resolve => setTimeout(resolve, 600));
      setStatus('success');
      triggerDownload();
    } catch {
      setStatus('success');
      triggerDownload();
    }
  };

  const selectedLabels = SERVICES_OPTIONS
    .filter(s => formData.services.includes(s.id))
    .map(s => s.label);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Compact Modal Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.35, bounce: 0.1 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-[#030905] border border-neon-green/40 rounded-xl shadow-[0_0_40px_rgba(34,255,102,0.15)] overflow-visible z-10 font-mono"
          >
            {/* Top accent line */}
            <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-neon-green to-transparent rounded-t-xl" />

            {/* Header */}
            <div className="px-5 py-4 border-b border-cyber-border/40 flex items-center justify-between">
              <div>
              Our Partnered Institutes */}
                <h3 className="text-lg font-cyber font-bold text-white uppercase tracking-wide">
                  Download <span className="text-neon-green text-neon-glow">Brochure</span>
                </h3>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg border border-cyber-border/40 text-cyber-text hover:text-white hover:border-neon-green/50 hover:bg-neon-green/10 transition-all cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content Area */}
            <div className="p-5">
              {status === 'success' ? (
                /* Success View */
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-6 flex flex-col items-center text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-neon-green/15 border border-neon-green flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(34,255,102,0.3)]">
                    <CheckCircle2 className="w-6 h-6 text-neon-green" />
                  </div>

                  <h4 className="text-base font-cyber font-bold text-white mb-1">
                    Download Started!
                  </h4>
                  <p className="text-xs text-cyber-text mb-4 max-w-xs">
                    Thank you, <span className="text-neon-green font-bold">{formData.name}</span>. The brochure is downloading to your device.
                  </p>

                  <button
                    onClick={triggerDownload}
                    className="text-[11px] text-neon-green hover:underline flex items-center gap-1.5 mb-5 cursor-pointer font-bold"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    Click here if download didn't start automatically
                  </button>

                  <button
                    onClick={onClose}
                    className="px-5 py-2 rounded-lg bg-neon-green text-black font-bold text-xs uppercase tracking-wider hover:bg-neon-emerald transition-all cursor-pointer shadow-[0_0_12px_#22ff66]"
                  >
                    Done
                  </button>
                </motion.div>
              ) : (
                /* Compact Form */
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  {/* Name */}
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-white font-bold mb-1 flex items-center gap-1">
                      <User className="w-3 h-3 text-neon-green" />
                      Name <span className="text-neon-green">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: null });
                      }}
                      className={`w-full bg-black/60 border ${
                        errors.name ? 'border-red-500' : 'border-cyber-border/60 focus:border-neon-green'
                      } rounded-lg px-3 py-2 text-xs text-white placeholder-cyber-text/30 outline-none transition-all`}
                    />
                    {errors.name && (
                      <p className="text-[10px] text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-2.5 h-2.5" /> {errors.name}
                      </p>
                    )}
                  </div>

                  {/* 2-Column: Email & Contact */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Email */}
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-white font-bold mb-1 flex items-center gap-1">
                        <Mail className="w-3 h-3 text-neon-green" />
                        Email <span className="text-neon-green">*</span>
                      </label>
                      <input
                        type="email"
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: null });
                        }}
                        className={`w-full bg-black/60 border ${
                          errors.email ? 'border-red-500' : 'border-cyber-border/60 focus:border-neon-green'
                        } rounded-lg px-3 py-2 text-xs text-white placeholder-cyber-text/30 outline-none transition-all`}
                      />
                      {errors.email && (
                        <p className="text-[10px] text-red-400 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-2.5 h-2.5" /> {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Contact Number */}
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-white font-bold mb-1 flex items-center gap-1">
                        <Phone className="w-3 h-3 text-neon-green" />
                        Contact No. <span className="text-neon-green">*</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 9876543210"
                        value={formData.contact}
                        onChange={(e) => {
                          setFormData({ ...formData, contact: e.target.value });
                          if (errors.contact) setErrors({ ...errors, contact: null });
                        }}
                        className={`w-full bg-black/60 border ${
                          errors.contact ? 'border-red-500' : 'border-cyber-border/60 focus:border-neon-green'
                        } rounded-lg px-3 py-2 text-xs text-white placeholder-cyber-text/30 outline-none transition-all`}
                      />
                      {errors.contact && (
                        <p className="text-[10px] text-red-400 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-2.5 h-2.5" /> {errors.contact}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Multi-Select Dropdown: Services of Interest */}
                  <div className="relative" ref={dropdownRef}>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[10px] uppercase tracking-wider text-white font-bold flex items-center gap-1">
                        <Briefcase className="w-3 h-3 text-neon-green" />
                        Services Interested In <span className="text-neon-green">*</span>
                      </label>
                      {formData.services.length > 0 && (
                        <span className="text-[10px] text-neon-green font-bold">
                          {formData.services.length} selected
                        </span>
                      )}
                    </div>

                    {/* Dropdown Trigger */}
                    <button
                      type="button"
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      className={`w-full bg-black/60 border ${
                        errors.services ? 'border-red-500' : dropdownOpen ? 'border-neon-green' : 'border-cyber-border/60'
                      } rounded-lg px-3 py-2 text-xs text-left flex items-center justify-between transition-all cursor-pointer`}
                    >
                      <span className="truncate pr-2">
                        {formData.services.length === 0 ? (
                          <span className="text-cyber-text/40">Select services...</span>
                        ) : formData.services.length === SERVICES_OPTIONS.length ? (
                          <span className="text-neon-green font-semibold">All Services Selected</span>
                        ) : (
                          <span className="text-white font-medium">
                            {selectedLabels.join(', ')}
                          </span>
                        )}
                      </span>
                      <ChevronDown className={`w-4 h-4 text-cyber-text shrink-0 transition-transform ${dropdownOpen ? 'rotate-180 text-neon-green' : ''}`} />
                    </button>

                    {/* Floating Dropdown Menu */}
                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.15 }}
                          className="absolute left-0 right-0 mt-1.5 bg-[#050b07] border border-neon-green/40 rounded-lg shadow-[0_10px_30px_rgba(0,0,0,0.8)] z-50 overflow-hidden"
                        >
                          {/* Quick selection bar */}
                          <div className="px-3 py-1.5 border-b border-cyber-border/30 bg-black/40 flex items-center justify-between text-[10px]">
                            <span className="text-cyber-text/60">Choose one or more</span>
                            <button
                              type="button"
                              onClick={handleSelectAll}
                              className="text-neon-green hover:underline cursor-pointer font-bold"
                            >
                              {formData.services.length === SERVICES_OPTIONS.length ? 'Deselect All' : 'Select All'}
                            </button>
                          </div>

                          {/* Options List */}
                          <div className="max-h-48 overflow-y-auto p-1.5 space-y-1 scrollbar-thin">
                            {SERVICES_OPTIONS.map((item) => {
                              const isChecked = formData.services.includes(item.id);
                              return (
                                <div
                                  key={item.id}
                                  onClick={() => toggleService(item.id)}
                                  className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-xs cursor-pointer select-none transition-all ${
                                    isChecked
                                      ? 'bg-neon-green/15 text-white font-bold'
                                      : 'text-cyber-text hover:bg-white/5 hover:text-white'
                                  }`}
                                >
                                  <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 ${
                                    isChecked
                                      ? 'bg-neon-green border-neon-green text-black'
                                      : 'border-cyber-border/80 bg-black/60'
                                  }`}>
                                    {isChecked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                                  </div>
                                  <span className="text-[11px] leading-tight">{item.label}</span>
                                </div>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {errors.services && (
                      <p className="text-[10px] text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-2.5 h-2.5" /> {errors.services}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className={`w-full py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        status === 'submitting'
                          ? 'bg-neon-green/40 text-black cursor-not-allowed'
                          : 'bg-neon-green hover:bg-neon-emerald text-black shadow-[0_0_15px_rgba(34,255,102,0.35)] hover:shadow-[0_0_20px_#22ff66]'
                      }`}
                    >
                      {status === 'submitting' ? (
                        <>
                          <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <FileDown className="w-4 h-4 stroke-[2.5]" />
                          <span>Submit & Download Brochure</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
