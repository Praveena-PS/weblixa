import React from 'react';
import { User, Gem, Headset, Lightbulb, Shield, Rocket } from 'lucide-react';

export default function Value() {
  const values = [
    { title: 'Expert Team', desc: 'Our professionals bring years of deep-tech experience and domain expertise to your project.', icon: <User className="w-8 h-8 text-[#1c79bf] stroke-[1.5]" /> },
    { title: 'Premium Quality', desc: 'We never compromise on the standards of our code, design, and overall digital architecture.', icon: <Gem className="w-8 h-8 text-[#8c48a2] stroke-[1.5]" /> },
    { title: '24/7 Support', desc: 'Your business never sleeps, and neither does our commitment to keeping your systems running.', icon: <Headset className="w-8 h-8 text-[#1c79bf] stroke-[1.5]" /> },
    { title: 'Innovative Ideas', desc: 'We don’t just build; we innovate with cutting-edge solutions tailored to your unique needs.', icon: <Lightbulb className="w-8 h-8 text-[#8c48a2] stroke-[1.5]" /> },
    { title: 'Secure Solutions', desc: 'Security is at our core. We build robust systems that protect your data and user trust.', icon: <Shield className="w-8 h-8 text-[#1c79bf] stroke-[1.5]" /> },
    { title: 'Rapid Deployment', desc: 'Speed matters. We optimize our workflows to deliver high-quality results in record time.', icon: <Rocket className="w-8 h-8 text-[#8c48a2] stroke-[1.5]" /> }
  ];

  return (
    <section className="py-20 md:py-24 px-6 md:px-12 bg-[var(--bg-main)]">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
         <div className="flex-1 lg:sticky lg:top-32 w-full text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading mb-6 tracking-tight text-[var(--text-main)] leading-[1.1]">
               Why Businesses <br className="hidden lg:block"/> 
               <span className="text-[#1c79bf]">Choose</span> Weblixa
            </h2>
            <p className="text-[var(--text-muted)] mb-8 max-w-md mx-auto lg:mx-0 leading-relaxed text-base md:text-lg">
              We combine technical excellence with business intelligence to deliver impactful results that drive long-term value.
            </p>
         </div>
         
         <div className="flex-1 w-full flex flex-col gap-8 md:gap-12">
            <p className="text-[var(--text-muted)] max-w-md leading-relaxed text-base md:text-lg italic border-l-2 border-[#1c79bf]/50 pl-4 md:pl-6 mx-auto lg:mx-0 text-center lg:text-left">
              "Our strategic focus ensures that the technology we deploy creates sustainable competitive advantages for our partners."
            </p>
            
            <div className="flex flex-col border-t border-[var(--border-color)]">
               {values.map((v, i) => (
                  <div key={i} className="py-8 border-b border-[var(--border-color)] flex flex-col sm:flex-row sm:items-start text-center sm:text-left gap-6 hover:px-2 transition-all duration-300">
                     <div className="flex justify-center sm:justify-start">
                       <div className="w-16 h-16 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] flex items-center justify-center">
                         {v.icon}
                       </div>
                     </div>
                     <div>
                       <div className="text-[#1c79bf] mb-1 font-mono text-xs uppercase tracking-widest font-bold">0{i + 1}</div>
                       <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-2 text-[var(--text-main)]">{v.title}</h3>
                       <p className="text-[var(--text-muted)] max-w-sm text-sm leading-relaxed mx-auto sm:mx-0">{v.desc}</p>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </div>
    </section>
  );
}
