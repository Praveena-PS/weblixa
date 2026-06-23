import React, { useState } from "react";
import Form from "react-bootstrap/Form";
import "./ContactUs.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, subject, message } = formData;

    if (!name.trim() || name.trim().length < 2) {
      toast.error("Name must be at least 2 characters long!");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email)) {
      toast.error("Please enter a valid email address!");
      return;
    }

    if (!message.trim() || message.trim().length < 10) {
      toast.error("Message must be at least 10 characters long!");
      return;
    }

    toast.success("Thank you for contacting us! We'll get back to you soon.", {
      position: "top-right",
      autoClose: 3000,
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div className="contact-us">
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>We’d love to hear from you. Let’s build something great together.</p>
      </div>

      <div className="contact-container">

        <form className="unified-contact-form" onSubmit={handleSubmit}>
          <div className="form-group mb-3">
            <label className="form-label">Name</label>
            <input 
              className="form-control custom-input"
              type="text" 
              placeholder="Enter your name" 
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required 
            />
          </div>
          <div className="form-group mb-3">
            <label className="form-label">Email</label>
            <input 
              className="form-control custom-input"
              type="email" 
              placeholder="Enter email" 
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required 
            />
          </div>
          <div className="form-group mb-3">
            <label className="form-label">Subject</label>
            <input 
              className="form-control custom-input"
              type="text" 
              placeholder="Enter subject" 
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            />
          </div>
          <div className="form-group mb-3">
            <label className="form-label">Message</label>
            <textarea 
              className="form-control custom-input"
              rows="4"
              placeholder="Enter your message" 
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
            ></textarea>
          </div>
          <button type="submit" className="custom-submit-btn">Send Message</button>
        </form>
      </div>
      <ToastContainer />
    </div>

  );
}

export default ContactUs;