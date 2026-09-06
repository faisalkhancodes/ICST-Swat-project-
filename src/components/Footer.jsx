import React from 'react';
import { NavLink } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section">
          <h3 className="footer-title">Ideal College</h3>
          <p className="footer-desc">
            Empowering students with knowledge, skills, and confidence for a successful future. Leading educational and technical training institute.
          </p>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Quick Links</h3>
          <ul className="footer-links">
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/about">About Us</NavLink></li>
            <li><NavLink to="/courses">Courses</NavLink></li>
            <li><NavLink to="/faculty">Faculty</NavLink></li>
            <li><NavLink to="/contact">Contact Us</NavLink></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Contact Information</h3>
          <ul className="footer-contact">
            <li>
  <MapPin className="contact-icon" size={20} />
  <a 
    href="https://maps.app.goo.gl/FVzVEezmzswdgqui8" 
    target="_blank" 
    rel="noopener noreferrer"
    style={{ textDecoration: 'none', color: 'inherit' }}
  >
    <span>Bismillah Plaza, Fatehpur, Swat</span>
  </a>
</li>
            <li>
              <Phone className="contact-icon" size={20} />
              <span>+92 343 8977540<br />+92 304 8977575</span>
            </li>
            <li>
              <Mail className="contact-icon" size={20} />
              <span>iitswat540@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} ICST All Rights Reserved.</p>
        <div style={{ marginTop: '1rem' }}>
          <a href="https://wa.me/923415009986" target="_blank" rel="noopener noreferrer" className="dev-badge" style={{ textDecoration: 'none', cursor: 'pointer' }}>
            Developed by <span>Engr. Faisal Khan</span>
          </a>
        </div>
      </div>
    </footer>


  );
};

export default Footer;
