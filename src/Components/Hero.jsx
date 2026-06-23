import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import Pattern from './Pattern';

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-[100svh] pt-20 pb-10 md:pt-24 md:pb-12 flex items-center overflow-hidden relative isolate">
      {/* Background gradients */}
      <div className="absolute top-0 right-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[var(--color-primary-purple)]/10 rounded-full blur-[100px] -z-20 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[var(--color-primary-blue)]/10 rounded-full blur-[100px] -z-20 pointer-events-none"></div>
      
      {/* Pattern Background covering right side on desktop, and fading out on left/bottom. On mobile, covers the top/background. */}
      <div 
        className="absolute inset-0 -z-10 pointer-events-none opacity-60 dark:opacity-80"
        style={{
          maskImage: 'radial-gradient(ellipse at 75% 50%, black 10%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 75% 50%, black 10%, transparent 70%)'
        }}
      >
        <Pattern />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-8">
        
        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left z-10 w-full mt-10 lg:mt-0"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--glass-bg)] border border-[var(--glass-border)] shadow-sm text-[10px] md:text-xs uppercase tracking-widest font-bold text-[var(--text-muted)] rounded-full mb-4 backdrop-blur-md">
             <span className="w-2 h-2 rounded-full bg-[var(--color-primary-blue)]"></span>
             Digital Transformation
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading tracking-tight text-[var(--text-main)] leading-[1.1] mb-3 md:mb-4">
            Weblixa <br className="hidden sm:block" />
            <span className="text-[var(--color-primary-blue)]">Technology</span> <br className="hidden sm:block" />
            Solutions
          </h1>
          
          <p className="text-sm text-[var(--text-muted)] max-w-xl leading-relaxed mb-8 font-medium">
            Architecting the future of your business with next-generation web development and immersive digital experiences. Built for scale, engineered for impact.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-4 md:gap-5 w-full sm:w-auto">
            <button onClick={scrollToContact} className="w-full sm:w-auto group relative py-3 px-7 rounded-full bg-gradient-to-r from-[#1c79bf] to-[#2563eb] text-white text-xs md:text-sm font-bold uppercase tracking-wider transition-all hover:scale-105 hover:shadow-[0_10px_40px_rgba(28,121,191,0.4)] overflow-hidden">
              <span className="relative z-10 flex items-center justify-center gap-2">
                Get Started
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
            </button>
            <button onClick={scrollToServices} className="w-full sm:w-auto group relative py-3 px-7 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text-main)] text-xs md:text-sm font-bold uppercase tracking-wider transition-all hover:scale-105 hover:shadow-lg hover:border-[#1c79bf]/50 overflow-hidden backdrop-blur-md">
              <span className="relative z-10 flex items-center justify-center gap-2">
                Explore Services
                <div className="w-1.5 h-1.5 rounded-full bg-[#1c79bf] group-hover:scale-[2] transition-transform"></div>
              </span>
              <div className="absolute inset-0 bg-[var(--text-main)] opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
            </button>
          </div>
        </motion.div>

        {/* The right side space for the pattern on desktop. On mobile we just hide this block as background takes over */}
        <div className="hidden lg:flex flex-1 w-full h-[400px] md:h-[600px] items-center justify-center pointer-events-none">
          {/* Empty spacer. The pattern acts as background */}
        </div>

      </div>
    </section>
  );
}
