import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaInstagram, FaLinkedin, FaTwitter, FaFacebook } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-slim-detailed" id="footer">
      <Container>
        <Row className="footer-main-content g-4">
          {/* Brand Section */}
          <Col lg={4} md={12}>
            <div className="footer-brand-slim">
              <img 
                src="/Images/Weblixa_Header.svg" 
                alt="Weblixa Logo" 
                className="footer-logo-slim" 
              />
              <p className="footer-tagline-slim">
                Building the next generation of digital excellence with 
                innovative solutions for a transformational future.
              </p>
              <div className="social-links-slim">
                <a href="https://www.linkedin.com/in/weblixa-technology-solutions-a1215b3b3?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer"><FaLinkedin /></a>
                <a href="https://www.instagram.com/weblixa?igsh=MTdjcDAzMjFtbXk4bQ==" target="_blank" rel="noreferrer"><FaInstagram /></a>
                <a href="https://www.facebook.com/share/1C6q5s8DZH/" target="_blank" rel="noreferrer"><FaFacebook /></a>
              </div>
            </div>
          </Col>

          {/* Quick Links */}
          <Col lg={2} md={4} sm={6}>
            <div className="footer-nav-col">
              <h6>Company</h6>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#aboutus">About Us</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
          </Col>

          {/* Expertise */}
          <Col lg={3} md={4} sm={6}>
            <div className="footer-nav-col">
              <h6>Our Expertise</h6>
              <ul>
                <li><a href="#">Web Development</a></li>
                <li><a href="#">UI/UX Design</a></li>
                <li><a href="#">E-Commerce</a></li>
                <li><a href="#">API Integration</a></li>
              </ul>
            </div>
          </Col>

          {/* Contact */}
          <Col lg={3} md={4} sm={12}>
            <div className="footer-nav-col">
              <h6>Stay Connected</h6>
              <p className="contact-info-slim">Weblixa, Kerala, India</p>
              <p className="contact-info-slim highlight">weblixatech@gmail.com</p>
              <p className="contact-info-slim highlight">+91 9995044640</p>
            </div>
          </Col>
        </Row>

        <div className="footer-bottom-slim">
          <p className="copyright-slim">
            © {new Date().getFullYear()} Weblixa Technology Solutions. All rights reserved.
          </p>
          <div className="legal-links-slim">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
