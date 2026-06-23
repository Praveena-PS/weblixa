import React from 'react';

export default function About() {
  const aboutItems = [
    {
      title: "Our Identity",
      text: "Three driven women started Weblixa Technology Solutions with the goal of creating significant, innovative, and potent digital solutions for the modern era. Our adventure began with vision, bravery, and belief. We viewed technology as a tool for influence, opportunity, and development rather than merely as code."
    },
    {
      title: "Our Objective",
      text: "To provide organizations with advanced, dependable, and superior digital solutions that enable businesses to expand, compete, and thrive in the rapidly changing digital world. We are dedicated to discovering the distinct objectives and difficulties of every client, developing customized plans, and creating technology that produces concrete results."
    },
    {
      title: "Our Mission",
      text: "To deliver innovative, reliable, and beautiful digital solutions that help businesses grow and shine in the digital world and to establish ourselves as a reliable worldwide technology partner known for our innovation, integrity and superiority in producing life-changing digital experiences."
    },
    {
      title: "Our Vision",
      text: "To become a trusted global technology partner known for creativity, integrity, and women-led innovation."
    }
  ];

  return (
    <section id="aboutus" className="py-20 md:py-24 px-6 md:px-12 bg-[var(--bg-main)] border-t border-[var(--border-color)] relative transition-colors duration-300 overflow-hidden">
      
      {/* VIVID Gradient Background Blobs for Glass Effect */}
      <div className="absolute left-[-10%] top-1/4 w-[500px] h-[500px] bg-[#8c48a2]/30 dark:bg-[#8c48a2]/20 rounded-full blur-[100px] z-0 pointer-events-none"></div>
      <div className="absolute right-[-10%] bottom-1/4 w-[600px] h-[600px] bg-[#1c79bf]/30 dark:bg-[#1c79bf]/20 rounded-full blur-[100px] z-0 pointer-events-none"></div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#1c79bf]/20 dark:bg-[#1c79bf]/10 rounded-full blur-[120px] z-0 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-start relative z-10">
         <div className="flex-1 text-center lg:text-left lg:sticky lg:top-32 w-full">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading mb-6 tracking-tight text-[var(--text-main)] leading-[1.1]">
               About Weblixa <br className="hidden lg:block"/> 
               <span className="text-[#8c48a2]">Technology</span>
            </h2>
            <p className="text-[var(--text-muted)] mb-8 max-w-md mx-auto lg:mx-0 leading-relaxed text-base md:text-lg border-l-0 lg:border-l-2 border-[#8c48a2]/50 pl-0 lg:pl-4">
              Empowering Ideas. Building Digital Royalty.
            </p>
         </div>
         
         <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10 w-full">
            <div className="flex flex-col gap-6 md:mt-12 lg:mt-16">
               <InfoCard {...aboutItems[0]} borderHover="hover:border-[#1c79bf]" />
               <InfoCard {...aboutItems[1]} borderHover="hover:border-[#8c48a2]" />
            </div>
            <div className="flex flex-col gap-6">
               <InfoCard {...aboutItems[2]} borderHover="hover:border-[#1c79bf]" />
               <InfoCard {...aboutItems[3]} borderHover="hover:border-[#8c48a2]" />
            </div>
         </div>
      </div>
    </section>
  );
}

function InfoCard({ title, text, borderHover }) {
  return (
    <div className={`glass-card p-6 md:p-8 flex flex-col transition-all duration-300 hover:-translate-y-3 hover:shadow-[0_20px_40px_rgba(28,121,191,0.15)] ${borderHover} group cursor-default relative overflow-hidden`}>
       {/* Animated gradient shine inside card */}
       <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 dark:via-white/5 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out pointer-events-none"></div>
       
       <h3 className="font-semibold text-xl md:text-2xl text-[var(--text-main)] mb-3 md:mb-4 group-hover:text-[#1c79bf] transition-colors">{title}</h3>
       <p className="text-[var(--text-muted)] leading-relaxed text-sm">{text}</p>
    </div>
  )
}
