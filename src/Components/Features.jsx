import React from 'react';
import { Code, Palette, ShoppingCart, Settings, Unplug, Paintbrush } from 'lucide-react';

export default function Features() {
  const services = [
    {
      icon: <Code className="w-8 h-8 text-[#1c79bf] stroke-[1.5]" />,
      title: "Website Development",
      desc: "High-performance, responsive websites built with modern technologies tailored to your business goals.",
      bg: "bg-[#1c79bf]/10",
      border: "border-[#1c79bf]/20"
    },
    {
      icon: <Palette className="w-8 h-8 text-[#8c48a2] stroke-[1.5]" />,
      title: "UI / UX Design",
      desc: "Intuitive and engaging user experiences designed to improve interaction and customer satisfaction.",
      bg: "bg-[#8c48a2]/10",
      border: "border-[#8c48a2]/20"
    },
    {
      icon: <ShoppingCart className="w-8 h-8 text-[#1c79bf] stroke-[1.5]" />,
      title: "E-Commerce Solutions",
      desc: "Secure and scalable online stores with seamless payment integration and smooth checkout systems.",
      bg: "bg-[#1c79bf]/10",
      border: "border-[#1c79bf]/20"
    },
    {
      icon: <Settings className="w-8 h-8 text-[#8c48a2] stroke-[1.5]" />,
      title: "Maintenance & Support",
      desc: "Continuous monitoring, updates, and technical support to keep your website secure and optimized.",
      bg: "bg-[#8c48a2]/10",
      border: "border-[#8c48a2]/20"
    },
    {
      icon: <Unplug className="w-8 h-8 text-[#1c79bf] stroke-[1.5]" />,
      title: "API Integration",
      desc: "Seamless third-party API integrations including payment gateways, CRM systems, social logins, and custom backend services.",
      bg: "bg-[#1c79bf]/10",
      border: "border-[#1c79bf]/20"
    },
    {
      icon: <Paintbrush className="w-8 h-8 text-[#8c48a2] stroke-[1.5]" />,
      title: "Branding & Logo Design",
      desc: "Professional brand identity design including logos, brand guidelines, and visual assets that make your business stand out.",
      bg: "bg-[#8c48a2]/10",
      border: "border-[#8c48a2]/20"
    }
  ];

  return (
    <section id="services" className="py-20 md:py-24 px-6 md:px-12 bg-[var(--bg-main)] relative border-t border-[var(--border-color)]">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#1c79bf]/30 dark:bg-[#1c79bf]/20 rounded-full blur-[100px] z-0 pointer-events-none"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 md:mb-24 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--glass-bg)] border border-[var(--glass-border)] shadow-sm text-[10px] uppercase tracking-widest font-bold text-[var(--text-muted)] rounded-full mb-6 backdrop-blur-sm">
            <span>Our Services</span>
            <div className="w-2 h-2 rounded-full bg-[#8c48a2] ml-1"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading leading-[1.1] max-w-4xl mx-auto tracking-tight text-[var(--text-main)]">
            Our <span className="text-[#1c79bf] mx-1">Services</span>
          </h2>
          <p className="text-base md:text-lg text-[var(--text-muted)] max-w-2xl mx-auto mt-6 leading-relaxed">
            We deliver innovative digital solutions that elevate your business and create meaningful online experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div key={i} className="glass-card p-8 flex flex-col items-center md:items-start text-center md:text-left hover:border-[#1c79bf]/50 transition-all duration-300 hover:-translate-y-1">
               <div className={`p-4 ${s.bg} rounded-2xl shadow-sm mb-6 border ${s.border}`}>
                  {s.icon}
               </div>
               <h3 className="text-xl font-semibold mb-3 text-[var(--text-main)]">{s.title}</h3>
               <p className="text-sm text-[var(--text-muted)] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
