import React from "react";
import { useState, useRef, useEffect } from "react";

import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";
import { FaSearch, FaCrown } from "react-icons/fa";
import Modal from "react-bootstrap/Modal";
import "./NavBar.css";
import { Link } from "react-router-dom";
import Form from "react-bootstrap/Form";
import { FormControl } from "react-bootstrap";
const sections = ["home", "services", "industries", "aboutus", "contact"];

function NavBar() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const handleScroll = () => {
    const navbarHeight = 80; // adjust if your navbar height differs
    const scrollPos = window.scrollY + navbarHeight + 50;

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const top = el.offsetTop;
      const bottom = top + el.offsetHeight;

      if (scrollPos >= top && scrollPos < bottom) {
        setActive(id);
      }
    });
  };
    window.addEventListener("scroll", handleScroll);
  handleScroll(); // ✅ important: run once on load

  return () => window.removeEventListener("scroll", handleScroll);
}, []);
  const [expanded, setExpanded] = useState(false);
  const navRef = useRef();

  useEffect(() => {
    function handleClickOutside(event) {
      // Only run on mobile
      if (window.innerWidth < 992) {
        if (navRef.current && !navRef.current.contains(event.target)) {
          setExpanded(false);
        }
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <div>
      {" "}
      <Navbar
        className="nav-bar fixed-top"
        expand="lg"
        expanded={expanded}
        ref={navRef}
      >
        <Container>
          <Navbar.Brand>
            <Nav.Link href="#home" onClick={() => setExpanded(false)}> 
              <img
                src="/Images/Weblixa_Header.svg"
                alt="Weblixa Logo"
                style={{ height: '55px', visibility: 'visible', opacity: 1, display: 'block' }}
              />
            </Nav.Link>
          </Navbar.Brand>
          {/* Mobile Hamburger */}
          <Navbar.Toggle
            aria-controls="basic-navbar-nav"
            onClick={() => setExpanded(expanded ? false : true)}
          />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto nav-links">
              <Nav.Link
                href="#home"
                className={`nav-link-class ${active === "home" ? "active-nav" : ""}`}
                onClick={() => setExpanded(false)}
              >
                Home
              </Nav.Link>
              <Nav.Link
                href="#services"
                className={`nav-link-class ${active === "services" ? "active-nav" : ""}`}
                onClick={() => setExpanded(false)}
              >
                Services
              </Nav.Link>
              <Nav.Link
                href="#industries"
                className={`nav-link-class ${active === "industries" ? "active-nav" : ""}`}
                onClick={() => setExpanded(false)}
              >
                Industries
              </Nav.Link>
              <Nav.Link
                href="#aboutus"
                className={`nav-link-class ${active === "aboutus" ? "active-nav" : ""}`}
                onClick={() => setExpanded(false)}
              >
                About Us
              </Nav.Link>
              
              <Nav.Link
                href="#contact"
                className={`nav-link-class ${active === "contact" ? "active-nav" : ""}`}
                onClick={() => setExpanded(false)}
              >
                Contact Us
              </Nav.Link>
            </Nav>  
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  );
}

export default NavBar;
