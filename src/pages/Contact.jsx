import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page">
      <section className="about-header text-center">
        <div className="container">
          <h1 className="header-title">Contact Us</h1>
          <p style={{marginTop: '1rem', color: 'var(--secondary-blue)'}}>Get in touch with us for any inquiries or information.</p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="contact-grid">
            
            {/* Contact Information */}
            <div className="contact-info-wrapper">
              <h2 className="section-title text-left">Get In Touch</h2>
              <p className="contact-desc">
                We are here to help and answer any questions you might have. We look forward to hearing from you.
              </p>
              
              <div className="contact-details">
                <div className="contact-item">
                  <div className="contact-icon-box">
                    <MapPin size={24} />
                  </div>
                  <div>
  <h3>Our Address</h3>
  <a 
    href="https://maps.app.goo.gl/FVzVEezmzswdgqui8" 
    target="_blank" 
    rel="noopener noreferrer"
    style={{ textDecoration: 'none', color: 'inherit' }}
  >
    <p style={{ cursor: 'pointer' }}>Bismillah Plaza, Fatehpur, Swat</p>
  </a>
</div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon-box">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3>Phone Number</h3>
                    <p>+92 343 8977540<br/>+92 304 8977575</p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon-box">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3>Email Address</h3>
                    <p>iitswat540@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-wrapper card">
              <h2 className="form-title">Send us a Message</h2>
              <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                <div className="form-group row">
                  <div className="form-field">
                    <label htmlFor="name">Full Name</label>
                    <input type="text" id="name" placeholder="John Doe" />
                  </div>
                  <div className="form-field">
                    <label htmlFor="email">Email Address</label>
                    <input type="email" id="email" placeholder="john@example.com" />
                  </div>
                </div>
                
                <div className="form-field">
                  <label htmlFor="subject">Subject</label>
                  <input type="text" id="subject" placeholder="How can we help?" />
                </div>

                <div className="form-field">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" rows="5" placeholder="Your message here..."></textarea>
                </div>

                <button type="submit" className="btn btn-primary submit-btn">
                  Send Message <Send size={18} style={{marginLeft: '8px'}} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
