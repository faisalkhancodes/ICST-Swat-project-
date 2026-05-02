import React from 'react';
import './Faculty.css';

const facultyMembers = [
  {
    name: "Sohail Khan",
    designation: "Principal, ICST",
    qualification: "MS Computer System Engineering",
    image: "/pictures/sohail-2.png"
  },
  {
    name: "Hidayat Ullah",
    designation: "Director, ICST",
    qualification: "BS Mass communication | MA Islamiyat",
    image: "/pictures/hidayatullah.jpeg"
  },
  {
    name: "Hafiz Haji Rehman",
    designation: "DIT Coordinator",
    qualification: "Msc Computer Science",
    image: "/pictures/hajirahman.png"
  },

  {
    name: "Engr: Faisal Khan",
    designation: "Software Engineer",
    qualification: "BS Software Engineering",
    image: "/pictures/engrfaisalkhan.jpeg"
  },


  {
    name: "Alludin Seb",
    designation: "Language Instructor",
    qualification: "MA English",
    image: "/pictures/allaudin.png"
  },
  {
    name: "Adnan Khan",
    designation: "Computer Lab Attendant & IT Instructor",
    qualification: "BS Computer Science",
    image: "/pictures/adnankhan.png"
  },
  {
    name: "Tauseef Ahmad",
    designation: "Graphics Designer",
    qualification: "Professional Certification",
    image: "/pictures/tawseefullah.png"
  },
  {
    name: "Rafiq Ahmad",
    designation: "Graphics Designer",
    qualification: "Professional Certification",
    image: "/pictures/rafiq.png"
  },

  {
    name: "Engr: Sadiq Ahmad",
    designation: "Civil Engineer",
    qualification: "AutoCAD, Surveyor ",
    image: "/pictures/Sadiq.png"
  },
  {
    name: "Muhammad Ismail",
    designation: "Language Instructor",
    qualification: "BS English",
    image: "/pictures/ismail.png"
  }
];

const Faculty = () => {
  const handleImageError = (e) => {
    e.target.src = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(e.target.alt) + '&background=001f3f&color=fff&size=200';
  };

  return (
    <div className="faculty-page">
      <section className="about-header">
        <div className="container">
          <h1 className="header-title">Our Faculty & Staff</h1>
          <p style={{ marginTop: '1rem', color: 'var(--secondary-blue)' }}>Meet the dedicated professionals committed to your success.</p>
        </div>
      </section>

      <section className="section bg-soft-gray">
        <div className="container">
          <div className="faculty-grid">
            {facultyMembers.map((member, index) => (
              <div className="card faculty-card" key={index}>
                <div className="faculty-image-wrapper">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="faculty-image"
                    onError={handleImageError}
                  />
                </div>
                <div className="faculty-info">
                  <h3 className="faculty-name">{member.name}</h3>
                  <p className="faculty-designation">{member.designation}</p>
                  <p className="faculty-qualification">{member.qualification}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Faculty;
