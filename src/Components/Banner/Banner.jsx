import React, { useState } from "react";
import Modal from "react-bootstrap/Modal";
import "./Banner.css";
import { Button } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import { ToastContainer, toast } from "react-toastify";
import { HiArrowNarrowRight } from "react-icons/hi";
import "react-toastify/dist/ReactToastify.css";
function Banner() {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const GOOGLE_SHEET_URL =
    "https://script.google.com/macros/s/AKfycbxKmlr0THjDCuknLI9sjfQ82SJ-nlf60Mkr0GYeNy0ADZGtpTp493Yo_oyK4ZJQQcec/exec ";
  const [userData, setUserData] = useState({
    name: "",
    companyName: "",
    email: "",
    phnno: "",
    service: "",
    sector: "",
    date: "",
  });
  const onHandleSumnit = async () => {
    const {name,companyName,email,phnno,service,sector}  = userData;

    // Validation Logic
    if (!name.trim() || name.trim().length < 2) {
      toast.error("Name must be at least 2 characters long!");
      return;
    }
    if (!companyName.trim() || companyName.trim().length < 2) {
      toast.error("Company Name must be at least 2 characters long!");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email)) {
      toast.error("Please enter a valid email address!");
      return;
    }
    const phoneRegex = /^[0-9]{10}$/;
    if (!phnno.trim() || !phoneRegex.test(phnno)) {
      toast.error("Please enter a valid 10-digit phone number!");
      return;
    }
    if (!service) {
      toast.error("Please select a service!");
      return;
    }
    if (!sector) {
      toast.error("Please select a sector!");
      return;
    }

    toast.success("🎉 Registration successful!", {
      position: "top-right",
      autoClose: 2500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      className: "custom-toast",
      bodyClassName: "custom-toast-body",
    });
    // ✅ close immediately (fast UX)
    setShow(false);
     
    try {
      const submissionDate = new Date().toLocaleString("en-IN", { 
        timeZone: "Asia/Kolkata",
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });

      // Using URLSearchParams is the most reliable way for Google Apps Script 'no-cors' POST
      const params = new URLSearchParams();
      params.append("name", userData.name);
      params.append("companyName", userData.companyName);
      params.append("email", userData.email);
      params.append("phnno", userData.phnno);
      params.append("service", userData.service);
      params.append("sector", userData.sector);
      params.append("date", submissionDate); // Matches your 'date' column header

      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        body: params,
      });

      // reset form after send
      setUserData({
        name: "",
        companyName: "",
        email: "",
        phnno: "",
        service: "",
        sector: "",
        date: "",
      });
    } catch (err) {
      console.error("Submit error:", err);
      setShow(false);
    }

  };

  return (
    <div className="banner-image" id="home">
      {/* Decorative Background Elements */}
      <div className="banner-blob blob-1"></div>
      <div className="banner-blob blob-2"></div>
      <div className="banner-mesh"></div>
      
      <div className="banner-data">
        <div className="glass-content">
          <span className="banner-badge">Empowering Digital Futures</span>
          <h1>Weblixa <span>Technology</span> Solutions</h1>
          <p>
            Built on the belief that technology should be powerful, reliable,
            and accessible to every business. We deliver smart, scalable,
            and secure digital solutions transformed from ideas into impactful experiences.
          </p>
          <div className="banner-actions">
            <Button className="hero-btn" onClick={handleShow}>
              <span>Get Started</span>
              <HiArrowNarrowRight className="btn-icon" />
            </Button>
            <div className="banner-stats">
              <div className="stat-item">
                <span className="stat-num">98%</span>
                <span className="stat-label">Satisfaction</span>
              </div>
              <div className="stat-item">
                <span className="stat-num">24/7</span>
                <span className="stat-label">Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="data-image">
        <div className="image-float-wrapper">
          <img src="Images/257100-P4THYQ-856.jpg.jpeg" alt="Weblixa Hero" />
          <div className="floating-card card-1">
            <div className="dot"></div>
            <span>Strategic Growth</span>
          </div>
          <div className="floating-card card-2">
            <div className="dot blue"></div>
            <span>Tech Excellence</span>
          </div>
        </div>
      </div>
      {/* modal start */}
      <Modal
        show={show}
        onHide={handleClose}
        centered
        backdrop="static"
        dialogClassName="custom-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title className="modal-title-custom">
            Enter Your Details !!
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form className="modal-form">
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your name"
                value={userData.name}
                onChange={(e) =>
                  setUserData({ ...userData, name: e.target.value })
                }
              />
            </Form.Group>
            <Form.Label>Company Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter company name"
              value={userData.companyName}
              onChange={(e) =>
                setUserData({ ...userData, companyName: e.target.value })
              }
            />
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                value={userData.email}
                onChange={(e) =>
                  setUserData({ ...userData, email: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone No</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter phone number"
                value={userData.phnno}
                onChange={(e) =>
                  setUserData({ ...userData, phnno: e.target.value })
                }
              />
            </Form.Group>
            <Form.Label>Service</Form.Label>
            <div className="custom-dropdown-container">
              <select
                className="form-select custom-premium-select"
                value={userData.service}
                onChange={(e) =>
                  setUserData({ ...userData, service: e.target.value })
                }
              >
                <option value="" disabled>Select Service</option>
                <option value="Website Development">Website Development</option>
                <option value="UI/UX Design">UI/UX Design</option>
                <option value="Ecommerce solution">Ecommerce solution</option>
                <option value="Maintenence and Support">Maintenence and Support</option>
                <option value="API Integration">API Integration</option>
                <option value="Branding and Logo design">Branding and Logo design</option>
              </select>
            </div>

            <Form.Label>Sector</Form.Label>
            <div className="custom-dropdown-container">
              <select
                 className="form-select custom-premium-select"
                value={userData.sector}
                onChange={(e) =>
                  setUserData({ ...userData, sector: e.target.value })
                }
              >
                <option value="" disabled>Select Sector</option>
                <option value="Manufacturing">Manufacturing</option>
                <option value="Service">Service</option>
                <option value="MSME & Startup">MSME & Startup</option>
                <option value="Education">Education</option>
                <option value="Public Sector">Public Sector</option>
              </select>
            </div>
          </Form>
        </Modal.Body>
        <Modal.Footer className="modal-footer-custom">
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" type="button" onClick={onHandleSumnit}>
            Register
          </Button>
        </Modal.Footer>
      </Modal>
      <ToastContainer />
    </div>
  );
}

export default Banner;
