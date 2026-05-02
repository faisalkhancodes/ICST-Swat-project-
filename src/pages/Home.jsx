import React from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen, GraduationCap, Users } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <h1 className="hero-title">Welcome to <br/><span className="text-highlight">Ideal College of Science & Technology</span></h1>
          <p className="hero-subtitle">
            Providing high-quality, practical, and affordable education to empower students for academic, professional, and personal success.
          </p>
          <div className="hero-buttons">
            <NavLink to="/courses" className="btn btn-primary">Explore Courses</NavLink>
            <NavLink to="/contact" className="btn btn-outline" style={{ borderColor: 'var(--white)', color: 'var(--white)' }}>Contact Us</NavLink>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section bg-white">
        <div className="container">
          <h2 className="section-title">Why Choose Our College?</h2>
          <div className="grid-3">
            <div className="card feature-card">
              <div className="feature-icon"><BookOpen size={32} /></div>
              <h3>Quality Education</h3>
              <p>We focus on useful and practical learning with career-oriented courses designed to meet modern educational and job market needs.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon"><GraduationCap size={32} /></div>
              <h3>Affordable Learning</h3>
              <p>We aim to make education accessible for more students without compromising on the quality and skill development focus.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon"><Users size={32} /></div>
              <h3>Experienced Guidance</h3>
              <p>Students receive proper academic and professional support in a supportive learning environment that encourages continuous growth.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <div className="container text-center">
          <h2>Ready to start your journey?</h2>
          <p>Join us and get prepared for both local and international opportunities.</p>
          <NavLink to="/about" className="btn btn-primary" style={{marginTop: '2rem'}}>Read Our Mission</NavLink>
        </div>
      </section>
    </div>
  );
};

export default Home;
