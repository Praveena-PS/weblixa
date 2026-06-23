import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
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
    
    // Check if device is mobile
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    
    if (isMobile) {
      const url = `whatsapp://send?phone=${phone}&text=${encodeURIComponent(text)}`;
      // Fallback if whatsapp isn't installed
      window.location.href = url;
      
      // Setup a fallback redirect in case whatsapp protocol fails
      setTimeout(() => {
        window.location.href = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
      }, 500);
    } else {
      const url = `https://web.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(text)}`;
      window.open(url, '_blank');
    }
    
    setIsOpen(false);
    setFormData({ name: '', phone: '', service: '', message: '' });
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-green-600 hover:scale-110 transition-all duration-300 relative"
        >
          {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
          {!isOpen && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500 border-2 border-[#050505]"></span>
            </span>
          )}
        </button>
      </div>

      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-[60] w-[calc(100vw-2rem)] sm:w-96 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.15)] animate-in slide-in-from-bottom-5 duration-300">
          <div className="flex justify-between items-center mb-4 border-b border-gray-100 dark:border-gray-800 pb-3">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Contact Us</h3>
              <p className="text-xs text-green-500 font-medium">Typically replies instantly</p>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <input 
                required
                type="text" 
                placeholder="Your Name" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all" 
              />
            </div>
            <div>
              <input 
                required
                type="tel" 
                placeholder="Your Phone Number" 
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all" 
              />
            </div>
            <div>
              <select 
                required
                value={formData.service}
                onChange={(e) => setFormData({...formData, service: e.target.value})}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all appearance-none"
              >
                <option value="" disabled className="text-gray-500">Select a Service</option>
                <option value="Website Development">Website Development</option>
                <option value="UI/UX Design">UI/UX Design</option>
                <option value="E-Commerce Solutions">E-Commerce Solutions</option>
                <option value="Maintenance & Support">Maintenance & Support</option>
                <option value="API Integration">API Integration</option>
                <option value="Branding & Logo Design">Branding & Logo Design</option>
                <option value="General Enquiry">General Enquiry</option>
              </select>
            </div>
            <div>
              <textarea 
                required
                rows={3} 
                placeholder="How can we help?" 
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all resize-none"
              ></textarea>
            </div>
            <button type="submit" className="w-full py-2.5 mt-2 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2">
              <MessageCircle size={18} />
              Start Chat
            </button>
          </form>
        </div>
      )}
    </>
  );
}
