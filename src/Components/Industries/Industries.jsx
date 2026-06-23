import React from "react";
import { Container } from "react-bootstrap";
import { 
  FaRocket, 
  FaConciergeBell, 
  FaIndustry, 
  FaGraduationCap, 
  FaUniversity 
} from "react-icons/fa";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import "./Industries.css";

const industries = [
  {
    title: "Startups & MSMEs",
    icon: <FaRocket />,
    desc: "Digital foundations optimized for rapid scaling and market readiness.",
    color: "#8c48a2"
  },
  {
    title: "Service Sector",
    icon: <FaConciergeBell />,
    desc: "Intuitive systems to enhance client engagement and operational flow.",
    color: "#1c79bf"
  },
  {
    title: "Manufacturing",
    icon: <FaIndustry />,
    desc: "Integrating smart technology with industrial precision and automation.",
    color: "#8c48a2"
  },
  {
    title: "Education",
    icon: <FaGraduationCap />,
    desc: "Modernizing the learning journey with smart, accessible digital tools.",
    color: "#1c79bf"
  },
  {
    title: "Public Sector",
    icon: <FaUniversity />,
    desc: "Secure and transparent infrastructure for large-scale public initiatives.",
    color: "#8c48a2"
  },
];

function Industries() {
  return (
    <section className="industries-fresh-section" id="industries">
      <div className="bg-elements">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
      </div>
      
      <Container>
        <div className="industries-header-flex">
          <div className="industries-lottie-container">
            <DotLottieReact
              src="https://lottie.host/8307c372-8216-40c4-889d-edd7eb36d2fc/6U9Rz1t1fg.lottie"
              loop
              autoplay
              className="industries-lottie"
            />
          </div>

          <div className="section-head">
            <span className="mini-title">Industry Expertise</span>
            <h2 className="main-title">Modern Solutions for <span>Every Sector</span></h2>
            <p className="sub-title">
              We adapt cutting-edge technology to meet the diverse operational 
              demands of modern industry verticals.
            </p>
          </div>
        </div>

        <div className="industries-grid-fresh">
          {industries.map((item, index) => (
            <div key={index} className="industry-glass-card" style={{"--accent": item.color}}>
              <div className="card-top">
                <div className="icon-sphere">
                  {item.icon}
                </div>
                <div className="card-num">0{index + 1}</div>
              </div>
              <div className="card-body-fresh">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
              <div className="card-footer-fresh">
                <div className="learn-btn">Explore Industry →</div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Industries;
