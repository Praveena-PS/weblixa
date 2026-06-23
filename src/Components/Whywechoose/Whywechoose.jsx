import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { 
  FaUserTie, 
  FaGem, 
  FaHeadset, 
  FaLightbulb, 
  FaShieldAlt, 
  FaRocket 
} from "react-icons/fa";
import "./Whywechoose.css"

const WhyWeChoose = () => {
  const reasons = [
    { 
      title: 'Expert Team', 
      desc: 'Our professionals bring years of deep-tech experience and domain expertise to your project.',
      icon: <FaUserTie />,
      color: "#8c48a2"
    },
    { 
      title: 'Premium Quality', 
      desc: 'We never compromise on the standards of our code, design, and overall digital architecture.',
      icon: <FaGem />,
      color: "#1c79bf"
    },
    { 
      title: '24/7 Support', 
      desc: 'Your business never sleeps, and neither does our commitment to keeping your systems running.',
      icon: <FaHeadset />,
      color: "#8c48a2"
    },
    { 
      title: 'Innovative Ideas', 
      desc: 'We don’t just build; we innovate with cutting-edge solutions tailored to your unique needs.',
      icon: <FaLightbulb />,
      color: "#1c79bf"
    },
    { 
      title: 'Secure Solutions', 
      desc: 'Security is at our core. We build robust systems that protect your data and user trust.',
      icon: <FaShieldAlt />,
      color: "#8c48a2"
    },
    { 
      title: 'Rapid Deployment', 
      desc: 'Speed matters. We optimize our workflows to deliver high-quality results in record time.',
      icon: <FaRocket />,
      color: "#1c79bf"
    }
  ];

  return (
    <section className="why-choose-fresh" id="aboutus">
      <div className="choose-bg-blobs">
        <div className="blob blob-left"></div>
        <div className="blob blob-right"></div>
      </div>
      
      <Container>
        <div className="choose-header text-center">
          <span className="choose-badge">Your Strategic Partner</span>
          <h2 className="choose-title">Why Businesses <span>Choose Weblixa</span></h2>
          <p className="choose-subtitle">
            We combine technical excellence with business intelligence to deliver 
            impactful results that drive long-term value.
          </p>
        </div>

        <Row className="choose-grid g-4">
          {reasons.map((item, index) => (
            <Col key={index} lg={4} md={6} sm={12}>
              <div className="choose-card" style={{"--accent": item.color}}>
                <div className="card-inner">
                  <div className="icon-badge">
                    {item.icon}
                  </div>
                  <div className="card-content">
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                  <div className="card-decoration">0{index + 1}</div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default WhyWeChoose;
