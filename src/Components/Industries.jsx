import React from 'react';
import { Check } from 'lucide-react';

export default function Industries() {
  return (
    <section id="industries" className="py-20 md:py-24 px-6 md:px-12 bg-[var(--bg-main)] overflow-hidden border-t border-[var(--border-color)] relative transition-colors duration-300">
      <div className="absolute right-0 top-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#1c79bf]/30 dark:bg-[#1c79bf]/20 rounded-full blur-[150px] z-0 pointer-events-none"></div>
      <div className="absolute left-0 bottom-1/4 w-[300px] h-[300px] bg-[#8c48a2]/30 dark:bg-[#8c48a2]/20 rounded-full blur-[120px] z-0 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading mb-6 md:mb-8 tracking-tight text-[var(--text-main)] leading-[1.1]">
          Modern Solutions for <br className="md:hidden" /><span className="text-[#1c79bf]">Every</span> Sector
        </h2>
        <p className="text-base md:text-lg text-[var(--text-muted)] max-w-2xl mx-auto mb-16 md:mb-20 leading-relaxed px-4">
          We adapt cutting-edge technology to meet the diverse operational demands of modern industry verticals.
        </p>
        
        <div className="flex flex-col lg:flex-row justify-center items-center gap-6 lg:gap-0 mt-8 relative">
           
           {/* Startups */}
           <div className="glass-card p-8 md:p-12 flex flex-col text-left w-full lg:w-1/3 lg:translate-x-4 z-0 lg:-ml-4 hover:border-[#1c79bf]/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 bg-[var(--glass-bg)] border-[var(--glass-border)]">
              <div className="w-12 h-12 rounded-full border border-[#1c79bf]/30 flex items-center justify-center bg-[#1c79bf]/10 mb-6 text-[#1c79bf] font-mono text-sm tracking-widest font-bold">01</div>
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-[var(--text-main)] mb-2">Startups & MSMEs</h3>
              <p className="text-xs md:text-sm text-[var(--text-muted)] mb-6 md:mb-8 h-auto md:h-10">Digital foundations optimized for rapid scaling and market readiness.</p>
              
              <ul className="space-y-3 md:space-y-4 mb-8 md:mb-10 flex-1 mt-4 md:mt-6">
                 <li className="flex items-center gap-3 text-xs md:text-sm text-[var(--text-muted)] group"><Check className="w-4 h-4 text-[#1c79bf] stroke-[2] group-hover:scale-110 transition-transform" /> MVP Development</li>
                 <li className="flex items-center gap-3 text-xs md:text-sm text-[var(--text-muted)] group"><Check className="w-4 h-4 text-[#1c79bf] stroke-[2] group-hover:scale-110 transition-transform" /> Scalable Architectures</li>
                 <li className="flex items-center gap-3 text-xs md:text-sm text-[var(--text-muted)] group"><Check className="w-4 h-4 text-[#1c79bf] stroke-[2] group-hover:scale-110 transition-transform" /> Market Validation</li>
              </ul>
           </div>
           
           {/* Service Sector */}
           <div className="glass-card p-8 md:p-12 flex flex-col text-left text-[var(--text-main)] w-full lg:w-[38%] z-10 lg:-translate-y-4 relative overflow-hidden border border-[#1c79bf]/30 bg-gradient-to-br from-[#1c79bf]/5 to-[#8c48a2]/5 backdrop-blur-xl hover:shadow-[0_20px_40px_rgba(28,121,191,0.15)] hover:-translate-y-6 transition-all duration-300">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#1c79bf]/10 rounded-full blur-[80px] -mx-20 -my-20 pointer-events-none"></div>
              <div className="absolute top-6 right-6 text-[10px] uppercase tracking-widest font-bold border border-[#1c79bf]/30 px-3 py-1 rounded-full text-[#1c79bf] bg-[#1c79bf]/5">Popular</div>
              
              <div className="w-12 h-12 rounded-full border border-[#1c79bf]/30 flex items-center justify-center bg-[#1c79bf]/10 mb-6 text-[#1c79bf] font-mono text-sm tracking-widest font-bold relative z-10">02</div>
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-[var(--text-main)] mb-2 relative z-10">Service Sector</h3>
              <p className="text-xs md:text-sm text-[var(--text-muted)] mb-6 md:mb-8 h-auto md:h-10 relative z-10">Intuitive systems to enhance client engagement and operational flow.</p>
              
              <ul className="space-y-3 md:space-y-4 mb-8 md:mb-10 flex-1 relative z-10 mt-4 md:mt-6">
                 <li className="flex items-center gap-3 text-xs md:text-sm text-[var(--text-main)] font-medium group"><Check className="w-4 h-4 text-[#1c79bf] stroke-[2] group-hover:scale-110 transition-transform" /> Client Portals</li>
                 <li className="flex items-center gap-3 text-xs md:text-sm text-[var(--text-main)] font-medium group"><Check className="w-4 h-4 text-[#1c79bf] stroke-[2] group-hover:scale-110 transition-transform" /> Booking Systems</li>
                 <li className="flex items-center gap-3 text-xs md:text-sm text-[var(--text-muted)] group"><Check className="w-4 h-4 text-[#1c79bf] stroke-[2] group-hover:scale-110 transition-transform" /> Data Analytics Integration</li>
              </ul>
           </div>
           
           {/* Manufacturing */}
           <div className="glass-card p-8 md:p-12 flex flex-col text-left w-full lg:w-1/3 lg:-translate-x-4 z-0 lg:-mr-4 hover:border-[#8c48a2]/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 bg-[var(--glass-bg)] border-[var(--glass-border)]">
              <div className="w-12 h-12 rounded-full border border-[#8c48a2]/30 flex items-center justify-center bg-[#8c48a2]/10 mb-6 text-[#8c48a2] font-mono text-sm tracking-widest font-bold">03</div>
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-[var(--text-main)] mb-2">Manufacturing</h3>
              <p className="text-xs md:text-sm text-[var(--text-muted)] mb-6 md:mb-8 h-auto md:h-10">Integrating smart technology with industrial precision and automation.</p>
              
              <ul className="space-y-3 md:space-y-4 mb-8 md:mb-10 flex-1 mt-4 md:mt-6">
                 <li className="flex items-center gap-3 text-xs md:text-sm text-[var(--text-muted)] group"><Check className="w-4 h-4 text-[#8c48a2] stroke-[2] group-hover:scale-110 transition-transform" /> IoT Integration</li>
                 <li className="flex items-center gap-3 text-xs md:text-sm text-[var(--text-muted)] group"><Check className="w-4 h-4 text-[#8c48a2] stroke-[2] group-hover:scale-110 transition-transform" /> Process Automation</li>
                 <li className="flex items-center gap-3 text-xs md:text-sm text-[var(--text-muted)] group"><Check className="w-4 h-4 text-[#8c48a2] stroke-[2] group-hover:scale-110 transition-transform" /> Industrial Dashboards</li>
              </ul>
           </div>
        </div>
      </div>
    </section>
  );
}
