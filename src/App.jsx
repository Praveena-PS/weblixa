import React, { useEffect } from 'react';
import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import Features from './Components/Features';
import Value from './Components/Value';
import About from './Components/About';
import Industries from './Components/Industries';
import Contact from './Components/Contact';
import Footer from './Components/Footer';
import FloatingWhatsApp from './Components/FloatingWhatsApp';
import Cursor from './Components/Cursor';
import './index.css';

function App() {
  useEffect(() => {
    // Initial theme setup (Default to Light Mode)
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      if (!savedTheme) localStorage.setItem('theme', 'light');
    }
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-[#1c79bf]/30">
      <Cursor />
      <Navbar />
      <Hero />
      <Features />
      <Value />
      <Industries />
      <About />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
