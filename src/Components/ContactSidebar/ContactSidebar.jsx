import React, { useState } from "react";
import { FaWhatsapp, FaPhoneAlt, FaArrowRight, FaArrowLeft } from "react-icons/fa";
import "./ContactSidebar.css";

const ContactSidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={`contact-sidebar ${isOpen ? "open" : "closed"}`}>
      <div className="sidebar-segment toggle-btn" onClick={toggleSidebar}>
        <FaArrowRight />
      </div>
      <a
        href="https://wa.me/919995044640"
        target="_blank"
        rel="noopener noreferrer"
        className="sidebar-segment whatsapp-btn"
      >
        <FaWhatsapp />
      </a>
      <a href="tel:+919995044640" className="sidebar-segment phone-btn">
        <FaPhoneAlt />
      </a>
    </div>
  );
};

export default ContactSidebar;
