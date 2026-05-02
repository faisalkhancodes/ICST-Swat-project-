import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Header */}
      <section className="about-header">
        <div className="container">
          <h1 className="header-title">About Our College</h1>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid-2">
            <div className="card about-card">
              <h2 className="section-title">Our Mission</h2>
              <p>
                Our mission is to provide high-quality, practical, and affordable education that empowers students with the knowledge, skills, and confidence needed to succeed in academic, professional, and personal life. We are committed to:
              </p>
              <ul>
                <li>Delivering skill-based and career-focused education</li>
                <li>Promoting innovation, discipline, and professionalism</li>
                <li>Preparing students for modern job markets and future opportunities</li>
                <li>Creating a learning environment that supports growth and excellence</li>
                <li>Helping students become responsible and productive members of society</li>
              </ul>
            </div>
            <div className="card about-card">
              <h2 className="section-title">Our Vision</h2>
              <p>
                Our vision is to become a leading educational and technical training institute known for excellence in teaching, practical learning, student development, and professional preparation. We aim to produce students who are:
              </p>
              <ul>
                <li>Skilled and knowledgeable</li>
                <li>Technically capable</li>
                <li>Confident and responsible</li>
                <li>Ready to serve society and industry</li>
                <li>Prepared for both local and international opportunities</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Goals */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Educational Goals</h2>
          <div className="goals-content">
            <p className="goals-intro">At Ideal College of Science & Technology, our educational goals are to:</p>
            <div className="goals-grid">
              <div className="goal-item">Provide strong academic and technical foundations</div>
              <div className="goal-item">Equip students with practical and professional skills</div>
              <div className="goal-item">Promote critical thinking, creativity, and problem-solving</div>
              <div className="goal-item">Develop communication and leadership abilities</div>
              <div className="goal-item">Prepare students for employment, higher education, and self-employment</div>
              <div className="goal-item">Encourage lifelong learning and personal growth</div>
              <div className="goal-item">Build discipline, confidence, and ethical values in students</div>
            </div>
            <p className="goals-outro">Our goal is not only to educate students but also to help them become successful individuals in their chosen careers and in life.</p>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="section bg-navy text-white">
        <div className="container">
          <h2 className="section-title text-light-accent">Message from the Principal / Director</h2>
          <div className="message-box">
            <div className="message-content">
              <p>Welcome to Ideal College of Science & Technology.</p>
              <p>It gives me great pleasure to welcome students, parents, and visitors to our institution. At Ideal College of Science & Technology, we are committed to providing quality education, practical training, and a positive learning environment where students can develop the knowledge, skills, and confidence needed for a successful future.</p>
              <p>Education is not only about passing examinations; it is about building character, developing discipline, improving skills, and preparing students to face the challenges of the modern world. Our goal is to help students become responsible, capable, and career-ready individuals who can contribute positively to society.</p>
              <p>At our college, we focus on both academic learning and practical skill development. We believe that students should be prepared not only for certificates and diplomas, but also for real-life opportunities, professional growth, and lifelong success. Through our programs in Information Technology, technical education, safety courses, English language, and professional development, we aim to create strong foundations for our students.</p>
              <p>We also believe that every student has hidden potential. With the right guidance, motivation, and support, that potential can turn into achievement. Therefore, we strive to provide an environment that encourages hard work, discipline, confidence, creativity, and continuous improvement.</p>
              <p>I encourage all students to make the best use of the opportunities available at our college. Stay focused on your goals, respect your teachers, value your time, and never stop learning. Success comes to those who are committed, sincere, and determined.</p>
              <p>I warmly invite students and parents to become part of Ideal College of Science & Technology, where education is not only taught but also transformed into skills, values, and future success.</p>
              <p>I wish all our students a bright, successful, and meaningful future.</p>
              <div className="message-sign">
                <img src="/pictures/sohil.png" alt="Sohail Khan" className="sign-image" />
                <div className="sign-details">
                  <p className="sign-name">Sohail Khan</p>
                  <p className="sign-role">Principal / Director<br/>Ideal College of Science & Technology</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
