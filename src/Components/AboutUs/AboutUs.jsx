import React from "react";
import { FaLightbulb, FaRocket, FaShieldAlt, FaHeart } from "react-icons/fa";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-container">
      <div className="about-hero">
        <h1>About Weblixa Technology Solutions</h1>
        <p>Empowering Ideas. Building Digital Royalty.</p>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h2>Our Identity</h2>
          <p>
            Three driven women started Weblixa Technology Solutions 
            with the goal of creating significant, innovative, and 
            potent digital solutions for the modern era.
             Our adventure began with vision, bravery, and belief.
              <strong> We viewed technology as a tool for influence, opportunity, 
              and development rather than merely as code.</strong>
          </p>
          <h2>Our Objective</h2>
          <p>
            To provide organizations with advanced, dependable,
             and superior digital solutions that enable businesses to expand, compete, 
             and thrive in the rapidly changing digital world.<strong>We are dedicated to 
             discovering the distinct objectives and difficulties of every client, 
             developing customized plans, and creating technology that produces concrete results.</strong>
              We work to develop solutions that have a lasting impact and provide genuine value by collaboration,
             ongoing learning, and a commitment to quality.
          </p>

         

          <h2>Our Mission</h2>
          <p>
            To deliver innovative, reliable, and beautiful digital solutions
            that help businesses grow and shine in the digital world and to 
            establish ourselves as a reliable worldwide technology partner known for our <strong>innovation,
             integrity and superiority </strong>in producing life-changing digital experiences.
          </p>

          <h2>Our Vision</h2>
          <p>
            <strong>To become a trusted global technology partner known for creativity,
            integrity, and women-led innovation.</strong>
          </p>
        </div>

        <div className="about-feature-sidebar">
          <h3 className="sidebar-title">Why Choose Weblixa?</h3>
          <div className="feature-scroll-container">
            <div className="feature-list marquee">
              {[
                { text: "Innovative & Strategic Thinking", icon: <FaLightbulb /> },
                { text: "Original and Trendy Solutions", icon: <FaRocket /> },
                { text: "Reliable and Expandable Systems", icon: <FaShieldAlt /> },
                { text: "Passion-Driven Team", icon: <FaHeart /> },
              ].map((feature, idx) => (
                <div key={idx} className="about-feature-box">
                  <div className="feature-icon">{feature.icon}</div>
                  <div className="feature-text">{feature.text}</div>
                </div>
              ))}
              {/* Duplicate the list for a seamless loop */}
              {[
                { text: "Innovative & Strategic Thinking", icon: <FaLightbulb /> },
                { text: "Original and Trendy Solutions", icon: <FaRocket /> },
                { text: "Reliable and Expandable Systems", icon: <FaShieldAlt /> },
                { text: "Passion-Driven Team", icon: <FaHeart /> },
              ].map((feature, idx) => (
                <div key={`dup-${idx}`} className="about-feature-box">
                  <div className="feature-icon">{feature.icon}</div>
                  <div className="feature-text">{feature.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
