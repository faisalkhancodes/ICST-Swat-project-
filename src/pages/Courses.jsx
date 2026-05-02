import React from 'react';
import './Courses.css';
import { Monitor, PenTool, LayoutTemplate, Briefcase, HardHat, ShieldCheck, FileText, Globe } from 'lucide-react';

const coursesList = [
  {
    category: "Information Technology",
    icon: <Monitor size={32} />,
    items: [
      "DIT (Diploma in Information Technology)",
      "CIT (Certificate in Information Technology)",
      "Web Development",
      "Basic Computer Course",
      "Computer Short Courses"
    ]
  },
  {
    category: "Design & Content",
    icon: <PenTool size={32} />,
    items: [
      "Graphic Designing",
      "Adobe Photoshop",
      "Corel Draw",
      "Adobe Illustrator"
    ]
  },
  {
    category: "Technical & Engineering",
    icon: <HardHat size={32} />,
    items: [
      "AutoCAD",
      "Surveyor"
    ]
  },
  {
    category: "Safety Courses",
    icon: <ShieldCheck size={32} />,
    items: [
      "Safety Supervisor",
      "NEBOSH",
      "IOSH",
      "OSHA",
      "Fire Safety",
      "First Aid",
      "OTHM",
      "Rigger"
    ]
  },
  {
    category: "Professional Development",
    icon: <Briefcase size={32} />,
    items: [
      "English Language Course",
      "MS Office",
      "Typing Course",
      "Freelancing Course"
    ]
  }
];

const Courses = () => {
  return (
    <div className="courses-page">
      <section className="about-header">
        <div className="container">
          <h1 className="header-title">Our Programs & Courses</h1>
          <p style={{marginTop: '1rem', color: 'var(--secondary-blue)'}}>Comprehensive education tailored for modern industry needs.</p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="courses-grid">
            {coursesList.map((courseGroup, index) => (
              <div className="course-card card" key={index}>
                <div className="course-icon">{courseGroup.icon}</div>
                <h3 className="course-category">{courseGroup.category}</h3>
                <ul className="course-items">
                  {courseGroup.items.map((item, idx) => (
                    <li key={idx}><span>•</span> {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Courses;
