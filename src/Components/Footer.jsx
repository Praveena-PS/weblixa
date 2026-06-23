import React from 'react';
import { FaInstagram as Instagram, FaLinkedin as Linkedin, FaFacebook as Facebook } from 'react-icons/fa';

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--bg-main)] border-t border-[var(--border-color)] pt-16 md:pt-20 pb-8 px-6 md:px-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row flex-wrap gap-12 lg:gap-20 justify-between">
        {/* Brand */}
        <div className="flex-1 min-w-[280px]">
          <div className="flex items-center gap-3 mb-6 cursor-pointer" onClick={() => scrollTo('home')}>
            <img src="/Images/Weblixa_Header.svg" alt="Weblixa Logo" className="h-10 object-contain" />
          </div>
          <p className="text-[var(--text-muted)] text-sm leading-relaxed mb-8 max-w-xs">
            Building the next generation of digital excellence with innovative solutions for a transformational future.
          </p>
          <div className="flex items-center gap-4">
            <a href="https://www.linkedin.com/in/weblixa-technology-solutions-a1215b3b3?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-[var(--border-color)] flex items-center justify-center bg-[var(--glass-bg)] hover:bg-[#1c79bf] hover:text-white transition-colors text-[var(--text-muted)]">
              <Linkedin size={18} />
            </a>
            <a href="https://www.instagram.com/weblixa?igsh=MTdjcDAzMjFtbXk4bQ==" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-[var(--border-color)] flex items-center justify-center bg-[var(--glass-bg)] hover:bg-[#8c48a2] hover:text-white transition-colors text-[var(--text-muted)]">
              <Instagram size={18} />
            </a>
            <a href="https://www.facebook.com/share/1C6q5s8DZH/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-[var(--border-color)] flex items-center justify-center bg-[var(--glass-bg)] hover:bg-[#1c79bf] hover:text-white transition-colors text-[var(--text-muted)]">
              <Facebook size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex-1 min-w-[150px]">
          <h4 className="text-[var(--text-main)] font-semibold mb-6 tracking-wide">Company</h4>
          <ul className="space-y-4">
            <li><button onClick={() => scrollTo('home')} className="text-sm text-[var(--text-muted)] hover:text-[#1c79bf] transition-colors">Home</button></li>
            <li><button onClick={() => scrollTo('aboutus')} className="text-sm text-[var(--text-muted)] hover:text-[#1c79bf] transition-colors">About Us</button></li>
            <li><button onClick={() => scrollTo('services')} className="text-sm text-[var(--text-muted)] hover:text-[#1c79bf] transition-colors">Services</button></li>
            <li><button onClick={() => scrollTo('contact')} className="text-sm text-[var(--text-muted)] hover:text-[#1c79bf] transition-colors">Contact</button></li>
          </ul>
        </div>

        {/* Expertise */}
        <div className="flex-1 min-w-[150px]">
          <h4 className="text-[var(--text-main)] font-semibold mb-6 tracking-wide">Expertise</h4>
          <ul className="space-y-4">
            <li className="text-sm text-[var(--text-muted)] cursor-default">Website Development</li>
            <li className="text-sm text-[var(--text-muted)] cursor-default">UI/UX Design</li>
            <li className="text-sm text-[var(--text-muted)] cursor-default">E-Commerce</li>
            <li className="text-sm text-[var(--text-muted)] cursor-default">API Integration</li>
          </ul>
        </div>

        {/* Contact info */}
        <div className="flex-1 min-w-[200px]">
          <h4 className="text-[var(--text-main)] font-semibold mb-6 tracking-wide">Stay Connected</h4>
          <ul className="space-y-4">
            <li className="text-sm text-[var(--text-muted)]">Kerala, India</li>
            <li className="text-sm text-[#1c79bf] font-medium">weblixatech@gmail.com</li>
            <li className="text-sm text-[#8c48a2] font-medium">+91 9995044640</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-[var(--border-color)] flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[var(--text-muted)]">
          © {new Date().getFullYear()} Weblixa Technology Solutions. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors">Privacy Policy</a>
          <a href="#" className="text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
