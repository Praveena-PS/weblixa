import React, { useRef, useState } from "react";
import "./OurServices.css";
import {
  FaCode,
  FaPalette,
  FaShoppingCart,
  FaTools,
  FaPlug,
  FaPaintBrush,
  FaChevronLeft,
  FaChevronRight 
} from "react-icons/fa";

const services = [
  {
    icon: <FaCode className="service-icon" />,
    title: "Website Development",
    desc: "High-performance, responsive websites built with modern technologies tailored to your business goals.",
  },
  {
    icon: <FaPalette className="service-icon" />,
    title: "UI / UX Design",
    desc: "Intuitive and engaging user experiences designed to improve interaction and customer satisfaction.",
  },
  {
    icon: <FaShoppingCart className="service-icon" />,
    title: "E-Commerce Solutions",
    desc: "Secure and scalable online stores with seamless payment integration and smooth checkout systems.",
  },
  {
    icon: <FaTools className="service-icon" />,
    title: "Maintenance & Support",
    desc: "Continuous monitoring, updates, and technical support to keep your website secure and optimized.",
  },
  {
    icon: <FaPlug className="service-icon" />,
    title: "API Integration",
    desc: "Seamless third-party API integrations including payment gateways, CRM systems, social logins, and custom backend services.",
  },
  {
    icon: <FaPaintBrush className="service-icon" />,
    title: "Branding & Logo Design",
    desc: "Professional brand identity design including logos, brand guidelines, and visual assets that make your business stand out.",
  },
];

const OurServices = () => {
 const scrollRef = useRef(null);

  const cardWidth = 280;
  const gap = 24;
  const scrollAmount = cardWidth + gap;
   const scrollLeft = () => {
    scrollRef.current.scrollBy({
      left: -scrollAmount,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({
      left: scrollAmount,
      behavior: "smooth",
    });
  };
  return (
    <section className="services-section">
      <div className="services-header">
        <h1>Our Services</h1>
        <p>
          We deliver innovative digital solutions that elevate your business and
          create meaningful online experiences.
        </p>
      </div>

      <div className="services-scroll-wrapper">
        <button className="scroll-btn left" onClick={scrollLeft}>
          <FaChevronLeft />
        </button>

        {/* 👇 THIS WRAPS YOUR EXISTING GRID */}
        <div className="services-scroll" ref={scrollRef}>
          <div className="services-container">
            {services.map((service, index) => (
              <div className="service-card" key={index}>

                <div className="service-content">
                  {service.icon}
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </div>
              </div>  
            ))}
          </div>
        </div>

        <button className="scroll-btn right" onClick={scrollRight}>
         <FaChevronRight />
        </button>
      </div>
    </section>
  );
};

export default OurServices;
