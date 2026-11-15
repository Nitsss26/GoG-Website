"use client";
import React, { useState, useEffect } from 'react';
import { Menu, X, ShieldCheck, FileDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';
import BrochureModal from './BrochureModal';

const logoImg = '/assets/tech/QuantNexaLogoFinal.png';

const NAV_ITEMS = [
  { label: 'Home', href: '/', isRoute: true },
  { label: 'About', href: '/aboutnexa', isRoute: true },
  // { label: 'Gov. Partnership', href: '/gov-partnerships', isRoute: true },
  { label: 'Products', href: '#products' },
  { label: 'AI Labs', href: '#ai-labs' },
  { label: 'Metrics', href: '#metrics' },
  { label: 'Contact', href: '#contact' }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [activeItem, setActiveItem] = useState('/tech');
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setActiveItem(pathname);
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      setShowLogo(window.scrollY > window.innerHeight * 0.25);
      
      const isHomePage = pathname === '/' || pathname === '/';
      if (!isHomePage) return;

      if (window.scrollY < window.innerHeight / 3) {
        setActiveItem('/');
        return;
      }

      const scrollPos = window.scrollY + 200;
      for (const item of NAV_ITEMS) {
        if (!item.isRoute) {
          const el = document.querySelector(item.href);
          if (el) {
            const top = el.offsetTop;
            const height = el.offsetHeight;
            if (scrollPos >= top && scrollPos < top + height) {
              setActiveItem(item.href);
            }
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  const handleClick = (e, item) => {
    e.preventDefault();
    setIsOpen(false);
    
    if (item.isRoute) {
      if (item.href === '/') {
        router.push('/');
        setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50);
      } else if (item.href === '/aboutnexa' || item.href === '/gov-partnerships') {
        router.push(item.href);
      }
      return;
    }
    
    const isHomePageClick = pathname === '/' || pathname === '/';
    if (!isHomePageClick) {
      // If we are on about page and click a scroll link, go to home first
      router.push('/');
      // Wait for navigation and then scroll
      setTimeout(() => {
        const target = document.querySelector(item.href);
        if (target) {
          window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
        }
      }, 100);
      return;
    }

    setActiveItem(item.href);
    const target = document.querySelector(item.href);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  const isHome = pathname === '/' || pathname === '/';
  const shouldShowLogo = !isHome || showLogo;

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'glass-panel border-b border-cyber-border/40 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.8)]' 
          : 'bg-transparent py-5 border-b border-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo block */}
          <div className={`transition-all duration-500 ease-in-out ${shouldShowLogo ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none w-0 md:w-auto overflow-hidden'}`}>
            <a href="/" onClick={(e) => handleClick(e, { href: '/', isRoute: true })} className="flex items-center gap-3 group select-none">
              <img src={logoImg} alt="QuantNexa" className="h-10 md:h-11 w-auto object-contain transition-transform duration-300 transform scale-150 md:scale-[1.75] origin-left group-hover:scale-[1.80]" />
            </a>
          </div>

          {/* Desktop nav menu & Brochure CTA */}
          <div className="hidden lg:flex items-center gap-2">
            <div className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeItem === item.href;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleClick(e, item)}
                    className={`relative px-3.5 py-2 font-mono text-[11px] tracking-widest uppercase transition-all duration-300 font-bold ${
                      isActive ? 'text-neon-green text-neon-glow' : 'text-cyber-text hover:text-white'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span 
                        layoutId="navActiveLine"
                        className="absolute bottom-0 left-3 right-3 h-0.5 bg-neon-green shadow-[0_0_8px_#22ff66]"
                      />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Desktop Brochure CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsBrochureOpen(true)}
              className="ml-3 relative inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-neon-green/60 bg-neon-green/10 hover:bg-neon-green text-neon-green hover:text-black font-mono text-[11px] font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_0_12px_rgba(34,255,102,0.25)] hover:shadow-[0_0_22px_#22ff66] cursor-pointer group"
              title="Download QuantNexa Corporate Brochure"
            >
              <FileDown className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
              <span>Brochure</span>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-green"></span>
              </span>
            </motion.button>
          </div>

          {/* Mobile Right Actions: Brochure + Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setIsBrochureOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neon-green/60 bg-neon-green/15 text-neon-green font-mono text-[10px] uppercase font-bold tracking-wider hover:bg-neon-green hover:text-black transition-all cursor-pointer shadow-[0_0_10px_rgba(34,255,102,0.2)]"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Brochure</span>
            </button>

            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg border border-cyber-border/30 bg-black/40 text-white cursor-pointer hover:bg-neon-green/10"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-5 h-5 text-neon-green" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden w-full glass-panel border-t border-cyber-border/30 overflow-hidden"
            >
              <div className="px-4 py-6 flex flex-col gap-3">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleClick(e, item)}
                    className={`py-3 px-4 font-mono text-xs uppercase tracking-widest font-bold border rounded border-transparent transition-all ${
                      activeItem === item.href 
                        ? 'bg-neon-green/10 border-neon-green/30 text-neon-green font-extrabold shadow-[inset_0_0_8px_rgba(34,255,102,0.1)]' 
                        : 'text-cyber-text hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}

                {/* Mobile Drawer Brochure Button */}
                <button
                  onClick={() => {
                    setIsOpen(false);
                    setIsBrochureOpen(true);
                  }}
                  className="mt-2 py-3 px-4 rounded-lg bg-neon-green/15 border border-neon-green text-neon-green font-mono text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(34,255,102,0.2)] hover:bg-neon-green hover:text-black transition-all cursor-pointer"
                >
                  <FileDown className="w-4 h-4" />
                  <span>Download Brochure [PDF]</span>
                </button>

                <div className="flex items-center justify-between border-t border-cyber-border/20 pt-4 px-2">
                  <span className="font-mono text-[9px] text-cyber-text">SYSTEM INTEGRITY: SECURED</span>
                  <ShieldCheck className="w-4 h-4 text-neon-emerald" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Futuristic Brochure Modal */}
      <BrochureModal
        isOpen={isBrochureOpen}
        onClose={() => setIsBrochureOpen(false)}
      />
    </>
  );
}
