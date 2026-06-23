import React, { useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const phone = "919995044640";
    const text = `*New Enquiry from Website*\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Service:* ${formData.service}\n*Message:* ${formData.message}`;
    const url = `https://api.whatsapp.com/send/?phone=${phone}&text=${encodeURIComponent(text)}&type=phone_number&app_absent=0`;
    window.open(url, '_blank');
    setFormData({ name: '', phone: '', service: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 md:py-24 px-6 md:px-12 bg-[var(--bg-main)]">
      <div className="max-w-5xl mx-auto flex flex-col gap-12 lg:flex-row lg:gap-24">
        {/* Contact Info */}
        <div className="flex-1 text-center lg:text-left">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading tracking-tight mb-6 text-[var(--text-main)] leading-[1.1]">
            Let's build something <br className="hidden lg:block"/>
            <span className="text-[#1c79bf]">great</span>
          </h2>
          <p className="text-[var(--text-muted)] text-base md:text-lg mb-10 md:mb-12 leading-relaxed max-w-sm mx-auto lg:mx-0">
            Whether you have a question about our services, pricing, or anything else, our team is ready to answer all your questions. Prices are discussed on call or via WhatsApp.
          </p>
          
          <div className="space-y-6 flex flex-col items-center lg:items-start">
            <div className="flex items-center gap-4 w-full max-w-[250px] justify-start">
              <div className="w-12 h-12 rounded-full border border-[#1c79bf]/30 flex items-center justify-center bg-[#1c79bf]/10 flex-shrink-0">
                <Phone className="text-[#1c79bf] w-5 h-5 stroke-[1.5]" />
              </div>
              <div className="text-left">
                <p className="text-xs uppercase tracking-widest text-[var(--text-muted)] font-bold">Call Us</p>
                <p className="text-base md:text-lg font-medium text-[var(--text-main)]">+91 9995044640</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 w-full max-w-[250px] justify-start">
              <div className="w-12 h-12 rounded-full border border-[#8c48a2]/30 flex items-center justify-center bg-[#8c48a2]/10 flex-shrink-0">
                <Mail className="text-[#8c48a2] w-5 h-5 stroke-[1.5]" />
              </div>
              <div className="text-left">
                <p className="text-xs uppercase tracking-widest text-[var(--text-muted)] font-bold">Email Us</p>
                <p className="text-base md:text-lg font-medium text-[var(--text-main)]">weblixatech@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4 w-full max-w-[250px] justify-start">
              <div className="w-12 h-12 rounded-full border border-[#1c79bf]/30 flex items-center justify-center bg-[#1c79bf]/10 flex-shrink-0">
                <MapPin className="text-[#1c79bf] w-5 h-5 stroke-[1.5]" />
              </div>
              <div className="text-left">
                <p className="text-xs uppercase tracking-widest text-[var(--text-muted)] font-bold">Location</p>
                <p className="text-base md:text-lg font-medium text-[var(--text-main)]">Kerala, India</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="flex-1 glass-card p-6 md:p-8 border border-[var(--glass-border)] relative overflow-hidden mt-8 lg:mt-0 w-full max-w-md mx-auto lg:max-w-none">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#1c79bf]/10 rounded-full blur-[80px] -mx-20 -my-20 -z-10"></div>
          <form className="flex flex-col gap-5 md:gap-6" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-widest text-[10px]">Name</label>
                <input 
                  required
                  type="text" 
                  placeholder="Your Name" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="bg-[var(--bg-main)]/50 border border-[var(--border-color)] rounded-lg px-4 py-3 text-sm text-[var(--text-main)] focus:outline-none focus:border-[#1c79bf]/50 transition-colors w-full" 
                />
            </div>
            
            <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-widest text-[10px]">Phone Number</label>
                <input 
                  required
                  type="tel" 
                  placeholder="Your Phone Number" 
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  className="bg-[var(--bg-main)]/50 border border-[var(--border-color)] rounded-lg px-4 py-3 text-sm text-[var(--text-main)] focus:outline-none focus:border-[#1c79bf]/50 transition-colors w-full" 
                />
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-widest text-[10px]">Service</label>
                <select 
                  required
                  value={formData.service}
                  onChange={e => setFormData({...formData, service: e.target.value})}
                  className="bg-[var(--bg-main)]/50 border border-[var(--border-color)] rounded-lg px-4 py-3 text-sm text-[var(--text-main)] focus:outline-none focus:border-[#1c79bf]/50 transition-colors w-full"
                >
                  <option value="" disabled className="text-black">Select a Service</option>
                  <option value="Website Development" className="text-black">Website Development</option>
                  <option value="UI/UX Design" className="text-black">UI/UX Design</option>
                  <option value="E-Commerce Solutions" className="text-black">E-Commerce Solutions</option>
                  <option value="Maintenance & Support" className="text-black">Maintenance & Support</option>
                  <option value="API Integration" className="text-black">API Integration</option>
                  <option value="Branding & Logo Design" className="text-black">Branding & Logo Design</option>
                  <option value="General Enquiry" className="text-black">General Enquiry</option>
                </select>
            </div>
            
            <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-widest text-[10px]">Message</label>
                <textarea 
                  required
                  placeholder="How can we help you?" 
                  rows={4} 
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  className="bg-[var(--bg-main)]/50 border border-[var(--border-color)] rounded-lg px-4 py-3 text-sm text-[var(--text-main)] focus:outline-none focus:border-[#1c79bf]/50 transition-colors resize-none w-full"
                ></textarea>
            </div>
            
            <button type="submit" className="w-full py-4 mt-2 bg-[#1c79bf] hover:bg-[#155a8f] text-white font-bold uppercase tracking-widest text-xs transition-colors rounded-lg shadow-md flex justify-center items-center gap-2">
                Send to WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
