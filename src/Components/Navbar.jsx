import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Theme state
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Check local storage (Default to light mode)
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
      if (!savedTheme) localStorage.setItem('theme', 'light');
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'Industries', id: 'industries' },
    { name: 'About', id: 'aboutus' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-[var(--bg-main)]/70 backdrop-blur-xl border-b border-[var(--border-color)] py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center cursor-pointer relative z-50" onClick={() => scrollTo('home')}>
          <img src="/Images/Weblixa_Header.svg" alt="Weblixa Logo" className="h-10 md:h-12 object-contain" />
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button key={link.name} onClick={() => scrollTo(link.id)} className="relative group text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors">
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--color-primary-blue)] transition-all group-hover:w-full"></span>
            </button>
          ))}
          
          <button onClick={toggleTheme} className="w-10 h-10 rounded-full flex items-center justify-center bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[var(--text-muted)] hover:text-[var(--text-main)] transition-all" aria-label="Toggle Theme">
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button onClick={() => scrollTo('contact')} className="px-6 py-2.5 bg-gradient-to-r from-[#1c79bf] to-[#2563eb] hover:scale-105 text-white rounded-full text-sm font-bold transition-all shadow-[0_4px_15px_rgba(28,121,191,0.3)] hover:shadow-[0_8px_25px_rgba(28,121,191,0.5)]">
            Contact Us
          </button>
        </div>

        {/* Mobile Nav Toggle */}
        <div className="md:hidden flex items-center gap-3 relative z-50">
          <button onClick={toggleTheme} className="w-10 h-10 rounded-full flex items-center justify-center bg-black/5 dark:bg-white/5 backdrop-blur-md border border-[var(--border-color)] text-[var(--text-main)] transition-colors">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button 
            className="w-10 h-10 rounded-full flex items-center justify-center bg-black/5 dark:bg-white/5 backdrop-blur-md border border-[var(--border-color)] text-[var(--text-main)] transition-colors" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden fixed inset-0 bg-black/20 dark:bg-black/40 backdrop-blur-sm z-40"
            />
            
            {/* Menu Panel */}
            <motion.div 
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="md:hidden fixed top-20 left-4 right-4 bg-white/90 dark:bg-[#0a0a0a]/90 backdrop-blur-2xl border border-white/50 dark:border-white/10 rounded-3xl flex flex-col p-6 shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-40"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <button 
                    key={link.name} 
                    onClick={() => scrollTo(link.id)} 
                    className="flex items-center justify-between py-4 px-4 rounded-xl text-lg font-bold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-white/5 transition-all group"
                  >
                    {link.name}
                    <ArrowRight size={18} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#1c79bf]" />
                  </button>
                ))}
              </div>
              <button 
                onClick={() => scrollTo('contact')} 
                className="mt-6 w-full px-6 py-4 bg-gradient-to-r from-[#1c79bf] to-[#2563eb] hover:scale-[1.02] active:scale-95 text-white rounded-xl text-lg font-bold transition-all shadow-[0_10px_25px_rgba(28,121,191,0.3)] flex items-center justify-center gap-2"
              >
                Let's Talk
                <ArrowRight size={20} />
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
